// ARTE DE DEMO generado por código (SVG inline). Marcas, logos y aplicaciones INVENTADAS
// para visualizar el portfolio en alta. Se reemplazan por imágenes reales en src/data/projects.js.
// Cada SVG tiene un fondo sobredimensionado: con fit "meet" nunca recorta y siempre llena la celda.

const FONT_SANS = 'Archivo, Arial, sans-serif';
const FONT_SERIF = "'Instrument Serif', Georgia, serif";
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const svg = (w, h, bg, body, fit = 'meet') =>
  `<svg class="art" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid ${fit}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect x="${-w}" y="${-h}" width="${w * 3}" height="${h * 3}" fill="${bg}"/>${body}</svg>`;

const T = (x, y, size, fill, text, { font = 'sans', weight = 400, anchor = 'middle', italic = false, ls = 0, opacity = 1 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font === 'serif' ? FONT_SERIF : FONT_SANS}" font-weight="${weight}"${italic || font === 'serif' ? ' font-style="italic"' : ''} font-size="${size}" letter-spacing="${ls}" fill="${fill}"${opacity < 1 ? ` opacity="${opacity}"` : ''}>${esc(text)}</text>`;

const g = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const M = (b, x, y, s, c, a, bg) => g(x, y, s, b.mark(c, a, bg));
const fit = (b, maxW, max) => Math.min(max, maxW / (b.word.length * (b.font === 'serif' ? 0.42 : 0.62)));
const W = (b, x, y, size, fill, anchor = 'middle') =>
  T(x, y, size, fill, b.word, { font: b.font, weight: b.weight || 400, italic: b.italic, ls: ((b.ls || 0) * size) / 100, anchor });

// ── Marcas destacadas (inventadas) ──
export const BRANDS = {
  pasitos: {
    word: 'pasitos', font: 'sans', weight: 800, ls: -4, handle: 'pasitos.fono', tagline: 'Centro fonoaudiológico', year: '2024',
    bg: '#FFF1E4', fg: '#23395B', accent: '#F2795B', alt: '#A9DCCB',
    mark: (c, a, bg) => `<ellipse cx="-30" cy="26" rx="10" ry="15" fill="${a}" transform="rotate(-20 -30 26)"/><ellipse cx="-6" cy="4" rx="10" ry="15" fill="${a}" transform="rotate(-20 -6 4)"/><circle cx="24" cy="-22" r="22" fill="${c}"/><path d="M8 -6 L2 12 L20 0Z" fill="${c}"/><circle cx="15" cy="-22" r="3.5" fill="${bg}"/><circle cx="24" cy="-22" r="3.5" fill="${bg}"/><circle cx="33" cy="-22" r="3.5" fill="${bg}"/>`,
  },
  alcaraz: {
    word: 'Alcaraz', font: 'serif', ls: -1, handle: 'alcaraz.nutricion', tagline: 'Nutricionista', year: '2024',
    bg: '#EFE6D2', fg: '#3F4A2A', accent: '#C8643B', alt: '#B9C29A',
    mark: (c, a) => `<circle r="44" fill="none" stroke="${c}" stroke-width="3"/><path d="M0 34 C -30 10 -24 -26 0 -38 C 24 -26 30 10 0 34Z" fill="${a}"/><path d="M0 36 V -30 M0 0 L-12 -12 M0 14 L12 2" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  },
  plinth: {
    word: 'PLINTH', font: 'sans', weight: 900, ls: -3, handle: 'plinthfest', tagline: 'Festival de cine', year: '2025',
    bg: '#F2EEE6', fg: '#111111', accent: '#E2321B', alt: '#D8D2C6',
    mark: (c, a) => `<rect x="-44" y="16" width="88" height="22" fill="${c}"/><rect x="-30" y="-2" width="60" height="18" fill="${c}"/><rect x="-14" y="-42" width="28" height="40" fill="${a}"/>`,
  },
  'alcaraz-almada': {
    word: 'Alcaraz & Almada', font: 'serif', handle: 'alcarazalmada', tagline: 'Estudio jurídico', year: '2023',
    bg: '#F1ECE2', fg: '#1F3A34', accent: '#B08D57', alt: '#CFC6B5',
    mark: (c, a) => `<rect x="-46" y="-46" width="92" height="92" fill="none" stroke="${a}" stroke-width="2.5"/><rect x="-39" y="-39" width="78" height="78" fill="none" stroke="${a}" stroke-width="1"/><text y="14" text-anchor="middle" font-family="${FONT_SERIF}" font-style="italic" font-size="42" fill="${c}">A&amp;A</text>`,
  },
  griffe: {
    word: 'GRIFFE', font: 'sans', weight: 900, ls: -2, italic: true, handle: 'griffe.sport', tagline: 'Indumentaria deportiva', year: '2025',
    bg: '#ECECEA', fg: '#101010', accent: '#1E40FF', alt: '#D7FF3A',
    mark: (c, a) => [-30, -6, 18].map((x, i) => `<path d="M${x - 14} 40 L${x + 8} -40 L${x + 20} -40 L${x - 2} 40Z" fill="${i === 2 ? a : c}"/>`).join(''),
  },
  nam: {
    word: 'ñam', font: 'sans', weight: 800, ls: -5, handle: 'nam.pasteleria', tagline: 'Pastelería', year: '2023',
    bg: '#FCE3E8', fg: '#4A2C2A', accent: '#F28AA6', alt: '#FFE3A0',
    mark: (c, a, bg) => `<circle r="42" fill="${a}"/><circle cx="30" cy="-30" r="15" fill="${bg}"/><circle cx="10" cy="-42" r="12" fill="${bg}"/><path d="M-24 8 C -14 -4 -4 20 6 8 S 20 -4 26 6" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  },
};

// ── Marcas extra del archivo (logofolio, social, motion) ──
const mini = (word, font, weight, bg, fg, accent, mark, extra = {}) => ({ word, font, weight, bg, fg, accent, alt: bg, mark, handle: word.toLowerCase(), tagline: '', year: '2024', ...extra });
export const EXTRA = {
  brote: mini('brote', 'serif', 400, '#E7EFE0', '#24452F', '#7DB16B', (c, a) => `<path d="M0 42 V2" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M0 6 C -36 6 -42 -28 -36 -38 C -10 -38 0 -20 0 6Z" fill="${a}"/><path d="M0 -4 C 30 -4 40 -32 34 -42 C 10 -42 0 -26 0 -4Z" fill="${c}"/>`, { tagline: 'Vivero' }),
  faro: mini('FARO', 'sans', 900, '#F3E9DC', '#2B1D14', '#D9822B', (c, a) => `<path d="M-14 44 L-8 -20 H8 L14 44Z" fill="${c}"/><rect x="-12" y="-34" width="24" height="14" fill="${a}"/><path d="M-12 -34 L0 -46 L12 -34Z" fill="${c}"/><path d="M14 -28 L46 -40 V-16Z M-14 -28 L-46 -40 V-16Z" fill="${a}" opacity=".7"/>`, { ls: -3, handle: 'faro.cafe', tagline: 'Café de especialidad', alt: '#E6C9A3' }),
  kilo: mini('kilo', 'sans', 900, '#EDEDED', '#111111', '#FF4D2E', (c, a) => `<circle r="42" fill="${c}"/><path d="M-14 -24 V24 M-14 2 L14 -24 M-6 -6 L16 24" stroke="${a}" stroke-width="9" fill="none"/>`, { ls: -5, tagline: 'Gimnasio' }),
  vela: mini('Vela', 'serif', 400, '#F7F0E6', '#3B2A4A', '#E9A23B', (c, a) => `<path d="M0 -46 C 16 -22 14 -8 0 -2 C -14 -8 -16 -22 0 -46Z" fill="${a}"/><rect x="-14" y="6" width="28" height="40" rx="3" fill="${c}"/>`, { tagline: 'Velas artesanales' }),
  zeta: mini('ZETA', 'sans', 800, '#E9ECF2', '#1B1F3B', '#5B6CFF', (c, a) => `<rect x="-42" y="-42" width="84" height="84" fill="${c}"/><path d="M-22 -22 H22 L-22 22 H22" stroke="${a}" stroke-width="9" fill="none"/>`, { ls: 4, tagline: 'Estudio de arquitectura' }),
  luma: mini('luma', 'serif', 400, '#EEEAE4', '#151515', '#C9A86A', (c, a) => `<circle r="40" fill="${c}"/><circle cx="14" cy="-10" r="32" fill="${a}"/>`, { tagline: 'Fotografía' }),
  mora: mini('mora', 'sans', 800, '#F8E6EC', '#5A1F3C', '#B23A6F', (c, a) => [[-14, -6], [14, -6], [0, 16], [-28, 16], [28, 16], [-14, 38], [14, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y - 6}" r="13" fill="${a}"/>`).join('') + `<path d="M0 -26 C -18 -46 -30 -40 -30 -40 C -24 -26 -10 -22 0 -26Z" fill="${c}"/>`, { ls: -4, tagline: 'Heladería' }),
  norte: mini('norte', 'sans', 700, '#E6EEF0', '#0F3540', '#2FA4A9', (c, a) => `<path d="M0 -46 L34 40 L0 22 L-34 40Z" fill="${c}"/><path d="M0 -46 L0 22 L-34 40Z" fill="${a}"/>`, { tagline: 'Agencia de viajes' }),
  tinta: mini('tinta', 'serif', 400, '#161616', '#ECE9E4', '#E2321B', (c, a) => `<path d="M0 -44 C 26 -10 34 10 22 28 C 12 42 -12 42 -22 28 C -34 10 -26 -10 0 -44Z" fill="${c}"/><circle cx="-8" cy="14" r="8" fill="${a}"/>`, { tagline: 'Exploración tipográfica' }),
};

const PAL = {
  primary: (b) => [b.bg, b.fg, b.accent],
  inverse: (b) => [b.fg, b.bg, b.accent],
  accent: (b) => [b.accent, b.bg, b.fg],
  alt: (b) => [b.alt, b.fg, b.accent],
  mono: () => ['#F4F2EE', '#111111', '#111111'],
};

// Logotipo: layout 'stack' | 'h' (horizontal) | 'symbol' | 'word'. Siempre "meet": nunca se recorta.
export const logo = (b, v = 'primary', layout = 'stack', w = 800, h = 600) => {
  const [bg, c, a] = PAL[v](b);
  let body;
  if (layout === 'symbol') body = M(b, w / 2, h / 2, Math.min(w, h) / 260, c, a, bg);
  else if (layout === 'word') { const s = fit(b, w * 0.72, 190); body = W(b, w / 2, h / 2 + s * 0.3, s, c); }
  else if (layout === 'h') {
    const s = fit(b, w * 0.5, 100);
    const ww = b.word.length * s * (b.font === 'serif' ? 0.42 : 0.6);
    const ms = s / 75;
    const x0 = (w - (100 * ms + s * 0.35 + ww)) / 2;
    body = M(b, x0 + 50 * ms, h / 2, ms, c, a, bg) + W(b, x0 + 100 * ms + s * 0.35, h / 2 + s * 0.32, s, c, 'start');
  } else {
    const s = fit(b, w * 0.7, 120);
    const ms = Math.min(w, h) / 520;
    const top = (h - (100 * ms + s * 0.45 + s * 0.72)) / 2;
    body = M(b, w / 2, top + 50 * ms, ms, c, a, bg) + W(b, w / 2, top + 100 * ms + s * 0.45 + s * 0.72, s, c);
  }
  return svg(w, h, bg, body, 'meet');
};

export const cover = (b) => svg(1600, 900, b.bg,
  M(b, 1200, 450, 6, b.accent, b.fg, b.bg) +
  T(116, 130, 22, b.fg, `${b.year} — Identidad visual`, { anchor: 'start', weight: 600, ls: 2 }) +
  W(b, 110, 560, fit(b, 760, 230), b.fg, 'start') +
  T(116, 640, 30, b.fg, b.tagline, { font: 'serif', anchor: 'start' }));

export const pattern = (b) => {
  let s = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    const k = (r + c) % 3;
    s += M(b, 80 + c * 160, 80 + r * 160, 0.9, [b.bg, b.accent, b.alt][k], [b.accent, b.bg, b.fg][k], b.fg);
  }
  return svg(800, 800, b.fg, s);
};

export const poster = (b, title, sub = '') => svg(600, 850, b.accent,
  T(42, 60, 18, b.fg, b.year, { anchor: 'start', weight: 600, ls: 2 }) +
  M(b, 300, 330, 3.6, b.fg, b.bg, b.accent) +
  T(40, 690, 68, b.fg, title, { font: 'serif', anchor: 'start' }) +
  T(42, 740, 20, b.fg, sub, { anchor: 'start', opacity: 0.8 }) +
  W(b, 558, 805, fit(b, 240, 38), b.fg, 'end'));

const card = (cx, cy, rot, fill, inner) =>
  `<g transform="translate(${cx} ${cy}) rotate(${rot})"><rect x="-200" y="-112" width="420" height="250" fill="#000" opacity=".14"/><rect x="-210" y="-125" width="420" height="250" rx="6" fill="${fill}"/>${inner}</g>`;
const lines = (x, y, fill, ws) => ws.map((w, k) => `<rect x="${x}" y="${y + k * 20}" width="${w}" height="${k ? 7 : 11}" fill="${fill}" opacity="${k ? 0.5 : 1}"/>`).join('');
export const cards = (b) => svg(900, 600, b.alt,
  card(330, 240, -9, b.fg, W(b, 0, fit(b, 320, 70) * 0.33, fit(b, 320, 70), b.bg)) +
  card(570, 360, 7, b.bg, M(b, -120, 0, 0.8, b.fg, b.accent, b.bg) + lines(-30, -30, b.fg, [170, 120, 0, 150, 110])));

export const social = (b, i, txt = []) => {
  const v = i % 3;
  if (v === 0) return svg(800, 800, b.bg, txt.map((l, k) => T(60, 210 + k * 96, 96, b.fg, l, { font: 'serif', anchor: 'start' })).join('') + M(b, 690, 690, 1, b.fg, b.accent, b.bg) + T(60, 740, 22, b.fg, `@${b.handle}`, { anchor: 'start', weight: 600 }));
  if (v === 1) return svg(800, 800, b.accent, M(b, 400, 360, 4, b.fg, b.bg, b.accent) + W(b, 400, 720, fit(b, 400, 60), b.fg));
  return svg(800, 800, b.fg, T(54, 330, 300, b.accent, String(i + 1).padStart(2, '0'), { anchor: 'start', weight: 900, ls: -12 }) + txt.map((l, k) => T(64, 470 + k * 64, 56, b.bg, l, { anchor: 'start', weight: 700, ls: -1 })).join('') + W(b, 740, 740, fit(b, 260, 34), b.bg, 'end'));
};

export const phone = (b) => {
  const cols = [b.bg, b.accent, b.fg, b.alt];
  let tiles = '';
  for (let k = 0; k < 15; k++) {
    const x = 262 + (k % 3) * 94, y = 316 + Math.floor(k / 3) * 94, f = cols[k % 4];
    tiles += `<rect x="${x}" y="${y}" width="90" height="90" fill="${f}"/>` + (k % 2 === 0 ? M(b, x + 45, y + 45, 0.5, f === b.fg ? b.bg : b.fg, f === b.accent ? b.bg : b.accent, f) : '');
  }
  return svg(800, 1000, b.alt,
    `<rect x="238" y="98" width="340" height="780" rx="48" fill="#000" opacity=".16"/><rect x="230" y="90" width="340" height="780" rx="48" fill="#121212"/><rect x="246" y="106" width="308" height="748" rx="36" fill="#FAFAF8"/>` +
    `<circle cx="298" cy="180" r="32" fill="${b.bg}"/>` + M(b, 298, 180, 0.46, b.fg, b.accent, b.bg) +
    T(344, 174, 21, '#111', b.handle, { anchor: 'start', weight: 700 }) + T(344, 200, 15, '#666', b.tagline, { anchor: 'start' }) +
    `<rect x="262" y="236" width="276" height="44" rx="22" fill="${b.fg}"/>` + T(400, 264, 16, b.bg, 'Seguir', { weight: 600 }) + tiles);
};

export const bag = (b) => svg(800, 900, b.alt,
  `<path d="M320 330 C 320 170 480 170 480 330" stroke="${b.fg}" stroke-width="16" fill="none"/><rect x="240" y="320" width="340" height="440" fill="#000" opacity=".14"/><rect x="230" y="310" width="340" height="440" fill="${b.bg}"/>` +
  M(b, 400, 480, 1.2, b.fg, b.accent, b.bg) + W(b, 400, 640, fit(b, 250, 54), b.fg));

export const sign = (b) => {
  let aw = '';
  for (let k = 0; k < 12; k++) aw += `<rect x="${200 + k * 67}" y="250" width="67" height="80" fill="${k % 2 ? b.bg : b.accent}"/>`;
  const scallop = `<path d="M200 330 ${Array.from({ length: 12 }, (_, k) => `Q ${233 + k * 67} 362 ${267 + k * 67} 330`).join(' ')}Z" fill="${b.accent}"/>`;
  const s = fit(b, 620, 62);
  return svg(1200, 800, b.alt,
    `<rect x="160" y="140" width="880" height="660" fill="${b.bg}" opacity=".45"/><rect x="200" y="160" width="800" height="90" fill="${b.fg}"/>` +
    W(b, 600, 205 + s * 0.33, s, b.bg) + aw + scallop +
    `<rect x="240" y="400" width="420" height="400" fill="#1d1d1d" opacity=".88"/><rect x="720" y="400" width="240" height="400" fill="${b.fg}"/><circle cx="932" cy="610" r="8" fill="${b.bg}"/>` +
    M(b, 450, 600, 1.3, b.bg, b.accent, '#1d1d1d'));
};

export const letter = (b) => svg(800, 1000, b.alt,
  `<g transform="rotate(-4 380 430)"><rect x="158" y="120" width="460" height="640" fill="#000" opacity=".12"/><rect x="150" y="110" width="460" height="640" fill="#FBFAF7"/>` +
  M(b, 200, 168, 0.5, b.fg, b.accent, '#FBFAF7') + W(b, 566, 180, fit(b, 220, 28), b.fg, 'end') +
  Array.from({ length: 9 }, (_, k) => `<rect x="190" y="${300 + k * 34}" width="${k === 8 ? 200 : 380}" height="8" fill="${b.fg}" opacity=".3"/>`).join('') +
  `</g><g transform="rotate(6 570 760)"><rect x="398" y="650" width="360" height="220" fill="#000" opacity=".14"/><rect x="390" y="640" width="360" height="220" fill="${b.bg}"/><path d="M390 640 L570 760 L750 640" fill="none" stroke="${b.fg}" stroke-opacity=".3" stroke-width="2"/>` +
  W(b, 570, 832, fit(b, 220, 30), b.fg) + `</g>`);

// "Video" de demo: animación SVG que se reproduce al tocar play (ver .is-playing en motion.css).
export const video = (b) => svg(1600, 900, b.fg,
  [0, 1, 2].map((k) => `<g transform="translate(${500 + k * 300} 400)"><g class="anim anim-${k + 1}">${g(0, 0, 2, b.mark(k === 1 ? b.accent : b.bg, k === 1 ? b.bg : b.accent, b.fg))}</g></g>`).join('') +
  `<g class="anim anim-word">${W(b, 800, 760, fit(b, 700, 110), b.bg)}</g>`);

// ── Piezas para el caso de estudio (formatos reales: historia 9:16, carrusel 4:5, reel 9:16) ──
// Logo sin fondo (para apoyar sobre el papel del sitio).
export const logoBare = (b, w = 900, h = 300) => {
  const s = fit(b, w * 0.62, 170), ms = s / 70;
  const ww = b.word.length * s * 0.6, x0 = (w - (100 * ms + s * 0.3 + ww)) / 2;
  return svg(w, h, 'transparent', M(b, x0 + 50 * ms, h / 2, ms, b.fg, b.accent, '#f7efe9') + W(b, x0 + 100 * ms + s * 0.3, h / 2 + s * 0.32, s, b.fg, 'start'));
};
const steps = (b, y, fill, from = 0, n = 6, gap = 130) => Array.from({ length: n }, (_, k) =>
  `<ellipse cx="${from + k * gap}" cy="${y + (k % 2 ? -26 : 0)}" rx="16" ry="25" fill="${fill}" transform="rotate(-20 ${from + k * gap} ${y + (k % 2 ? -26 : 0)})"/>`).join('');
const lns = (x, y, size, fill, arr, o = {}) => arr.map((l, k) => T(x, y + k * size * 1.08, size, fill, l, { anchor: 'start', ...o })).join('');

export const story = (b, i, lines = [], kicker = '') => {
  const v = i % 4, W9 = 540, H9 = 960;
  if (v === 0) return svg(W9, H9, b.bg, `<rect x="48" y="150" width="${kicker.length * 11 + 44}" height="40" rx="20" fill="${b.accent}"/>` + T(70, 177, 18, b.bg, kicker, { anchor: 'start', weight: 700 }) +
    lns(48, 300, 72, b.fg, lines, { font: 'serif' }) + steps(b, 820, b.accent, 60, 4, 120) + M(b, 450, 800, 0.9, b.fg, b.accent, b.bg));
  if (v === 1) return svg(W9, H9, b.accent, T(48, 330, Math.min(230, 470 / (kicker.length * 0.6)), b.fg, kicker, { anchor: 'start', weight: 900, ls: -10 }) + lns(52, 430, 40, b.fg, lines, { weight: 700, ls: -1 }) +
    `<rect x="48" y="640" width="444" height="170" rx="26" fill="${b.bg}"/><rect x="72" y="664" width="396" height="54" rx="27" fill="${b.alt}"/><rect x="72" y="734" width="396" height="54" rx="27" fill="none" stroke="${b.fg}" stroke-opacity=".25" stroke-width="2"/>` +
    T(270, 699, 22, b.fg, 'Sí, me pasó', { weight: 700 }) + T(270, 769, 22, b.fg, 'Todavía no', { weight: 700 }));
  if (v === 2) return svg(W9, H9, b.fg, M(b, 270, 360, 3.2, b.bg, b.accent, b.fg) + lns(48, 620, 54, b.bg, lines, { font: 'serif' }) +
    `<rect x="48" y="790" width="250" height="64" rx="32" fill="${b.accent}"/>` + T(173, 831, 22, b.fg, kicker, { weight: 700 }));
  return svg(W9, H9, b.alt, T(48, 190, 22, b.fg, kicker, { anchor: 'start', weight: 700, ls: 2 }) + lns(48, 280, 58, b.fg, lines, { font: 'serif' }) +
    [0, 1, 2, 3].map((k) => `<rect x="48" y="${520 + k * 86}" width="444" height="68" rx="34" fill="${b.bg}"/><circle cx="84" cy="${554 + k * 86}" r="14" fill="${k < 2 ? b.accent : 'none'}" stroke="${b.fg}" stroke-width="2"/><rect x="116" y="${548 + k * 86}" width="${[260, 220, 300, 180][k]}" height="12" rx="6" fill="${b.fg}" opacity=".5"/>`).join(''));
};

// Slide de carrusel 4:5. Un rastro de pasos cruza de una slide a la siguiente (continuidad al deslizar).
export const slide = (b, k, n, lines = []) => {
  const bg = k === 0 ? b.accent : k === n - 1 ? b.fg : b.bg, fg = k === n - 1 ? b.bg : b.fg;
  const body = k === 0 ? lns(60, 330, 104, fg, lines, { font: 'serif' }) + T(60, 120, 22, fg, `@${b.handle}`, { anchor: 'start', weight: 700 })
    : k === n - 1 ? M(b, 400, 380, 2.6, b.bg, b.accent, b.fg) + lns(60, 700, 60, fg, lines, { font: 'serif' })
      : T(60, 300, 200, b.accent, String(k).padStart(2, '0'), { anchor: 'start', weight: 900, ls: -10 }) + lns(64, 440, 54, fg, lines, { weight: 700, ls: -1 });
  return svg(800, 1000, bg, body + steps(b, 900, k === 0 ? b.fg : b.accent, -70 + (k % 2) * 65, 8, 130) +
    T(740, 120, 22, fg, `${k + 1}/${n}`, { anchor: 'end', weight: 700 }) + (k < n - 1 ? T(740, 960, 34, fg, '→', { anchor: 'end', weight: 700 }) : ''));
};

// Reel de demo: tres "planos" que se suceden en loop cuando el contenedor tiene .is-playing (ver showcase en replica.css).
export const reel = (b, i, words = []) => {
  const bgs = [b.fg, b.accent, b.alt], bg = bgs[i % 3], fg = i % 3 ? b.fg : b.bg;
  return svg(540, 960, bg, `<g class="rmark">${M(b, 270, 330, 2.6, fg, i % 3 === 1 ? b.bg : b.accent, bg)}</g>` +
    words.map((w, k) => `<g class="rf rf-${k + 1}">${T(270, 640, w.length > 9 ? 64 : 86, fg, w, { font: 'serif' })}</g>`).join('') +
    `<g class="rsteps">${steps(b, 860, fg, 40, 6, 115)}</g>`);
};

export const cardFace = (b, back = false) => svg(1050, 600, back ? b.bg : b.fg, back
  ? M(b, 120, 130, 0.9, b.fg, b.accent, b.bg) + T(90, 330, 44, b.fg, 'Lic. Fonoaudiología', { anchor: 'start', font: 'serif' }) +
    lns(92, 410, 26, b.fg, ['+54 376 000-0000', `@${b.handle}`, 'Posadas, Misiones'], { weight: 500, opacity: .75 }) + steps(b, 520, b.accent, 640, 4, 110)
  : M(b, 525, 250, 2.4, b.bg, b.accent, b.fg) + W(b, 525, 480, fit(b, 380, 76), b.bg));

export const badge = (b) => svg(800, 1000, b.bg,
  `<path d="M400 0 V170" stroke="${b.accent}" stroke-width="26"/><rect x="238" y="178" width="340" height="520" rx="26" fill="#000" opacity=".14"/><rect x="230" y="170" width="340" height="520" rx="26" fill="${b.fg}"/>` +
  `<rect x="360" y="196" width="80" height="16" rx="8" fill="${b.bg}" opacity=".4"/>` + M(b, 400, 330, 1.2, b.bg, b.accent, b.fg) +
  `<rect x="270" y="470" width="260" height="190" rx="16" fill="${b.bg}"/>` + T(400, 530, 30, b.fg, 'Sofía', { font: 'serif' }) + T(400, 570, 16, b.fg, 'FONOAUDIÓLOGA', { weight: 700, ls: 2 }) +
  W(b, 400, 630, fit(b, 160, 30), b.accent));

export const stickers = (b) => {
  const items = [[180, 200, b.accent, 'hola!'], [430, 170, b.fg, 'bien ahí'], [700, 210, b.alt, 'otra vez'], [300, 430, b.alt, 'genial'], [570, 440, b.accent, 'paso a paso'], [880, 380, b.fg, '¡lo dijiste!']];
  return svg(1100, 600, b.bg, items.map(([x, y, f, t], k) => `<g transform="rotate(${[-8, 6, -4, 9, -6, 5][k]} ${x} ${y})"><circle cx="${x}" cy="${y}" r="112" fill="#fff"/><circle cx="${x}" cy="${y}" r="100" fill="${f}"/>` +
    M(b, x, y - 22, 0.62, f === b.fg ? b.bg : b.fg, f === b.accent ? b.bg : b.accent, f) + T(x, y + 64, t.length > 8 ? 24 : 30, f === b.fg ? b.bg : b.fg, t, { font: 'serif' }) + `</g>`).join(''));
};

export const portrait = () => svg(800, 1000, '#cfc9c0',
  `<circle cx="400" cy="380" r="300" fill="#bdb6ab"/><path d="M150 1000 C 170 760 290 690 400 690 C 510 690 630 760 650 1000Z" fill="#2a2827"/><rect x="362" y="560" width="76" height="150" fill="#8b847b"/><ellipse cx="400" cy="440" rx="118" ry="150" fill="#9b948a"/><path d="M276 430 C 266 270 360 246 412 260 C 504 252 546 334 524 438 C 512 362 470 330 400 336 C 330 332 298 374 276 430Z" fill="#232120"/>`);
