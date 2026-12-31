import { X, F, Fail, base, ext } from './define.js';

const PDF = 'application/pdf';
const lib = () => import('pdf-lib');
const out = (name, bytes) => [{ name, blob: new Blob([bytes], { type: PDF }) }];
const open = async (file) => {
  const { PDFDocument } = await lib();
  try { return await PDFDocument.load(await file.arrayBuffer()); } catch { throw new Fail('No se pudo leer el PDF. Comprueba que no tenga contraseña.'); }
};

// Coordenadas de la página tal como se ve (origen abajo a la izquierda), aunque esté girada.
export function visual(page) {
  const box = page.getCropBox();
  const angle = ((page.getRotation().angle % 360) + 360) % 360;
  const { width: W, height: H } = box;
  const [width, height] = angle % 180 ? [H, W] : [W, H];
  const at = (x, y) => {
    const [px, py] = angle === 90 ? [W - y, x] : angle === 180 ? [W - x, H - y] : angle === 270 ? [y, H - x] : [x, y];
    return { x: box.x + px, y: box.y + py };
  };
  return { width, height, angle, at };
}

const local = ['¿Se suben mis documentos?', 'No. Todo se hace en tu navegador.', 'Are my documents uploaded?', 'No. Everything happens in your browser.'];
const pdf = (t) => X({ category: 'pdf', accept: '.pdf', ...t, faq: [local, ...(t.faq ?? [])] });
const latin = 'Usa solo letras latinas, números y signos habituales.';

