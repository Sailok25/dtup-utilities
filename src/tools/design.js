import { T, F, num } from './define.js';

const X = 'diseno';
const color = (id, label, value) => F(id, 'color', label, value);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) => '#' + a.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const css = (slug, en, name, desc, info, fields, run) => T(slug, en, X, 'SwatchBook', name, desc, info, fields, run);

export default [
  css('generador-degradados', 'gradient-generator', ['Generador de Degradados', 'Gradient Generator'], ['Degradados CSS lineales, radiales y cónicos.', 'Linear, radial and conic CSS gradients.'], ['Copia la línea CSS y pégala en tu hoja de estilos.', 'Copy the CSS line into your stylesheet.'],
    [color('a', ['Color 1', 'Colour 1'], '#ff5257'), color('b', ['Color 2', 'Colour 2'], '#6d5dfc'), F('k', 'select', ['Tipo', 'Type'], 'linear', [['linear', ['Lineal', 'Linear']], ['radial', ['Radial', 'Radial']], ['conic', ['Cónico', 'Conic']]]), num('g', ['Ángulo', 'Angle'], 135)],
    (v) => { const x = v.k === 'linear' ? `linear-gradient(${v.g}deg, ${v.a}, ${v.b})` : v.k === 'radial' ? `radial-gradient(circle, ${v.a}, ${v.b})` : `conic-gradient(from ${v.g}deg, ${v.a}, ${v.b})`; return { preview: { background: x }, code: `background: ${x};` }; }),
  css('generador-sombras-css', 'box-shadow-generator', ['Generador de Sombras CSS', 'Box Shadow Generator'], ['Crea box-shadow visualmente.', 'Build box-shadow visually.'], ['Los valores son píxeles.', 'Values are in pixels.'],
    [num('x', ['Horizontal', 'Horizontal'], 0), num('y', ['Vertical', 'Vertical'], 10), num('b', ['Desenfoque', 'Blur'], 30), num('s', ['Extensión', 'Spread'], 0), color('c', ['Color', 'Colour'], '#000000'), num('o', ['Opacidad (%)', 'Opacity (%)'], 30)],
    (v) => { const x = `${v.x}px ${v.y}px ${v.b}px ${v.s}px rgb(${rgb(v.c).join(' ')} / ${v.o}%)`; return { preview: { boxShadow: x }, code: `box-shadow: ${x};` }; }),
  css('generador-border-radius', 'border-radius-generator', ['Generador de Border Radius', 'Border Radius Generator'], ['Redondea cada esquina.', 'Round each corner.'], ['Los valores son píxeles.', 'Values are in pixels.'],
    [num('a', ['Arriba izquierda', 'Top left'], 30), num('b', ['Arriba derecha', 'Top right'], 10), num('c', ['Abajo derecha', 'Bottom right'], 30), num('d', ['Abajo izquierda', 'Bottom left'], 10)],
    (v) => { const x = `${v.a}px ${v.b}px ${v.c}px ${v.d}px`; return { preview: { borderRadius: x, background: 'var(--accent)' }, code: `border-radius: ${x};` }; }),
  css('generador-glassmorphism', 'glassmorphism-generator', ['Generador de Glassmorphism', 'Glassmorphism Generator'], ['Efecto de cristal en CSS.', 'Frosted glass effect in CSS.'], ['El efecto se aprecia sobre un fondo con color o imagen.', 'The effect shows over a colourful background.'],
    [num('o', ['Opacidad (%)', 'Opacity (%)'], 20), num('b', ['Desenfoque', 'Blur'], 10)],
    (v) => ({ preview: { background: `rgb(255 255 255 / ${v.o}%)`, backdropFilter: `blur(${v.b}px)`, border: '1px solid rgb(255 255 255 / 30%)' }, backdrop: true, code: `background: rgb(255 255 255 / ${v.o}%);\nbackdrop-filter: blur(${v.b}px);\nborder: 1px solid rgb(255 255 255 / 30%);` })),
  css('contraste-wcag', 'contrast-checker', ['Comprobador de Contraste', 'Contrast Checker'], ['Contraste WCAG entre texto y fondo.', 'WCAG contrast between text and background.'], ['AA pide 4,5:1 en texto normal y 3:1 en texto grande; AAA, 7:1 y 4,5:1.', 'AA needs 4.5:1 for normal text and 3:1 for large; AAA 7:1 and 4.5:1.'],
    [color('a', ['Texto', 'Text'], '#222222'), color('b', ['Fondo', 'Background'], '#ffffff')], (v) => {
      const [x, y] = [lum(v.a), lum(v.b)].sort((a, b) => b - a), r = (x + 0.05) / (y + 0.05), ok = (n) => (r >= n ? '✓' : '✗');
      return { preview: { color: v.a, background: v.b }, sample: 'Aa 123', code: `${(Math.floor(r * 100) / 100).toFixed(2)}:1\nAA ≥4.5:1 ${ok(4.5)} · AA ≥18pt ${ok(3)}\nAAA ≥7:1 ${ok(7)} · AAA ≥18pt ${ok(4.5)}` };
    }),
  css('mezclador-de-colores', 'color-mixer', ['Escala de Colores', 'Colour Scale'], ['Tonos intermedios entre dos colores.', 'In-between shades of two colours.'], ['Interpola en RGB.', 'Interpolates in RGB.'],
    [color('a', ['Color 1', 'Colour 1'], '#ffffff'), color('b', ['Color 2', 'Colour 2'], '#d7262f'), num('n', ['Pasos', 'Steps'], 6)], (v) => {
      const n = Math.min(20, Math.max(2, Math.floor(v.n)));
      const list = Array.from({ length: n }, (_, i) => hex(rgb(v.a).map((c, k) => c + (rgb(v.b)[k] - c) * i / (n - 1))));
      return { preview: { background: `linear-gradient(90deg, ${list.map((c, i) => `${c} ${i / n * 100}% ${(i + 1) / n * 100}%`).join(', ')})` }, code: list.join('\n') };
    }),
  css('cmyk-rgb', 'cmyk-converter', ['Conversor CMYK y RGB', 'CMYK Converter'], ['De un color a sus valores CMYK.', 'Get CMYK values from a colour.'], ['Conversión matemática sin perfil de color: el resultado impreso puede variar.', 'Plain maths without a colour profile: print may differ.'],
    [color('a', ['Color', 'Colour'], '#3b82f6')], (v) => {
      const [r, g, b] = rgb(v.a).map((c) => c / 255), k = 1 - Math.max(r, g, b);
      const f = (c) => (k === 1 ? 0 : Math.round((1 - c - k) / (1 - k) * 100));
      return { preview: { background: v.a }, code: `CMYK(${f(r)}%, ${f(g)}%, ${f(b)}%, ${Math.round(k * 100)}%)\nRGB(${rgb(v.a).join(', ')})\n${v.a}` };
    }),
];
