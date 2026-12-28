// Entero aleatorio de 0 a max-1, sin sesgo, usando Web Crypto.
export function randomInt(max) {
  const limit = Math.floor(2 ** 32 / max) * max;
  const n = new Uint32Array(1);
  do crypto.getRandomValues(n); while (n[0] >= limit);
  return n[0] % max;
}
