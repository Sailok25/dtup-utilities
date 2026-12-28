import { EN } from './en.js';

// translate('en')('Texto {n}', { n: 1 })
export const translate = (lang) => (text, vars = {}) =>
  (lang === 'en' ? EN[text] ?? text : text).replace(/\{(\w+)\}/g, (all, k) => vars[k] ?? all);
