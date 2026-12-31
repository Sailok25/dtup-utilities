import { openPdf, renderPage } from '../pdfview.js';
import { t } from '../../i18n/client.js';

// state.pages: [{ index, turn }] en el orden elegido.
export default async function ({ stage, file, state, el, button }) {
  const doc = await openPdf(file);
  const max = Math.min(doc.numPages, 100);
  if (doc.numPages > max) stage.append(el('p', { className: 'muted' }, t('Se muestran las primeras 100 páginas; el resto no se incluirá.')));
  const thumbs = [];
  for (let n = 1; n <= max; n++) thumbs.push((await renderPage(doc, n, { width: 150 })).toDataURL());
  state.pages = thumbs.map((_, index) => ({ index, turn: 0 }));
  const grid = el('ol', { className: 'pages' });
  stage.append(grid);

  function draw() {
    const move = (i, to) => { [state.pages[i], state.pages[to]] = [state.pages[to], state.pages[i]]; changed(); };
    grid.replaceChildren(...state.pages.map((page, i) => {
      const img = el('img', { src: thumbs[page.index], alt: `${t('Página')} ${page.index + 1}` });
      img.style.transform = `rotate(${page.turn}deg)${page.turn % 180 ? ' scale(.7)' : ''}`;
      return el('li', {}, el('div', { className: 'page-thumb' }, img), el('small', {}, `${t('Página')} ${page.index + 1}`),
        el('div', {}, button('←', t('Subir'), () => move(i, i - 1), i === 0), button('↻', t('Girar'), () => { page.turn = (page.turn + 90) % 360; changed(); }),
          button('×', t('Quitar'), () => { state.pages.splice(i, 1); changed(); }), button('→', t('Bajar'), () => move(i, i + 1), i === state.pages.length - 1)));
    }));
  }
  function changed() {
    draw();
    grid.dispatchEvent(new CustomEvent('edited', { bubbles: true }));
  }
  draw();
}
