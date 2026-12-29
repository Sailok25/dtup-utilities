import { T, F, num, fmt } from './define.js';

const C = 'calculadoras', M = 'finanzas';
const P = Math.PI;
const calc = (slug, en, category, icon, name, desc, info, fields, out) => T(slug, en, category, icon, name, desc, info,
  fields.map(([id, es, english, value]) => num(id, [es, english], value)),
  (v, lang) => { if (Object.values(v).some((x) => !Number.isFinite(x))) throw new Error(); return out(v).map(([es, english, n]) => [[es, english], typeof n === 'number' ? fmt(category === M ? Math.round(n * 100) / 100 : n, lang) : n]); });
const positive = (...n) => { if (n.some((x) => !(x > 0))) throw new Error(); };
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const list = (s) => { const a = s.split(/[\s;]+/).filter(Boolean).map((x) => Number(x.replace(',', '.'))); if (!a.length || a.some(Number.isNaN)) throw new Error(); return a; };
const ints = (...n) => { if (n.some((x) => !Number.isSafeInteger(x) || x === 0)) throw new Error(); };

const unit = (slug, en, name, units) => T(slug, en, C, 'Ruler', name, [`Convierte unidades de ${name[0].replace('Conversor de ', '').toLowerCase()}.`, `${name[1].replace(' Converter', '')} unit conversion.`],
  ['El resultado se muestra en todas las unidades a la vez.', 'The result is shown in every unit at once.'],
  [num('a', ['Valor', 'Value'], 1), F('u', 'select', ['Unidad', 'Unit'], Object.keys(units)[0], Object.keys(units).map((u) => [u]))],
  (v, lang) => Object.entries(units).map(([u, f]) => [u, fmt(v.a * units[v.u] / f, lang)]));

