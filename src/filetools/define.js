// Herramientas con archivos o interfaz propia. Cada texto va como [español, inglés].
export { F } from '../tools/define.js';

// faq: [[pregunta, respuesta, question, answer]]
export const X = (tool) => ({ view: 'file', fields: [], faq: [], multiple: false, ...tool });

// Error con un mensaje que se puede mostrar tal cual (clave de traducción).
export class Fail extends Error {}

export const base = (name) => name.replace(/\.[^.]+$/, '');
export const ext = (name) => name.split('.').pop().toLowerCase().replace('jpeg', 'jpg');
