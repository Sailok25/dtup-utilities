// Audio y vídeo con FFmpeg compilado a WebAssembly. Se descarga solo al convertir.
import coreURL from '@ffmpeg/core?url';
import wasmURL from '@ffmpeg/core/wasm?url';

const MIME = { mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', ogg: 'audio/ogg', flac: 'audio/flac', aac: 'audio/aac', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', mkv: 'video/x-matroska', avi: 'video/x-msvideo', gif: 'image/gif' };

const AUDIO = {
  mp3: ['-c:a', 'libmp3lame', '-q:a', '2'],
  wav: ['-c:a', 'pcm_s16le'],
  m4a: ['-c:a', 'aac', '-b:a', '192k'],
  ogg: ['-c:a', 'libvorbis', '-q:a', '5'],
  flac: ['-c:a', 'flac'],
  aac: ['-c:a', 'aac', '-b:a', '192k'],
};
const H264 = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:a', 'aac', '-b:a', '160k'];
const VIDEO = {
  mp4: [...H264, '-movflags', '+faststart'],
  mov: H264,
  mkv: H264,
  webm: ['-c:v', 'libvpx', '-b:v', '1M', '-deadline', 'realtime', '-cpu-used', '4', '-c:a', 'libvorbis'],
  avi: ['-c:v', 'mpeg4', '-q:v', '5', '-c:a', 'libmp3lame', '-q:a', '4'],
  gif: ['-vf', "fps=10,scale='min(480,iw)':-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse", '-loop', '0'],
};

function args(kind, input, to, output, seconds) {
  // Audio → MP4: hay que crear una pista de vídeo (negra) que dure lo mismo.
  if (kind === 'audio' && to === 'mp4') {
    return ['-f', 'lavfi', '-i', 'color=c=black:s=640x360:r=5', '-i', input, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-tune', 'stillimage', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', String(seconds), output];
  }
  return AUDIO[to] ? ['-i', input, '-vn', ...AUDIO[to], output] : ['-i', input, ...VIDEO[to], output];
}

let ready;
let ffmpeg;
let report = () => {};

async function load() {
  const { FFmpeg } = await import('@ffmpeg/ffmpeg');
  ffmpeg = new FFmpeg();
  ffmpeg.on('progress', ({ progress }) => report(Math.min(Math.max(progress, 0), 1)));
  await ffmpeg.load({ coreURL: new URL(coreURL, location.href).href, wasmURL: new URL(wasmURL, location.href).href });
}

// FFmpeg escribe la duración en su registro al abrir un archivo.
async function duration(input) {
  let seconds;
  const read = ({ message }) => {
    const m = message.match(/Duration: (\d+):(\d+):([\d.]+)/);
    if (m) seconds ??= m[1] * 3600 + m[2] * 60 + Number(m[3]);
  };
  ffmpeg.on('log', read);
  await ffmpeg.exec(['-i', input]);
  ffmpeg.off('log', read);
  if (!seconds) throw new Error('duration');
  return seconds;
}

export async function convertMedia(file, to, kind, onProgress) {
  ready ??= load().catch((e) => { ready = undefined; throw e; });
  await ready;
  const input = `in.${(file.name.split('.').pop() || 'bin').replace(/\W/g, '')}`;
  const output = `out.${to}`;
  report = onProgress;
  await ffmpeg.writeFile(input, new Uint8Array(await file.arrayBuffer()));
  try {
    const seconds = kind === 'audio' && to === 'mp4' ? await duration(input) : 0;
    if ((await ffmpeg.exec(args(kind, input, to, output, seconds))) !== 0) throw new Error('ffmpeg');
    return new Blob([await ffmpeg.readFile(output)], { type: MIME[to] });
  } finally {
    await ffmpeg.deleteFile(input).catch(() => {});
    await ffmpeg.deleteFile(output).catch(() => {});
  }
}

// Ejecución libre: build recibe los nombres de entrada y el de salida.
export async function runFFmpeg(files, to, build, onProgress) {
  ready ??= load().catch((e) => { ready = undefined; throw e; });
  await ready;
  const inputs = files.map((file, i) => `in${i}.${(file.name.split('.').pop() || 'bin').replace(/\W/g, '')}`);
  const output = `out.${to}`;
  report = onProgress;
  try {
    for (const [i, file] of files.entries()) await ffmpeg.writeFile(inputs[i], new Uint8Array(await file.arrayBuffer()));
    if ((await ffmpeg.exec(build(inputs, output))) !== 0) throw new Error('ffmpeg');
    return new Blob([await ffmpeg.readFile(output)], { type: MIME[to] });
  } finally {
    for (const name of [...inputs, output]) await ffmpeg.deleteFile(name).catch(() => {});
  }
}

export function cancelMedia() {
  ffmpeg?.terminate();
  ready = undefined;
}
