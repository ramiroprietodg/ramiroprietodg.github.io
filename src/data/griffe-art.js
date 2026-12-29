// Griffe — piezas nuevas diseñadas en SVG con el sistema de la marca (Griffe-Marca: negro, petróleo, flúor y blanco;
// logo Wide Black Italic, PP Agrandir Narrow, Inter Bold con > <, y la serif itálica de "Crea tu historia").
// En la web, PP Agrandir se reemplaza por Archivo (ancho variable: expandida e itálica para títulos, angosta para textos).
// Recursos: los de Ramiro (griffe-recursos.js, función rec): trama, flor, triangulos, aspa y petalos, con relleno o a línea.
// El estallido, el sello y el óvalo solo valen como en sus piezas originales (fondo del logo, Crea tu historia); star/seal/oval/chev sueltos quedan en piezas sin usar.
// Fotos: Unsplash (licencia libre) en assets/projects/Griffe/web/fotos/, a color o en duotono petróleo.
// Remeras: mockups recortados de las texturas de tela (remera-blanca/petroleo/fluor/negra.png).
// Las piezas animadas llevan su <style> con clases con prefijo (g1-, g2-, g3-). Datos y textos de las piezas: propuesta.
import { REC } from './griffe-recursos.js';
const W = '/assets/projects/Griffe/web';
export const P = { negro: '#11190C', petroleo: '#084D6E', fluor: '#E1FF00', blanco: '#FFFFFF', gris: '#F1F1EF' };
const { negro, petroleo, fluor, blanco, gris } = P;

// ── Tipografías ──
// X: titulares (expandida, black, itálica, como el logo) · N: textos (angosta) · I: Inter Bold (con > <) · S: serif itálica
const txt = (x, y, s, t, st, { c = negro, a = 'start', ls = 0, tr = '', cls = '', op = 1 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" style="${st}"${ls ? ` letter-spacing="${ls}"` : ''}${tr ? ` transform="${tr}"` : ''}${cls ? ` class="${cls}"` : ''}${op < 1 ? ` opacity="${op}"` : ''}>${t}</text>`;
const X = (x, y, s, t, o) => txt(x, y, s, t, 'font-family:Archivo,sans-serif;font-weight:900;font-style:italic;font-stretch:125%', o);
const N = (x, y, s, t, o) => txt(x, y, s, t, 'font-family:Archivo,sans-serif;font-weight:400;font-stretch:62%', o);
const I = (x, y, s, t, o) => txt(x, y, s, t, 'font-family:Inter,sans-serif;font-weight:700', o);
const S = (x, y, s, t, o) => txt(x, y, s, t, "font-family:'Times New Roman',Times,serif;font-weight:700;font-style:italic", o);
// Varias líneas (lh = interlineado)
const lines = (fn, x, y, s, arr, lh, o) => arr.map((t, i) => fn(x, y + i * lh, s, t, o)).join('');

// ── Recursos gráficos ──
const f1 = (v) => +v.toFixed(1);
// Recurso de Ramiro centrado en (cx, cy), de s de lado; linea = grosor del trazo (0 = con relleno)
const rec = (n, cx, cy, s, c, { rot = 0, linea = 0 } = {}) => `<path transform="translate(${f1(cx - s / 2)} ${f1(cy - s / 2)}) scale(${(s / 418).toFixed(4)}) rotate(${rot} 209 209)" d="${REC[n]}" ${linea ? `fill="none" stroke="${c}" stroke-width="${f1((linea * 418) / s)}" stroke-linejoin="round"` : `fill="${c}"`}/>`;
// El mismo contorno como hueco de una ventana (ver win)
const hueco = (n, cx, cy, s) => REC[n].replace(/([\d.]+),([\d.]+)/g, (_, a, b) => `${f1(cx + (a / 418 - 0.5) * s)},${f1(cy + (b / 418 - 0.5) * s)}`);
// Estallido de rayos (como el fondo del logo): R = radio de las puntas, r = radio interno
const star = (cx, cy, R, r, n, c, rot = 0) => {
  const p = [];
  for (let i = 0; i < 2 * n; i++) { const a = ((rot - 90) * Math.PI) / 180 + (i * Math.PI) / n; const d = i % 2 ? r : R; p.push(`${f1(cx + d * Math.cos(a))},${f1(cy + d * Math.sin(a))}`); }
  return `<path d="M${p.join('L')}Z" fill="${c}"/>`;
};
// Sello ondulado (el de "Prendas que hablan por sí mismas")
const seal = (cx, cy, R, c, n = 16, amp = R * 0.1) => {
  const p = [];
  for (let i = 0; i < 240; i++) { const a = (i * 2 * Math.PI) / 240; const d = R + amp * Math.cos(n * a); p.push(`${f1(cx + d * Math.cos(a))},${f1(cy + d * Math.sin(a))}`); }
  return `<path d="M${p.join('L')}Z" fill="${c}"/>`;
};
const oval = (cx, cy, rx, ry, rot, c) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${rot} ${cx} ${cy})"/>`;
// Chevron del logo (la línea de velocidad debajo de la palabra), de w de ancho
const chev = (x, y, w, c) => `<path fill-rule="evenodd" fill="${c}" transform="translate(${x} ${y}) scale(${f1(w / 200)})" d="M0 0H170L38 11Z M54 15L200 0L100 27Z M73 17L157 8L100 23Z"/>`;
const pill = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
// Logo (recortado, 836 × 327) en blanco, negro, flúor o petróleo
const logo = (x, y, w, c = 'blanco', extra = '') => `<image href="${W}/logo-${c}.png" x="${x}" y="${y}" width="${w}" height="${Math.round((w * 327) / 836)}"${extra}/>`;
// Fotos: duotono (escala de grises × color) o a color
const ph = (n, x, y, w, h, tint, op = 0.82, pos = 'xMidYMid') => `<g style="isolation:isolate"><image href="${W}/fotos/${n}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${pos} slice" style="filter:grayscale(1) contrast(1.2)"/>${tint ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${tint}" opacity="${op}" style="mix-blend-mode:multiply"/>` : ''}</g>`;
const phc = (n, x, y, w, h, pos = 'xMidYMid') => `<image href="${W}/fotos/${n}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${pos} slice"/>`;
// Imagen cualquiera recortada en un rectángulo (svg anidado: recorta sin ids)
const crop = (href, x, y, w, h, vb) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice"><image href="${href}" width="1080" height="1350"/></svg>`;
// Ventana: tapa un rectángulo con el color de fondo y deja ver solo la forma
const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const win = (x, y, w, h, bg, holes) => `<path fill="${bg}" fill-rule="evenodd" d="M${x - 1} ${y - 1}h${w + 2}v${h + 2}h${-w - 2}Z${holes}"/>`;

