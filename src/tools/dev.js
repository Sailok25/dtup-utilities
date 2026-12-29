import { load as yamlLoad, dump as yamlDump } from 'js-yaml';
import { T, F, text, num } from './define.js';

const D = 'desarrollo';
const local = ['Todo se procesa en tu navegador.', 'Everything is processed in your browser.'];
const b64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const unb64 = (s) => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(s.trim()), (c) => c.charCodeAt(0)));
const mode = (a, b) => F('m', 'select', ['Modo', 'Mode'], '0', [['0', a], ['1', b]]);
const codec = (slug, en, name, desc, info, sample, encode, decode) => T(slug, en, D, 'Binary', name, desc, info,
  [text(sample), mode(['Codificar', 'Encode'], ['Decodificar', 'Decode'])], (v) => (v.m === '0' ? encode(v.a) : decode(v.a)));
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
const SAMPLE = '{"nombre":"DTUP","activo":true,"items":[1,2,3]}';
const uuid = () => crypto.randomUUID();

// CSV con comillas según RFC 4180.
export function parseCSV(s, sep = ',') {
  const rows = [[]];
  let cell = '', quoted = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (s[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && !cell) quoted = true;
    else if (c === sep) { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  if (quoted) throw new Error();
  rows.at(-1).push(cell);
  return rows.filter((r) => r.length > 1 || r[0] !== '');
}
export const toCSV = (rows, sep = ',') => rows.map((r) => r.map((c) => {
  const s = c === null || c === undefined ? '' : typeof c === 'object' ? JSON.stringify(c) : String(c);
  return s.includes(sep) || /["\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}).join(sep)).join('\n');
const CSV = 'nombre,edad\nAna,30\nLuis,25';
const sep = F('s', 'select', ['Separador', 'Separator'], ',', [[',', ['Coma', 'Comma']], [';', ['Punto y coma', 'Semicolon']], ['\t', ['Tabulador', 'Tab']]]);

export default [
  T('formateador-json', 'json-formatter', D, 'Braces', ['Formateador JSON', 'JSON Formatter'], ['Ordena y valida JSON.', 'Format and validate JSON.'], ['Si el JSON no es válido verás un aviso. Los números muy grandes pueden perder precisión.', 'Invalid JSON shows a warning. Very large numbers may lose precision.'],
    [text(SAMPLE, ['JSON', 'JSON'])], (v) => JSON.stringify(JSON.parse(v.a), null, 2)),
  T('minificador-json', 'json-minifier', D, 'Braces', ['Minificador JSON', 'JSON Minifier'], ['Reduce el tamaño de un JSON.', 'Shrink a JSON document.'], ['Elimina espacios y saltos de línea sin cambiar los datos.', 'Removes spaces and line breaks without changing the data.'],
    [text(SAMPLE, ['JSON', 'JSON'])], (v) => JSON.stringify(JSON.parse(v.a))),
  T('escapar-json', 'json-escape', D, 'Braces', ['Escapar JSON', 'JSON Escape'], ['Escapa o desescapa cadenas JSON.', 'Escape or unescape JSON strings.'], local,
    [text('Hola "mundo"'), mode(['Escapar', 'Escape'], ['Desescapar', 'Unescape'])], (v) => (v.m === '0' ? JSON.stringify(v.a).slice(1, -1) : JSON.parse(`"${v.a}"`))),
  codec('base64', 'base64', ['Base64', 'Base64'], ['Codifica y decodifica Base64.', 'Encode and decode Base64.'], ['Base64 no cifra: cualquiera puede decodificarlo. Aquí se usa UTF-8.', 'Base64 is not encryption: anyone can decode it. UTF-8 is used here.'], 'Hola mundo', b64, unb64),
  codec('codificar-url', 'url-encoder', ['Codificador de URL', 'URL Encoder'], ['Codifica y decodifica texto para URL.', 'Encode and decode URL text.'], ['Sirve para parámetros de una dirección, no para la URL completa.', 'Meant for URL parameters, not a whole address.'], 'hola mundo & más', encodeURIComponent, decodeURIComponent),
  codec('entidades-html', 'html-entities', ['Entidades HTML', 'HTML Entities'], ['Convierte caracteres a entidades HTML y al revés.', 'Convert characters to HTML entities and back.'], ['Decodifica entidades numéricas y las más comunes.', 'Decodes numeric and the most common named entities.'], '<p class="x">Hola & adiós</p>',
    (s) => s.replace(/[&<>"']/g, (c) => entities[c]),
    (s) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, k) => (k[0] === '#' ? String.fromCodePoint(Number(k[1].toLowerCase() === 'x' ? '0' + k.slice(1) : k.slice(1))) : named[k] ?? all))),
  T('generador-uuid', 'uuid-generator', D, 'Shuffle', ['Generador de UUID', 'UUID Generator'], ['UUID versión 4 aleatorios.', 'Random version 4 UUIDs.'], ['Se generan con el generador criptográfico del navegador.', 'Generated with the browser cryptographic generator.'],
    [num('n', ['Cantidad', 'Amount'], 5)], (v) => Array.from({ length: Math.min(500, Math.max(1, Math.floor(v.n))) }, uuid).join('\n')),
  T('decodificador-jwt', 'jwt-decoder', D, 'KeyRound', ['Decodificador JWT', 'JWT Decoder'], ['Lee la cabecera y los datos de un JWT.', 'Read the header and payload of a JWT.'], ['Solo decodifica: no comprueba la firma, así que no demuestra que el token sea auténtico.', 'It only decodes: the signature is not verified, so it does not prove the token is genuine.'],
    [text('eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMifQ.firma', ['Token', 'Token'])], (v) => {
      const parts = v.a.trim().split('.');
      if (parts.length !== 3) throw new Error();
      return parts.slice(0, 2).map((p) => JSON.stringify(JSON.parse(unb64(p.replace(/-/g, '+').replace(/_/g, '/'))), null, 2)).join('\n\n');
    }),
  T('generador-hmac', 'hmac-generator', D, 'Fingerprint', ['Generador HMAC', 'HMAC Generator'], ['Firma un mensaje con una clave secreta.', 'Sign a message with a secret key.'], local,
    [text('mensaje', ['Mensaje', 'Message']), F('k', 'text', ['Clave', 'Key'], 'clave'), F('h', 'select', ['Algoritmo', 'Algorithm'], 'SHA-256', [['SHA-1'], ['SHA-256'], ['SHA-512']])],
    async (v) => {
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey('raw', enc.encode(v.k), { name: 'HMAC', hash: v.h }, false, ['sign']);
      return [...new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(v.a)))].map((b) => b.toString(16).padStart(2, '0')).join('');
    }),
  T('csv-a-json', 'csv-to-json', D, 'Braces', ['CSV a JSON', 'CSV to JSON'], ['Convierte una tabla CSV en JSON.', 'Turn CSV data into JSON.'], ['La primera fila se usa como nombres de campo. Los valores quedan como texto.', 'The first row gives the field names. Values stay as text.'],
    [text(CSV, ['CSV', 'CSV']), sep], (v) => {
      const [head, ...rows] = parseCSV(v.a, v.s);
      return JSON.stringify(rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? '']))), null, 2);
    }),
  T('json-a-csv', 'json-to-csv', D, 'Braces', ['JSON a CSV', 'JSON to CSV'], ['Convierte una lista JSON en CSV.', 'Turn a JSON list into CSV.'], ['Necesita una lista de objetos. Si abres el CSV en una hoja de cálculo, revisa celdas que empiecen por =.', 'It needs a list of objects. In a spreadsheet, check cells starting with =.'],
    [text('[{"nombre":"Ana","edad":30},{"nombre":"Luis","edad":25}]', ['JSON', 'JSON']), sep], (v) => {
      const list = JSON.parse(v.a);
      if (!Array.isArray(list) || !list.every((x) => x && typeof x === 'object')) throw new Error();
      const head = [...new Set(list.flatMap(Object.keys))];
      return toCSV([head, ...list.map((o) => head.map((h) => o[h]))], v.s);
    }),
  T('csv-a-tsv', 'csv-to-tsv', D, 'ArrowLeftRight', ['CSV a TSV', 'CSV to TSV'], ['Cambia comas por tabuladores y al revés.', 'Switch between comma and tab separated.'], local,
    [text(CSV, ['Datos', 'Data']), mode(['CSV → TSV', 'CSV → TSV'], ['TSV → CSV', 'TSV → CSV'])], (v) => (v.m === '0' ? toCSV(parseCSV(v.a), '\t') : toCSV(parseCSV(v.a, '\t')))),
  T('transponer-csv', 'transpose-csv', D, 'ArrowLeftRight', ['Transponer Tabla', 'Transpose Table'], ['Convierte filas en columnas.', 'Turn rows into columns.'], local,
    [text(CSV, ['CSV', 'CSV']), sep], (v) => {
      const rows = parseCSV(v.a, v.s);
      const width = Math.max(...rows.map((r) => r.length));
      return toCSV(Array.from({ length: width }, (_, i) => rows.map((r) => r[i] ?? '')), v.s);
    }),
  T('csv-a-tabla-markdown', 'csv-to-markdown-table', D, 'Text', ['CSV a Tabla Markdown', 'CSV to Markdown Table'], ['Crea tablas Markdown desde CSV.', 'Create Markdown tables from CSV.'], ['La primera fila será el encabezado.', 'The first row becomes the header.'],
    [text(CSV, ['CSV', 'CSV']), sep], (v) => {
      const [head, ...rows] = parseCSV(v.a, v.s);
      const line = (r) => `| ${head.map((_, i) => (r[i] ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ')).join(' | ')} |`;
      return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n');
    }),
  T('json-a-yaml', 'json-to-yaml', D, 'Braces', ['JSON a YAML', 'JSON to YAML'], ['Convierte JSON en YAML.', 'Convert JSON to YAML.'], local,
    [text(SAMPLE, ['JSON', 'JSON'])], (v) => yamlDump(JSON.parse(v.a))),
  T('yaml-a-json', 'yaml-to-json', D, 'Braces', ['YAML a JSON', 'YAML to JSON'], ['Convierte YAML en JSON.', 'Convert YAML to JSON.'], ['Admite un único documento YAML.', 'Accepts a single YAML document.'],
    [text('nombre: DTUP\nitems:\n  - 1\n  - 2', ['YAML', 'YAML'])], (v) => JSON.stringify(yamlLoad(v.a), null, 2)),
];
