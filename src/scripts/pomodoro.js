import { $, $$, on, load, save } from './ui.js';
import { t } from '../i18n/client.js';

const clock = $('#pomodoro .timer'), bar = $('#pomodoro progress'), toggle = $('#pomodoro .toggle'), status = $('#pomodoro .status'), count = $('#pomodoro .count-done');
const fields = $$('#pomodoro input');
const saved = load('pomodoro', {});
fields.forEach((f) => (f.value = saved[f.name] ?? f.value));

let mode = 'work', done = 0, left = 0, total = 0, end = 0, interval, audio;
const minutes = () => Math.min(180, Math.max(1, Number($(`#pomodoro input[name=${mode}]`).value) || 1));

function paint() {
  const s = Math.ceil(left / 1000);
  clock.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  bar.value = total ? 1 - left / total : 0;
  document.title = end ? `${clock.textContent} · Pomodoro` : title;
  toggle.textContent = t(end ? 'Pausar' : 'Empezar');
  count.textContent = t('Pomodoros completados: {n}', { n: done });
  $$('#pomodoro .mode').forEach((b) => b.classList.toggle('primary', b.dataset.mode === mode));
}
function stop() {
  clearInterval(interval);
  end = 0;
}
function set(next) {
  stop();
  mode = next;
  total = left = minutes() * 60000;
  status.textContent = '';
  paint();
}
function beep() {
  if (!audio) return;
  [0, 0.35, 0.7].forEach((delay) => {
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.frequency.value = 880;
    gain.gain.value = 0.15;
    osc.connect(gain).connect(audio.destination);
    osc.start(audio.currentTime + delay);
    osc.stop(audio.currentTime + delay + 0.2);
  });
}
// Tras cada cuarto bloque toca descanso largo.
function next(finished) {
  if (mode === 'work') {
    if (finished) done++;
    set(finished && done % 4 === 0 ? 'long' : 'short');
  } else set('work');
}
function tick() {
  left = Math.max(0, end - Date.now());
  if (left) return paint();
  beep();
  next(true);
  status.textContent = t('Se acabó el tiempo.');
}
const title = document.title;
on('#pomodoro .toggle', () => {
  if (end) stop();
  else {
    // El sonido solo se puede preparar tras una pulsación.
    audio ??= window.AudioContext ? new AudioContext() : null;
    end = Date.now() + left;
    interval = setInterval(tick, 250);
    status.textContent = '';
  }
  paint();
}, 'click');
on('#pomodoro .reset', () => set(mode), 'click');
on('#pomodoro .skip', () => next(false), 'click');
on('#pomodoro .mode', (e) => set(e.currentTarget.dataset.mode), 'click');
on('#pomodoro input', (e) => {
  save('pomodoro', Object.fromEntries(fields.map((f) => [f.name, f.value])));
  if (e.target.name === mode) set(mode);
});
set('work');
