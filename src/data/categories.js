// Categorías del menú y qué utilidades van en cada una.
export const categories = [
  { id: 'diseno', name: 'Diseño', icon: 'Palette', description: 'Paletas, colores, contraste y código CSS.' },
  { id: 'conversores', name: 'Conversores', icon: 'ArrowLeftRight', description: 'Imágenes, audio, vídeo, monedas, unidades y códigos.' },
  { id: 'texto', name: 'Texto', icon: 'Type', description: 'Genera, transforma y analiza texto.' },
  { id: 'aleatoriedad', name: 'Aleatoriedad', icon: 'Dices', description: 'Dados, monedas y números al azar.' },
  { id: 'tiempo', name: 'Tiempo', icon: 'Timer', description: 'Fechas, horas, cronómetros y calendarios.' },
  { id: 'calculadoras', name: 'Calculadoras', icon: 'Calculator', description: 'Matemáticas, geometría y finanzas.' },
  { id: 'desarrollo', name: 'Desarrollo', icon: 'Code', description: 'JSON, codificación y conversión de datos.' },
  { id: 'multimedia', name: 'Multimedia', icon: 'Clapperboard', description: 'Edita imágenes, audio y vídeo.' },
  { id: 'pdf', name: 'PDF', icon: 'FileText', description: 'Une, divide y gira documentos PDF.' },
  { id: 'herramientas', name: 'Herramientas', icon: 'Wrench', description: 'QR, imágenes y otras utilidades.' },
];

const GROUPS = {
  diseno: 'paletas color ascii generador-degradados generador-sombras-css generador-border-radius generador-glassmorphism contraste-wcag mezclador-de-colores cmyk-rgb',
  conversores: 'convertir-imagen convertir-audio convertir-video monedas unidades binario morse braille cesar atbash idioma-p numeros-romanos conversor-presion conversor-energia conversor-potencia conversor-datos conversor-frecuencia conversor-angulos',
  texto: 'contrasenas lorem hashtags texto-estilizado texto-invisible contador comparador formatos-texto codigo-nato',
  aleatoriedad: 'dado cara-o-cruz bola-8 numeros generador-uuid',
  tiempo: 'fechas timestamps-discord cronometro calendario conversor-tiempo calculadora-edad diferencia-entre-fechas sumar-dias numero-de-semana horas-trabajadas conversor-zonas-horarias',
  herramientas: 'qr hashes cps',
};

// Lo que no está en la lista se queda según su categoría de origen.
export function categoryOf(slug, original) {
  const found = Object.keys(GROUPS).find((id) => GROUPS[id].split(' ').includes(slug));
  if (found) return found;
  return { finanzas: 'calculadoras' }[original] ?? original;
}
