import { T, F, text, num } from './define.js';

const X = 'texto';
const local = ['El texto no sale de tu navegador.', 'Your text never leaves your browser.'];
const lines = (s) => s.split(/\r?\n/);
const words = (s) => s.match(/[\p{L}\p{N}'’-]+/gu) ?? [];
const simple = (slug, en, name, desc, sample, fn, info = local) => T(slug, en, X, 'Type', name, desc, info, [text(sample)], (v) => fn(v.a));
const LIST = 'pera\nmanzana\nuva\nmanzana';

export default [
  simple('invertir-texto', 'reverse-text', ['Invertir Texto', 'Reverse Text'], ['Escribe el texto al revés.', 'Write text backwards.'], 'Hola mundo', (s) => [...s].reverse().join('')),
  simple('invertir-palabras', 'reverse-words', ['Invertir Palabras', 'Reverse Words'], ['Cambia el orden de las palabras.', 'Reverse the order of words.'], 'uno dos tres', (s) => s.split(/\s+/).filter(Boolean).reverse().join(' ')),
  simple('eliminar-espacios', 'remove-extra-spaces', ['Eliminar Espacios', 'Remove Extra Spaces'], ['Quita espacios sobrantes.', 'Strip extra spaces.'], '  Hola    mundo  ', (s) => lines(s).map((l) => l.replace(/\s+/g, ' ').trim()).join('\n')),
  simple('eliminar-saltos-de-linea', 'remove-line-breaks', ['Eliminar Saltos de Línea', 'Remove Line Breaks'], ['Une varias líneas en una.', 'Join several lines into one.'], 'Hola\nmundo', (s) => lines(s).map((l) => l.trim()).filter(Boolean).join(' ')),
  simple('eliminar-duplicados', 'remove-duplicate-lines', ['Eliminar Líneas Duplicadas', 'Remove Duplicate Lines'], ['Deja cada línea una sola vez.', 'Keep each line only once.'], LIST, (s) => [...new Set(lines(s))].join('\n')),
  T('ordenar-lineas', 'sort-lines', X, 'ListOrdered', ['Ordenar Líneas', 'Sort Lines'], ['Ordena líneas alfabéticamente.', 'Sort lines alphabetically.'], local,
    [text(LIST), F('o', 'select', ['Orden', 'Order'], 'a', [['a', ['A → Z', 'A → Z']], ['z', ['Z → A', 'Z → A']]])],
    (v) => { const r = lines(v.a).sort((a, b) => a.localeCompare(b, 'es', { numeric: true })); return (v.o === 'z' ? r.reverse() : r).join('\n'); }),
  T('buscar-y-reemplazar', 'find-and-replace', X, 'Search', ['Buscar y Reemplazar', 'Find and Replace'], ['Sustituye texto en bloque.', 'Replace text in bulk.'], ['Busca el texto tal cual, distinguiendo mayúsculas.', 'Plain, case-sensitive search.'],
    [text('uno dos uno'), F('f', 'text', ['Buscar', 'Find'], 'uno'), F('r', 'text', ['Reemplazar por', 'Replace with'], '1')], (v) => (v.f ? v.a.split(v.f).join(v.r) : v.a)),
  T('repetir-texto', 'repeat-text', X, 'Type', ['Repetir Texto', 'Repeat Text'], ['Repite un texto varias veces.', 'Repeat text many times.'], ['Hasta 1000 repeticiones.', 'Up to 1000 repetitions.'],
    [text('Hola'), num('n', ['Veces', 'Times'], 5)], (v) => Array(Math.min(1000, Math.max(0, Math.floor(v.n)))).fill(v.a).join('\n')),
  T('prefijos-y-sufijos', 'prefix-suffix', X, 'Type', ['Añadir Prefijos y Sufijos', 'Add Prefix and Suffix'], ['Añade texto a cada línea.', 'Add text to every line.'], local,
    [text(LIST), F('p', 'text', ['Prefijo', 'Prefix'], '- '), F('s', 'text', ['Sufijo', 'Suffix'], '')], (v) => lines(v.a).map((l) => v.p + l + v.s).join('\n')),
  T('tiempo-de-lectura', 'reading-time', X, 'Timer', ['Tiempo de Lectura', 'Reading Time'], ['Calcula cuánto se tarda en leer.', 'Estimate how long it takes to read.'], ['Es una estimación según las palabras por minuto que indiques.', 'An estimate based on your words per minute.'],
    [text('Pega aquí tu artículo para saber cuánto se tarda en leerlo.'), num('w', ['Palabras por minuto', 'Words per minute'], 220)],
    (v) => { if (!(v.w > 0)) throw new Error(); const n = words(v.a).length, s = Math.ceil(n / v.w * 60); return [[['Palabras', 'Words'], n], [['Tiempo', 'Time'], `${Math.floor(s / 60)} min ${s % 60} s`]]; }),
  simple('palabras-repetidas', 'word-frequency', ['Palabras Repetidas', 'Word Frequency'], ['Cuenta las palabras que más se repiten.', 'Count the most repeated words.'], 'el gato y el perro y el pez',
    (s) => { const m = new Map(); words(s.toLowerCase()).forEach((w) => m.set(w, (m.get(w) ?? 0) + 1)); return [...m].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([w, n]) => `${w}: ${n}`).join('\n'); }),
  simple('codigo-nato', 'nato-alphabet', ['Alfabeto NATO', 'NATO Alphabet'], ['Deletrea con Alfa, Bravo, Charlie.', 'Spell with Alfa, Bravo, Charlie.'], 'dtup', (s) => {
    const N = 'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');
    return [...s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()].map((c) => N[c.charCodeAt(0) - 97] ?? c).join(' ');
  }, ['Las tildes se ignoran; los números se dejan igual.', 'Accents are ignored; digits are kept.']),
  T('numeros-romanos', 'roman-numerals', X, 'ListOrdered', ['Números Romanos', 'Roman Numerals'], ['Convierte entre números y romanos.', 'Convert numbers to Roman numerals and back.'], ['Admite del 1 al 3999.', 'Supports 1 to 3999.'],
    [F('a', 'text', ['Número o romano', 'Number or numeral'], '2026')], (v) => {
      const R = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
      const toR = (n) => R.reduce((o, [val, s]) => { while (n >= val) { o += s; n -= val; } return o; }, '');
      const x = v.a.trim().toUpperCase();
      if (/^\d+$/.test(x)) { if (x < 1 || x > 3999) throw new Error(); return toR(Number(x)); }
      let rest = x, n = 0;
      for (const [val, s] of R) while (rest.startsWith(s)) { n += val; rest = rest.slice(s.length); }
      if (rest || !x || toR(n) !== x) throw new Error();
      return String(n);
    }),
];
