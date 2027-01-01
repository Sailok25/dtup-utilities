import { rank } from './search.js';
import { t } from '../i18n/client.js';

const page = document.querySelector('.search-page');
const input = page.querySelector('input'), count = page.querySelector('.count'), none = page.querySelector('.none'), grid = page.querySelector('.tiles');
const cards = [...grid.children];

function show() {
  const query = input.value.trim();
  const found = rank(query, cards, (c) => [c.dataset.name, c.dataset.description]);
  cards.forEach((c) => (c.hidden = true));
  found.forEach((c) => { c.hidden = false; grid.append(c); });
  count.textContent = query ? t('{n} resultados para «{q}»', { n: found.length, q: query }) : '';
  none.hidden = !query || found.length > 0;
}
input.value = new URLSearchParams(location.search).get('q') ?? '';
input.addEventListener('input', () => {
  history.replaceState(null, '', input.value.trim() ? `?q=${encodeURIComponent(input.value.trim())}` : location.pathname);
  show();
});
// Los resultados ya se filtran al escribir: Enter solo cierra el teclado.
page.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();
  input.blur();
});
show();
