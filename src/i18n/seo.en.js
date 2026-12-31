import filetools from '../filetools/index.js';
import generic from '../tools/index.js';

export const SEO_EN = {
  "convertir-imagen": {"title": "Free online image converter", "description": "Convert JPG, PNG, WEBP, GIF, BMP, SVG, ICO, TIFF and PDF without uploading your photos.", "how": "", "question": "Are my photos uploaded?", "answer": "No. They are converted in your browser."},
  "convertir-audio": {"title": "Free online audio converter", "description": "Convert MP3, WAV, M4A, OGG, FLAC and AAC, or make an MP4, without uploading files.", "how": "", "question": "Are my files uploaded?", "answer": "No. They are converted in your browser."},
  "convertir-video": {"title": "Free online video converter", "description": "Convert MP4, WEBM, MOV, MKV, AVI and GIF in your browser, without uploading files.", "how": "", "question": "Are my videos uploaded?", "answer": "No. They are converted in your browser."},
  "unir-pdf": {"title": "Merge PDF files online for free", "description": "Combine several PDFs into one without uploading them.", "how": "Choose two or more PDFs and download the result.", "question": "Are my documents uploaded?", "answer": "No. They are processed in your browser."},
  "extraer-paginas-pdf": {"title": "Extract pages from a PDF", "description": "Create a new PDF with only the pages you need.", "how": "Choose the PDF, enter the pages and download.", "question": "Is the original changed?", "answer": "No. A new file is created."},
  "rotar-pdf": {"title": "Rotate a PDF online", "description": "Turn the pages of a PDF by 90, 180 or 270 degrees.", "how": "Choose the PDF and angle, then download.", "question": "Can I rotate a single page?", "answer": "For now all pages are rotated."},
  "contrasenas": {
    "title": "Free secure password generator",
    "description": "Create random passwords from 8 to 64 characters with uppercase, numbers and symbols.",
    "how": "Choose length and character types, generate and copy.",
    "question": "Is my password sent to a server?",
    "answer": "No. It is generated in your browser with the Web Crypto API."
  },
  "lorem": {
    "title": "Lorem Ipsum generator online",
    "description": "Generate placeholder text by paragraphs, sentences, words or characters.",
    "how": "Pick amount and type, press Generate and copy.",
    "question": "What is Lorem Ipsum for?",
    "answer": "Previewing a design before the final text exists."
  },
  "hashtags": {
    "title": "Hashtag generator for social media",
    "description": "Create hashtag ideas from your keywords.",
    "how": "Type keywords separated by commas and copy the hashtags.",
    "question": "Are these trending hashtags?",
    "answer": "No. They are combinations of your words."
  },
  "texto-estilizado": {
    "title": "Fancy text generator: copy and paste fonts",
    "description": "Turn text into bold, italic, gothic, bubble, glitch or upside-down Unicode styles.",
    "how": "Type your text and copy the style you like.",
    "question": "Do they work in every app?",
    "answer": "Not always. It depends on the app and its fonts."
  },
  "paletas": {
    "title": "Colour palette generator",
    "description": "Create complementary, analogous, monochrome or triadic palettes.",
    "how": "Pick a base colour and harmony, or get a random palette.",
    "question": "What are complementary colours?",
    "answer": "Colours on opposite sides of the colour wheel."
  },
  "fechas": {
    "title": "Unix timestamp converter",
    "description": "Convert Unix timestamps to dates and back, in seconds or milliseconds.",
    "how": "Enter a date or timestamp and copy the result.",
    "question": "What is a Unix timestamp?",
    "answer": "The time elapsed since 1 January 1970 00:00 UTC."
  },
  "timestamps-discord": {
    "title": "Discord timestamp generator",
    "description": "Create date codes that each Discord user sees in their own time zone.",
    "how": "Choose date, time and zone, then copy a format.",
    "question": "What does the R format do?",
    "answer": "It shows relative time, such as how long until an event."
  },
  "morse": {
    "title": "Morse code translator with audio",
    "description": "Translate text to Morse and back, and listen to it.",
    "how": "Type text or code, convert and press Play.",
    "question": "How are words separated?",
    "answer": "With a slash; letters are separated by a space."
  },
  "binario": {
    "title": "Text to binary and hex converter",
    "description": "Convert text to binary, hexadecimal or decimal and back.",
    "how": "Choose a system, type and pick a direction.",
    "question": "Which encoding is used?",
    "answer": "UTF-8."
  },
  "cesar": {
    "title": "Caesar cipher encoder and decoder",
    "description": "Encrypt or decrypt messages with any shift.",
    "how": "Type the text, choose the shift and mode.",
    "question": "Is it secure?",
    "answer": "No. It is easy to break and meant for games or learning."
  },
  "atbash": {
    "title": "Atbash cipher online",
    "description": "Encode and decode text with the reversed alphabet.",
    "how": "Type your text; conversion is automatic.",
    "question": "How do I decode?",
    "answer": "Paste the encoded text: Atbash works both ways."
  },
  "idioma-p": {
    "title": "Spanish P language translator",
    "description": "Convert Spanish phrases into the P language game and back.",
    "how": "Choose a direction and type your phrase.",
    "question": "How does it work?",
    "answer": "A p and the same vowel are added after each vowel."
  },
  "braille": {
    "title": "Text to Braille translator",
    "description": "Convert text to Unicode Braille characters using Spanish Braille signs.",
    "how": "Type the text and copy the result.",
    "question": "Is it embossable?",
    "answer": "No. It is a visual representation; signs follow Spanish Braille."
  },
  "formatos-texto": {
    "title": "Case converter: uppercase, camelCase and more",
    "description": "Change text to uppercase, lowercase, camelCase, snake_case or kebab-case.",
    "how": "Paste your text and copy the format you need.",
    "question": "What is camelCase?",
    "answer": "Joined words where each one after the first is capitalised."
  },
  "contador": {
    "title": "Word and character counter",
    "description": "Count characters, words, sentences and paragraphs instantly.",
    "how": "Type or paste your text.",
    "question": "Are spaces counted?",
    "answer": "You get both figures, with and without spaces."
  },
  "texto-invisible": {
    "title": "Invisible text to copy and paste",
    "description": "Copy invisible characters for blank messages or empty names.",
    "how": "Choose a character and amount, then copy.",
    "question": "Does it work everywhere?",
    "answer": "No. Some apps remove these characters."
  },
  "comparador": {
    "title": "Text compare tool online",
    "description": "Compare two texts and find added and removed words.",
    "how": "Paste the original and the new version.",
    "question": "Are my texts stored?",
    "answer": "No. The comparison happens in your browser."
  },
  "calculadora": {
    "title": "Simple online calculator",
    "description": "Add, subtract, multiply and divide with brackets and decimals.",
    "how": "Use the buttons or type and press Enter.",
    "question": "Is operator order respected?",
    "answer": "Yes, multiplication and division come first."
  },
  "porcentajes": {
    "title": "Percentage and discount calculator",
    "description": "Work out percentages, discounts, increases and differences.",
    "how": "Enter two values and read the result.",
    "question": "How is a discount calculated?",
    "answer": "Price times one minus the percentage divided by 100."
  },
  "monedas": {
    "title": "Currency converter",
    "description": "Convert euros, dollars, pounds, yen and more with daily reference rates.",
    "how": "Enter an amount and choose two currencies.",
    "question": "Is this my bank's rate?",
    "answer": "Not necessarily. Banks often add fees or a margin."
  },
  "unidades": {
    "title": "Unit converter: length, weight, temperature",
    "description": "Convert length, weight, temperature, speed, volume and area.",
    "how": "Choose the quantity, value and units.",
    "question": "Celsius to Fahrenheit?",
    "answer": "Multiply by 1.8 and add 32."
  },
  "color": {
    "title": "HEX, RGB and HSL colour picker",
    "description": "Pick a colour and copy its codes.",
    "how": "Open the picker and copy a format.",
    "question": "What is a HEX code?",
    "answer": "An RGB colour written with six hexadecimal digits."
  },
  "ascii": {
    "title": "Image to ASCII art converter",
    "description": "Turn an image into ASCII characters and download it.",
    "how": "Upload an image and adjust width and contrast.",
    "question": "Is my image uploaded?",
    "answer": "No. It is processed in your browser."
  },
  "cps": {
    "title": "Clicks per second (CPS) test",
    "description": "Measure your clicking speed over 1, 5, 10 or 30 seconds.",
    "how": "Choose a duration and start clicking.",
    "question": "Is my record saved?",
    "answer": "Yes, only in your browser."
  },
  "dado": {
    "title": "Online dice roller with any sides",
    "description": "Roll d4, d6, d8, d10, d12, d20, d100 or custom dice.",
    "how": "Choose dice and sides, then roll.",
    "question": "What does 2d6 mean?",
    "answer": "Two six-sided dice."
  },
  "cara-o-cruz": {
    "title": "Flip a coin online",
    "description": "Toss a virtual coin and track your results.",
    "how": "Press Flip coin.",
    "question": "Are both sides equally likely?",
    "answer": "Yes, 50% each time."
  },
  "bola-8": {
    "title": "Magic 8 ball online",
    "description": "Ask a yes or no question and get a random answer.",
    "how": "Type your question and shake.",
    "question": "Can it predict the future?",
    "answer": "No. Answers are random."
  },
  "numeros": {
    "title": "Random number generator",
    "description": "Generate numbers in a range, with or without repeats.",
    "how": "Set range and amount, then generate.",
    "question": "Can I use it for draws?",
    "answer": "For informal ones only."
  },
  "hashes": {
    "title": "MD5, SHA-1, SHA-256 and SHA-512 hash generator",
    "description": "Calculate and compare hashes of text or files in your browser.",
    "how": "Type text or choose a file.",
    "question": "Can a hash be reversed?",
    "answer": "Not decrypted, but weak inputs can be guessed."
  },
  "calendario": {
    "title": "Yearly calendar with notes and export",
    "description": "View any year, add notes and export to PDF, JPG or Excel.",
    "how": "Choose a year, tap a day and add a note.",
    "question": "Where are notes stored?",
    "answer": "Only in your browser."
  },
  "qr": {
    "title": "Free QR code generator",
    "description": "Make QR codes for links, text or Wi-Fi as PNG or SVG.",
    "how": "Choose a type, enter content and download.",
    "question": "Do QR codes expire?",
    "answer": "The code doesn't, but a linked page can go offline."
  },
  "cronometro": {
    "title": "Online stopwatch and timer",
    "description": "Stopwatch with laps and a countdown with sound.",
    "how": "Start the stopwatch or set a countdown.",
    "question": "Can I close the tab?",
    "answer": "No, the time would be lost."
  }
};

for (const t of generic) SEO_EN[t.slug] = {
  title: `Free online ${t.name[1]}`, description: `${t.desc[1]} Free, no sign-up.`, about: `${t.desc[1]} ${t.info[1]}`,
  how: 'Fill in the fields: the result updates instantly and you can copy it.',
  question: 'Is my data sent to a server?', answer: 'No. Everything is calculated in your browser.',
};

for (const t of filetools) SEO_EN[t.slug] = {
  title: `${t.name[1]} online free`, description: `${t.desc[1]} Free, no sign-up.`, about: t.about[1], how: '',
  question: t.faq[0]?.[2], answer: t.faq[0]?.[3],
};
