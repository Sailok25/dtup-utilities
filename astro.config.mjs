import { defineConfig } from 'astro/config';

// En GitHub Actions la URL y la ruta base se calculan solas.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '/').split('/');
const userSite = repo?.toLowerCase() === `${owner}.github.io`.toLowerCase();

// Si compras un dominio, escríbelo aquí: 'https://midominio.com'
const DOMAIN = '';

export default defineConfig({
  // FFmpeg no admite la optimización previa de Vite en desarrollo.
  vite: { optimizeDeps: { exclude: ['@ffmpeg/ffmpeg'] } },
  site: DOMAIN || (owner ? `https://${owner}.github.io` : undefined),
  base: !DOMAIN && repo && !userSite ? `/${repo}` : '/',
});
