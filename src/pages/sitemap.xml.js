import { categories, tools, url } from '../data/site.js';
import { href } from '../i18n/routes.js';
import { PAIRS } from '../data/pairs.js';
import { CONVERSIONS } from '../data/convert.js';

export function GET({ site }) {
  const paths = ['', 'soporte/', 'terminos/', 'privacidad/',
    ...categories.map((c) => `${c.id}/`),
    ...tools.map((t) => `${t.slug}/`),
    ...PAIRS.map((p) => `divisas/${p.slug}/`),
    ...CONVERSIONS.map((c) => `convertir/${c.slug}/`)];
  const base = site ?? 'http://localhost:4321';
  const items = ['es', 'en'].flatMap((lang) => paths.map((p) => `<url><loc>${new URL(href(lang, p), base).href}</loc></url>`)).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } });
}
