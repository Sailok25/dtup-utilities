import { t } from '../../i18n/client.js';

// Reproductor para marcar el inicio y el final del fragmento.
export default async function ({ stage, file, box, el, button }) {
  const player = el(file.type.startsWith('audio') || box.dataset.slug.includes('audio') ? 'audio' : 'video', { controls: true, className: 'player' });
  player.src = URL.createObjectURL(file);
  const clock = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
  const mark = (name) => () => {
    const field = box.querySelector(`[name=${name}]`);
    field.value = clock(player.currentTime);
    field.dispatchEvent(new Event('input', { bubbles: true }));
  };
  stage.append(player, el('div', { className: 'actions' }, button(t('Marcar inicio'), t('Marcar inicio'), mark('from')), button(t('Marcar final'), t('Marcar final'), mark('to'))));
}
