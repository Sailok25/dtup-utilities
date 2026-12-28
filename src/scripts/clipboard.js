import { t } from '../i18n/client.js';
// Función reutilizable: copia texto y avisa en el propio botón.
export async function copy(text, button) {
  const label = button.dataset.label ?? (button.dataset.label = button.textContent);
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = t('✓ Copiado');
  } catch {
    button.textContent = t('No se pudo copiar');
  }
  setTimeout(() => (button.textContent = label), 1500);
}
