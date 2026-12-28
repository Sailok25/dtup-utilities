# DTUP · Utilidades web

## Probar en tu ordenador
Necesitas Node.js 22.12 o superior.

    npm install
    npm run dev

## Publicar en GitHub Pages
1. Crea un repositorio y sube **el contenido** de esta carpeta a la rama `main`, incluida la carpeta oculta `.github`.
2. En el repositorio: Settings → Pages → Source → **GitHub Actions**.
3. En la pestaña Actions, ejecuta "Publicar en GitHub Pages" (o haz otro push).

## Añadir una herramienta
1. Añade una línea en `tools` (`src/data/site.js`) con su `slug` y `category`.
2. Crea `src/pages/<slug>.astro` usando `ToolLayout` (copia `cara-o-cruz.astro`).

## Añadir una categoría
Añade una línea en `categories`. Su página y el menú se crean solos.

## Qué se reutiliza
- `src/layouts`: formato de página
- `src/components`: cabecera, footer, tarjetas, migas y cajas de información
- `src/scripts`: funciones comunes (copiar, contraseñas, fechas)

## Tu logo
Copia tu imagen en `public/` con el nombre `logo.png` (o .svg, .jpg, .webp). Se usa en el menú y en la pestaña.