export default [
  unit('conversor-presion', 'pressure-converter', ['Conversor de presión', 'Pressure Converter'], { bar: 100000, Pa: 1, kPa: 1000, atm: 101325, psi: 6894.757293168, mmHg: 133.322387415 }),
  unit('conversor-energia', 'energy-converter', ['Conversor de energía', 'Energy Converter'], { kJ: 1000, J: 1, kcal: 4184, cal: 4.184, Wh: 3600, kWh: 3600000 }),
  unit('conversor-potencia', 'power-converter', ['Conversor de potencia', 'Power Converter'], { kW: 1000, W: 1, MW: 1000000, CV: 735.49875, hp: 745.6998715823 }),
  unit('conversor-datos', 'data-storage-converter', ['Conversor de almacenamiento', 'Storage Converter'], { GB: 1e9, B: 1, KB: 1e3, MB: 1e6, TB: 1e12, KiB: 1024, MiB: 1048576, GiB: 1073741824 }),
  unit('conversor-frecuencia', 'frequency-converter', ['Conversor de frecuencia', 'Frequency Converter'], { MHz: 1e6, Hz: 1, kHz: 1e3, GHz: 1e9, rpm: 1 / 60 }),
  unit('conversor-tiempo', 'time-unit-converter', ['Conversor de tiempo', 'Time Converter'], { h: 3600, s: 1, ms: 0.001, min: 60, d: 86400, sem: 604800 }),
  unit('conversor-angulos', 'angle-converter', ['Conversor de ángulos', 'Angle Converter'], { '°': P / 180, rad: 1, grad: P / 200, vuelta: 2 * P }),

  calc('regla-de-tres', 'rule-of-three', C, 'Calculator', ['Regla de Tres', 'Rule of Three'], ['Resuelve proporciones.', 'Solve proportions.'], ['Si A es a B, C es a X. Directa: X = B·C/A. Inversa: X = A·B/C.', 'If A gives B, C gives X. Direct: X = B·C/A. Inverse: X = A·B/C.'],
    [['a', 'A', 'A', 2], ['b', 'B', 'B', 10], ['c', 'C', 'C', 5]], ({ a, b, c }) => [['X (directa)', 'X (direct)', b * c / a], ['X (inversa)', 'X (inverse)', a * b / c]]),
  T('media-mediana-moda', 'mean-median-mode', C, 'Calculator', ['Media, Mediana y Moda', 'Mean, Median and Mode'], ['Estadística básica de una lista.', 'Basic statistics for a list.'], ['Separa los números con espacios o punto y coma.', 'Separate numbers with spaces or semicolons.'],
    [F('a', 'text', ['Números', 'Numbers'], '4 8 8 5 10')], (v, lang) => {
      const a = list(v.a).sort((x, y) => x - y), n = a.length, count = new Map();
      a.forEach((x) => count.set(x, (count.get(x) ?? 0) + 1));
      const max = Math.max(...count.values()), sum = a.reduce((x, y) => x + y, 0);
      return [[['Media', 'Mean'], fmt(sum / n, lang)], [['Mediana', 'Median'], fmt((a[(n - 1) >> 1] + a[n >> 1]) / 2, lang)],
        [['Moda', 'Mode'], max > 1 ? [...count].filter((e) => e[1] === max).map((e) => fmt(e[0], lang)).join(' ; ') : '—'], [['Suma', 'Sum'], fmt(sum, lang)]];
    }),
  calc('mcm-y-mcd', 'gcd-lcm', C, 'Calculator', ['MCM y MCD', 'GCD and LCM'], ['Máximo común divisor y mínimo común múltiplo.', 'Greatest common divisor and least common multiple.'], ['Usa números enteros distintos de cero.', 'Use non-zero whole numbers.'],
    [['a', 'Número A', 'Number A', 12], ['b', 'Número B', 'Number B', 18]], ({ a, b }) => { ints(a, b); return [['MCD', 'GCD', gcd(a, b)], ['MCM', 'LCM', Math.abs(a / gcd(a, b) * b)]]; }),
  calc('calculadora-fracciones', 'fraction-calculator', C, 'Percent', ['Calculadora de Fracciones', 'Fraction Calculator'], ['Opera con dos fracciones.', 'Work with two fractions.'], ['Los resultados se simplifican.', 'Results are simplified.'],
    [['a', 'Numerador 1', 'Numerator 1', 1], ['b', 'Denominador 1', 'Denominator 1', 2], ['c', 'Numerador 2', 'Numerator 2', 1], ['d', 'Denominador 2', 'Denominator 2', 3]],
    ({ a, b, c, d }) => {
      ints(b, d);
      const f = (n, m) => { if (!m) return '—'; const g = gcd(n, m) * Math.sign(m); return `${n / g}/${m / g}`; };
      return [['Suma', 'Sum', f(a * d + c * b, b * d)], ['Resta', 'Difference', f(a * d - c * b, b * d)], ['Multiplicación', 'Product', f(a * c, b * d)], ['División', 'Quotient', f(a * d, b * c)]];
    }),
  calc('numeros-primos', 'prime-checker', C, 'Calculator', ['Números Primos', 'Prime Numbers'], ['Comprueba si un número es primo.', 'Check whether a number is prime.'], ['Admite hasta un billón (10¹²).', 'Supports up to 10¹².'],
    [['n', 'Número', 'Number', 97]], ({ n }) => {
      if (!Number.isInteger(n) || n < 2 || n > 1e12) throw new Error();
      let d = 2; while (d * d <= n && n % d) d++;
      const prime = d * d > n;
      let next = n + 1; const is = (x) => { for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; };
      while (!is(next)) next++;
      return [['Primo', 'Prime', prime ? '✓' : `✗ (÷ ${d})`], ['Siguiente primo', 'Next prime', next]];
    }),
  calc('potencias-y-raices', 'powers-and-roots', C, 'Calculator', ['Potencias y Raíces', 'Powers and Roots'], ['Eleva a una potencia o calcula raíces.', 'Raise to a power or take roots.'], ['La raíz n-ésima equivale a elevar a 1/n.', 'The nth root equals the power 1/n.'],
    [['a', 'Base', 'Base', 16], ['n', 'Exponente / índice', 'Exponent / index', 2]], ({ a, n }) => [['Potencia', 'Power', a ** n], ['Raíz', 'Root', a < 0 && Math.abs(n % 2) === 1 ? -((-a) ** (1 / n)) : a ** (1 / n)]]),
  calc('area-circulo', 'circle-area', C, 'Ruler', ['Área de un Círculo', 'Circle Area'], ['Área y circunferencia.', 'Area and circumference.'], ['Área = π·r². Circunferencia = 2·π·r.', 'Area = π·r². Circumference = 2·π·r.'],
    [['r', 'Radio', 'Radius', 5]], ({ r }) => { positive(r); return [['Área', 'Area', P * r * r], ['Circunferencia', 'Circumference', 2 * P * r]]; }),
  calc('area-triangulo', 'triangle-area', C, 'Ruler', ['Área de un Triángulo', 'Triangle Area'], ['A partir de base y altura.', 'From base and height.'], ['Área = base × altura / 2.', 'Area = base × height / 2.'],
    [['b', 'Base', 'Base', 6], ['h', 'Altura', 'Height', 4]], ({ b, h }) => { positive(b, h); return [['Área', 'Area', b * h / 2]]; }),
  calc('area-rectangulo', 'rectangle-area', C, 'Ruler', ['Área de un Rectángulo', 'Rectangle Area'], ['Área, perímetro y diagonal.', 'Area, perimeter and diagonal.'], ['Área = base × altura.', 'Area = width × height.'],
    [['b', 'Base', 'Width', 6], ['h', 'Altura', 'Height', 4]], ({ b, h }) => { positive(b, h); return [['Área', 'Area', b * h], ['Perímetro', 'Perimeter', 2 * (b + h)], ['Diagonal', 'Diagonal', Math.hypot(b, h)]]; }),
  calc('volumen-cubo', 'cube-volume', C, 'Ruler', ['Volumen de un Cubo', 'Cube Volume'], ['Volumen y superficie.', 'Volume and surface.'], ['Volumen = lado³.', 'Volume = side³.'],
    [['a', 'Lado', 'Side', 3]], ({ a }) => { positive(a); return [['Volumen', 'Volume', a ** 3], ['Superficie', 'Surface', 6 * a * a]]; }),
  calc('volumen-cilindro', 'cylinder-volume', C, 'Ruler', ['Volumen de un Cilindro', 'Cylinder Volume'], ['A partir de radio y altura.', 'From radius and height.'], ['Volumen = π·r²·h.', 'Volume = π·r²·h.'],
    [['r', 'Radio', 'Radius', 2], ['h', 'Altura', 'Height', 10]], ({ r, h }) => { positive(r, h); return [['Volumen', 'Volume', P * r * r * h], ['Superficie', 'Surface', 2 * P * r * (r + h)]]; }),
  calc('teorema-de-pitagoras', 'pythagorean-theorem', C, 'Ruler', ['Teorema de Pitágoras', 'Pythagorean Theorem'], ['Calcula la hipotenusa.', 'Find the hypotenuse.'], ['c² = a² + b², en triángulos rectángulos.', 'c² = a² + b², for right triangles.'],
    [['a', 'Cateto a', 'Leg a', 3], ['b', 'Cateto b', 'Leg b', 4]], ({ a, b }) => { positive(a, b); return [['Hipotenusa', 'Hypotenuse', Math.hypot(a, b)]]; }),

  calc('calculadora-iva', 'vat-calculator', M, 'Percent', ['Calculadora de IVA', 'VAT Calculator'], ['Añade o quita el IVA.', 'Add or remove VAT.'], ['El tipo general en España es el 21 %; cambia el porcentaje si necesitas otro.', 'The standard rate in Spain is 21%; change it as needed.'],
    [['a', 'Importe', 'Amount', 100], ['i', 'IVA (%)', 'VAT (%)', 21]], ({ a, i }) => [['Sumando IVA: total', 'Adding VAT: total', a * (1 + i / 100)], ['Cuota', 'VAT amount', a * i / 100], ['Si el importe ya lo incluye: base', 'If VAT is included: net', a / (1 + i / 100)], ['Cuota incluida', 'Included VAT', a - a / (1 + i / 100)]]),
  calc('calculadora-margen', 'margin-calculator', M, 'Percent', ['Calculadora de Márgenes', 'Margin Calculator'], ['Margen y beneficio de una venta.', 'Margin and profit of a sale.'], ['Margen sobre el precio de venta; recargo sobre el coste.', 'Margin is over price; markup is over cost.'],
    [['c', 'Coste', 'Cost', 60], ['p', 'Precio de venta', 'Selling price', 100]], ({ c, p }) => [['Beneficio', 'Profit', p - c], ['Margen (%)', 'Margin (%)', (p - c) / p * 100], ['Recargo (%)', 'Markup (%)', (p - c) / c * 100]]),
  calc('calculadora-prestamos', 'loan-calculator', M, 'Wallet', ['Calculadora de Préstamos', 'Loan Calculator'], ['Cuota mensual e intereses.', 'Monthly payment and interest.'], ['Sistema de cuota fija (francés). No incluye comisiones ni seguros; es orientativo.', 'Fixed-payment amortisation. Excludes fees and insurance; for guidance only.'],
    [['c', 'Capital', 'Principal', 10000], ['i', 'Interés anual (%)', 'Annual interest (%)', 5], ['n', 'Meses', 'Months', 48]], ({ c, i, n }) => {
      positive(c, n); if (i < 0) throw new Error();
      const r = i / 1200, q = r ? c * r / (1 - (1 + r) ** -n) : c / n;
      return [['Cuota mensual', 'Monthly payment', q], ['Total pagado', 'Total paid', q * n], ['Intereses', 'Interest', q * n - c]];
    }),
  calc('interes-compuesto', 'compound-interest', M, 'Wallet', ['Interés Compuesto', 'Compound Interest'], ['Cómo crece un capital.', 'See how money grows.'], ['Capitalización anual, sin impuestos ni comisiones. No es una previsión de rentabilidad.', 'Yearly compounding, before tax and fees. Not a forecast of returns.'],
    [['c', 'Capital inicial', 'Starting amount', 1000], ['i', 'Interés anual (%)', 'Annual rate (%)', 5], ['n', 'Años', 'Years', 10]], ({ c, i, n }) => [['Capital final', 'Final amount', c * (1 + i / 100) ** n], ['Intereses', 'Interest', c * (1 + i / 100) ** n - c]]),
  calc('calculadora-propinas', 'tip-calculator', M, 'Coins', ['Calculadora de Propinas', 'Tip Calculator'], ['Reparte la cuenta y la propina.', 'Split the bill and tip.'], ['Divide el total a partes iguales.', 'Splits the total equally.'],
    [['a', 'Cuenta', 'Bill', 80], ['p', 'Propina (%)', 'Tip (%)', 10], ['n', 'Personas', 'People', 4]], ({ a, p, n }) => { positive(n); return [['Propina', 'Tip', a * p / 100], ['Total', 'Total', a * (1 + p / 100)], ['Por persona', 'Per person', a * (1 + p / 100) / n]]; }),
  calc('punto-de-equilibrio', 'break-even', M, 'Wallet', ['Punto de Equilibrio', 'Break-even Point'], ['Unidades para cubrir costes.', 'Units needed to cover costs.'], ['Costes fijos / (precio − coste variable).', 'Fixed costs / (price − variable cost).'],
    [['f', 'Costes fijos', 'Fixed costs', 5000], ['p', 'Precio por unidad', 'Unit price', 25], ['v', 'Coste variable por unidad', 'Unit variable cost', 10]], ({ f, p, v }) => { positive(p - v); const u = Math.ceil(f / (p - v)); return [['Unidades', 'Units', u], ['Ingresos necesarios', 'Required revenue', u * p]]; }),
];
