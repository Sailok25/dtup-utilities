import { X, F, Fail, base, ext } from './define.js';

const media = () => import('../scripts/convert/media.js');
const AUDIO = { mp3: ['-c:a', 'libmp3lame', '-q:a', '2'], wav: ['-c:a', 'pcm_s16le'], m4a: ['-c:a', 'aac', '-b:a', '192k'], ogg: ['-c:a', 'libvorbis', '-q:a', '5'], flac: ['-c:a', 'flac'] };
const H264 = (crf) => ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', crf, '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart'];
const EVEN = 'scale=trunc(iw/2)*2:trunc(ih/2)*2';

// "90", "1:30" o "0:01:30" → segundos.
function seconds(text) {
  const clean = String(text).trim().replace(',', '.');
  if (!clean) return null;
  if (!/^(\d+:){0,2}\d+(\.\d+)?$/.test(clean)) throw new Fail('Escribe el tiempo en segundos o como minutos:segundos.');
  return clean.split(':').reduce((total, part) => total * 60 + Number(part), 0);
}
function range(v) {
  const from = seconds(v.from) ?? 0, to = seconds(v.to);
  if (to !== null && to <= from) throw new Fail('El final debe ser posterior al inicio.');
  return ['-ss', String(from), ...(to === null ? [] : ['-t', String(to - from)])];
}
const times = [F('from', 'text', ['Inicio (mm:ss)', 'Start (mm:ss)'], '0:00'), F('to', 'text', ['Final (vacío = hasta el fin)', 'End (empty = to the end)'], '')];

const local = ['¿Se suben mis archivos?', 'No. Todo se hace en tu navegador.', 'Are my files uploaded?', 'No. Everything happens in your browser.'];
const big = ['¿Hay un tamaño máximo?', 'Depende de la memoria de tu dispositivo. Los archivos de varios cientos de MB pueden fallar.', 'Is there a size limit?', 'It depends on device memory. Files of several hundred MB may fail.'];
const av = (t) => X({ category: 'multimedia', engine: true, ...t, faq: [local, ...(t.faq ?? []), big] });

