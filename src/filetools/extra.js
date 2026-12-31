// Herramientas con interfaz propia.
import { X } from './define.js';

export default [
  X({ slug: 'ruleta', en: 'wheel-spinner', category: 'aleatoriedad', icon: 'LoaderPinwheel', view: 'wheel', name: ['Ruleta y Sorteo', 'Wheel Spinner and Raffle'], desc: ['Sortea un nombre girando la ruleta.', 'Pick a name by spinning the wheel.'],
    about: ['Escribe las opciones, una por línea, y gira. El ganador se elige al azar y todas tienen la misma probabilidad.', 'Type the options, one per line, and spin. The winner is random and every entry has the same chance.'],
    faq: [['¿Es justo el sorteo?', 'Sí. Usa el generador criptográfico del navegador y cada línea tiene la misma probabilidad. Repetir un nombre le da más opciones.', 'Is the draw fair?', 'Yes. It uses the browser cryptographic generator and each line has the same chance. Repeating a name gives it more chances.']] }),
  X({ slug: 'pomodoro', en: 'pomodoro-timer', category: 'tiempo', icon: 'AlarmClock', view: 'pomodoro', name: ['Temporizador Pomodoro', 'Pomodoro Timer'], desc: ['Alterna concentración y descansos.', 'Alternate focus and breaks.'],
    about: ['La técnica Pomodoro alterna bloques de trabajo, normalmente de 25 minutos, con descansos cortos y uno largo cada cuatro bloques.', 'The Pomodoro technique alternates work blocks, usually 25 minutes, with short breaks and a long one every four blocks.'],
    faq: [['¿Sigue contando si cambio de pestaña?', 'Sí. El tiempo se calcula con el reloj, aunque el aviso puede retrasarse unos segundos en segundo plano.', 'Does it keep counting in another tab?', 'Yes. Time is taken from the clock, though the alert may be a few seconds late in the background.']] }),
  X({ slug: 'vista-previa-markdown', en: 'markdown-preview', category: 'desarrollo', icon: 'Eye', view: 'markdown', name: ['Vista Previa de Markdown', 'Markdown Preview'], desc: ['Escribe Markdown y mira el resultado al momento.', 'Write Markdown and see the result live.'],
    about: ['Convierte Markdown en HTML mientras escribes. Puedes copiar el HTML o descargarlo.', 'Turns Markdown into HTML as you type. Copy the HTML or download it.'],
    faq: [['¿Se envía mi texto a algún sitio?', 'No. Se procesa en tu navegador. Las imágenes enlazadas sí se cargan desde su dirección.', 'Is my text sent anywhere?', 'No. It is processed in your browser. Linked images are loaded from their address.']] }),
];
