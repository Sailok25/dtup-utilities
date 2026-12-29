// Cada textos va como [español, inglés].
export const F = (id, type, label, value = '', options) => ({ id, type, label, value, options });
export const T = (slug, en, category, icon, name, desc, info, fields, run) => ({ slug, en, category, icon, name, desc, info, fields, run });
export const text = (value = '', label = ['Texto', 'Text']) => F('a', 'textarea', label, value);
export const num = (id, label, value) => F(id, 'number', label, value);
export const fmt = (n, lang) => {
  if (!Number.isFinite(n)) throw new Error();
  return Number(n.toPrecision(12)).toLocaleString(lang === 'en' ? 'en-GB' : 'es-ES', { maximumFractionDigits: 8 });
};
