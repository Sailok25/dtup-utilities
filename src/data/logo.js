// Pon tu logo en public/ con el nombre logo.png (o .svg, .jpg, .webp).
import { existsSync } from 'node:fs';
import { url } from './site.js';

export const logo = () => url(
  ['logo.svg', 'logo.png', 'logo.webp', 'logo.jpg'].find((f) => existsSync(`public/${f}`)) ?? 'favicon.svg',
);
