import { randomInt } from './random.js';

// Incluye al menos un carácter de cada grupo elegido.
export function generatePassword(length, sets) {
  const all = sets.join('');
  let chars;
  do chars = Array.from({ length }, () => all[randomInt(all.length)]);
  while (!sets.every((s) => chars.some((c) => s.includes(c))));
  return chars.join('');
}
