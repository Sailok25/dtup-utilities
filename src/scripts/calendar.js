import { t, locale } from '../i18n/client.js';
export const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

// Huecos iniciales (semana de lunes a domingo) y días del mes.
export function monthCells(year, month) {
  const blank = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  return [...Array(blank).fill(null), ...Array.from({ length: days }, (_, i) => ({ day: i + 1, iso: iso(year, month, i + 1) }))];
}

export const yearDays = (year) => MONTHS.flatMap((_, m) => monthCells(year, m).filter(Boolean)
  .map((d) => ({ ...d, weekday: new Date(year, m, d.day).toLocaleDateString(locale, { weekday: 'long' }) })));

// Imagen del año con las anotaciones debajo (para JPG y PDF).
export function drawCalendar(year, marks) {
  const notes = Object.entries(marks).filter(([k]) => k.startsWith(`${year}-`)).sort();
  const canvas = Object.assign(document.createElement('canvas'), { width: 1200, height: 1160 + notes.length * 24 });
  const c = canvas.getContext('2d');
  c.fillStyle = '#fff';
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.fillStyle = '#111';
  c.font = 'bold 40px sans-serif';
  c.fillText(String(year), 40, 60);
  MONTHS.forEach((name, m) => {
    const x = 40 + (m % 3) * 390, y = 120 + Math.floor(m / 3) * 250;
    c.fillStyle = '#111';
    c.font = 'bold 22px sans-serif';
    c.fillText(t(name), x, y);
    c.font = '16px sans-serif';
    [...t('LMXJVSD')].forEach((d, i) => c.fillText(d, x + i * 48, y + 30));
    monthCells(year, m).forEach((day, i) => {
      if (!day) return;
      const dx = x + (i % 7) * 48, dy = y + 60 + Math.floor(i / 7) * 28;
      if (day.iso in marks) { c.fillStyle = '#ff5257'; c.fillRect(dx - 6, dy - 18, 34, 24); }
      c.fillStyle = '#111';
      c.fillText(day.day, dx, dy);
    });
  });
  c.font = '18px sans-serif';
  notes.forEach(([date, note], i) => c.fillText(`${date}  ${note}`, 40, 1140 + i * 24));
  return canvas;
}
