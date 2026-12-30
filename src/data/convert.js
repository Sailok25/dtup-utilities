// Formatos admitidos y páginas "de X a Y". Añade un par y su página se crea sola.
export const KINDS = {
  image: { accept: 'image/*,.svg,.ico,.avif', outputs: ['jpg', 'png', 'webp', 'gif', 'bmp', 'ico', 'tiff', 'pdf'], note: 'Entrada: JPG, PNG, WEBP, GIF, BMP, SVG, AVIF e ICO. De un GIF animado se usa el primer fotograma.' },
  audio: { accept: 'audio/*,video/*,.flac,.opus,.wma,.m4a,.mkv', outputs: ['mp3', 'wav', 'm4a', 'ogg', 'flac', 'aac', 'mp4'], note: 'Acepta audio y vídeo (se extrae el sonido). El MP4 lleva el audio sobre una imagen negra.' },
  video: { accept: 'video/*,.mkv,.avi,.mov,image/gif', outputs: ['mp4', 'webm', 'mov', 'mkv', 'avi', 'gif', 'mp3', 'wav'], note: 'Convertir vídeo en el navegador es lento: empieza con archivos cortos.' },
};

export const TOOL_OF = { image: 'convertir-imagen', audio: 'convertir-audio', video: 'convertir-video' };

// [tipo, desde, hasta, nota en español, nota en inglés]
export const CONVERSIONS = [
  ['image', 'jpg', 'png', 'PNG no pierde calidad al volver a guardar, aunque no recupera la que el JPG ya perdió.', 'PNG loses no quality when saved again, but cannot restore what JPG already lost.'],
  ['image', 'png', 'jpg', 'JPG ocupa menos en fotos. No admite transparencia: las zonas transparentes quedan en blanco.', 'JPG is smaller for photos. It has no transparency, so transparent areas turn white.'],
  ['image', 'webp', 'jpg', 'Útil cuando un programa o una web no acepta imágenes WEBP.', 'Useful when an app or website does not accept WEBP images.'],
  ['image', 'webp', 'png', 'Conserva la transparencia de la imagen WEBP.', 'Keeps the transparency of the WEBP image.'],
  ['image', 'jpg', 'webp', 'WEBP suele ocupar menos que JPG, algo que ayuda a que una web cargue antes.', 'WEBP is usually smaller than JPG, which helps web pages load faster.'],
  ['image', 'png', 'webp', 'WEBP mantiene la transparencia y suele pesar menos que PNG.', 'WEBP keeps transparency and is usually lighter than PNG.'],
  ['image', 'svg', 'png', 'Convierte un dibujo vectorial en una imagen de píxeles.', 'Turns a vector drawing into a pixel image.'],
  ['image', 'png', 'ico', 'ICO es el formato clásico de los iconos de Windows y los favicons.', 'ICO is the classic format for Windows icons and favicons.'],
  ['image', 'jpg', 'pdf', 'Crea un PDF con la imagen, listo para enviar o imprimir.', 'Creates a PDF with the image, ready to send or print.'],
  ['image', 'png', 'pdf', 'Crea un PDF con la imagen, listo para enviar o imprimir.', 'Creates a PDF with the image, ready to send or print.'],
  ['audio', 'mp3', 'wav', 'WAV no comprime, por eso ocupa mucho más. Es habitual en programas de edición.', 'WAV is uncompressed, so it is much larger. Editing software often expects it.'],
  ['audio', 'wav', 'mp3', 'MP3 reduce mucho el tamaño y funciona en casi cualquier reproductor.', 'MP3 is far smaller and plays almost everywhere.'],
  ['audio', 'm4a', 'mp3', 'Para escuchar notas de voz o música M4A en equipos antiguos.', 'Play M4A voice notes or music on older devices.'],
  ['audio', 'ogg', 'mp3', 'Para programas que no reproducen OGG.', 'For apps that cannot play OGG.'],
  ['audio', 'flac', 'mp3', 'Crea una copia ligera de música sin pérdida.', 'Makes a small copy of lossless music.'],
  ['audio', 'mp3', 'mp4', 'Crea un vídeo con pantalla negra y tu audio, para plataformas que solo admiten vídeo.', 'Creates a black-screen video with your audio, for platforms that only take video.'],
  ['audio', 'mp4', 'mp3', 'Extrae solo el sonido de un vídeo.', 'Extracts just the sound from a video.'],
  ['video', 'mov', 'mp4', 'MOV es habitual en iPhone; MP4 se abre en más dispositivos.', 'MOV is common on iPhone; MP4 opens on more devices.'],
  ['video', 'webm', 'mp4', 'Útil para editar o compartir grabaciones WEBM.', 'Handy for editing or sharing WEBM recordings.'],
  ['video', 'mkv', 'mp4', 'MP4 es compatible con más televisores y móviles que MKV.', 'MP4 works on more TVs and phones than MKV.'],
  ['video', 'avi', 'mp4', 'Moderniza vídeos AVI antiguos y suele reducir su tamaño.', 'Modernises old AVI videos and usually shrinks them.'],
  ['video', 'mp4', 'gif', 'El GIF no tiene sonido. Se limita a 480 píxeles de ancho y 10 fotogramas por segundo.', 'GIFs have no sound. Output is limited to 480 px wide and 10 frames per second.'],
  ['video', 'mp4', 'webm', 'WEBM es un formato abierto pensado para la web.', 'WEBM is an open format made for the web.'],
].map(([kind, from, to, es, en]) => ({ kind, from, to, note: { es, en }, slug: `${from}-a-${to}`, en: `${from}-to-${to}` }));
