// Lectura y vista previa de PDF con pdf.js.
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc = worker;

export const openPdf = async (file) => pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;

// Dibuja una página. width en píxeles, o scale respecto a 72 ppp.
export async function renderPage(doc, number, { width, scale }) {
  const page = await doc.getPage(number);
  const viewport = page.getViewport({ scale: scale ?? width / page.getViewport({ scale: 1 }).width });
  const canvas = Object.assign(document.createElement('canvas'), { width: Math.floor(viewport.width), height: Math.floor(viewport.height) });
  await page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise;
  return canvas;
}
