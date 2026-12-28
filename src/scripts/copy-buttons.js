// Cualquier botón con data-copy="#id" copia ese elemento.
import { copy } from './clipboard.js';
document.querySelectorAll('[data-copy]').forEach((b) =>
  b.addEventListener('click', () => {
    const el = document.querySelector(b.dataset.copy);
    copy('value' in el ? el.value : el.textContent, b);
  }));
