import tools from '../tools/index.js';
import { $, $$, rows } from './ui.js';
import { t, lang } from '../i18n/client.js';

const root = $('#generic');
const tool = tools.find((x) => x.slug === root.dataset.slug);
const fields = $$('#generic [name]');
const pad = (n) => String(n).padStart(2, '0');
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
fields.forEach((el) => {
  const value = tool.fields.find((f) => f.id === el.name).value;
  if (value === 'today') el.value = today;
  if (value === 'now') el.value = `${today}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
});

let request = 0;
async function run() {
  const id = ++request;
  const values = Object.fromEntries(fields.map((el) => [el.name, el.type === 'number' ? (el.value === '' ? NaN : Number(el.value)) : el.value]));
  let result, failed = false;
  try { result = await tool.run(values, lang); } catch { failed = true; }
  if (id !== request) return;

  const isRows = Array.isArray(result);
  const isCss = !failed && !isRows && typeof result === 'object';
  $('#error').textContent = failed ? t('Revisa los datos introducidos.') : '';
  $('#rows').hidden = failed || !isRows;
  $('#out-box').hidden = failed || isRows;
  $('[data-copy="#output"]').hidden = failed || isRows;
  $('#preview-box').hidden = !isCss;
  if (failed) return;
  if (isRows) return rows('#rows', result.map(([label, value]) => [Array.isArray(label) ? label[lang === 'en' ? 1 : 0] : label, value]));
  if (isCss) {
    const preview = $('#preview');
    preview.removeAttribute('style');
    Object.assign(preview.style, result.preview);
    preview.textContent = result.sample ?? '';
    $('#preview-box').classList.toggle('backdrop', !!result.backdrop);
    $('#output').value = result.code;
  } else $('#output').value = result;
}
root.addEventListener('input', run);
$('#run').addEventListener('click', run);
run();
