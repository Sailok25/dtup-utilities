import { url } from '../data/site.js';
import generic from '../tools/index.js';
import { translate } from './t.js';
import filetools from '../filetools/index.js';
import { CONVERSIONS } from '../data/convert.js';

// Ruta en español → ruta en inglés (dentro de /en/).
export const PATHS = {
  "pdf/": "pdf-tools/",
  "unir-pdf/": "merge-pdf/",
  "extraer-paginas-pdf/": "extract-pdf-pages/",
  "rotar-pdf/": "rotate-pdf/",
  "": "",
  "soporte/": "support/",
  "terminos/": "terms/",
  "privacidad/": "privacy/",
  "contrasenas/": "password-generator/",
  "lorem/": "lorem-ipsum-generator/",
  "hashtags/": "hashtag-generator/",
  "texto-estilizado/": "fancy-text-generator/",
  "paletas/": "color-palette-generator/",
  "fechas/": "unix-timestamp-converter/",
  "timestamps-discord/": "discord-timestamp-generator/",
  "morse/": "morse-code-translator/",
  "binario/": "text-to-binary/",
  "cesar/": "caesar-cipher/",
  "atbash/": "atbash-cipher/",
  "idioma-p/": "p-language-translator/",
  "braille/": "braille-translator/",
  "formatos-texto/": "case-converter/",
  "contador/": "word-counter/",
  "texto-invisible/": "invisible-text/",
  "comparador/": "text-compare/",
  "calculadora/": "calculator/",
  "porcentajes/": "percentage-calculator/",
  "monedas/": "currency-converter/",
  "unidades/": "unit-converter/",
  "color/": "color-picker/",
  "ascii/": "image-to-ascii/",
  "cps/": "cps-test/",
  "dado/": "dice-roller/",
  "cara-o-cruz/": "coin-flip/",
  "bola-8/": "magic-8-ball/",
  "numeros/": "random-number-generator/",
  "hashes/": "hash-generator/",
  "calendario/": "yearly-calendar/",
  "qr/": "qr-code-generator/",
  "cronometro/": "stopwatch-timer/",
  "generadores/": "generators/",
  "codigos/": "text-and-codes/",
  "texto/": "text-tools/",
  "calculadoras/": "calculators/",
  "diseno/": "design/",
  "interactivas/": "interactive/",
  "azar/": "random/",
  "otras/": "other/",
  "divisas/eur-a-usd/": "currency/eur-to-usd/",
  "divisas/eur-a-gbp/": "currency/eur-to-gbp/",
  "divisas/eur-a-jpy/": "currency/eur-to-jpy/",
  "divisas/eur-a-chf/": "currency/eur-to-chf/",
  "divisas/eur-a-mxn/": "currency/eur-to-mxn/",
  "divisas/eur-a-cny/": "currency/eur-to-cny/",
  "divisas/eur-a-cad/": "currency/eur-to-cad/",
  "divisas/eur-a-aud/": "currency/eur-to-aud/",
  "divisas/usd-a-eur/": "currency/usd-to-eur/",
  "divisas/gbp-a-eur/": "currency/gbp-to-eur/"
};

PATHS['desarrollo/'] = 'developer-tools/';
PATHS['finanzas/'] = 'finance/';
for (const t of generic) PATHS[`${t.slug}/`] = `${t.en}/`;

PATHS['conversores/'] = 'converters/';
PATHS['aleatoriedad/'] = 'randomness/';
PATHS['tiempo/'] = 'time/';
PATHS['herramientas/'] = 'utilities/';

PATHS['convertir-imagen/'] = 'image-converter/';
PATHS['convertir-audio/'] = 'audio-converter/';
PATHS['convertir-video/'] = 'video-converter/';
for (const c of CONVERSIONS) PATHS[`convertir/${c.slug}/`] = `convert/${c.en}/`;

PATHS['multimedia/'] = 'media/';
for (const t of filetools) PATHS[`${t.slug}/`] = `${t.en}/`;

PATHS['buscar/'] = 'search/';

export const getLang = (current) => (`${current.pathname}/`.startsWith(url('en/')) ? 'en' : 'es');
export const href = (lang, path = '') => url(lang === 'en' ? `en/${PATHS[path] ?? path}` : path);

// La misma página en los dos idiomas.
export function alternates(current) {
  let path = current.pathname.slice(url().length).replace(/\/?$/, '/').replace(/^\/$/, '');
  if (getLang(current) === 'en') {
    const en = path.replace(/^en(\/|$)/, '');
    path = Object.keys(PATHS).find((k) => PATHS[k] === en) ?? en;
  }
  // La página de error no tiene traducción propia: el selector lleva al inicio.
  if (path === '404/') path = '';
  return { es: href('es', path), en: href('en', path) };
}

export function useI18n(current) {
  const lang = getLang(current);
  return { lang, t: translate(lang), to: (path) => href(lang, path) };
}