export default [
  av({ slug: 'recortar-audio', en: 'trim-audio', icon: 'Scissors', accept: 'audio/*,.flac,.opus,.m4a', editor: 'trim', name: ['Recortar Audio', 'Trim Audio'], desc: ['Corta el fragmento que quieras de un audio.', 'Cut the part you want from an audio file.'],
    about: ['Indica dónde empieza y termina el fragmento, o usa el reproductor para marcarlo.', 'Set where the clip starts and ends, or mark it from the player.'], fields: times,
    run: async ([file], v, { progress }) => {
      const to = AUDIO[ext(file.name)] ? ext(file.name) : 'mp3';
      const cut = range(v);
      const { runFFmpeg } = await media();
      const blob = await runFFmpeg([file], to, ([i], o) => [...cut.slice(0, 2), '-i', i, ...cut.slice(2), '-vn', ...AUDIO[to], o], progress);
      return [{ name: `${base(file.name)}-recorte.${to}`, blob }];
    } }),
  av({ slug: 'recortar-video', en: 'trim-video', icon: 'Film', accept: 'video/*,.mkv,.avi,.mov', editor: 'trim', name: ['Recortar Vídeo', 'Trim Video'], desc: ['Quédate solo con el trozo que necesitas.', 'Keep only the part you need.'],
    about: ['Indica dónde empieza y termina el fragmento, o usa el reproductor para marcarlo. El resultado es MP4.', 'Set where the clip starts and ends, or mark it from the player. The result is MP4.'], fields: times,
    run: async ([file], v, { progress }) => {
      const cut = range(v);
      const { runFFmpeg } = await media();
      const blob = await runFFmpeg([file], 'mp4', ([i], o) => [...cut.slice(0, 2), '-i', i, ...cut.slice(2), '-vf', EVEN, ...H264('23'), o], progress);
      return [{ name: `${base(file.name)}-recorte.mp4`, blob }];
    } }),
  av({ slug: 'comprimir-video', en: 'compress-video', icon: 'Minimize2', accept: 'video/*,.mkv,.avi,.mov', name: ['Comprimir Vídeo', 'Compress Video'], desc: ['Reduce el peso de un vídeo.', 'Make a video file smaller.'],
    about: ['Recodifica el vídeo en MP4 con menos calidad y, si quieres, menos resolución.', 'Re-encodes the video as MP4 at lower quality and, optionally, lower resolution.'],
    fields: [F('q', 'select', ['Calidad', 'Quality'], '30', [['26', ['Alta', 'High']], ['30', ['Media', 'Medium']], ['35', ['Baja (pesa menos)', 'Low (smallest)']]]),
      F('h', 'select', ['Resolución máxima', 'Maximum resolution'], '720', [['0', ['Original', 'Original']], ['1080', ['1080p', '1080p']], ['720', ['720p', '720p']], ['480', ['480p', '480p']]])],
    run: async ([file], v, { progress }) => {
      // Limita el lado corto, para que funcione igual con vídeos verticales.
      const scale = v.h === '0' ? EVEN : `scale='if(gt(iw,ih),-2,min(${v.h},trunc(iw/2)*2))':'if(gt(iw,ih),min(${v.h},trunc(ih/2)*2),-2)'`;
      const { runFFmpeg } = await media();
      const blob = await runFFmpeg([file], 'mp4', ([i], o) => ['-i', i, '-vf', scale, ...H264(v.q), o], progress);
      return [{ name: `${base(file.name)}-min.mp4`, blob, from: file.size }];
    } }),
  av({ slug: 'quitar-audio-de-video', en: 'mute-video', icon: 'VolumeX', accept: 'video/mp4,video/quicktime,video/webm,.mkv', name: ['Quitar Sonido de un Vídeo', 'Mute Video'], desc: ['Elimina la pista de audio.', 'Remove the audio track.'],
    about: ['Quita el sonido sin recodificar la imagen, así que es rápido y no pierde calidad. Admite MP4, MOV, WEBM y MKV.', 'Removes the sound without re-encoding the picture, so it is fast and lossless. Takes MP4, MOV, WEBM and MKV.'],
    run: async ([file], v, { progress }) => {
      const to = ['mp4', 'mov', 'webm', 'mkv'].includes(ext(file.name)) ? ext(file.name) : 'mp4';
      const { runFFmpeg } = await media();
      const blob = await runFFmpeg([file], to, ([i], o) => ['-i', i, '-an', '-c:v', 'copy', o], progress);
      return [{ name: `${base(file.name)}-sin-sonido.${to}`, blob }];
    } }),
  av({ slug: 'unir-audios', en: 'merge-audio', icon: 'ListMusic', accept: 'audio/*,.flac,.opus,.m4a', multiple: true, ordered: true, name: ['Unir Audios', 'Merge Audio'], desc: ['Junta varios audios en uno.', 'Join several audio files into one.'],
    about: ['Une los archivos en el orden de la lista. Pueden tener formatos distintos.', 'Joins the files in list order. They can be in different formats.'],
    fields: [F('f', 'select', ['Formato de salida', 'Output format'], 'mp3', [['mp3', ['MP3', 'MP3']], ['wav', ['WAV', 'WAV']], ['m4a', ['M4A', 'M4A']]])],
    run: async (files, v, { progress }) => {
      if (files.length < 2) throw new Fail('Elige al menos dos archivos.');
      const { runFFmpeg } = await media();
      const same = files.map((_, i) => `[${i}:a]aformat=sample_rates=44100:channel_layouts=stereo[a${i}];`).join('');
      const graph = `${same}${files.map((_, i) => `[a${i}]`).join('')}concat=n=${files.length}:v=0:a=1[a]`;
      const blob = await runFFmpeg(files, v.f, (inputs, o) => [...inputs.flatMap((i) => ['-i', i]), '-filter_complex', graph, '-map', '[a]', ...AUDIO[v.f], o], progress);
      return [{ name: `audios-unidos.${v.f}`, blob }];
    } }),
  X({ slug: 'grabar-pantalla', en: 'screen-recorder', category: 'multimedia', icon: 'MonitorPlay', view: 'recorder', mode: 'screen', name: ['Grabar Pantalla', 'Screen Recorder'], desc: ['Graba tu pantalla sin instalar nada.', 'Record your screen without installing anything.'],
    about: ['Graba una pestaña, una ventana o toda la pantalla, con el micrófono si quieres.', 'Records a tab, a window or the whole screen, with your microphone if you like.'],
    faq: [['¿Se sube la grabación?', 'No. Se guarda solo en tu navegador hasta que la descargas.', 'Is the recording uploaded?', 'No. It stays in your browser until you download it.'], ['¿Funciona en el móvil?', 'La mayoría de navegadores móviles no permiten grabar la pantalla.', 'Does it work on phones?', 'Most mobile browsers do not allow screen recording.']] }),
  X({ slug: 'grabar-voz', en: 'voice-recorder', category: 'multimedia', icon: 'Mic', view: 'recorder', mode: 'voice', name: ['Grabadora de Voz', 'Voice Recorder'], desc: ['Graba audio desde tu micrófono.', 'Record audio from your microphone.'],
    about: ['Graba con el micrófono, escucha el resultado y descárgalo.', 'Record with your microphone, play it back and download it.'],
    faq: [['¿Se sube la grabación?', 'No. Se guarda solo en tu navegador hasta que la descargas.', 'Is the recording uploaded?', 'No. It stays in your browser until you download it.']] }),
];
