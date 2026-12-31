import { openPdf, renderPage } from '../pdfview.js';
import { decode } from '../convert/image.js';
import { t } from '../../i18n/client.js';

// state.signature: PNG; state.place: { page, x, y, width } en fracciones de la página.
export default async function ({ stage, file, state, el, button }) {
  const doc = await openPdf(file);
  const pad = el('canvas', { width: 600, height: 200, className: 'pad' });
  const ink = pad.getContext('2d');
  Object.assign(ink, { lineWidth: 4, lineCap: 'round', lineJoin: 'round', strokeStyle: '#10205a' });
  const upload = el('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp' });
  const page = el('input', { type: 'number', min: 1, max: doc.numPages, value: 1 });
  const width = el('input', { type: 'range', min: 10, max: 60, value: 25 });
  const holder = el('div', { className: 'sheet' });
  const mark = el('img', { className: 'sign-mark', alt: t('Firma'), hidden: true });
  const edited = () => stage.dispatchEvent(new CustomEvent('edited', { bubbles: true }));

  // Recorta el espacio vacío alrededor del trazo.
  function trimmed() {
    const { data } = ink.getImageData(0, 0, pad.width, pad.height);
    let x0 = pad.width, y0 = pad.height, x1 = -1, y1 = -1;
    for (let y = 0; y < pad.height; y++) for (let x = 0; x < pad.width; x++) if (data[(y * pad.width + x) * 4 + 3] > 10) {
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    if (x1 < 0) return null;
    const c = el('canvas', { width: x1 - x0 + 1, height: y1 - y0 + 1 });
    c.getContext('2d').drawImage(pad, x0, y0, c.width, c.height, 0, 0, c.width, c.height);
    return c.toDataURL('image/png');
  }
  function refresh() {
    mark.hidden = !(state.signature && state.place && state.place.page === Number(page.value));
    if (mark.hidden) return;
    mark.src = state.signature;
    Object.assign(mark.style, { left: `${state.place.x * 100}%`, top: `${state.place.y * 100}%`, width: `${state.place.width * 100}%` });
  }
  function use() {
    state.signature = trimmed();
    refresh();
    edited();
  }
  let drawing = false;
  const point = (e) => {
    const b = pad.getBoundingClientRect();
    return [((e.clientX - b.left) * pad.width) / b.width, ((e.clientY - b.top) * pad.height) / b.height];
  };
  pad.onpointerdown = (e) => { drawing = true; pad.setPointerCapture(e.pointerId); ink.beginPath(); const [x, y] = point(e); ink.moveTo(x, y); ink.lineTo(x + 0.1, y); ink.stroke(); };
  pad.onpointermove = (e) => { if (drawing) { ink.lineTo(...point(e)); ink.stroke(); } };
  pad.onpointerup = () => { drawing = false; use(); };
  upload.onchange = async (e) => {
    e.stopPropagation();
    const img = await decode(upload.files[0]);
    ink.clearRect(0, 0, pad.width, pad.height);
    const k = Math.min(pad.width / img.width, pad.height / img.height);
    ink.drawImage(img, 0, 0, img.width * k, img.height * k);
    use();
  };

  async function showPage() {
    const n = Math.min(doc.numPages, Math.max(1, Number(page.value) || 1));
    page.value = n;
    const canvas = await renderPage(doc, n, { width: 700 });
    holder.replaceChildren(canvas, mark);
    canvas.onclick = (e) => {
      const b = canvas.getBoundingClientRect();
      state.place = { page: n, x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height, width: width.value / 100 };
      refresh();
      edited();
    };
    refresh();
  }
  page.onchange = showPage;
  width.oninput = () => { if (state.place) state.place.width = width.value / 100; refresh(); edited(); };

  stage.append(
    el('p', {}, t('1. Dibuja tu firma o sube una imagen (mejor con fondo transparente).')), pad,
    el('div', { className: 'actions' }, button(t('Borrar firma'), t('Borrar firma'), () => { ink.clearRect(0, 0, pad.width, pad.height); use(); }), upload),
    el('p', {}, t('2. Toca la página donde quieres colocarla.')),
    el('div', { className: 'fields' }, el('label', {}, `${t('Página')} (1-${doc.numPages})`, page), el('label', {}, t('Tamaño de la firma'), width)),
    holder,
  );
  await showPage();
}
