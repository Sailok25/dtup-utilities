import generic from '../tools/index.js';
import filetools from '../filetools/index.js';

// Textos SEO de cada herramienta. Edítalos para mejorarlos.
export const SEO = {
  "convertir-imagen": {"title": "Conversor de imágenes online gratis", "description": "Convierte JPG, PNG, WEBP, GIF, BMP, SVG, ICO, TIFF y PDF sin subir tus fotos.", "how": "", "question": "¿Se suben mis fotos?", "answer": "No. Se convierten en tu navegador."},
  "convertir-audio": {"title": "Conversor de audio online gratis", "description": "Convierte MP3, WAV, M4A, OGG, FLAC y AAC, o crea un MP4, sin subir archivos.", "how": "", "question": "¿Se suben mis audios?", "answer": "No. Se convierten en tu navegador."},
  "convertir-video": {"title": "Conversor de vídeo online gratis", "description": "Convierte MP4, WEBM, MOV, MKV, AVI y GIF en tu navegador, sin subir archivos.", "how": "", "question": "¿Se suben mis vídeos?", "answer": "No. Se convierten en tu navegador."},
  "unir-pdf": {"title": "Unir PDF online gratis", "description": "Junta varios archivos PDF en un solo documento sin subirlos a ningún servidor.", "how": "Elige dos o más PDF y descarga el resultado.", "question": "¿Se suben mis documentos?", "answer": "No. Se procesan en tu navegador."},
  "extraer-paginas-pdf": {"title": "Extraer páginas de un PDF", "description": "Crea un PDF nuevo solo con las páginas que necesites.", "how": "Elige el PDF, indica las páginas y descarga.", "question": "¿Se modifica el original?", "answer": "No. Se crea un archivo nuevo."},
  "rotar-pdf": {"title": "Rotar PDF online", "description": "Gira las páginas de un PDF 90, 180 o 270 grados.", "how": "Elige el PDF y el giro, y descarga.", "question": "¿Puedo girar una sola página?", "answer": "De momento se giran todas."},
  "contrasenas": {
    "title": "Generador de contraseñas seguras online",
    "description": "Crea contraseñas aleatorias de 8 a 64 caracteres con mayúsculas, números y símbolos, sin registro.",
    "how": "Elige la longitud y los tipos de caracteres, genera y copia el resultado.",
    "question": "¿Se envía mi contraseña a algún servidor?",
    "answer": "No. Se genera en tu navegador con la Web Crypto API."
  },
  "lorem": {
    "title": "Generador de Lorem Ipsum online",
    "description": "Genera texto de relleno por párrafos, frases, palabras o caracteres para tus diseños.",
    "how": "Indica la cantidad y el tipo, pulsa Generar y copia el texto.",
    "question": "¿Para qué sirve el Lorem Ipsum?",
    "answer": "Para ver cómo queda un diseño antes de tener el texto definitivo."
  },
  "hashtags": {
    "title": "Generador de hashtags para redes sociales",
    "description": "Crea ideas de hashtags a partir de tus palabras clave para Instagram, TikTok y otras redes.",
    "how": "Escribe varias palabras separadas por comas y copia los hashtags.",
    "question": "¿Son los hashtags más populares?",
    "answer": "No. Son combinaciones de tus palabras; revisa en cada red cuáles se usan."
  },
  "texto-estilizado": {
    "title": "Letras bonitas y texto estilizado para copiar",
    "description": "Convierte tu texto en negrita, cursiva, gótica, burbujas, glitch o invertido con caracteres Unicode.",
    "how": "Escribe tu texto y copia el estilo que prefieras.",
    "question": "¿Funcionan en todas las apps?",
    "answer": "No siempre. Depende de las fuentes y de lo que permita cada app."
  },
  "paletas": {
    "title": "Generador de paletas de colores",
    "description": "Crea paletas complementarias, análogas, monocromáticas o tríadas y copia sus códigos HEX, RGB y HSL.",
    "how": "Elige un color base y una armonía, o pide una paleta aleatoria.",
    "question": "¿Qué son los colores complementarios?",
    "answer": "Los que están en lados opuestos de la rueda de color."
  },
  "fechas": {
    "title": "Conversor de Unix Timestamp a fecha",
    "description": "Convierte un timestamp Unix a fecha y una fecha a timestamp, en segundos o milisegundos.",
    "how": "Introduce una fecha o un timestamp y copia la conversión.",
    "question": "¿Qué es el Unix Timestamp?",
    "answer": "El tiempo transcurrido desde el 1 de enero de 1970 a las 00:00 UTC."
  },
  "timestamps-discord": {
    "title": "Generador de timestamps para Discord",
    "description": "Crea códigos de fecha y hora para Discord que cada persona ve en su zona horaria.",
    "how": "Elige fecha, hora y zona, copia un formato y pégalo en Discord.",
    "question": "¿Qué significa el formato R?",
    "answer": "Muestra un tiempo relativo, como cuánto falta o cuánto ha pasado."
  },
  "morse": {
    "title": "Traductor de código Morse con audio",
    "description": "Traduce texto a Morse y Morse a texto, y escúchalo a la velocidad que quieras.",
    "how": "Escribe el texto o el código, convierte y pulsa Reproducir.",
    "question": "¿Cómo se separan las palabras?",
    "answer": "Con una barra (/); las letras se separan con un espacio."
  },
  "binario": {
    "title": "Traductor de texto a binario y hexadecimal",
    "description": "Convierte texto a binario, hexadecimal o decimal, y al revés.",
    "how": "Elige el sistema, escribe y pulsa el sentido de la conversión.",
    "question": "¿Qué codificación usa?",
    "answer": "UTF-8, así que las tildes pueden ocupar más de un byte."
  },
  "cesar": {
    "title": "Cifrado César: cifrar y descifrar online",
    "description": "Cifra o descifra mensajes con el código César y el desplazamiento que elijas.",
    "how": "Escribe el texto, elige el desplazamiento y el modo.",
    "question": "¿Es un cifrado seguro?",
    "answer": "No. Se rompe fácilmente y solo sirve para juegos o aprendizaje."
  },
  "atbash": {
    "title": "Cifrado Atbash online",
    "description": "Cifra y descifra texto con Atbash, que invierte el orden del alfabeto.",
    "how": "Escribe el texto; la conversión es automática.",
    "question": "¿Cómo descifro un mensaje?",
    "answer": "Pega el texto cifrado: Atbash funciona igual en ambos sentidos."
  },
  "idioma-p": {
    "title": "Traductor al idioma de la P",
    "description": "Convierte frases al idioma de la P y tradúcelas de vuelta al español.",
    "how": "Elige el sentido y escribe tu frase.",
    "question": "¿Cómo funciona el idioma de la P?",
    "answer": "Después de cada vocal se añade una p y se repite la vocal."
  },
  "braille": {
    "title": "Traductor de texto a Braille",
    "description": "Convierte texto en español a caracteres Braille Unicode.",
    "how": "Escribe el texto y copia el resultado.",
    "question": "¿Sirve para imprimir en relieve?",
    "answer": "No. Es una representación visual; para imprimir usa software especializado."
  },
  "formatos-texto": {
    "title": "Convertir a mayúsculas, minúsculas, camelCase y más",
    "description": "Cambia el formato de un texto a mayúsculas, minúsculas, camelCase, snake_case o kebab-case.",
    "how": "Pega tu texto y copia el formato que necesites.",
    "question": "¿Qué es camelCase?",
    "answer": "Palabras unidas en las que cada una, salvo la primera, empieza en mayúscula."
  },
  "contador": {
    "title": "Contador de caracteres y palabras online",
    "description": "Cuenta caracteres, palabras, frases y párrafos de cualquier texto al instante.",
    "how": "Escribe o pega el texto y consulta las cifras.",
    "question": "¿Cuentan los espacios?",
    "answer": "Se muestran dos cifras: con espacios y sin ellos."
  },
  "texto-invisible": {
    "title": "Texto invisible para copiar y pegar",
    "description": "Copia espacios y caracteres invisibles para mensajes en blanco o nombres vacíos.",
    "how": "Elige el carácter y la cantidad, y pulsa copiar.",
    "question": "¿Funciona en todos los juegos y apps?",
    "answer": "No. Algunas eliminan estos caracteres; prueba con otro tipo."
  },
  "comparador": {
    "title": "Comparador de textos online",
    "description": "Compara dos textos y detecta las palabras añadidas y eliminadas.",
    "how": "Pega el original a un lado y la versión nueva al otro.",
    "question": "¿Se guardan mis textos?",
    "answer": "No. La comparación se hace en tu navegador."
  },
  "calculadora": {
    "title": "Calculadora online sencilla",
    "description": "Suma, resta, multiplica y divide, con paréntesis y decimales.",
    "how": "Usa los botones o escribe la operación y pulsa Enter.",
    "question": "¿Respeta el orden de las operaciones?",
    "answer": "Sí. Multiplica y divide antes de sumar y restar."
  },
  "porcentajes": {
    "title": "Calculadora de porcentajes y descuentos",
    "description": "Calcula porcentajes, descuentos, incrementos y diferencias porcentuales.",
    "how": "Introduce los dos valores y lee el resultado que necesites.",
    "question": "¿Cómo se calcula un descuento?",
    "answer": "Se multiplica el precio por 1 menos el porcentaje dividido entre 100."
  },
  "monedas": {
    "title": "Conversor de monedas y divisas",
    "description": "Convierte euros, dólares, libras, yenes y otras divisas con tasas diarias de referencia.",
    "how": "Escribe el importe y elige las dos monedas.",
    "question": "¿Es el cambio que me aplicará mi banco?",
    "answer": "No necesariamente. Los bancos suelen añadir comisiones o margen."
  },
  "unidades": {
    "title": "Conversor de unidades: longitud, peso y temperatura",
    "description": "Convierte longitud, peso, temperatura, velocidad, volumen y superficie.",
    "how": "Elige la magnitud, el valor y las unidades.",
    "question": "¿Cómo paso de Celsius a Fahrenheit?",
    "answer": "Multiplica por 1,8 y suma 32."
  },
  "color": {
    "title": "Selector de colores HEX, RGB y HSL",
    "description": "Elige un color y copia su código HEX, RGB o HSL.",
    "how": "Abre el selector, elige un color y copia el formato.",
    "question": "¿Qué es un código HEX?",
    "answer": "Una forma de escribir un color RGB con seis cifras hexadecimales."
  },
  "ascii": {
    "title": "Convertir imagen a arte ASCII",
    "description": "Transforma una imagen en caracteres ASCII, ajusta el detalle y descarga el resultado.",
    "how": "Sube una imagen y ajusta ancho y contraste.",
    "question": "¿Se sube mi imagen a internet?",
    "answer": "No. Se procesa en tu navegador."
  },
  "cps": {
    "title": "Test de clics por segundo (CPS)",
    "description": "Mide tus clics por segundo en pruebas de 1, 5, 10 o 30 segundos.",
    "how": "Elige la duración y empieza a hacer clic.",
    "question": "¿Se guarda mi récord?",
    "answer": "Sí, solo en el almacenamiento de tu navegador."
  },
  "dado": {
    "title": "Dado virtual online de X caras",
    "description": "Tira dados de 4, 6, 8, 10, 12, 20, 100 o las caras que quieras.",
    "how": "Elige cuántos dados y caras, y pulsa Tirar.",
    "question": "¿Qué significa 2d6?",
    "answer": "Dos dados de seis caras."
  },
  "cara-o-cruz": {
    "title": "Cara o cruz online",
    "description": "Lanza una moneda virtual y consulta las estadísticas de tus tiradas.",
    "how": "Pulsa Lanzar moneda tantas veces como quieras.",
    "question": "¿Las dos opciones tienen la misma probabilidad?",
    "answer": "Sí, cada una tiene un 50 % en cada lanzamiento."
  },
  "bola-8": {
    "title": "Bola 8 mágica online",
    "description": "Haz una pregunta de sí o no y deja que la bola 8 responda al azar.",
    "how": "Escribe tu pregunta y agita la bola.",
    "question": "¿Predice el futuro?",
    "answer": "No. Las respuestas son aleatorias y solo para entretenerse."
  },
  "numeros": {
    "title": "Generador de números aleatorios",
    "description": "Genera números al azar entre un mínimo y un máximo, con o sin repetidos.",
    "how": "Indica el rango y la cantidad, y pulsa Generar.",
    "question": "¿Sirve para sorteos?",
    "answer": "Para sorteos informales. Los oficiales pueden exigir un sistema verificable."
  },
  "hashes": {
    "title": "Generador de hash MD5, SHA-1, SHA-256 y SHA-512",
    "description": "Calcula y compara hashes de textos o archivos en tu navegador.",
    "how": "Escribe un texto o elige un archivo y compara el resultado.",
    "question": "¿Se puede recuperar el texto de un hash?",
    "answer": "No se descifra, pero los textos débiles se pueden adivinar probando."
  },
  "calendario": {
    "title": "Calendario anual para marcar y exportar",
    "description": "Consulta cualquier año entre 1900 y 2100, anota días y expórtalo a PDF, JPG o Excel.",
    "how": "Elige el año, toca un día y añade tu nota.",
    "question": "¿Dónde se guardan las notas?",
    "answer": "Solo en tu navegador. Expórtalas si quieres conservarlas."
  },
  "qr": {
    "title": "Generador de códigos QR gratis",
    "description": "Crea códigos QR para enlaces, texto o Wi-Fi y descárgalos en PNG o SVG.",
    "how": "Elige el tipo, escribe el contenido y descarga el código.",
    "question": "¿Caducan los códigos QR?",
    "answer": "El código no, porque contiene el dato. Un enlace sí puede dejar de funcionar."
  },
  "cronometro": {
    "title": "Cronómetro y temporizador online",
    "description": "Cronómetro con vueltas y cuenta atrás con aviso sonoro.",
    "how": "Inicia el cronómetro o define minutos y segundos.",
    "question": "¿Puedo cerrar la pestaña?",
    "answer": "No. Al cerrarla se pierden el tiempo y las vueltas."
  }
};

const HOW = 'Rellena los campos: el resultado se actualiza al momento y puedes copiarlo.';
for (const t of generic) SEO[t.slug] = {
  title: `${t.name[0]} online gratis`, description: `${t.desc[0]} Gratis y sin registro.`, about: `${t.desc[0]} ${t.info[0]}`, how: HOW,
  question: '¿Se envían mis datos a un servidor?', answer: 'No. El cálculo se hace en tu navegador.',
};

for (const t of filetools) SEO[t.slug] = {
  title: `${t.name[0]} online gratis`, description: `${t.desc[0]} Gratis y sin registro.`, about: t.about[0], how: '',
  question: t.faq[0]?.[0], answer: t.faq[0]?.[1],
};
