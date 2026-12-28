import { url } from '../data/site.js';

export function GET({ site }) {
  const sitemap = new URL(url('sitemap.xml'), site ?? 'http://localhost:4321').href;
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`);
}
