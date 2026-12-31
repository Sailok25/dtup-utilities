import { decode } from '../convert/image.js';

// Guarda en state.crop la selección como fracciones {x, y, w, h} de la imagen.
export default async function ({ stage, file, state, box, el }) {
  const img = await decode(file);
  const w = img.width || 1024, h = img.height || 1024;
  const k = Math.min(1, 1400 / Math.max(w, h));
  const canvas = el('canvas', { width: Math.round(w * k), height: Math.round(h * k) });
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  const mark = el('div', { className: 'crop-mark' });
  stage.append(el('div', { className: 'crop' }, canvas, mark));
  const ratio = () => Number(box.querySelector('[name=r]').value);

  function set(x, y, cw, ch) {
    state.crop = { x, y, w: cw, h: ch };
    Object.assign(mark.style, { left: `${x * 100}%`, top: `${y * 100}%`, width: `${cw * 100}%`, height: `${ch * 100}%` });
  }
  // Selección inicial centrada con la proporción elegida.
  function reset() {
    const r = ratio() || w / h;
    const cw = Math.min(0.8, (0.8 * h * r) / w);
    const ch = (cw * w) / r / h;
    set((1 - cw) / 2, (1 - ch) / 2, cw, ch);
  }
  reset();
  box.querySelector('[name=r]').onchange = reset;

  let start;
  const point = (e) => {
    const b = canvas.getBoundingClientRect();
    return [Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (e.clientY - b.top) / b.height))];
  };
  canvas.parentElement.onpointerdown = (e) => { start = point(e); canvas.parentElement.setPointerCapture(e.pointerId); };
  canvas.parentElement.onpointerup = () => (start = null);
  canvas.parentElement.onpointermove = (e) => {
    if (!start) return;
    let [x, y] = point(e);
    let cw = Math.abs(x - start[0]), ch = Math.abs(y - start[1]);
    const left = x < start[0], up = y < start[1];
    if (ratio()) {
      ch = (cw * w) / ratio() / h;
      const room = up ? start[1] : 1 - start[1];
      if (ch > room) { ch = room; cw = (ch * h * ratio()) / w; }
    }
    set(left ? start[0] - cw : start[0], up ? start[1] - ch : start[1], cw, ch);
  };
}
