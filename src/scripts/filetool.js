import tools from '../filetools/index.js';
import { Fail } from '../filetools/define.js';
import { download } from './ui.js';
import { t, locale } from '../i18n/client.js';

const box = document.querySelector('#filetool');
const tool = tools.find((x) => x.slug === box.dataset.slug);
const $ = (s) => box.querySelector(s);
const input = $('input[type=file]'), list = $('.files'), stage = $('.stage'), go = $('.go'), cancel = $('.cancel');
const status = $('.status'), bar = $('progress'), results = $('.results'), all = $('.all');
let files = [];
let outputs = [];
let urls = [];
const state = {};
const editors = { crop: () => import('./editors/crop.js'), trim: () => import('./editors/trim.js'), pages: () => import('./editors/pages.js'), sign: () => import('./editors/sign.js') };

const size = (n) => `${(n / (n < 1e6 ? 1e3 : 1e6)).toLocaleString(locale, { maximumFractionDigits: 1 })} ${n < 1e6 ? 'KB' : 'MB'}`;
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const values = () => Object.fromEntries([...box.querySelectorAll(':scope > .fields [name]')].map((f) => [f.name, f.type === 'number' ? (f.value === '' ? NaN : Number(f.value)) : f.value]));
const button = (text, title, onclick, disabled = false) => {
  const b = el('button', { type: 'button', className: 'btn', title, onclick, disabled }, text);
  b.setAttribute('aria-label', title);
  return b;
};

function clear() {
  urls.forEach(URL.revokeObjectURL);
  urls = [];
  outputs = [];
  results.replaceChildren();
  all.hidden = true;
  status.textContent = '';
}

function render() {
  list.replaceChildren(...files.map((file, i) => {
    const move = (to) => { [files[i], files[to]] = [files[to], files[i]]; clear(); render(); };
    return el('li', {}, el('div', { className: 'name' }, el('strong', {}, file.name), el('small', { className: 'muted' }, size(file.size))),
      ...(tool.ordered && files.length > 1 ? [button('↑', t('Subir'), () => move(i - 1), i === 0), button('↓', t('Bajar'), () => move(i + 1), i === files.length - 1)] : []),
      button('×', t('Quitar'), () => { files.splice(i, 1); changed(); }));
  }));
  go.disabled = !files.length;
}

async function changed() {
  clear();
  render();
  if (!tool.editor) return;
  stage.replaceChildren();
  for (const key of Object.keys(state)) delete state[key];
  if (!files.length) return;
  try {
    const editor = await editors[tool.editor]();
    await editor.default({ stage, file: files[0], state, box, el, button });
  } catch {
    status.textContent = t('No se pudo abrir el archivo.');
  }
}

function add(list) {
  files = tool.multiple ? [...files, ...list] : [...list].slice(0, 1);
  input.value = '';
  changed();
}
input.addEventListener('change', () => input.files.length && add(input.files));
const drop = $('.drop');
for (const type of ['dragenter', 'dragover']) drop.addEventListener(type, (e) => { e.preventDefault(); drop.classList.add('over'); });
drop.addEventListener('dragleave', () => drop.classList.remove('over'));
drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); add(e.dataTransfer.files); });

function show({ name, blob, from }) {
  const url = URL.createObjectURL(blob);
  urls.push(url);
  const kind = blob.type.split('/')[0];
  const note = from ? (blob.size < from ? ` · −${Math.round((1 - blob.size / from) * 100)}%` : ` · ${t('No se pudo reducir más.')}`) : '';
  const preview = kind === 'image' && !/tiff|icon/.test(blob.type) ? el('img', { src: url, alt: name, className: 'thumb' })
    : kind === 'audio' || kind === 'video' ? el(kind, { src: url, controls: true, className: 'player' }) : '';
  results.append(el('li', {}, preview, el('div', { className: 'name' }, el('strong', {}, name), el('small', { className: 'muted' }, size(blob.size) + note)),
    el('button', { type: 'button', className: 'btn result-file', onclick: () => download(name, blob) }, t('Descargar'))));
}

go.addEventListener('click', async () => {
  clear();
  go.disabled = true;
  cancel.hidden = !tool.engine;
  status.textContent = t('Procesando…');
  bar.hidden = false;
  bar.removeAttribute('value');
  state.cancelled = false;
  try {
    outputs = await tool.run(files, values(), { state, progress: (p) => (bar.value = p) });
    outputs.forEach(show);
    all.hidden = outputs.length < 2;
    status.textContent = t('✓ Listo.');
  } catch (e) {
    status.textContent = state.cancelled ? t('Cancelado.') : t(e instanceof Fail ? e.message : 'No se pudo procesar. Comprueba que el archivo sea válido.');
  }
  bar.hidden = true;
  cancel.hidden = true;
  go.disabled = !files.length;
});
cancel.addEventListener('click', async () => {
  state.cancelled = true;
  (await import('./convert/media.js')).cancelMedia();
});
all.addEventListener('click', () => outputs.forEach((o, i) => setTimeout(() => download(o.name, o.blob), i * 300)));
// Un cambio de opciones invalida el resultado anterior.
for (const type of ['edited', 'input']) box.querySelector('.stage').addEventListener(type, () => outputs.length && clear());
box.querySelector(':scope > .fields')?.addEventListener('input', () => outputs.length && clear());
