import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { $, on, download } from './ui.js';
import { lang } from '../i18n/client.js';

// El HTML se limpia antes de mostrarlo, para que no pueda ejecutar código.
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A') { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
});
function run() {
  const html = DOMPurify.sanitize(marked.parse($('#md-in').value), { ADD_ATTR: ['target'], FORBID_TAGS: ['style', 'form'] });
  $('#md-out').innerHTML = html;
  $('#md-html').value = html;
}
on('#md-in', run);
on('#md-save', () => download('documento.html', `<!doctype html>\n<html lang="${lang}">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width">\n<body>\n${$('#md-html').value}</body>\n</html>\n`, 'text/html'), 'click');
run();
