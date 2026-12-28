// Añade o quita pares. El texto debe aportar algo distinto en cada uno.
export const NAMES = { EUR: 'euro', USD: 'dólar estadounidense', GBP: 'libra esterlina', JPY: 'yen japonés', CHF: 'franco suizo', MXN: 'peso mexicano', CNY: 'yuan chino', CAD: 'dólar canadiense', AUD: 'dólar australiano' };

export const PAIRS = [
  ['EUR', 'USD', 'Es el cambio habitual para viajar a Estados Unidos o comprar en tiendas que cobran en dólares.'],
  ['EUR', 'GBP', 'Útil para viajes y compras en el Reino Unido, donde no se usa el euro.'],
  ['EUR', 'JPY', 'El yen se usa sin céntimos en el día a día, por eso las cifras en Japón son altas.'],
  ['EUR', 'CHF', 'El franco suizo es la moneda de Suiza y Liechtenstein.'],
  ['EUR', 'MXN', 'Pensado para viajes a México y envíos de dinero desde Europa.'],
  ['EUR', 'CNY', 'El yuan es la unidad de la moneda china, llamada renminbi.'],
  ['EUR', 'CAD', 'El dólar canadiense es una moneda distinta del estadounidense.'],
  ['EUR', 'AUD', 'Sirve para preparar un viaje o unos estudios en Australia.'],
  ['USD', 'EUR', 'Para saber cuánto cuesta en euros un precio marcado en dólares.'],
  ['GBP', 'EUR', 'Para pasar a euros precios o ingresos en libras.'],
].map(([from, to, note]) => ({ from, to, note, slug: `${from}-a-${to}`.toLowerCase() }));
