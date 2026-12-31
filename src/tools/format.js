import { T, F, text } from './define.js';

const D = 'desarrollo';
const local = ['El código no sale de tu navegador.', 'Your code never leaves your browser.'];
const indent = F('n', 'select', ['Sangría', 'Indent'], '2', [['2', ['2 espacios', '2 spaces']], ['4', ['4 espacios', '4 spaces']]]);

// Prettier se descarga solo al usar la herramienta.
async function pretty(code, parser, n) {
  const [prettier, ...plugins] = await Promise.all([
    import('prettier/standalone'), import('prettier/plugins/html'), import('prettier/plugins/postcss'),
    import('prettier/plugins/babel'), import('prettier/plugins/estree'),
  ]);
  return prettier.format(code, { parser, plugins, tabWidth: Number(n) });
}
const formatter = (slug, en, name, desc, sample, run, extra = [], icon = 'Code') =>
  T(slug, en, D, icon, name, desc, local, [text(sample, ['Código', 'Code']), ...extra, indent], run);

export default [
  formatter('formatear-html', 'html-formatter', ['Formatear HTML', 'HTML Formatter'], ['Ordena y sangra tu HTML.', 'Tidy and indent your HTML.'],
    '<main><h1>Hola</h1><ul><li>Uno</li><li>Dos</li></ul></main>', (v) => pretty(v.a, 'html', v.n)),
  formatter('formatear-css', 'css-formatter', ['Formatear CSS', 'CSS Formatter'], ['Ordena y sangra tu CSS.', 'Tidy and indent your CSS.'],
    'body{margin:0;color:#222}.card{padding:1rem;border-radius:8px}', (v) => pretty(v.a, 'css', v.n)),
  formatter('formatear-javascript', 'javascript-formatter', ['Formatear JavaScript', 'JavaScript Formatter'], ['Ordena y sangra tu código JavaScript.', 'Tidy and indent your JavaScript.'],
    'const sum=(a,b)=>{return a+b};console.log(sum(1,2))', (v) => pretty(v.a, 'babel', v.n)),
  formatter('formatear-sql', 'sql-formatter', ['Formatear SQL', 'SQL Formatter'], ['Ordena tus consultas SQL.', 'Tidy up your SQL queries.'],
    "select id, name from users where active=1 and country='ES' order by name limit 10",
    async (v) => (await import('sql-formatter')).format(v.a, { language: v.d, tabWidth: Number(v.n), keywordCase: 'upper' }),
    [F('d', 'select', ['Dialecto', 'Dialect'], 'sql', [['sql', ['Estándar', 'Standard']], ['mysql', ['MySQL', 'MySQL']], ['postgresql', ['PostgreSQL', 'PostgreSQL']], ['sqlite', ['SQLite', 'SQLite']], ['transactsql', ['SQL Server', 'SQL Server']]])], 'Database'),
  T('probador-regex', 'regex-tester', D, 'Regex', ['Probador de Expresiones Regulares', 'Regex Tester'], ['Comprueba qué encuentra tu expresión regular.', 'See what your regular expression matches.'],
    ['Usa la sintaxis de JavaScript. Una expresión muy compleja puede bloquear la pestaña.', 'Uses JavaScript syntax. A very complex pattern can freeze the tab.'],
    [F('p', 'text', ['Expresión (sin barras)', 'Pattern (no slashes)'], '(\\w+)@(\\w+)\\.com'), F('f', 'text', ['Opciones (g, i, m, s, u)', 'Flags (g, i, m, s, u)'], 'gi'),
      text('ana@ejemplo.com, luis@prueba.com y nadie@correo.org', ['Texto', 'Text'])],
    (v, lang) => {
      const re = new RegExp(v.p, v.f);
      const found = [];
      for (const m of re.global ? v.a.matchAll(re) : [v.a.match(re)].filter(Boolean)) {
        const groups = m.slice(1).map((g, i) => `\n    ${lang === 'en' ? 'Group' : 'Grupo'} ${i + 1}: ${g ?? ''}`).join('');
        found.push(`${found.length + 1}. "${m[0]}" (${lang === 'en' ? 'position' : 'posición'} ${m.index})${groups}`);
        if (found.length === 500) break;
      }
      return found.length ? found.join('\n') : lang === 'en' ? 'No matches.' : 'Sin coincidencias.';
    }),
];
