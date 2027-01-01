// Categorías, subcategorías y qué herramientas van en cada una, en el orden en que se muestran.
//
// Para clasificar una herramienta nueva:
//   ¿Crea algo nuevo?                                    → generadores
//   ¿Transforma un formato, unidad o representación?     → conversores
//   ¿El resultado depende del azar?                      → aleatoriedad
//   ¿Trabaja con colores, imágenes o aspectos visuales?  → diseno
//   ¿Modifica, limpia o analiza texto?                   → texto
//   ¿Trabaja con fechas, horas o calendarios?            → tiempo
//   ¿Resuelve una operación o problema numérico?         → calculadoras
//   ¿Trabaja con código, datos o programación?           → desarrollo
//   ¿Edita archivos de imagen, audio o vídeo?            → multimedia
//   ¿Trabaja específicamente con documentos PDF?         → pdf
//   ¿No encaja razonablemente en ninguna anterior?       → utilidades

// Las de NAV son las únicas que aparecen en la barra de navegación.
export const NAV = ['generadores', 'conversores', 'aleatoriedad'];

// groups: [subcategoría, herramientas]. Sin subcategorías, el nombre es null.
export const categories = [
  {
    id: 'generadores', name: 'Generadores', icon: 'WandSparkles',
    description: 'Herramientas que crean algo nuevo a partir de parámetros o preferencias.',
    groups: [
      [null, 'contrasenas hashtags texto-estilizado texto-invisible paletas qr generador-uuid generador-hmac generador-degradados generador-sombras-css generador-border-radius generador-glassmorphism lorem'],
    ],
  },
  {
    id: 'conversores', name: 'Conversores', icon: 'ArrowLeftRight',
    description: 'Herramientas que transforman algo de un formato, unidad o representación a otra.',
    groups: [
      ['Archivos', 'convertir-imagen convertir-audio convertir-video heic-a-jpg'],
      ['Monedas', 'monedas'],
      ['Unidades', 'unidades conversor-presion conversor-energia conversor-potencia conversor-datos conversor-frecuencia conversor-angulos'],
      ['Códigos y representaciones', 'morse binario braille cesar atbash idioma-p numeros-romanos'],
    ],
  },
  {
    id: 'aleatoriedad', name: 'Aleatoriedad', icon: 'Dices',
    description: 'Herramientas que producen resultados aleatorios o permiten tomar decisiones al azar.',
    groups: [
      [null, 'dado cara-o-cruz bola-8 numeros ruleta'],
    ],
  },
  {
    id: 'diseno', name: 'Diseño', icon: 'Palette',
    description: 'Herramientas relacionadas con colores, composición y representación visual.',
    groups: [
      [null, 'color mezclador-de-colores contraste-wcag cmyk-rgb ascii'],
    ],
  },
  {
    id: 'texto', name: 'Texto', icon: 'Type',
    description: 'Herramientas que analizan, modifican, limpian u organizan texto existente.',
    groups: [
      ['Transformación', 'formatos-texto invertir-texto invertir-palabras repetir-texto prefijos-y-sufijos'],
      ['Limpieza y organización', 'eliminar-espacios eliminar-saltos-de-linea eliminar-duplicados ordenar-lineas buscar-y-reemplazar'],
      ['Análisis', 'contador comparador tiempo-de-lectura palabras-repetidas'],
      ['Otros', 'codigo-nato'],
    ],
  },
  {
    id: 'tiempo', name: 'Tiempo', icon: 'Timer',
    description: 'Herramientas relacionadas con fechas, horas y medición del tiempo.',
    groups: [
      [null, 'fechas calendario cronometro pomodoro conversor-tiempo conversor-zonas-horarias calculadora-edad diferencia-entre-fechas sumar-dias numero-de-semana horas-trabajadas timestamps-discord'],
    ],
  },
  {
    id: 'calculadoras', name: 'Calculadoras', icon: 'Calculator',
    description: 'Herramientas que resuelven operaciones matemáticas o financieras.',
    groups: [
      ['Básicas', 'calculadora porcentajes regla-de-tres'],
      ['Matemáticas', 'media-mediana-moda mcm-y-mcd calculadora-fracciones numeros-primos potencias-y-raices'],
      ['Geometría', 'area-circulo area-triangulo area-rectangulo volumen-cubo volumen-cilindro teorema-de-pitagoras'],
      ['Finanzas', 'calculadora-iva calculadora-margen calculadora-prestamos interes-compuesto calculadora-propinas punto-de-equilibrio'],
    ],
  },
  {
    id: 'desarrollo', name: 'Desarrollo', icon: 'Code',
    description: 'Herramientas específicas para programación, datos y codificación técnica.',
    groups: [
      ['JSON y YAML', 'formateador-json minificador-json escapar-json json-a-yaml yaml-a-json'],
      ['Tablas y datos', 'csv-a-json json-a-csv csv-a-tsv csv-a-tabla-markdown transponer-csv'],
      ['Codificación', 'base64 codificar-url entidades-html decodificador-jwt'],
      ['Formateadores', 'formatear-html formatear-css formatear-javascript formatear-sql'],
      ['Otras', 'probador-regex vista-previa-markdown'],
    ],
  },
  {
    id: 'multimedia', name: 'Multimedia', icon: 'Clapperboard',
    description: 'Herramientas que editan archivos multimedia, sin cambiar necesariamente su formato.',
    groups: [
      ['Imagen', 'comprimir-imagen redimensionar-imagen recortar-imagen girar-imagen marca-de-agua-imagen quitar-metadatos'],
      ['Audio', 'recortar-audio unir-audios grabar-voz'],
      ['Vídeo', 'recortar-video comprimir-video quitar-audio-de-video grabar-pantalla'],
    ],
  },
  {
    id: 'pdf', name: 'PDF', icon: 'FileText',
    description: 'Herramientas especializadas en manipulación de documentos PDF.',
    groups: [
      [null, 'unir-pdf extraer-paginas-pdf organizar-paginas-pdf rotar-pdf jpg-a-pdf pdf-a-jpg numerar-paginas-pdf marca-de-agua-pdf firmar-pdf'],
    ],
  },
  {
    id: 'utilidades', name: 'Utilidades', icon: 'Wrench',
    description: 'Herramientas pequeñas que no pertenecen claramente a ninguna de las anteriores.',
    groups: [
      [null, 'cps hashes'],
    ],
  },
];

const slugsOf = (category) => category.groups.flatMap(([, slugs]) => slugs.split(' '));

// Lo que no está en ninguna lista se queda según su categoría de origen.
export function categoryOf(slug, original) {
  const found = categories.find((c) => slugsOf(c).includes(slug));
  if (found) return found.id;
  return { finanzas: 'calculadoras', herramientas: 'utilidades' }[original] ?? original;
}

// Reparte las herramientas de una categoría en sus subcategorías.
export function groupTools(category, list) {
  const bySlug = new Map(list.map((tool) => [tool.slug, tool]));
  const groups = category.groups.map(([name, slugs]) => ({
    name,
    tools: slugs.split(' ').map((slug) => bySlug.get(slug)).filter(Boolean),
  }));
  const listed = new Set(slugsOf(category));
  const rest = list.filter((tool) => !listed.has(tool.slug));
  if (rest.length) groups.push({ name: 'Más', tools: rest });
  return groups.filter((group) => group.tools.length);
}