export default [
  pdf({ slug: 'jpg-a-pdf', en: 'jpg-to-pdf', icon: 'FileImage', accept: 'image/*', multiple: true, ordered: true, name: ['Imágenes a PDF', 'Images to PDF'], desc: ['Junta varias fotos en un solo PDF.', 'Combine several photos into one PDF.'],
    about: ['Crea un PDF con una imagen por página, en el orden de la lista. Admite JPG, PNG, WEBP y otros.', 'Creates a PDF with one image per page, in list order. Takes JPG, PNG, WEBP and more.'],
    fields: [F('s', 'select', ['Tamaño de página', 'Page size'], 'a4', [['a4', ['A4', 'A4']], ['fit', ['Como la imagen', 'Same as image']]]),
      F('m', 'select', ['Margen (A4)', 'Margin (A4)'], '24', [['0', ['Sin margen', 'None']], ['24', ['Pequeño', 'Small']], ['56', ['Grande', 'Large']]])],
    run: async (files, v) => {
      const { PDFDocument } = await lib();
      const { decode } = await import('../scripts/convert/image.js');
      const doc = await PDFDocument.create();
      for (const file of files) {
        const img = await decode(file);
        const w = img.width || 1024, h = img.height || 1024;
        const png = ext(file.name) !== 'jpg';
        const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const url = canvas.toDataURL(png ? 'image/png' : 'image/jpeg', 0.92);
        const embedded = await (png ? doc.embedPng(url) : doc.embedJpg(url));
        if (v.s === 'fit') {
          doc.addPage([w * 0.75, h * 0.75]).drawImage(embedded, { x: 0, y: 0, width: w * 0.75, height: h * 0.75 });
          continue;
        }
        const [pw, ph] = w > h ? [841.89, 595.28] : [595.28, 841.89];
        const margin = Number(v.m);
        const k = Math.min((pw - margin * 2) / w, (ph - margin * 2) / h);
        doc.addPage([pw, ph]).drawImage(embedded, { x: (pw - w * k) / 2, y: (ph - h * k) / 2, width: w * k, height: h * k });
      }
      return out('imagenes.pdf', await doc.save());
    } }),
  pdf({ slug: 'pdf-a-jpg', en: 'pdf-to-jpg', icon: 'Images', name: ['PDF a JPG', 'PDF to JPG'], desc: ['Convierte cada página en una imagen.', 'Turn each page into an image.'],
    about: ['Dibuja cada página del PDF como una imagen JPG o PNG.', 'Draws every PDF page as a JPG or PNG image.'],
    fields: [F('f', 'select', ['Formato', 'Format'], 'jpg', [['jpg', ['JPG', 'JPG']], ['png', ['PNG', 'PNG']]]),
      F('s', 'select', ['Resolución', 'Resolution'], '2', [['1', ['Normal (72 ppp)', 'Normal (72 dpi)']], ['2', ['Alta (144 ppp)', 'High (144 dpi)']], ['3', ['Muy alta (216 ppp)', 'Very high (216 dpi)']]])],
    run: async ([file], v, { progress }) => {
      const { openPdf, renderPage } = await import('../scripts/pdfview.js');
      let doc;
      try { doc = await openPdf(file); } catch { throw new Fail('No se pudo leer el PDF. Comprueba que no tenga contraseña.'); }
      if (doc.numPages > 100) throw new Fail('El máximo son 100 páginas por archivo.');
      const images = [];
      for (let n = 1; n <= doc.numPages; n++) {
        const canvas = await renderPage(doc, n, { scale: Number(v.s) });
        const blob = await new Promise((ok) => canvas.toBlob(ok, v.f === 'png' ? 'image/png' : 'image/jpeg', 0.92));
        images.push({ name: `${base(file.name)}-${n}.${v.f}`, blob });
        progress(n / doc.numPages);
      }
      return images;
    } }),
  pdf({ slug: 'organizar-paginas-pdf', en: 'organize-pdf-pages', icon: 'LayoutGrid', editor: 'pages', name: ['Organizar Páginas PDF', 'Organize PDF Pages'], desc: ['Reordena, gira y elimina páginas.', 'Reorder, rotate and delete pages.'],
    about: ['Muestra las miniaturas de tu PDF para moverlas, girarlas o quitarlas, y crea un documento nuevo.', 'Shows thumbnails of your PDF so you can move, rotate or remove pages, then builds a new document.'],
    faq: [['¿Se modifica el original?', 'No. Se crea un archivo nuevo.', 'Is the original changed?', 'No. A new file is created.']],
    run: async ([file], v, { state }) => {
      if (!state.pages?.length) throw new Fail('Deja al menos una página.');
      const { PDFDocument, degrees } = await lib();
      const source = await open(file);
      const doc = await PDFDocument.create();
      const copies = await doc.copyPages(source, state.pages.map((p) => p.index));
      copies.forEach((page, i) => {
        page.setRotation(degrees((page.getRotation().angle + state.pages[i].turn) % 360));
        doc.addPage(page);
      });
      return out(`${base(file.name)}-organizado.pdf`, await doc.save());
    } }),
  pdf({ slug: 'numerar-paginas-pdf', en: 'add-page-numbers-to-pdf', icon: 'ListOrdered', name: ['Numerar Páginas PDF', 'Add Page Numbers to PDF'], desc: ['Añade números a las páginas.', 'Stamp numbers on the pages.'],
    about: ['Escribe el número en cada página, en la posición y con el formato que elijas.', 'Writes a number on each page, in the position and style you choose.'],
    fields: [F('p', 'select', ['Posición', 'Position'], 'bc', [['bc', ['Abajo centro', 'Bottom centre']], ['br', ['Abajo derecha', 'Bottom right']], ['tr', ['Arriba derecha', 'Top right']], ['tc', ['Arriba centro', 'Top centre']]]),
      F('f', 'select', ['Formato', 'Style'], 'n', [['n', ['1', '1']], ['t', ['1 / 10', '1 / 10']]]), F('s', 'number', ['Empezar en', 'Start at'], 1)],
    run: async ([file], v) => {
      const { StandardFonts, degrees } = await lib();
      const doc = await open(file);
      const font = await doc.embedFont(StandardFonts.Helvetica);
      const first = Number.isFinite(v.s) ? Math.round(v.s) : 1;
      const total = first + doc.getPageCount() - 1;
      doc.getPages().forEach((page, i) => {
        const view = visual(page);
        const text = v.f === 't' ? `${first + i} / ${total}` : String(first + i);
        const w = font.widthOfTextAtSize(text, 11);
        const x = v.p.endsWith('r') ? view.width - w - 28 : (view.width - w) / 2;
        const y = v.p.startsWith('t') ? view.height - 30 : 20;
        page.drawText(text, { ...view.at(x, y), size: 11, font, rotate: degrees(view.angle) });
      });
      return out(`${base(file.name)}-numerado.pdf`, await doc.save());
    } }),
  pdf({ slug: 'marca-de-agua-pdf', en: 'watermark-pdf', icon: 'Stamp', name: ['Marca de Agua en PDF', 'Watermark PDF'], desc: ['Añade un texto en diagonal a cada página.', 'Add diagonal text to every page.'],
    about: ['Superpone tu texto, en diagonal y semitransparente, en todas las páginas.', 'Lays your text, diagonal and see-through, over every page.'],
    fields: [F('t', 'text', ['Texto', 'Text'], 'BORRADOR'), F('o', 'number', ['Opacidad (%)', 'Opacity (%)'], 20),
      F('k', 'select', ['Color', 'Colour'], 'gray', [['gray', ['Gris', 'Grey']], ['red', ['Rojo', 'Red']], ['blue', ['Azul', 'Blue']]])],
    run: async ([file], v) => {
      const { StandardFonts, degrees, rgb } = await lib();
      const doc = await open(file);
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      const text = v.t.trim();
      if (!text) throw new Fail('Escribe el texto de la marca de agua.');
      try { font.widthOfTextAtSize(text, 10); } catch { throw new Fail(latin); }
      const color = { gray: rgb(0.45, 0.45, 0.45), red: rgb(0.83, 0.18, 0.14), blue: rgb(0.1, 0.3, 0.75) }[v.k];
      for (const page of doc.getPages()) {
        const view = visual(page);
        const slope = Math.atan2(view.height, view.width);
        const size = Math.min(160, (Math.hypot(view.width, view.height) * 0.7) / font.widthOfTextAtSize(text, 1));
        const half = font.widthOfTextAtSize(text, size) / 2;
        const x = view.width / 2 - Math.cos(slope) * half + Math.sin(slope) * size * 0.35;
        const y = view.height / 2 - Math.sin(slope) * half - Math.cos(slope) * size * 0.35;
        page.drawText(text, { ...view.at(x, y), size, font, color, opacity: Math.min(100, Math.max(5, v.o || 20)) / 100, rotate: degrees(view.angle + (slope * 180) / Math.PI) });
      }
      return out(`${base(file.name)}-marca.pdf`, await doc.save());
    } }),
  pdf({ slug: 'firmar-pdf', en: 'sign-pdf', icon: 'Signature', editor: 'sign', name: ['Firmar PDF', 'Sign PDF'], desc: ['Dibuja tu firma y colócala en el documento.', 'Draw your signature and place it on the document.'],
    about: ['Dibuja tu firma o sube una imagen, elige la página y toca donde quieras ponerla.', 'Draw your signature or upload an image, pick the page and tap where it should go.'],
    faq: [['¿Es una firma digital con validez legal?', 'No es una firma electrónica certificada: solo inserta la imagen de tu firma. Para trámites que la exijan usa un certificado digital.', 'Is it a legally certified digital signature?', 'No. It only places a picture of your signature. Where a certified signature is required, use a digital certificate.']],
    run: async ([file], v, { state }) => {
      if (!state.signature) throw new Fail('Dibuja o sube primero tu firma.');
      if (!state.place) throw new Fail('Toca la página donde quieres la firma.');
      const { degrees } = await lib();
      const doc = await open(file);
      const image = await doc.embedPng(state.signature);
      const page = doc.getPage(state.place.page - 1);
      const view = visual(page);
      const width = view.width * state.place.width;
      const height = (width * image.height) / image.width;
      // state.place.x/y es el centro, medido desde arriba a la izquierda.
      const at = view.at(state.place.x * view.width - width / 2, (1 - state.place.y) * view.height - height / 2);
      page.drawImage(image, { ...at, width, height, rotate: degrees(view.angle) });
      return out(`${base(file.name)}-firmado.pdf`, await doc.save());
    } }),
];
