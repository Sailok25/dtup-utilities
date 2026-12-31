import { $, on, load, save } from './ui.js';
import { t } from '../i18n/client.js';

const canvas = $('#wheel canvas'), text = $('#wheel textarea'), spin = $('#wheel .spin'), remove = $('#wheel .drop-winner'), status = $('#wheel .winner');
const ctx = canvas.getContext('2d');
const COLORS = ['#d32d24', '#f08c00', '#f2c200', '#2b8a3e', '#0c8599', '#1971c2', '#6741d9', '#c2255c'];
let angle = 0, spinning = false, winner = -1;
const lines = () => text.value.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 100);

function draw() {
  const items = lines(), r = canvas.width / 2, slice = (Math.PI * 2) / Math.max(1, items.length);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  items.forEach((item, i) => {
    ctx.beginPath();
    ctx.moveTo(r, r);
    ctx.arc(r, r, r - 4, angle + i * slice, angle + (i + 1) * slice);
    // Evita que la primera y la última porción compartan color.
    ctx.fillStyle = COLORS[(i === items.length - 1 && i % COLORS.length === 0 ? 3 : i) % COLORS.length];
    ctx.fill();
    ctx.save();
    ctx.translate(r, r);
    ctx.rotate(angle + (i + 0.5) * slice);
    ctx.fillStyle = i % COLORS.length === 2 ? '#222' : '#fff';
    ctx.font = `600 ${Math.max(11, Math.min(30, 500 / items.length))}px system-ui, sans-serif`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.length > 18 ? `${item.slice(0, 17)}…` : item, r - 24, 0);
    ctx.restore();
  });
}

// Entero aleatorio sin sesgo entre 0 y n-1.
function random(n) {
  const buf = new Uint32Array(1), limit = 2 ** 32 - (2 ** 32 % n);
  do crypto.getRandomValues(buf); while (buf[0] >= limit);
  return buf[0] % n;
}

on('#wheel .spin', () => {
  const items = lines();
  if (items.length < 2) return (status.textContent = t('Escribe al menos dos opciones.'));
  winner = random(items.length);
  const slice = (Math.PI * 2) / items.length;
  // La flecha está arriba (-90°). Se detiene en un punto al azar de la porción ganadora.
  const target = -Math.PI / 2 - (winner + 0.15 + (random(700) / 1000)) * slice;
  const from = angle, turns = Math.PI * 2 * 6;
  const delta = turns + ((((target - from) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2));
  const time = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 4500;
  let start;
  spinning = true;
  spin.disabled = remove.disabled = text.disabled = true;
  status.textContent = '';
  requestAnimationFrame(function frame(now) {
    start ??= now;
    const p = Math.min(1, (now - start) / time);
    angle = from + delta * (1 - (1 - p) ** 4);
    draw();
    if (p < 1) return requestAnimationFrame(frame);
    spinning = false;
    spin.disabled = remove.disabled = text.disabled = false;
    status.textContent = t('Ganador: {name}', { name: items[winner] });
  });
}, 'click');
on('#wheel .drop-winner', () => {
  const items = lines();
  items.splice(winner, 1);
  text.value = items.join('\n');
  changed();
}, 'click');
function changed() {
  if (spinning) return;
  remove.disabled = true;
  status.textContent = '';
  save('ruleta', text.value);
  draw();
}
on('#wheel textarea', changed);
text.value = load('ruleta', text.value);
draw();
