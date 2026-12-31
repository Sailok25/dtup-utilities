// Categorías y qué utilidades van en cada una.
// Las de NAV son las únicas que aparecen en la barra de navegación.
export const NAV = ['generadores', 'conversores', 'aleatoriedad'];
export const categories = [
  { id: 'generadores', name: 'Generadores', icon: 'WandSparkles', description: 'Contraseñas, textos, paletas, códigos QR y más.' },
  { id: 'conversores', name: 'Conversores', icon: 'ArrowLeftRight', description: 'Imágenes, audio, vídeo, monedas, unidades y códigos.' },
  { id: 'aleatoriedad', name: 'Aleatoriedad', icon: 'Dices', description: 'Dados, monedas y números al azar.' },
  { id: 'diseno', name: 'Diseño', icon: 'Palette', description: 'Colores, contraste y utilidades de diseño.' },
  { id: 'texto', name: 'Texto', icon: 'Type', description: 'Genera, transforma y analiza texto.' },
  { id: 'tiempo', name: 'Tiempo', icon: 'Timer', description: 'Fechas, horas, cronómetros y calendarios.' },
  { id: 'calculadoras', name: 'Calculadoras', icon: 'Calculator', description: 'Matemáticas, geometría y finanzas.' },
  { id: 'desarrollo', name: 'Desarrollo', icon: 'Code', description: 'JSON, codificación y conversión de datos.' },
  { id: 'multimedia', name: 'Multimedia', icon: 'Clapperboard', description: 'Edita imágenes, audio y vídeo.' },
  { id: 'pdf', name: 'PDF', icon: 'FileText', description: 'Une, divide y gira documentos PDF.' },
  { id: 'herramientas', name: 'Herramientas', icon: 'Wrench', description: 'Hashes, velocidad de clic y otras utilidades.' },
];

const GROUPS = {
  generadores: 'contrasenas lorem hashtags texto-estilizado texto-invisible paletas qr generador-degradados generador-sombras-css generador-border-radius generador-glassmorphism generador-uuid generador-hmac timestamps-discord',
  diseno: 'color ascii contraste-wcag mezclador-de-colores cmyk-rgb',
  conversores: 'convertir-imagen convertir-audio convertir-video monedas unidades binario morse braille cesar atbash idioma-p numeros-romanos conversor-presion conversor-energia conversor-potencia conversor-datos conversor-frecuencia conversor-angulos',
  texto: 'contador comparador formatos-texto codigo-nato',
  aleatoriedad: 'dado cara-o-cruz bola-8 numeros',
  tiempo: 'fechas cronometro calendario conversor-tiempo calculadora-edad diferencia-entre-fechas sumar-dias numero-de-semana horas-trabajadas conversor-zonas-horarias',
  herramientas: 'hashes cps',
};

// Lo que no está en la lista se queda según su categoría de origen.
export function categoryOf(slug, original) {
  const found = Object.keys(GROUPS).find((id) => GROUPS[id].split(' ').includes(slug));
  if (found) return found;
  return { finanzas: 'calculadoras' }[original] ?? original;
}