// ── Remeras (mockups) ──
const TEE = { blanca: 782, petroleo: 782, fluor: 782, negra: 748 };
const teeH = (c, w) => Math.round((w * TEE[c]) / 820);
// Logo en el pecho (lado izquierdo de quien la usa) o grande al centro; en la espalda: nombre y número
const tee = (c, x, y, w, print = {}) => {
  const h = teeH(c, w); const dark = c === 'petroleo' || c === 'negra';
  const lc = print.lc || (dark ? 'fluor' : c === 'fluor' ? 'negro' : 'petroleo');
  const blend = dark ? ' opacity=".94"' : ' style="mix-blend-mode:multiply" opacity=".92"';
  let p = '';
  if (print.chest !== false && !print.back && !print.big) p += logo(f1(x + w * 0.56), f1(y + h * 0.27), f1(w * 0.17), lc, blend);
  if (print.big) p += logo(f1(x + w * 0.3), f1(y + h * 0.34), f1(w * 0.4), lc, blend);
  if (print.back) {
    const tc = { fluor: fluor, negro: negro, petroleo: petroleo, blanco: blanco }[lc];
    p += X(f1(x + w * 0.5), f1(y + h * 0.33), f1(w * 0.075), print.name, { a: 'middle', c: tc, ls: 2 });
    p += X(f1(x + w * 0.5), f1(y + h * 0.7), f1(w * 0.33), print.num, { a: 'middle', c: tc });
  }
  if (print.crest) p += crest(f1(x + w * 0.62), f1(y + h * 0.33), f1(w * 0.12), print.crest);
  return `<image href="${W}/remera-${c}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>${p}`;
};
// Escudo genérico de club (para la personalización)
const crest = (cx, cy, s, c) => `<g transform="translate(${cx} ${cy}) scale(${f1(s / 100)})"><path d="M-50 -60H50V10C50 45 20 60 0 70C-20 60 -50 45 -50 10Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="7"/><path d="M-50 -18H50V2H-50Z" fill="${c[1]}"/>${star(0, 30, 22, 10, 5, c[1])}</g>`;

