// Traductor para los <script> del navegador.
import { translate } from './t.js';
export const lang = document.documentElement.lang;
export const locale = lang === 'en' ? 'en-GB' : 'es-ES';
export const t = translate(lang);
