// Cambia aquí el nombre, las categorías y las herramientas.
import generic from '../tools/index.js';

export const SITE = { name: 'DTUP', tagline: 'Herramientas gratuitas, rápidas y sin registro' };

// icon: nombre de un icono de Lucide (ver components/Icon.astro)
export const categories = [
  { id: 'desarrollo', name: 'Desarrollo y Datos', icon: 'Code', description: 'JSON, codificación y conversión de datos.' },
  { id: 'finanzas', name: 'Finanzas y Negocios', icon: 'Wallet', description: 'IVA, préstamos, márgenes y más.' },
  { id: 'pdf', name: 'Herramientas PDF', icon: 'FileText', description: 'Une, divide y gira documentos PDF.' },
  { id: 'generadores', name: 'Generadores', icon: 'Sparkles', description: 'Genera contenido y personaliza los resultados.' },
  { id: 'codigos', name: 'Texto y Códigos', icon: 'Binary', description: 'Formatos, alfabetos y sistemas de codificación.' },
  { id: 'texto', name: 'Herramientas de Texto', icon: 'Type', description: 'Analiza y modifica textos.' },
  { id: 'calculadoras', name: 'Calculadoras', icon: 'Calculator', description: 'Operaciones y conversiones habituales.' },
  { id: 'diseno', name: 'Diseño y Creatividad', icon: 'Palette', description: 'Colores y creación visual.' },
  { id: 'interactivas', name: 'Interactivas', icon: 'MousePointerClick', description: 'Prueba y juega directamente.' },
  { id: 'azar', name: 'Estadística y Azar', icon: 'Dices', description: 'Juegos, decisiones y simulaciones.' },
  { id: 'otras', name: 'Otras Utilidades', icon: 'Wrench', description: 'Herramientas adicionales.' },
];

