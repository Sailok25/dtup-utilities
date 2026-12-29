import { T, F, num } from './define.js';

const C = 'calculadoras';
const date = (id, label, value) => F(id, 'date', label, value);
const DAY = 86400000;
const parse = (s) => { const d = new Date(`${s}T00:00:00Z`); if (Number.isNaN(d.getTime())) throw new Error(); return d; };
const show = (d, lang) => d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const tool = (slug, en, name, desc, info, fields, run) => T(slug, en, C, 'CalendarClock', name, desc, info, fields, run);
const addMonths = (d, n) => { const r = new Date(d); r.setUTCDate(1); r.setUTCMonth(r.getUTCMonth() + n); r.setUTCDate(Math.min(d.getUTCDate(), new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)).getUTCDate())); return r; };

export default [
  tool('calculadora-edad', 'age-calculator', ['Calculadora de Edad', 'Age Calculator'], ['Tu edad exacta en años, meses y días.', 'Your exact age in years, months and days.'], ['Quien nació un 29 de febrero cumple el 28 en años no bisiestos en este cálculo.', 'A 29 February birthday counts on 28 February in non-leap years here.'],
    [date('a', ['Fecha de nacimiento', 'Date of birth'], '2000-01-01'), date('b', ['En la fecha', 'On date'], 'today')], (v, lang) => {
      const a = parse(v.a), b = parse(v.b); if (b < a) throw new Error();
      let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
      if (addMonths(a, months) > b) months--;
      const days = Math.round((b - addMonths(a, months)) / DAY);
      const y = Math.floor(months / 12), m = months % 12;
      const n = (x, one, many) => `${x} ${x === 1 ? one : many}`;
      return [[['Edad', 'Age'], lang === 'en' ? `${n(y, 'year', 'years')}, ${n(m, 'month', 'months')}, ${n(days, 'day', 'days')}` : `${n(y, 'año', 'años')}, ${n(m, 'mes', 'meses')} y ${n(days, 'día', 'días')}`], [['Días vividos', 'Days lived'], Math.round((b - a) / DAY)]];
    }),
  tool('diferencia-entre-fechas', 'date-difference', ['Diferencia entre Fechas', 'Date Difference'], ['Días y semanas entre dos fechas.', 'Days and weeks between two dates.'], ['Los días laborables cuentan de lunes a viernes, incluidos ambos extremos, sin descontar festivos.', 'Working days count Monday to Friday, both ends included, ignoring holidays.'],
    [date('a', ['Desde', 'From'], 'today'), date('b', ['Hasta', 'To'], '2027-12-31')], (v) => {
      let a = parse(v.a), b = parse(v.b); if (b < a) [a, b] = [b, a];
      const days = Math.round((b - a) / DAY); if (days > 200000) throw new Error();
      let work = 0; for (let i = 0; i <= days; i++) if ((a.getUTCDay() + i) % 7 % 6) work++;
      return [[['Días', 'Days'], days], [['Semanas y días', 'Weeks and days'], `${Math.floor(days / 7)} + ${days % 7}`], [['Días laborables', 'Working days'], work]];
    }),
  tool('sumar-dias', 'add-days', ['Sumar o Restar Días', 'Add or Subtract Days'], ['Calcula una fecha futura o pasada.', 'Find a future or past date.'], ['Usa un número negativo para restar.', 'Use a negative number to subtract.'],
    [date('a', ['Fecha', 'Date'], 'today'), num('n', ['Días', 'Days'], 30)], (v, lang) => { const d = new Date(parse(v.a).getTime() + Math.trunc(v.n) * DAY); if (Number.isNaN(d.getTime())) throw new Error(); return [[['Fecha resultante', 'Resulting date'], show(d, lang)]]; }),
  tool('numero-de-semana', 'week-number', ['Número de Semana', 'Week Number'], ['Semana ISO y día del año.', 'ISO week and day of year.'], ['Según ISO 8601, la semana empieza en lunes.', 'Under ISO 8601 weeks start on Monday.'],
    [date('a', ['Fecha', 'Date'], 'today')], (v) => {
      const d = parse(v.a), thu = new Date(d.getTime() + (3 - ((d.getUTCDay() + 6) % 7)) * DAY), jan = Date.UTC(thu.getUTCFullYear(), 0, 1);
      return [[['Semana ISO', 'ISO week'], `${Math.floor((thu - jan) / DAY / 7) + 1} (${thu.getUTCFullYear()})`], [['Día del año', 'Day of year'], Math.round((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY) + 1]];
    }),
  tool('horas-trabajadas', 'work-hours', ['Calculadora de Horas Trabajadas', 'Work Hours Calculator'], ['Horas de una jornada con descanso.', 'Hours in a shift minus breaks.'], ['Si la salida es anterior a la entrada, se entiende que es al día siguiente.', 'If the end is before the start, it counts as next day.'],
    [F('a', 'time', ['Entrada', 'Start'], '09:00'), F('b', 'time', ['Salida', 'End'], '17:30'), num('p', ['Descanso (min)', 'Break (min)'], 30)], (v) => {
      const min = (s) => { if (!s) throw new Error(); const [h, m] = s.split(':').map(Number); return h * 60 + m; };
      const t = (min(v.b) - min(v.a) + 1440) % 1440 - v.p; if (!(t >= 0)) throw new Error();
      return [[['Total', 'Total'], `${Math.floor(t / 60)} h ${t % 60} min`], [['Horas decimales', 'Decimal hours'], (t / 60).toFixed(2)]];
    }),
  tool('conversor-zonas-horarias', 'time-zone-converter', ['Conversor de Zonas Horarias', 'Time Zone Converter'], ['Compara la hora entre ciudades.', 'Compare times across cities.'], ['Se tiene en cuenta el horario de verano de cada zona.', 'Daylight saving time is taken into account.'],
    [F('a', 'datetime-local', ['Tu fecha y hora', 'Your date and time'], 'now')], (v, lang) => {
      const d = new Date(v.a); if (Number.isNaN(d.getTime())) throw new Error();
      return ['Europe/Madrid', 'Europe/London', 'America/New_York', 'America/Los_Angeles', 'America/Mexico_City', 'America/Bogota', 'America/Argentina/Buenos_Aires', 'Asia/Dubai', 'Asia/Shanghai', 'Asia/Tokyo', 'Australia/Sydney', 'UTC']
        .map((z) => [z, d.toLocaleString(lang === 'en' ? 'en-GB' : 'es-ES', { timeZone: z, dateStyle: 'medium', timeStyle: 'short' })]);
    }),
];
