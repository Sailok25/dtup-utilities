import { PDFDocument, degrees } from 'pdf-lib';

const open = async (file) => PDFDocument.load(await file.arrayBuffer());

export async function merge(files) {
  const out = await PDFDocument.create();
  for (const file of files) {
    const doc = await open(file);
    (await out.copyPages(doc, doc.getPageIndices())).forEach((p) => out.addPage(p));
  }
  return out.save();
}

// "1-3, 5" → [0, 1, 2, 4]. Devuelve null si no es válido.
export function parsePages(text, total) {
  const pages = [];
  for (const part of text.split(',')) {
    const m = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) return null;
    const a = Number(m[1]), b = Number(m[2] ?? m[1]);
    if (a < 1 || b < a || b > total) return null;
    for (let n = a; n <= b; n++) pages.push(n - 1);
  }
  return pages;
}

export async function extract(file, text) {
  const doc = await open(file);
  const pages = parsePages(text, doc.getPageCount());
  if (!pages) return null;
  const out = await PDFDocument.create();
  (await out.copyPages(doc, pages)).forEach((p) => out.addPage(p));
  return out.save();
}

export async function rotate(file, angle) {
  const doc = await open(file);
  doc.getPages().forEach((p) => p.setRotation(degrees((p.getRotation().angle + angle) % 360)));
  return doc.save();
}
