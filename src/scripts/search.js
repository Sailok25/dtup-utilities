// Orden de resultados compartido por el buscador y la página /buscar/.
export const norm = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

// Menor puntuación = mejor. -1 = no coincide.
export function score(query, name, description) {
  const q = norm(query), n = norm(name), all = `${n} ${norm(description)}`;
  if (!q || !q.split(/\s+/).every((word) => all.includes(word))) return -1;
  if (n.startsWith(q)) return 0;
  if (n.split(/\s+/).some((word) => word.startsWith(q))) return 1;
  return n.includes(q) ? 2 : 3;
}

export const rank = (query, items, text) => items
  .map((item) => [score(query, ...text(item)), item])
  .filter(([s]) => s >= 0)
  .sort((a, b) => a[0] - b[0])
  .map(([, item]) => item);
