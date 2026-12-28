// Convierte "fecha y hora en una zona" a segundos Unix.
export function toUnix(date, time, zone) {
  const wall = Date.parse(`${date}T${time}:00Z`);
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const offset = (ms) => {
    const p = Object.fromEntries(fmt.formatToParts(ms).map((x) => [x.type, x.value]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms;
  };
  // Segunda pasada para acertar en los cambios de horario.
  const first = wall - offset(wall);
  return Math.floor((wall - offset(first)) / 1000);
}
