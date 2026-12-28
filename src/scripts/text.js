// Funciones de texto (sin tocar la página).
const MORSE = { a:'.-',b:'-...',c:'-.-.',d:'-..',e:'.',f:'..-.',g:'--.',h:'....',i:'..',j:'.---',k:'-.-',l:'.-..',m:'--',n:'-.','ñ':'--.--',o:'---',p:'.--.',q:'--.-',r:'.-.',s:'...',t:'-',u:'..-',v:'...-',w:'.--',x:'-..-',y:'-.--',z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.','.':'.-.-.-',',':'--..--','?':'..--..','!':'-.-.--' };
const plain = (s) => s.toLowerCase().replace(/[áéíóúü]/g, (c) => c.normalize('NFD')[0]);
export const toMorse = (s) => plain(s).trim().split(/\s+/)
  .map((w) => [...w].map((c) => MORSE[c]).filter(Boolean).join(' ')).join(' / ');
export function fromMorse(s) {
  const rev = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
  return s.trim().split(/\s*\/\s*/).map((w) => w.split(/\s+/).map((c) => rev[c] ?? '?').join('')).join(' ');
}

export const toBase = (s, base) => [...new TextEncoder().encode(s)]
  .map((b) => b.toString(base).padStart({ 2: 8, 10: 1, 16: 2 }[base], '0')).join(' ');
export function fromBase(s, base) {
  const digits = { 2: /^[01]{1,8}$/, 10: /^\d{1,3}$/, 16: /^[\da-f]{1,2}$/i }[base];
  const bytes = s.trim().split(/\s+/).map((p) => {
    const n = parseInt(p, base);
    if (!digits.test(p) || n > 255) throw new Error('Código no válido');
    return n;
  });
  return new TextDecoder().decode(new Uint8Array(bytes));
}

export const caesar = (s, shift) => s.replace(/[a-z]/gi, (c) => {
  const a = c <= 'Z' ? 65 : 97;
  return String.fromCharCode(((c.charCodeAt(0) - a + shift) % 26 + 26) % 26 + a);
});
export const atbash = (s) => s.replace(/[a-z]/gi, (c) =>
  String.fromCharCode((c <= 'Z' ? 155 : 219) - c.charCodeAt(0)));

export const toP = (s) => s.replace(/[aeiouáéíóúü]/gi, (v) => `${v}p${v.normalize('NFD')[0]}`);
export const fromP = (s) => s.replace(/([aeiouáéíóúü])p([aeiou])/gi,
  (all, a, b) => (a.normalize('NFD')[0].toLowerCase() === b.toLowerCase() ? a : all));

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
const DOTS = '⠁⠃⠉⠙⠑⠋⠛⠓⠊⠚⠅⠇⠍⠝⠕⠏⠟⠗⠎⠞⠥⠧⠺⠭⠽⠵';
const EXTRA = { 'ñ':'⠻','á':'⠷','é':'⠮','í':'⠌','ó':'⠬','ú':'⠾','ü':'⠳',',':'⠂','.':'⠄',';':'⠆',':':'⠒','?':'⠢','¿':'⠢','!':'⠖','¡':'⠖','-':'⠤',' ':' ','\n':'\n' };
export function toBraille(s) {
  let number = false;
  return [...s].map((c) => {
    if (/\d/.test(c)) {
      const sign = number ? '' : '⠼';
      number = true;
      return sign + DOTS[(Number(c) + 9) % 10];
    }
    number = false;
    const low = c.toLowerCase();
    const cell = DOTS[LETTERS.indexOf(low)] ?? EXTRA[low] ?? c;
    return (c !== low ? '⠨' : '') + cell;
  }).join('');
}

const words = (s) => s.replace(/([\p{Ll}\d])(\p{Lu})/gu, '$1 $2').match(/[\p{L}\d]+/gu) ?? [];
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
export const formats = (s) => [
  ['MAYÚSCULAS', s.toUpperCase()],
  ['minúsculas', s.toLowerCase()],
  ['Capitalizar Palabras', s.replace(/\p{L}+/gu, cap)],
  ['camelCase', words(s).map((w, i) => (i ? cap(w) : w.toLowerCase())).join('')],
  ['PascalCase', words(s).map(cap).join('')],
  ['snake_case', words(s).join('_').toLowerCase()],
  ['kebab-case', words(s).join('-').toLowerCase()],
  ['aLtErNaR', [...s].map((c, i) => (i % 2 ? c.toUpperCase() : c.toLowerCase())).join('')],
];

// Alfabetos Unicode: [mayúscula A, minúscula a]
const map = (s, upper, lower, holes = {}) => s.replace(/[a-z]/gi, (c) => holes[c]
  ?? String.fromCodePoint(c <= 'Z' ? upper + c.charCodeAt(0) - 65 : lower + c.charCodeAt(0) - 97));
const FLIP = Object.fromEntries([...'abcdefghijklmnopqrstuvwxyz.,?!'].map((c, i) => [c, [...'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz˙\'¿¡'][i]]));
const combine = (s, mark) => [...s].map((c) => c + mark).join('');
export const styles = (s) => [
  ['Negrita', map(s, 0x1d400, 0x1d41a)],
  ['Cursiva', map(s, 0x1d434, 0x1d44e, { h: 'ℎ' })],
  ['Negrita cursiva', map(s, 0x1d468, 0x1d482)],
  ['Subrayado', combine(s, '\u0332')],
  ['Tachado', combine(s, '\u0336')],
  ['Caligráfica', map(s, 0x1d4d0, 0x1d4ea)],
  ['Gótica', map(s, 0x1d56c, 0x1d586)],
  ['Monoespaciada', map(s, 0x1d670, 0x1d68a)],
  ['Burbujas', map(s, 0x24b6, 0x24d0)],
  ['Ancha', s.replace(/[!-~]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xfee0))],
  ['Glitch', [...s].map((c) => c + Array.from({ length: 3 }, () => String.fromCharCode(0x300 + Math.floor(Math.random() * 60))).join('')).join('')],
  ['Invertido', [...s].reverse().join('')],
  ['Boca abajo', [...s.toLowerCase()].reverse().map((c) => FLIP[c] ?? c).join('')],
];

// Diferencias palabra a palabra (subsecuencia común más larga).
export function diff(a, b) {
  const x = a.split(/\s+/).filter(Boolean), y = b.split(/\s+/).filter(Boolean);
  if (x.length * y.length > 4e6) return null;
  const L = Array.from({ length: x.length + 1 }, () => new Uint16Array(y.length + 1));
  for (let i = x.length - 1; i >= 0; i--)
    for (let j = y.length - 1; j >= 0; j--)
      L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  let i = 0, j = 0;
  while (i < x.length || j < y.length) {
    if (i < x.length && x[i] === y[j]) { out.push(['same', x[i]]); i++; j++; }
    else if (j >= y.length || (i < x.length && L[i + 1][j] >= L[i][j + 1])) out.push(['del', x[i++]]);
    else out.push(['ins', y[j++]]);
  }
  return out;
}