const svg = (w, h, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
const piece = (w, h, bg, alt, ratio, body) => ({ svg: svg(w, h, bg, body), alt, ratio });
const post = (bg, alt, body) => piece(1080, 1350, bg, alt, '4/5', body);
const story = (bg, alt, body) => piece(1080, 1920, bg, alt, '9/16', body);
const arrow = (y = 1290, c = blanco) => I(1010, y, 28, 'DESLIZÁ &gt;', { a: 'end', c, ls: 3 });

// ── Posteos (4:5, mismo formato que los originales) ──
export const posts = {
  temporada: post(petroleo, 'Temporada 2025', `${ph('corredor-atardecer', 0, 0, 1080, 1350, petroleo, 0.8)}
    ${star(1040, 120, 330, 210, 18, fluor, 6)}${logo(70, 76, 250, 'blanco')}
    ${X(66, 1010, 100, 'TEMPORADA', { c: fluor })}${X(66, 1180, 200, '2025', { c: blanco })}
    ${I(70, 1250, 34, '&gt; NUEVA LÍNEA TRAINING &lt;', { c: blanco, ls: 2 })}`),
  equipo: post(negro, 'Vestí a tu equipo', `${phc('cancha-noche', 0, 400, 1080, 560)}
    ${X(540, 190, 92, 'VESTÍ A TU', { a: 'middle', c: blanco })}${X(540, 340, 145, 'EQUIPO', { a: 'middle', c: fluor })}
    ${chev(300, 1000, 480, fluor)}
    ${N(540, 1130, 52, 'Camisetas, shorts y camperas', { a: 'middle', c: blanco })}${N(540, 1192, 52, 'con la identidad de tu club.', { a: 'middle', c: blanco })}
    ${I(540, 1278, 30, '&gt; DISEÑO + CONFECCIÓN &lt;', { a: 'middle', c: fluor, ls: 3 })}`),
  hecho: post(gris, 'Hecho en Buenos Aires', `${phc('costura', 0, 0, 1080, 1350, 'xMinYMid')}<rect width="1080" height="1350" fill="${negro}" opacity=".12"/>
    ${seal(770, 330, 240, fluor)}${lines(N, 770, 300, 70, ['HECHO EN', 'BUENOS AIRES'], 76, { a: 'middle' })}
    ${oval(330, 1090, 300, 140, -18, petroleo)}${lines(S, 330, 1080, 50, ['Confección propia,', 'detalle a detalle.'], 58, { a: 'middle', c: blanco, tr: 'rotate(-18 330 1090)' })}`),
  camiseta: post(fluor, 'Camiseta Training', `
    ${X(66, 150, 100, 'CAMISETA', { c: negro })}${N(70, 222, 56, 'Training · tela dry-fit', { c: negro })}
    ${tee('petroleo', 140, 270, 800)}
    ${seal(930, 1060, 112, petroleo)}${I(930, 1052, 30, 'NUEVA', { a: 'middle', c: fluor })}${I(930, 1088, 30, 'LÍNEA', { a: 'middle', c: fluor })}
    ${I(70, 1270, 30, 'SUBLIMADA · BORDADA · TALLES XS A XXXL', { c: negro, ls: 1 })}`),
  boceto: post(gris, 'Del boceto a la cancha', `
    ${lines(S, 66, 300, 220, ['Del', 'boceto', 'a la', 'cancha.'], 232, { c: negro })}
    ${rec('flor', 830, 240, 360, fluor)}${lines(N, 830, 212, 50, ['PRENDAS', 'CON', 'IDENTIDAD'], 50, { a: 'middle' })}
    ${rec('flor', 880, 1170, 320, petroleo, { linea: 4 })}${lines(I, 880, 1140, 30, ['DISEÑAMOS', 'CON VOS', 'CADA PIEZA'], 44, { a: 'middle', c: petroleo })}`),
  running: post(negro, 'Kits para running clubs', `${ph('corredor-ciudad', 0, 0, 1080, 960, petroleo, 0.7)}
    <rect y="900" width="1080" height="450" fill="${fluor}"/>${rec('triangulos', 885, 765, 270, fluor)}
    ${X(60, 1050, 125, 'RUNNING')}${X(60, 1195, 125, 'CLUB')}
    ${I(64, 1286, 30, '&gt; KITS PARA GRUPOS DE ENTRENAMIENTO &lt;', { ls: 1 })}`),
  tecnicas: post(negro, '¿Bordado o sublimado?', `
    ${X(540, 150, 70, '¿BORDADO', { a: 'middle', c: blanco })}${X(540, 245, 70, 'O SUBLIMADO?', { a: 'middle', c: fluor })}
    ${crop(`${W}/post-bordado.jpg`, 40, 310, 490, 780, '140 40 800 1270')}
    <svg x="550" y="310" width="490" height="780" viewBox="550 310 490 780"><rect x="550" y="310" width="490" height="780" fill="${fluor}"/>${star(795, 700, 380, 250, 14, petroleo, 4)}</svg>
    ${logo(615, 640, 360, 'negro')}
    ${N(285, 1170, 60, 'Bordado', { a: 'middle', c: blanco })}${I(285, 1230, 26, 'RELIEVE Y DURABILIDAD', { a: 'middle', c: fluor, ls: 2 })}
    ${N(795, 1170, 60, 'Sublimado', { a: 'middle', c: blanco })}${I(795, 1230, 26, 'COLOR SIN LÍMITES', { a: 'middle', c: fluor, ls: 2 })}`),
  frase: post(petroleo, 'Entrená como jugás', `${star(540, 640, 980, 600, 22, fluor, 0)}
    ${lines(S, 540, 520, 170, ['Entrená', 'como', 'jugás.'], 175, { a: 'middle', c: negro })}${logo(380, 1040, 320, 'negro')}`),
};

// ── Carruseles (4:5) ──
const paso = (n, t, txts, nc, tc, bodyc) => `${X(66, 220, 190, n, { c: nc })}${X(70, 340, 84, t, { c: tc })}${lines(N, 72, 430, 54, txts, 62, { c: bodyc })}`;
// Muestra de tela: la remera muy ampliada y con más contraste, para que se vean la trama y los pliegues
const swatch = (c) => { const src = c === 'negra' ? 'tela-2' : 'tela-1'; const tint = { petroleo, fluor }[c]; return `<g style="isolation:isolate"><image href="${W}/${src}.jpg" x="-650" y="-400" width="2380" height="2300" style="filter:grayscale(1) ${c === 'negra' ? 'brightness(4.5) contrast(2.2) brightness(.5)' : 'brightness(.6) contrast(4) brightness(1.25)'}"/>${tint ? `<rect x="140" y="470" width="800" height="640" fill="${tint}" style="mix-blend-mode:multiply"/>` : ''}</g>`; };
const tela = (bg, n, nombre, desc, usos, tc, swatch, ac) => post(bg, `Telas · ${nombre}`, `
  ${X(66, 200, 160, n, { c: ac })}${X(70, 320, 80, nombre.toUpperCase(), { c: tc })}${N(72, 400, 54, desc, { c: tc })}
  <svg x="150" y="480" width="780" height="620" viewBox="150 480 780 620">${swatch}</svg>${win(140, 470, 800, 640, bg, hueco('flor', 540, 790, 560))}${rec('flor', 540, 790, 610, ac, { linea: 5 })}
  ${I(72, 1190, 28, 'IDEAL PARA', { c: ac, ls: 3 })}${N(72, 1260, 54, usos, { c: tc })}`);
export const carousels = [
  {
    title: 'De la idea a la cancha', text: 'Cómo trabajamos la línea de un equipo, paso a paso.', stats: [418, 37, 64, 129],
    slides: [
      post(petroleo, 'Proceso · portada', `${ph('hilos', 0, 0, 1080, 820, petroleo, 0.55)}${star(980, 820, 260, 170, 16, fluor, 5)}
        ${X(66, 990, 88, 'DE LA IDEA', { c: blanco })}${X(66, 1100, 88, 'A LA CANCHA', { c: fluor })}${I(70, 1190, 30, 'CÓMO TRABAJAMOS TU LÍNEA', { c: blanco, ls: 3 })}${arrow(1290, fluor)}`),
      post(gris, 'Proceso · brief', `${paso('01', 'BRIEF', ['Conocemos tu club o empresa:', 'colores, escudo, deporte y', 'cuántas prendas necesitás.'], petroleo, negro, negro)}
        ${star(1080, 1350, 520, 340, 18, fluor, 3)}${seal(300, 1010, 150, petroleo)}${lines(I, 300, 1000, 30, ['PASO', '1 DE 4'], 38, { a: 'middle', c: fluor })}${arrow(1290, negro)}`),
      post(negro, 'Proceso · diseño', `${paso('02', 'DISEÑO', ['Bocetos y variantes de color', 'para elegir con tu equipo.'], fluor, blanco, blanco)}
        ${tee('petroleo', 40, 640, 500)}${tee('blanca', 540, 640, 500, { back: true, name: 'GÓMEZ', num: '7' })}${arrow(1290, fluor)}`),
      post(petroleo, 'Proceso · confección', `${paso('03', 'CONFECCIÓN', ['Corte, costura, bordado o', 'sublimado en nuestro taller.'], fluor, blanco, blanco)}
        ${phc('costura-tela-negra', 0, 620, 1080, 730)}${seal(900, 680, 120, fluor)}${lines(I, 900, 672, 28, ['TALLER', 'PROPIO'], 36, { a: 'middle' })}${arrow(1300, fluor)}`),
      post(fluor, 'Proceso · entrega', `${paso('04', 'ENTREGA', ['Tu equipo, listo para', 'salir a jugar.'], petroleo, negro, negro)}
        ${phc('basquet-gimnasio', 0, 620, 1080, 560)}<rect y="620" width="1080" height="560" fill="${petroleo}" opacity=".25"/>
        ${logo(70, 1210, 250, 'negro')}${I(1010, 1290, 30, '&gt; TRABAJEMOS JUNTOS &lt;', { a: 'end' })}`),
    ],
  },
  {
    title: 'Telas para cada deporte', text: 'Guía rápida para elegir la tela según el uso.', stats: [356, 22, 48, 171],
    slides: [
      post(negro, 'Telas · portada', `${phc('gimnasio-barra', 0, 0, 1080, 1350)}<rect width="1080" height="1350" fill="${negro}" opacity=".45"/>
        ${rec('flor', 860, 230, 320, fluor)}${lines(I, 860, 222, 38, ['GUÍA', 'RÁPIDA'], 46, { a: 'middle' })}
        ${X(66, 1020, 78, 'TELAS PARA', { c: blanco })}${X(66, 1120, 78, 'CADA DEPORTE', { c: fluor })}${arrow(1290, fluor)}`),
      tela(gris, '01', 'Dry-fit', 'Liviana, respirable y de secado rápido.', 'Fútbol · Running · Entrenamiento', negro, swatch('blanca'), petroleo),
      tela(petroleo, '02', 'Micropiqué', 'Textura fina que no se pega al cuerpo.', 'Básquet · Vóley · Pádel', blanco, swatch('petroleo'), fluor),
      tela(negro, '03', 'Frisa', 'Suave y abrigada por dentro.', 'Buzos · Camperas de banco', blanco, swatch('negra'), fluor),
      tela(fluor, '04', 'Rompeviento', 'Corta el viento y la llovizna.', 'Camperas · Previa · Viajes', negro, swatch('fluor'), petroleo),
    ],
  },
  {
    title: 'Armá el kit de tu equipo', text: 'Color, número, nombre y escudo: todo se personaliza.', stats: [502, 58, 91, 204],
    slides: [
      post(fluor, 'Kit · portada', `${star(540, 760, 760, 480, 20, '#d4f000', 0)}${tee('negra', 180, 330, 720, { back: true, name: 'ROMERO', num: '10' })}
        ${X(66, 175, 84, 'ARMÁ EL KIT')}${X(66, 275, 84, 'DE TU EQUIPO', { c: petroleo })}${arrow(1290, negro)}`),
      post(gris, 'Kit · color', `${X(66, 170, 84, '01 · COLOR')}${N(70, 240, 54, 'Elegí la base de la camiseta.')}
        ${tee('petroleo', 30, 400, 350)}${tee('blanca', 365, 400, 350)}${tee('negra', 700, 410, 350)}
        ${['Petróleo', 'Blanco', 'Negro'].map((t, i) => `${pill(85 + i * 335, 790, 240, 64, i === 0 ? petroleo : negro)}${I(205 + i * 335, 832, 28, t.toUpperCase(), { a: 'middle', c: i === 0 ? fluor : blanco })}`).join('')}
        ${chev(140, 960, 800, petroleo)}${N(540, 1180, 54, 'También en flúor, para que te vean llegar.', { a: 'middle' })}${arrow(1290, negro)}`),
      post(petroleo, 'Kit · número y nombre', `${X(66, 170, 84, '02 · NÚMERO', { c: fluor })}${N(70, 240, 54, 'Con la tipografía de la marca o la de tu club.', { c: blanco })}
        ${tee('blanca', 140, 330, 800, { back: true, name: 'GÓMEZ', num: '7' })}${arrow(1290, fluor)}`),
      post(negro, 'Kit · escudo', `${X(66, 170, 84, '03 · ESCUDO', { c: fluor })}${N(70, 240, 54, 'Bordado en el pecho, con relieve.', { c: blanco })}
        ${tee('petroleo', 140, 330, 800, { chest: false, crest: [fluor, blanco] })}
        ${seal(880, 1130, 130, fluor)}${lines(I, 880, 1120, 28, ['BORDADO', 'EN RELIEVE'], 36, { a: 'middle' })}${arrow(1300, fluor)}`),
      post(petroleo, 'Kit · pedí tu muestra', `${star(540, 600, 760, 480, 20, fluor, 0)}
        ${lines(S, 540, 520, 150, ['Pedí', 'tu muestra'], 160, { a: 'middle' })}${logo(400, 800, 280, 'negro')}
        ${pill(240, 1150, 600, 96, negro)}${I(540, 1210, 34, '&gt; ESCRIBINOS POR DM &lt;', { a: 'middle', c: fluor })}`),
    ],
  },
];

// ── Historias (9:16) ──
const poll = (x, y, opts, pick) => opts.map(([t, v], i) => `${pill(x, y + i * 130, 760, 100, blanco)}<rect x="${x}" y="${y + i * 130}" width="${f1(760 * v)}" height="100" rx="50" fill="${i === pick ? fluor : '#dfe3e2'}"/>
  ${I(x + 44, y + i * 130 + 63, 36, t, { c: negro })}${I(x + 716, y + i * 130 + 63, 36, `${Math.round(v * 100)}%`, { a: 'end', c: negro })}`).join('');
export const stories = [
  story(petroleo, 'Cuenta regresiva', `${star(1080, 0, 760, 480, 20, fluor, 2)}${logo(70, 240, 300, 'blanco')}
    ${X(70, 700, 110, 'NUEVA', { c: blanco })}${X(70, 830, 96, 'TEMPORADA', { c: fluor })}${X(70, 1440, 620, '5', { c: fluor })}
    ${X(470, 1300, 120, 'DÍAS', { c: blanco })}${I(70, 1600, 40, '&gt; LÍNEA TRAINING 2025 &lt;', { c: blanco, ls: 2 })}`),
  story(gris, 'Encuesta', `${S(80, 520, 135, '¿Qué deporte', { c: negro })}${S(80, 680, 135, 'juega tu', { c: negro })}${S(80, 840, 135, 'equipo?', { c: petroleo })}
    ${poll(160, 1000, [['FÚTBOL', 0.46], ['BÁSQUET', 0.18], ['RUNNING', 0.24], ['PÁDEL', 0.12]], 0)}
    ${seal(900, 1700, 130, fluor)}${I(900, 1712, 34, 'VOTÁ', { a: 'middle' })}`),
  story(negro, 'En el taller', `${phc('hilos', 0, 0, 1080, 1920)}<rect width="1080" height="1920" fill="${negro}" opacity=".2"/>
    ${seal(300, 400, 220, fluor)}${lines(N, 300, 380, 64, ['EN EL', 'TALLER'], 70, { a: 'middle' })}
    ${pill(110, 1560, 860, 120, negro)}${I(540, 1636, 36, 'HOY: CARRETES LISTOS PARA BORDAR', { a: 'middle', c: fluor })}`),
  story(negro, 'Nueva camiseta', `${star(540, 900, 900, 560, 22, '#1c2617', 0)}${tee('fluor', 90, 520, 900)}
    ${X(80, 330, 120, 'LLEGÓ', { c: blanco })}${X(80, 460, 120, 'LA FLÚOR', { c: fluor })}
    ${pill(260, 1620, 560, 110, blanco)}${I(540, 1690, 36, 'VER LÍNEA TRAINING', { a: 'middle' })}`),
  story(petroleo, 'Preguntas', `${chev(140, 300, 800, fluor)}
    <rect x="110" y="620" width="860" height="560" rx="44" fill="${blanco}"/><rect x="110" y="620" width="860" height="230" rx="44" fill="${fluor}"/><rect x="110" y="800" width="860" height="50" fill="${fluor}"/>
    ${lines(I, 540, 720, 44, ['PREGUNTANOS SOBRE', 'TALLES Y TELAS'], 56, { a: 'middle' })}${pill(170, 940, 740, 130, '#eef0ef')}${N(540, 1022, 50, 'Escribí tu pregunta…', { a: 'middle', c: '#7a7f7a' })}
    ${S(540, 1500, 120, 'Te respondemos', { a: 'middle', c: blanco })}${S(540, 1630, 120, 'en vivo.', { a: 'middle', c: fluor })}`),
  story(fluor, 'Gracias', `${star(540, 960, 1200, 760, 24, petroleo, 0)}${star(540, 960, 880, 560, 24, fluor, 7.5)}
    ${lines(S, 540, 800, 160, ['Gracias', 'por elegirnos'], 170, { a: 'middle' })}${logo(330, 1130, 420, 'negro')}
    ${I(540, 1480, 40, '&gt; NOS VEMOS EN LA CANCHA &lt;', { a: 'middle' })}`),
];

// ── Reels animados (9:16) ──
export const reels = [
  {
    alt: 'El estallido arma la marca', ratio: '9/16',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.g1-s{transform-origin:540px 860px;animation:g1S 7s cubic-bezier(.3,1.3,.5,1) infinite}.g1-r{transform-origin:540px 860px;animation:g1R 14s linear infinite}
      .g1-l{transform-box:fill-box;transform-origin:center;animation:g1L 7s cubic-bezier(.3,1.5,.5,1) infinite}.g1-t{animation:g1T 7s ease infinite}.g1-c{animation:g1C 7s cubic-bezier(.2,.8,.2,1) infinite}
      @keyframes g1S{0%{transform:scale(0) rotate(-40deg)}14%{transform:scale(1.06)}20%,88%{transform:scale(1)}100%{transform:scale(0) rotate(40deg)}}@keyframes g1R{to{transform:rotate(360deg)}}
      @keyframes g1L{0%,16%{transform:scale(0) skewX(-20deg)}26%{transform:scale(1.12)}32%,88%{transform:scale(1)}96%,100%{transform:scale(0)}}
      @keyframes g1T{0%,34%{opacity:0;transform:translateX(-120px)}42%,88%{opacity:1;transform:none}96%,100%{opacity:0}}@keyframes g1C{0%,30%{transform:translateX(-1200px)}40%,88%{transform:none}100%{transform:translateX(1200px)}}</style>
      <rect width="1080" height="1920" fill="${petroleo}"/>
      <g class="g1-s"><g class="g1-r">${star(540, 860, 760, 470, 20, fluor, 0)}</g></g>
      <g class="g1-l">${logo(190, 720, 700, 'negro')}</g>
      <g class="g1-c">${chev(140, 1360, 800, fluor)}</g>
      <g class="g1-t">${X(540, 1560, 64, 'TEMPORADA 2025', { a: 'middle', c: blanco })}${I(540, 1650, 40, '&gt; IDENTIDAD TEXTIL &lt;', { a: 'middle', c: fluor, ls: 4 })}</g></svg>`,
  },
  {
    alt: 'Personalizá tu camiseta', ratio: '9/16',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.g2-v{opacity:0;animation:g2V 9s steps(1) infinite}.g2-b{transform-origin:540px 960px;animation:g2B 3s cubic-bezier(.3,1.4,.5,1) infinite}
      .g2-st{transform-origin:540px 960px;animation:g2R 20s linear infinite}
      @keyframes g2V{0%{opacity:1}33.33%,100%{opacity:0}}@keyframes g2B{0%{transform:scale(.9)}12%{transform:scale(1.03)}20%,100%{transform:scale(1)}}@keyframes g2R{to{transform:rotate(360deg)}}</style>
      <rect width="1080" height="1920" fill="${negro}"/><g class="g2-st">${star(540, 960, 900, 560, 22, '#1c2617', 0)}</g>
      ${X(540, 300, 96, 'TU NÚMERO.', { a: 'middle', c: blanco })}${X(540, 410, 96, 'TU NOMBRE.', { a: 'middle', c: fluor })}
      ${[['blanca', 'GÓMEZ', '7'], ['petroleo', 'ROMERO', '10'], ['fluor', 'PAZ', '23']].map(([c, n, num], i) => `<g class="g2-v" style="animation-delay:${i * 3}s"><g class="g2-b" style="animation-delay:${i * 3}s">${tee(c, 110, 540, 860, { back: true, name: n, num })}</g></g>`).join('')}
      ${logo(390, 1560, 300, 'fluor')}${I(540, 1760, 36, '&gt; PERSONALIZÁ TU KIT &lt;', { a: 'middle', c: blanco, ls: 3 })}</svg>`,
  },
  {
    alt: 'Calidad, coherencia y propósito', ratio: '9/16',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.g3-f{opacity:0;animation:g3F 8s steps(1) infinite}
      @keyframes g3F{0%{opacity:1}25%,100%{opacity:0}}</style>
      ${[[fluor, negro, 'Calidad', petroleo], [petroleo, fluor, 'Coherencia', fluor], [gris, negro, 'Propósito', petroleo]].map(([bg, c, w, sc], i) => `<g class="g3-f" style="animation-delay:${i * 2}s"><rect width="1080" height="1920" fill="${bg}"/>
        ${i === 1 ? star(540, 960, 1100, 700, 22, '#0b5878', 0) : seal(800, 520, 230, sc)}
        ${I(80, 820, 44, `&gt; ${['PRENDAS CON', 'UNA IDENTIDAD', 'EN CADA'][i]} &lt;`, { c, ls: 2 })}${S(70, 1080, 160, w, { c })}${I(80, 1250, 44, ['EN CADA DETALLE', 'EN TODO EL EQUIPO', 'PRENDA'][i], { c, ls: 2 })}</g>`).join('')}
      <g class="g3-f" style="animation-delay:6s"><rect width="1080" height="1920" fill="${negro}"/>${star(540, 960, 860, 540, 20, fluor, 0)}${logo(190, 830, 700, 'negro')}
        ${I(540, 1600, 44, '&gt; EN IDENTIDAD TEXTIL &lt;', { a: 'middle', c: blanco, ls: 3 })}</g></svg>`,
  },
];

// ── Prendas: la camiseta en cada color (versiones con botones) y frente / espalda ──
const prenda = (c, bg, label) => ({ ...piece(1200, 1000, bg, `Camiseta · ${label}`, '6/5', `${star(600, 520, 700, 470, 22, c === 'fluor' ? '#d8ef10' : c === 'blanca' ? '#e6e9e6' : c === 'negra' ? '#1c2617' : '#0b5878', 0)}${tee(c, 160, 70, 880)}`), label, bg });
export const camisetas = [
  prenda('petroleo', petroleo, 'Petróleo'), prenda('negra', negro, 'Negro'), prenda('fluor', fluor, 'Flúor'), prenda('blanca', gris, 'Blanco'),
];
export const camisetaFlip = {
  front: { alt: 'Camiseta · frente', ratio: '7/10', svg: svg(700, 1000, petroleo, `${star(350, 520, 560, 360, 18, '#0b5878', 0)}${tee('petroleo', 30, 260, 640)}${I(350, 160, 30, 'FRENTE', { a: 'middle', c: fluor, ls: 4 })}`) },
  back: { alt: 'Camiseta · espalda', ratio: '7/10', svg: svg(700, 1000, fluor, `${star(350, 520, 560, 360, 18, '#d8ef10', 0)}${tee('petroleo', 30, 260, 640, { back: true, name: 'GÓMEZ', num: '7' })}${I(350, 160, 30, 'ESPALDA', { a: 'middle', c: petroleo, ls: 4 })}`) },
};

// ── Etiquetas y packaging ──
// Etiqueta colgante (frente y dorso; cuelga del hilo)
export const hangtag = {
  front: { alt: 'Etiqueta colgante · frente', ratio: '7/10', svg: svg(700, 1000, fluor, `${rec('petalos', 350, 540, 1100, '#d4f000')}<circle cx="350" cy="80" r="26" fill="${negro}" opacity=".85"/>
    ${logo(100, 420, 500, 'negro')}${I(350, 900, 28, '&gt; IDENTIDAD TEXTIL &lt;', { a: 'middle', ls: 3 })}`) },
  back: { alt: 'Etiqueta colgante · dorso', ratio: '7/10', svg: svg(700, 1000, petroleo, `<circle cx="350" cy="80" r="26" fill="${negro}" opacity=".85"/>
    ${X(70, 250, 64, 'CAMISETA', { c: fluor })}${N(72, 310, 40, 'Training · Dry-fit', { c: blanco })}
    ${['TALLE  M', 'COLOR  PETRÓLEO', 'TELA  100% POLIÉSTER', 'LAVAR A MANO EN FRÍO'].map((t, i) => `<path d="M70 ${400 + i * 80}H630" stroke="${blanco}" stroke-opacity=".25" stroke-width="2"/>${I(70, 450 + i * 80, 28, t, { c: blanco, ls: 1 })}`).join('')}
    ${rec('flor', 560, 830, 180, fluor)}${I(560, 822, 20, 'HECHO EN', { a: 'middle' })}${I(560, 850, 20, 'BS. AS.', { a: 'middle' })}
    ${N(70, 900, 34, 'griffe · Buenos Aires', { c: blanco })}`) },
};
// Etiqueta de cuello tejida, bolsa y stickers
export const etiquetaCuello = piece(1200, 800, negro, 'Etiqueta de cuello', '3/2', `<image href="${W}/tela-2.jpg" x="-800" y="-170" width="2800" height="2778"/>
  <g transform="rotate(-2 600 470)"><rect x="300" y="330" width="600" height="300" fill="${petroleo}"/><path d="M300 330h600v300H300Z" fill="none" stroke="${fluor}" stroke-width="6" stroke-dasharray="14 10"/>
  ${logo(360, 380, 480, 'fluor')}${I(600, 600, 26, 'M · HECHO EN ARGENTINA', { a: 'middle', c: blanco, ls: 3 })}</g>`);
export const bolsa = piece(1200, 1000, gris, 'Bolsa de envío', '6/5', `${star(1200, 0, 620, 400, 18, fluor, 0)}
  <path d="M300 230H900L940 900H260Z" fill="${petroleo}"/><path d="M300 230H900L912 330H288Z" fill="#06405c"/><path d="M420 230C420 120 780 120 780 230" fill="none" stroke="${negro}" stroke-width="22" stroke-linecap="round"/>
  ${logo(360, 470, 480, 'fluor')}${I(600, 840, 26, '&gt; IDENTIDAD TEXTIL &lt;', { a: 'middle', c: blanco, ls: 3 })}`);
export const stickers = piece(1200, 800, petroleo, 'Stickers', '3/2', `
  <g transform="rotate(-8 300 300)">${star(300, 300, 230, 160, 16, fluor, 0)}${logo(150, 270, 300, 'negro')}</g>
  <g transform="rotate(6 860 260)">${seal(860, 260, 190, blanco)}${lines(S, 860, 240, 56, ['Crea tu', 'historia'], 58, { a: 'middle' })}</g>
  <g transform="rotate(-14 420 620)">${oval(420, 620, 260, 110, 0, negro)}${I(420, 632, 34, '&gt; TRABAJEMOS JUNTOS &lt;', { a: 'middle', c: fluor })}</g>
  <g transform="rotate(10 920 620)">${pill(740, 560, 360, 120, fluor)}${X(920, 640, 50, 'BS. AS.', { a: 'middle' })}</g>`);

// ── Piezas vivas (cuadros animados del mural, tipo GIF): las mismas composiciones, en movimiento. Clases con prefijo gv-.
const viva = (alt, ratio, w, h, bg, css, body) => ({ alt, ratio, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><style>.gv-spin,.gv-osc,.gv-pop{transform-box:fill-box;transform-origin:center}.gv-spin{animation:gvSpin 9s steps(54) infinite}.gv-osc{animation:gvOsc 1.6s steps(5) infinite alternate}@keyframes gvSpin{to{transform:rotate(360deg)}}@keyframes gvOsc{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}${css}</style><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>` });
export const vivas = {
  // "Crea tu historia" (original de Ramiro): las palabras entran de a una y el sello gira
  historia: viva('Crea tu historia', '4/5', 1080, 1350, gris, `.gv-h{animation:gvH 5s steps(1) infinite}.gv-h2{animation-name:gvH2}.gv-h3{animation-name:gvH3}@keyframes gvH{0%{opacity:0}6%,100%{opacity:1}}@keyframes gvH2{0%{opacity:0}14%,100%{opacity:1}}@keyframes gvH3{0%{opacity:0}22%,100%{opacity:1}}`,
    `${S(52, 372, 300, 'Crea', { cls: 'gv-h' })}${S(52, 718, 300, 'tu', { cls: 'gv-h gv-h2' })}${S(40, 1072, 300, 'Historia', { cls: 'gv-h gv-h3' })}
    <g class="gv-spin">${seal(486, 556, 208, fluor)}</g>${lines(N, 486, 482, 62, ['PRENDAS', 'QUE HABLAN', 'POR SÍ', 'MISMAS'], 60, { a: 'middle' })}
    <g class="gv-osc">${oval(808, 756, 254, 122, -28, petroleo)}${lines(S, 808, 716, 41, ['Cuidamos Cada Detalle', 'Para Que El Resultado', 'Hable Por Vos.'], 50, { a: 'middle', c: blanco, tr: 'rotate(-28 808 756)' })}</g>`),
  temporada: viva('Temporada 2025', '4/5', 1080, 1350, petroleo, `.gv-y{animation:gvY 1.2s steps(1) infinite}.gv-w{animation-delay:-.6s}@keyframes gvY{0%{fill:#fff}50%{fill:${fluor}}}`,
    `${ph('corredor-atardecer', 0, 0, 1080, 1350, petroleo, 0.8)}${rec('petalos', 960, 130, 560, fluor)}${logo(70, 76, 250, 'blanco')}
    ${X(66, 1010, 100, 'TEMPORADA', { c: fluor, cls: 'gv-y gv-w' })}${X(66, 1180, 200, '2025', { c: blanco, cls: 'gv-y' })}${I(70, 1250, 34, '&gt; NUEVA LÍNEA TRAINING &lt;', { c: blanco, ls: 2 })}`),
  // Checklist (idea de un posteo real de la cuenta @griffe_ind): los botones se prenden de a uno
  checklist: viva('Checklist para un entrenamiento perfecto', '4/5', 1080, 1350, negro, `.gv-k{animation:6s steps(1) infinite}${[0, 1, 2, 3].map((i) => `.gv-k${i}{animation-name:gvK${i}}.gv-p${i}{animation-name:gvP${i}}@keyframes gvK${i}{0%{fill:#ffffff40}${10 + i * 13}%,100%{fill:${fluor}}}@keyframes gvP${i}{0%{transform:none}${10 + i * 13}%,100%{transform:translateX(58px)}}`).join('')}`,
    `<g style="filter:brightness(1.5)">${ph('gimnasio-barra', 0, 0, 1080, 1350, petroleo, 0.6, 'xMaxYMid')}</g><rect width="1080" height="1350" fill="${petroleo}" opacity=".35"/>${logo(66, 70, 230, 'blanco')}
    ${X(62, 420, 80, 'ENTRENAMIENTO', { c: blanco })}${X(62, 580, 126, 'PERFECTO', { c: blanco })}
    <g transform="rotate(-3 330 455)"><rect x="66" y="434" width="470" height="58" fill="${fluor}"/>${I(90, 474, 32, 'CHECKLIST PARA UN')}</g>
    ${['TRABAJO DURO', 'MANTENER CONSTANCIA', 'RESISTENCIA FÍSICA', 'INDUMENTARIA GRIFFE'].map((w, i) => `<rect x="66" y="${740 + i * 128}" width="134" height="76" rx="38" class="gv-k gv-k${i}" fill="${fluor}"/><circle cx="104" cy="${778 + i * 128}" r="29" fill="${blanco}" stroke="${negro}" stroke-opacity=".15" stroke-width="2" class="gv-k gv-p${i}"/>${I(236, 794 + i * 128, 44, w, { c: blanco })}`).join('')}`),
};

// Posteos nuevos con frases reales de la cuenta @griffe_ind, llevados al sistema de la marca (petróleo, flúor, itálica expandida)
export const cuenta = {
  atleta: post(negro, 'Sos un atleta, entrená como uno', `<rect width="1080" height="1350" fill="${petroleo}"/><image href="${W}/fotos/atleta-largada.jpg" x="0" y="-260" width="1080" height="1620" style="filter:grayscale(1) brightness(1.35);mix-blend-mode:screen"/><defs><linearGradient id="gcA" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="${petroleo}" stop-opacity="0"/><stop offset=".74" stop-color="${petroleo}"/></linearGradient></defs><rect width="1080" height="1350" fill="url(#gcA)"/>${rec('aspa', 900, 190, 250, fluor)}${logo(66, 70, 230, 'blanco')}
    ${X(60, 1050, 158, 'SOS UN', { c: blanco })}${X(60, 1196, 158, 'ATLETA', { c: fluor })}${I(66, 1270, 34, '&gt; ENTRENÁ COMO UNO &lt;', { c: blanco, ls: 2 })}`),
  comodo: post(fluor, 'Si estás cómodo, lo demás fluye', `<defs><clipPath id="gcO"><path d="${hueco('flor', 640, 692, 700)}"/></clipPath></defs>
    <g clip-path="url(#gcO)">${ph('corredores-movimiento', -120, 60, 1320, 1320, petroleo, 0.6)}</g>
    ${X(60, 190, 126, 'SI ESTÁS')}${X(60, 312, 126, 'CÓMODO,')}${S(430, 1170, 150, 'lo demás', {})}${S(640, 1290, 150, 'fluye.', {})}${logo(66, 1180, 230, 'negro')}`),
  moverte: piece(1900, 1000, petroleo, 'Hecho para moverte', '19/10', `${ph('corredor-ruta', -60, -270, 2850, 1309, petroleo, 0.78)}
    ${X(80, 420, 170, 'HECHO', { c: blanco })}${X(80, 582, 170, 'PARA', { c: blanco })}${X(80, 744, 170, 'MOVERTE', { c: fluor })}${I(88, 830, 38, 'Elevamos tu imagen y rendimiento', { c: blanco })}${logo(1560, 820, 260, 'blanco')}`),
};
