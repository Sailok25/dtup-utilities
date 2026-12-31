import { download } from './ui.js';
import { t } from '../i18n/client.js';

const box = document.querySelector('#recorder');
const screen = box.dataset.mode === 'screen';
const $ = (s) => box.querySelector(s);
const start = $('.start'), stop = $('.stop'), status = $('.status'), timer = $('.timer'), take = $('.take'), player = $('.take .player');
let recorder, streams = [], audio, interval, blob;

const supported = !!window.MediaRecorder && !!(screen ? navigator.mediaDevices?.getDisplayMedia : navigator.mediaDevices?.getUserMedia);
if (!supported) {
  start.disabled = true;
  status.textContent = t('Tu navegador no permite esta grabación.');
}
function release() {
  streams.forEach((s) => s.getTracks().forEach((track) => track.stop()));
  streams = [];
  audio?.close();
  audio = null;
  clearInterval(interval);
}
async function source() {
  if (!screen) {
    const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
    streams.push(mic);
    return mic;
  }
  const display = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
  streams.push(display);
  if (!$('#mic').checked) return display;
  const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
  streams.push(mic);
  // Mezcla el sonido del sistema (si lo hay) con el micrófono.
  audio = new AudioContext();
  const mix = audio.createMediaStreamDestination();
  for (const s of [display, mic]) if (s.getAudioTracks().length) audio.createMediaStreamSource(s).connect(mix);
  return new MediaStream([...display.getVideoTracks(), ...mix.stream.getAudioTracks()]);
}

start.addEventListener('click', async () => {
  start.disabled = true;
  status.textContent = '';
  try {
    const stream = await source();
    // H.264/AAC si el navegador puede; si no, WEBM. Así el archivo se abre en más sitios.
    const options = screen ? ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/webm'] : ['audio/mp4;codecs=mp4a.40.2', 'audio/webm', 'audio/ogg'];
    const mimeType = options.find((m) => MediaRecorder.isTypeSupported(m));
    const chunks = [];
    recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => {
      release();
      blob = new Blob(chunks, { type: recorder.mimeType.split(';')[0] });
      URL.revokeObjectURL(player.src);
      player.src = URL.createObjectURL(blob);
      take.hidden = false;
      start.disabled = false;
      stop.disabled = true;
      status.textContent = t('✓ Listo.');
    };
    // Si se deja de compartir desde el navegador, se detiene la grabación.
    stream.getVideoTracks()[0]?.addEventListener('ended', () => recorder.state === 'recording' && recorder.stop());
    recorder.start(1000);
    take.hidden = true;
    stop.disabled = false;
    status.textContent = t('Grabando…');
    const since = Date.now();
    timer.textContent = '0:00';
    interval = setInterval(() => {
      const s = Math.floor((Date.now() - since) / 1000);
      timer.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    }, 250);
  } catch {
    release();
    start.disabled = false;
    status.textContent = t('No se pudo grabar. Revisa los permisos del navegador.');
  }
});
stop.addEventListener('click', () => recorder?.state === 'recording' && recorder.stop());
$('.save').addEventListener('click', () => {
  const type = blob.type.split('/')[1];
  download(`grabacion.${type === 'mp4' && !screen ? 'm4a' : type}`, blob);
});
