import { X, F, Fail, base, ext } from './define.js';

const IMG = 'image/*,.svg,.ico,.avif';
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const keep = (file) => (TYPES[ext(file.name)] ? ext(file.name) : 'png');

const lib = () => import('../scripts/convert/image.js');
function canvas(width, height, format) {
  const c = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(width)), height: Math.max(1, Math.round(height)) });
  const x = c.getContext('2d');
  if (format === 'jpg') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
  x.imageSmoothingQuality = 'high';
  return [c, x];
}
const blob = (c, format, quality = 0.92) => new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error())), TYPES[format], quality));
const size = (img) => [img.width || 1024, img.height || 1024];

async function each(files, fn) {
  const { decode } = await lib();
  const out = [];
  for (const file of files) out.push(await fn(file, await decode(file)));
  return out;
}

const local = ['¿Se suben mis imágenes?', 'No. Todo se hace en tu navegador.', 'Are my images uploaded?', 'No. Everything happens in your browser.'];
const image = (t) => X({ category: 'multimedia', accept: IMG, multiple: true, ...t, faq: [local, ...(t.faq ?? [])] });

export default [
  image({ slug: 'comprimir-imagen', en: 'compress-image', icon: 'Minimize2', name: ['Comprimir Imagen', 'Compress Image'], desc: ['Reduce el peso de tus fotos.', 'Make your photos smaller.'],
    about: ['Vuelve a codificar la imagen con menos calidad para que ocupe menos, sin cambiar su tamaño en píxeles.', 'Re-encodes the image at a lower quality so it weighs less, keeping its pixel size.'],
    fields: [F('q', 'select', ['Calidad', 'Quality'], '0.72', [['0.85', ['Alta', 'High']], ['0.72', ['Media', 'Medium']], ['0.5', ['Baja (pesa menos)', 'Low (smallest)']]]),
      F('f', 'select', ['Formato', 'Format'], 'auto', [['auto', ['Automático', 'Automatic']], ['jpg', ['JPG', 'JPG']], ['webp', ['WEBP', 'WEBP']]])],
    faq: [['¿Por qué un PNG sale en WEBP?', 'El PNG no permite bajar la calidad. WEBP sí y conserva la transparencia.', 'Why does a PNG come out as WEBP?', 'PNG has no quality setting. WEBP does and keeps transparency.']],
    run: (files, v) => each(files, async (file, img) => {
      const format = v.f === 'auto' ? (ext(file.name) === 'jpg' ? 'jpg' : 'webp') : v.f;
      const [c, x] = canvas(...size(img), format);
      x.drawImage(img, 0, 0, c.width, c.height);
      const out = await blob(c, format, Number(v.q));
      // Si no se gana nada, se entrega el original.
      return out.size < file.size ? { name: `${base(file.name)}-min.${format}`, blob: out, from: file.size } : { name: file.name, blob: file, from: file.size };
    }) }),
  image({ slug: 'redimensionar-imagen', en: 'resize-image', icon: 'Scaling', name: ['Redimensionar Imagen', 'Resize Image'], desc: ['Cambia el ancho y el alto.', 'Change width and height.'],
    about: ['Cambia las dimensiones en píxeles. Si rellenas solo un lado, el otro se calcula para no deformar.', 'Changes the pixel dimensions. Fill in one side and the other is worked out to keep the shape.'],
    fields: [F('w', 'number', ['Ancho (px)', 'Width (px)'], 1080), F('h', 'number', ['Alto (px)', 'Height (px)'], ''),
      F('m', 'select', ['Si rellenas los dos', 'If both are filled'], 'fit', [['fit', ['Mantener proporción', 'Keep shape']], ['stretch', ['Tamaño exacto', 'Exact size']]])],
    run: (files, v) => each(files, async (file, img) => {
      const [w, h] = size(img);
      let W = v.w > 0 ? v.w : 0, H = v.h > 0 ? v.h : 0;
      if (!W && !H) throw new Fail('Indica un ancho o un alto.');
      if (W > 12000 || H > 12000) throw new Fail('El máximo es 12000 píxeles por lado.');
      if (W && H && v.m === 'fit') { const k = Math.min(W / w, H / h); W = w * k; H = h * k; }
      W ||= (w * H) / h;
      H ||= (h * W) / w;
      const format = keep(file);
      const [c, x] = canvas(W, H, format);
      x.drawImage(img, 0, 0, c.width, c.height);
      return { name: `${base(file.name)}-${c.width}x${c.height}.${format}`, blob: await blob(c, format) };
    }) }),
  image({ slug: 'recortar-imagen', en: 'crop-image', icon: 'Crop', multiple: false, editor: 'crop', name: ['Recortar Imagen', 'Crop Image'], desc: ['Selecciona la zona que quieres conservar.', 'Select the area you want to keep.'],
    about: ['Arrastra sobre la imagen para marcar la zona y descarga solo esa parte.', 'Drag over the image to mark an area and download just that part.'],
    fields: [F('r', 'select', ['Proporción', 'Aspect ratio'], '0', [['0', ['Libre', 'Free']], ['1', ['1:1', '1:1']], ['1.3333333', ['4:3', '4:3']], ['1.7777778', ['16:9', '16:9']], ['0.5625', ['9:16', '9:16']]])],
    run: (files, v, { state }) => each(files, async (file, img) => {
      const [w, h] = size(img);
      const s = state.crop;
      if (!s || s.w * w < 2 || s.h * h < 2) throw new Fail('Marca primero la zona a recortar.');
      const format = keep(file);
      const [c, x] = canvas(s.w * w, s.h * h, format);
      x.drawImage(img, s.x * w, s.y * h, s.w * w, s.h * h, 0, 0, c.width, c.height);
      return { name: `${base(file.name)}-recorte.${format}`, blob: await blob(c, format) };
    }) }),
  image({ slug: 'girar-imagen', en: 'rotate-image', icon: 'RotateCw', name: ['Girar y Voltear Imagen', 'Rotate and Flip Image'], desc: ['Gira o pon en espejo tus imágenes.', 'Rotate or mirror your images.'],
    about: ['Gira en pasos de 90 grados y voltea en horizontal o vertical.', 'Rotates in 90 degree steps and flips horizontally or vertically.'],
    fields: [F('a', 'select', ['Giro', 'Rotation'], '90', [['0', ['Sin giro', 'None']], ['90', ['90° derecha', '90° right']], ['180', ['180°', '180°']], ['270', ['90° izquierda', '90° left']]]),
      F('f', 'select', ['Voltear', 'Flip'], 'no', [['no', ['No', 'No']], ['h', ['Horizontal', 'Horizontal']], ['v', ['Vertical', 'Vertical']]])],
    run: (files, v) => each(files, async (file, img) => {
      const [w, h] = size(img);
      const turn = v.a === '90' || v.a === '270';
      const format = keep(file);
      const [c, x] = canvas(turn ? h : w, turn ? w : h, format);
      x.translate(c.width / 2, c.height / 2);
      x.scale(v.f === 'h' ? -1 : 1, v.f === 'v' ? -1 : 1);
      x.rotate((Number(v.a) * Math.PI) / 180);
      x.drawImage(img, -w / 2, -h / 2, w, h);
      return { name: `${base(file.name)}-girada.${format}`, blob: await blob(c, format) };
    }) }),
  image({ slug: 'marca-de-agua-imagen', en: 'watermark-image', icon: 'Stamp', name: ['Marca de Agua en Imagen', 'Watermark Image'], desc: ['Añade un texto sobre tus fotos.', 'Add text over your photos.'],
    about: ['Escribe un texto y colócalo en una esquina, en el centro o repetido por toda la imagen.', 'Type a text and place it in a corner, in the centre or tiled across the image.'],
    fields: [F('t', 'text', ['Texto', 'Text'], '© DTUP'),
      F('p', 'select', ['Posición', 'Position'], 'br', [['br', ['Abajo derecha', 'Bottom right']], ['bl', ['Abajo izquierda', 'Bottom left']], ['tr', ['Arriba derecha', 'Top right']], ['tl', ['Arriba izquierda', 'Top left']], ['c', ['Centro', 'Centre']], ['tile', ['Repetido', 'Tiled']]]),
      F('s', 'number', ['Tamaño (% del ancho)', 'Size (% of width)'], 5), F('o', 'number', ['Opacidad (%)', 'Opacity (%)'], 60),
      F('k', 'select', ['Color', 'Colour'], '#ffffff', [['#ffffff', ['Blanco', 'White']], ['#000000', ['Negro', 'Black']], ['#d32d24', ['Rojo', 'Red']]])],
    run: (files, v) => each(files, async (file, img) => {
      if (!v.t.trim()) throw new Fail('Escribe el texto de la marca de agua.');
      const format = keep(file);
      const [c, x] = canvas(...size(img), format);
      x.drawImage(img, 0, 0, c.width, c.height);
      const px = Math.max(8, (c.width * Math.min(30, v.s || 5)) / 100);
      x.font = `600 ${px}px system-ui, sans-serif`;
      x.fillStyle = v.k;
      x.globalAlpha = Math.min(100, Math.max(5, v.o || 60)) / 100;
      x.textBaseline = 'middle';
      x.textAlign = 'center';
      const tw = x.measureText(v.t).width, m = px * 0.8;
      if (v.p === 'tile') {
        x.translate(c.width / 2, c.height / 2);
        x.rotate(-Math.PI / 6);
        const d = Math.hypot(c.width, c.height);
        for (let y = -d / 2; y < d / 2; y += px * 4) for (let i = -d / 2; i < d / 2; i += tw + px * 3) x.fillText(v.t, i, y);
      } else {
        const px0 = v.p === 'c' ? c.width / 2 : v.p.endsWith('r') ? c.width - tw / 2 - m : tw / 2 + m;
        const py0 = v.p === 'c' ? c.height / 2 : v.p.startsWith('b') ? c.height - m : m;
        x.fillText(v.t, px0, py0);
      }
      return { name: `${base(file.name)}-marca.${format}`, blob: await blob(c, format) };
    }) }),
  image({ slug: 'quitar-metadatos', en: 'remove-image-metadata', icon: 'ShieldOff', name: ['Quitar Metadatos', 'Remove Metadata'], desc: ['Borra ubicación y datos de cámara de tus fotos.', 'Strip location and camera data from photos.'],
    about: ['Crea una copia de la imagen solo con sus píxeles: sin ubicación, fecha, cámara ni otros datos ocultos.', 'Makes a copy of the image with its pixels only: no location, date, camera or other hidden data.'],
    faq: [['¿Se pierde calidad?', 'En JPG y WEBP hay una nueva compresión, con una diferencia mínima.', 'Is quality lost?', 'JPG and WEBP are compressed again, with a very small difference.']],
    run: (files) => each(files, async (file, img) => {
      const format = keep(file);
      const [c, x] = canvas(...size(img), format);
      x.drawImage(img, 0, 0, c.width, c.height);
      return { name: `${base(file.name)}-limpia.${format}`, blob: await blob(c, format, 0.95) };
    }) }),
  X({ slug: 'heic-a-jpg', en: 'heic-to-jpg', category: 'conversores', icon: 'Smartphone', accept: '.heic,.heif', multiple: true, name: ['HEIC a JPG', 'HEIC to JPG'], desc: ['Convierte las fotos de iPhone a JPG o PNG.', 'Turn iPhone photos into JPG or PNG.'],
    about: ['HEIC es el formato de las fotos de iPhone. Aquí se convierte a JPG o PNG, que se abren en cualquier sitio.', 'HEIC is the iPhone photo format. It is converted here to JPG or PNG, which open anywhere.'],
    fields: [F('f', 'select', ['Formato', 'Format'], 'jpg', [['jpg', ['JPG', 'JPG']], ['png', ['PNG', 'PNG']]])],
    faq: [local],
    run: async (files, v) => {
      const { heicTo, isHeic } = await import('heic-to');
      const out = [];
      for (const file of files) {
        if (!(await isHeic(file))) throw new Fail('Ese archivo no es HEIC.');
        out.push({ name: `${base(file.name)}.${v.f}`, blob: await heicTo({ blob: file, type: TYPES[v.f], quality: 0.92 }) });
      }
      return out;
    } }),
];
