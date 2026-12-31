// Cada formato se codifica de nuevo a partir de los píxeles.
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', bmp: 'image/bmp', ico: 'image/x-icon', tiff: 'image/tiff', pdf: 'application/pdf' };

export async function decode(file) {
  try {
    return await createImageBitmap(file);
  } catch {
    // SVG (y algunos ICO) solo se pueden leer con un elemento <img>.
    const src = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = src;
      await img.decode();
      return img;
    } finally {
      URL.revokeObjectURL(src);
    }
  }
}

function draw(img, width, height, background, x = 0, y = 0, w = width, h = height) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (background) { ctx.fillStyle = background; ctx.fillRect(0, 0, width, height); }
  ctx.drawImage(img, x, y, w, h);
  return canvas;
}

const toBlob = (canvas, type) => new Promise((ok, fail) => canvas.toBlob((b) => (b?.type === type ? ok(b) : fail(new Error('encode'))), type, 0.92));

function bmp({ data, width, height }) {
  const row = Math.ceil((width * 3) / 4) * 4;
  const out = new DataView(new ArrayBuffer(54 + row * height));
  out.setUint16(0, 0x424d);
  [[2, out.byteLength], [10, 54], [14, 40], [18, width], [22, height], [34, row * height], [38, 2835], [42, 2835]].forEach(([at, v]) => out.setUint32(at, v, true));
  out.setUint16(26, 1, true);
  out.setUint16(28, 24, true);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const from = (y * width + x) * 4;
      const to = 54 + (height - 1 - y) * row + x * 3;
      out.setUint8(to, data[from + 2]);
      out.setUint8(to + 1, data[from + 1]);
      out.setUint8(to + 2, data[from]);
    }
  }
  return out.buffer;
}

async function gif({ data, width, height }) {
  const { GIFEncoder, quantize, applyPalette } = await import('gifenc');
  const options = { format: 'rgba4444', oneBitAlpha: true };
  const palette = quantize(data, 256, options);
  const clear = palette.findIndex((c) => c[3] === 0);
  const encoder = GIFEncoder();
  encoder.writeFrame(applyPalette(data, palette, 'rgba4444'), width, height, { palette, transparent: clear >= 0, transparentIndex: Math.max(clear, 0) });
  encoder.finish();
  return encoder.bytes();
}

// Un ICO es una cabecera de 22 bytes seguida de un PNG de 256 px como máximo.
async function ico(img, width, height) {
  const size = Math.min(256, Math.max(width, height));
  const k = size / Math.max(width, height);
  const w = width * k, h = height * k;
  const png = await (await toBlob(draw(img, size, size, null, (size - w) / 2, (size - h) / 2, w, h), 'image/png')).arrayBuffer();
  const head = new DataView(new ArrayBuffer(22));
  head.setUint16(2, 1, true);
  head.setUint16(4, 1, true);
  head.setUint8(6, size % 256);
  head.setUint8(7, size % 256);
  head.setUint16(10, 1, true);
  head.setUint16(12, 32, true);
  head.setUint32(14, png.byteLength, true);
  head.setUint32(18, 22, true);
  return new Blob([head, png], { type: TYPES.ico });
}

export async function convertImage(file, to) {
  const img = await decode(file);
  const width = img.width || 1024, height = img.height || 1024;
  if (to === 'ico') return ico(img, width, height);
  const canvas = draw(img, width, height, to === 'jpg' || to === 'bmp' ? '#fff' : null);
  if (to === 'jpg' || to === 'png' || to === 'webp') return toBlob(canvas, TYPES[to]);
  if (to === 'pdf') {
    const { jsPDF } = await import('jspdf');
    const pdf = new jsPDF({ unit: 'px', format: [width, height], orientation: width > height ? 'l' : 'p', hotfixes: ['px_scaling'] });
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, width, height);
    return pdf.output('blob');
  }
  const pixels = canvas.getContext('2d').getImageData(0, 0, width, height);
  if (to === 'bmp') return new Blob([bmp(pixels)], { type: TYPES.bmp });
  if (to === 'gif') return new Blob([await gif(pixels)], { type: TYPES.gif });
  const UTIF = (await import('utif2')).default;
  return new Blob([UTIF.encodeImage(pixels.data, width, height)], { type: TYPES.tiff });
}
