import { t } from '../i18n/client.js';
// Ayudas comunes para todas las herramientas.
export { copy } from './clipboard.js';
export const $ = (s) => document.querySelector(s);
export const $$ = (s) => [...document.querySelectorAll(s)];

export function on(selectors, fn, event = 'input') {
  $$(selectors).forEach((el) => el.addEventListener(event, fn));
}

export function download(name, content, type = 'text/plain') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(content instanceof Blob ? content : new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// Guardar en el navegador sin romper si está bloqueado.
export const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
export const save = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};

// Lista de filas "nombre: valor" con botón de copiar.
export function rows(container, list) {
  $(container).replaceChildren(...list.map(([name, value]) => {
    const box = document.createElement('div');
    box.className = 'card';
    const title = document.createElement('small');
    title.textContent = name;
    const code = document.createElement('code');
    code.textContent = value;
    const button = document.createElement('button');
    button.className = 'btn';
    button.textContent = t('Copiar');
    button.addEventListener('click', async () => (await import('./clipboard.js')).copy(String(value), button));
    box.append(title, code, button);
    return box;
  }));
}
