// Calcula una expresión sin usar eval.
export function calculate(text) {
  const t = text.replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').match(/\d*\.?\d+|\S/g) ?? [];
  let i = 0;
  const factor = () => {
    const x = t[i++];
    if (x === '-') return -factor();
    if (x === '(') { const v = sum(); if (t[i++] !== ')') throw new Error(); return v; }
    if (!/^\d*\.?\d+$/.test(x)) throw new Error();
    return Number(x);
  };
  const product = () => {
    let v = factor();
    while (t[i] === '*' || t[i] === '/') v = t[i++] === '*' ? v * factor() : v / factor();
    return v;
  };
  const sum = () => {
    let v = product();
    while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + product() : v - product();
    return v;
  };
  const result = sum();
  if (i !== t.length || !Number.isFinite(result)) throw new Error();
  return Number(result.toPrecision(12));
}
