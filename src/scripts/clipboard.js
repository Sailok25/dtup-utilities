// Función reutilizable: copia texto y avisa en el propio botón.
export async function copy(text, button) {
  const label = button.dataset.label ?? (button.dataset.label = button.textContent);
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = '✓ Copiado';
  } catch {
    button.textContent = 'No se pudo copiar';
  }
  setTimeout(() => (button.textContent = label), 1500);
}