// La primera categoría es la principal; una herramienta puede estar en varias.
export const tools = [
  { slug: 'unir-pdf', categories: ['pdf'], icon: 'Files', name: 'Unir PDF', description: 'Junta varios PDF en uno.' },
  { slug: 'extraer-paginas-pdf', categories: ['pdf'], icon: 'Scissors', name: 'Extraer Páginas PDF', description: 'Crea un PDF con las páginas que elijas.' },
  { slug: 'rotar-pdf', categories: ['pdf'], icon: 'RotateCw', name: 'Rotar PDF', description: 'Gira todas las páginas.' },
  { slug: 'contrasenas', categories: ['generadores'], icon: 'KeyRound', name: 'Generador de Contraseñas', description: 'Contraseñas seguras y personalizables.' },
  { slug: 'lorem', categories: ['generadores'], icon: 'Text', name: 'Lorem Ipsum', description: 'Texto de relleno por palabras, frases, párrafos o caracteres.' },
  { slug: 'hashtags', categories: ['generadores'], icon: 'Hash', name: 'Generador de Hashtags', description: 'Hashtags a partir de palabras clave.' },
  { slug: 'texto-estilizado', categories: ['generadores', 'texto'], icon: 'WandSparkles', name: 'Texto Estilizado y Fuentes', description: 'Negrita, cursiva, decorativas, glitch e invertido.' },
  { slug: 'paletas', categories: ['generadores', 'diseno'], icon: 'SwatchBook', name: 'Generador de Paletas', description: 'Paletas aleatorias y armónicas en HEX, RGB y HSL.' },
  { slug: 'fechas', categories: ['generadores', 'calculadoras'], icon: 'CalendarClock', name: 'Fechas y Timestamps', description: 'Fecha a Unix Timestamp y viceversa.' },
  { slug: 'timestamps-discord', categories: ['generadores'], icon: 'MessageSquare', name: 'Timestamps de Discord', description: 'Fechas que se adaptan a cada zona horaria.' },
  { slug: 'morse', categories: ['codigos', 'interactivas'], icon: 'RadioTower', name: 'Código Morse', description: 'Convierte en ambos sentidos y reprodúcelo en audio.' },
  { slug: 'binario', categories: ['codigos'], icon: 'Binary', name: 'Texto a Binario', description: 'Binario, hexadecimal y decimal.' },
  { slug: 'cesar', categories: ['codigos'], icon: 'LockKeyhole', name: 'Código César', description: 'Cifra y descifra con desplazamiento.' },
  { slug: 'atbash', categories: ['codigos'], icon: 'ArrowLeftRight', name: 'Código Atbash', description: 'Alfabeto invertido en ambos sentidos.' },
  { slug: 'idioma-p', categories: ['codigos'], icon: 'MessagesSquare', name: 'Idioma de la P', description: 'Convierte texto al idioma de la P y viceversa.' },
  { slug: 'braille', categories: ['codigos'], icon: 'Grip', name: 'Texto a Braille', description: 'Representación visual en Braille.' },
  { slug: 'formatos-texto', categories: ['codigos'], icon: 'CaseSensitive', name: 'Formatos de Texto', description: 'Mayúsculas, camelCase, snake_case y más.' },
  { slug: 'contador', categories: ['texto'], icon: 'ListOrdered', name: 'Contador de Texto', description: 'Caracteres, palabras, frases y párrafos.' },
  { slug: 'texto-invisible', categories: ['texto'], icon: 'EyeOff', name: 'Texto Invisible', description: 'Copia caracteres invisibles.' },
  { slug: 'comparador', categories: ['texto'], icon: 'GitCompare', name: 'Comparador de Textos', description: 'Detecta palabras añadidas y eliminadas.' },
  { slug: 'calculadora', categories: ['calculadoras'], icon: 'Calculator', name: 'Calculadora', description: 'Suma, resta, multiplica y divide.' },
  { slug: 'porcentajes', categories: ['calculadoras'], icon: 'Percent', name: 'Porcentajes', description: 'Porcentajes, descuentos e incrementos.' },
  { slug: 'monedas', categories: ['calculadoras'], icon: 'Coins', name: 'Conversor de Monedas', description: 'EUR, USD, GBP y otras divisas.' },
  { slug: 'unidades', categories: ['calculadoras'], icon: 'Ruler', name: 'Conversor de Unidades', description: 'Longitud, peso, temperatura y más.' },
  { slug: 'color', categories: ['diseno'], icon: 'Pipette', name: 'Selector de Colores', description: 'Códigos HEX, RGB y HSL.' },
  { slug: 'ascii', categories: ['diseno'], icon: 'Image', name: 'Imagen a ASCII', description: 'Convierte una imagen en caracteres.' },
  { slug: 'cps', categories: ['interactivas'], icon: 'MousePointerClick', name: 'Clicks por Segundo', description: 'Mide tu CPS y guarda tu récord.' },
  { slug: 'dado', categories: ['azar'], icon: 'Dices', name: 'Simulador de Dados', description: 'Varios dados, con historial.' },
  { slug: 'cara-o-cruz', categories: ['azar'], icon: 'CircleDollarSign', name: 'Cara o Cruz', description: 'Lanza una moneda y ve las estadísticas.' },
  { slug: 'bola-8', categories: ['azar'], icon: 'CircleHelp', name: 'Bola 8 Mágica', description: 'Respuestas a preguntas de sí o no.' },
  { slug: 'numeros', categories: ['azar'], icon: 'Shuffle', name: 'Números Aleatorios', description: 'Entre un mínimo y un máximo.' },
  { slug: 'hashes', categories: ['otras'], icon: 'Fingerprint', name: 'Comprobador de Hashes', description: 'MD5, SHA-1, SHA-256 y SHA-512.' },
  { slug: 'calendario', categories: ['otras'], icon: 'CalendarDays', name: 'Calendario Anual', description: 'Marca días, anota y exporta.' },
  { slug: 'qr', categories: ['otras'], icon: 'QrCode', name: 'Generador de QR', description: 'Texto, enlaces y Wi-Fi en PNG o SVG.' },
  { slug: 'cronometro', categories: ['otras'], icon: 'Timer', name: 'Cronómetro y Temporizador', description: 'Vueltas y cuenta atrás.' },
];

// Utilidades definidas en src/tools.
tools.push(...generic.map((t) => ({ slug: t.slug, categories: [t.category], icon: t.icon, name: t.name[0], description: t.desc[0] })));

export const toolsIn = (id) => tools.filter((t) => t.categories.includes(id));
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
