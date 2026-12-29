// Plinth — piezas nuevas diseñadas en SVG con el sistema del manual (paleta, Anton + Roboto, formas y el ojo de las categorías).
// Concepto: festival de cine AL AIRE LIBRE (pantallas gigantes y proyectores en un predio, espíritu de festival tipo Lollapalooza).
// Se muestran como SVG dentro de la página (usan las fuentes cargadas en replica/index.html, se ven nítidas y pesan poco).
// Fotos: Unsplash (licencia libre), en assets/projects/Plinth/web/fotos/, en duotono con los colores de la marca.
// Las piezas animadas llevan su propio <style> con clases con prefijo (va-, mu-, cd-, tc-, r1-, r2-, r3-).
// Datos de ejemplo (horarios, especificaciones técnicas, nombre de la credencial, mapa): son parte de la propuesta, no reales.
const W = '/assets/projects/Plinth/web';
export const P = { verde: '#10534B', azul: '#567BB5', verdeClaro: '#85B49A', rojo: '#DE5521', naranja: '#EB983E', amarillo: '#EFB729', negro: '#000000', blanco: '#FFFFFF' };
const { verde, azul, verdeClaro, rojo, naranja, amarillo, negro, blanco } = P;
const crema = '#F3E6C4';

// ── Piezas básicas ──
// Formas de la marca: los PNG de Ramiro (web/formas/Recurso 1 a 6.png), sin redibujar. No tienen otro color que el suyo.
// [archivo, ancho y alto en una caja de 200, giro base] (hojas acostadas y cuadrado en rombo, como en su afiche de apertura)
const SH = { tri: [1, 160, 160, 0], hojas: [2, 154, 180, 90], rombo: [3, 128, 128, 45], cuad: [3, 160, 160, 0], flor: [4, 172, 190, 0], circ: [5, 184, 184, 0], cor: [6, 176, 158, 0] };
// Forma centrada en (x, y), de s de lado, girada r grados (el color que se pasa ya no se usa; sx: achica en x para la perspectiva de la pulsera)
const sh = (n, x, y, s, r, c, sx = 1) => { const [k, w, h, b] = SH[n]; return `<g transform="translate(${x} ${y}) scale(${((s / 200) * sx).toFixed(3)} ${(s / 200).toFixed(3)}) rotate(${r + b})"><image href="${W}/formas/Recurso%20${k}.png" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"/></g>`; };
// Envoltorio animado (la animación va en el <g> de afuera para no pisar el transform de la forma)
const an = (cls, delay, body, style = '') => `<g class="${cls}" style="animation-delay:${delay}s;${style}">${body}</g>`;
// Ojo de las categorías: los PNG de Ramiro (web/formas/Ojo 1 a 6.png)
const OJO = { play: 1, hojas: 2, square: 3, flor: 4, circ: 5, heart: 6 };
const eye = (x, y, w, icon) => `<image href="${W}/formas/Ojo%20${OJO[icon]}.png" x="${(x - w * 0.48).toFixed(1)}" y="${(y - w * 0.292).toFixed(1)}" width="${(w * 0.96).toFixed(1)}" height="${(w * 0.584).toFixed(1)}"/>`;
// La forma sola de cada categoría (sobre fondos claros, donde el ojo blanco se pierde)
const FORMA = { play: 'tri', hojas: 'hojas', square: 'cuad', flor: 'flor', heart: 'cor' };
const CATS = [
  ['play', naranja, 'LARGOMETRAJES'], ['heart', rojo, 'PREMIERES'], ['square', verde, 'DOCUMENTALES'],
  ['flor', amarillo, 'CORTOMETRAJES'], ['hojas', verdeClaro, 'CONFERENCIAS'],
];
// Textos: Anton (marcaria) y Roboto (institucional)
const T = (x, y, s, txt, { f = 'Anton', w = 400, c = blanco, a = 'start', ls = 0, tr = '', cls = '' } = {}) =>
  `<text x="${x}" y="${y}" font-family="${f}, Impact, sans-serif" font-weight="${w}" font-size="${s}" fill="${c}" text-anchor="${a}"${ls ? ` letter-spacing="${ls}"` : ''}${tr ? ` transform="${tr}"` : ''}${cls ? ` class="${cls}"` : ''}>${txt}</text>`;
const R = (x, y, s, txt, o = {}) => T(x, y, s, txt, { f: 'Roboto', w: 900, ...o });
const logo = (x, y, w, c = 'blanco') => `<image href="${W}/logo-${c}.png" x="${x}" y="${y}" width="${w}" height="${Math.round((w * 927) / 731)}"/>`;
const pill = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
// Fotos: en duotono (escala de grises × color de la marca) o a color
const ph = (n, x, y, w, h, tint, op = 0.8, pos = 'xMidYMid') => `<g style="isolation:isolate"><image href="${W}/fotos/${n}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${pos} slice" style="filter:grayscale(1) contrast(1.15)"/>${tint ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${tint}" opacity="${op}" style="mix-blend-mode:multiply"/>` : ''}</g>`;
const phc = (n, x, y, w, h, pos = 'xMidYMid') => `<image href="${W}/fotos/${n}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${pos} slice"/>`;
// Ventanas: tapa el rectángulo de la foto con el color de fondo y deja ver solo la forma (sin clipPath ni ids)
const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`;
const win = (x, y, w, h, bg, holes) => `<path fill="${bg}" fill-rule="evenodd" d="M${x - 5} ${y - 5}h${w + 10}v${h + 10}h${-w - 10}Z${holes}"/>`;
const svg = (w, h, bg, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${extra}><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
const piece = (w, h, bg, alt, ratio, body) => ({ svg: svg(w, h, bg, body), alt, ratio });
const post = (bg, alt, body) => piece(1080, 1080, bg, alt, '1/1', body);
const slide = (bg, alt, body) => piece(1080, 1350, bg, alt, '4/5', body);
const story = (bg, alt, body) => piece(1080, 1920, bg, alt, '9/16', body);

// ── Posteos (1:1) ──
export const posts = {
  entradas: post(negro, 'Entradas a la venta', `
    ${sh('tri', 90, 90, 300, 200, naranja)}${sh('flor', 1010, 170, 240, 0, amarillo)}${sh('hojas', 30, 640, 200, 0, verdeClaro)}
    ${sh('cor', 1050, 700, 220, -90, rojo)}${sh('rombo', 980, 1040, 260, 0, verde)}${sh('circ', 170, 1060, 260, 0, azul)}
    ${R(540, 300, 50, 'AGOSTO 2021', { a: 'middle', c: amarillo, ls: 4 })}
    ${T(540, 530, 230, 'ENTRADAS', { a: 'middle' })}
    ${T(540, 710, 150, 'A LA VENTA', { a: 'middle', c: amarillo })}
    ${pill(280, 785, 520, 90, blanco)}${R(540, 843, 34, 'PLINTHFILMFEST.COM', { a: 'middle', c: negro })}`),
  alone: post(verde, 'Premiere · Alone Together', `
    ${sh('circ', 930, 110, 330, 0, azul)}${sh('flor', 110, 990, 330, 0, amarillo)}${sh('hojas', 1045, 640, 220, 0, verdeClaro)}
    ${eye(540, 250, 230, 'heart', rojo)}
    ${R(540, 400, 40, 'PREMIERE · LARGOMETRAJE', { a: 'middle', c: verdeClaro, ls: 3 })}
    ${T(540, 610, 200, 'ALONE', { a: 'middle', c: amarillo })}
    ${T(540, 800, 200, 'TOGETHER', { a: 'middle', c: amarillo })}
    ${R(540, 895, 44, 'VIERNES 20 · 17:00', { a: 'middle' })}
    ${logo(905, 915, 112)}`),
  somewhere: post(rojo, 'Premiere · Somewhere You Feel Free', `
    ${sh('rombo', 60, 80, 290, 0, verde)}${sh('hojas', 1000, 160, 230, 0, verdeClaro)}${sh('circ', 980, 1000, 330, 0, azul)}
    ${eye(540, 290, 210, 'play', naranja)}
    ${R(540, 425, 40, 'PREMIERE · LARGOMETRAJE', { a: 'middle', ls: 3 })}
    ${T(540, 620, 175, 'SOMEWHERE', { a: 'middle', c: negro })}
    ${T(540, 775, 128, 'YOU FEEL FREE', { a: 'middle' })}
    ${R(540, 870, 44, 'DOMINGO 22 · 17:00', { a: 'middle', c: negro })}
    ${logo(70, 905, 112, 'negro')}`),
  docs: post(azul, 'Categoría · Documentales', `
    ${ph('siluetas-pantalla', 280, 90, 520, 520, azul, 0.55)}${win(280, 90, 520, 520, azul, circ(540, 350, 258))}
    ${sh('hojas', 80, 110, 220, 0, verdeClaro)}${sh('flor', 90, 1000, 300, 0, amarillo)}${sh('cor', 1000, 990, 280, -20, rojo)}
    ${eye(800, 560, 190, 'square', azul)}
    ${T(540, 800, 150, 'DOCUMENTALES', { a: 'middle' })}
    ${R(540, 880, 42, 'VIE 20 · SÁB 21 · DOM 22', { a: 'middle', c: amarillo, ls: 2 })}
    ${R(540, 950, 34, '13:00 · 14:20 · 17:00 PREMIERE · 19:00', { a: 'middle', w: 700 })}`),
  conf: post(amarillo, 'Categoría · Conferencias', `
    ${ph('publico-escenario', 230, 120, 620, 470, verde, 0.75)}${win(230, 120, 620, 470, amarillo, ell(540, 205, 305, 70) + ell(540, 355, 305, 70) + ell(540, 505, 305, 70))}
    ${sh('rombo', 1000, 100, 250, 0, verde)}${sh('circ', 120, 1010, 300, 0, azul)}${sh('cor', 990, 990, 250, -15, rojo)}
    ${eye(150, 170, 180, 'hojas', verdeClaro, negro)}
    ${T(540, 770, 150, 'CONFERENCIAS', { a: 'middle', c: negro })}
    ${R(540, 845, 34, 'CHARLAS CON DIRECTORAS Y DIRECTORES', { a: 'middle', c: verde })}
    ${R(540, 915, 40, '15:00 · 17:00 PREMIERE · 19:00', { a: 'middle', c: negro })}`),
};

// ── Carruseles (4:5): contenido nuevo, que no repite lo de los posteos ──
const edges45 = `${sh('tri', 80, 80, 320, 200, naranja)}${sh('flor', 1010, 260, 260, 0, amarillo)}${sh('circ', 20, 640, 230, 0, azul)}
  ${sh('cor', 1070, 720, 240, -90, rojo)}${sh('hojas', 60, 1190, 240, 0, verdeClaro)}${sh('rombo', 990, 1300, 300, 0, verde)}`;
const num = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="40" fill="${c}"/>${T(x, y + 19, 52, n, { a: 'middle', c: c === amarillo ? negro : blanco })}`;
// Mapa del predio (ilustración)
const mapa = `<rect x="60" y="210" width="960" height="900" rx="60" fill="${verdeClaro}" opacity=".55"/>
  <path d="M600 1110C660 960 880 930 1020 980V1110Z" fill="${azul}"/><path d="M640 1110C700 990 880 965 1020 1010" fill="none" stroke="${blanco}" stroke-width="4" stroke-dasharray="14 16" opacity=".7"/>
  ${T(905, 1075, 40, 'LAGO', { a: 'middle' })}
  <path d="M540 1080V700M540 700L300 470M540 700L800 470M540 700L290 820M540 700L780 860" fill="none" stroke="${blanco}" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 26"/>
  <polygon points="160,330 440,330 490,540 110,540" fill="${amarillo}" opacity=".55"/><rect x="160" y="300" width="280" height="26" rx="6" fill="${negro}"/>
  <polygon points="700,790 880,760 920,880 690,910" fill="${azul}" opacity=".35"/><rect x="700" y="755" width="180" height="20" rx="5" fill="${negro}" transform="rotate(-9 790 765)"/>
  ${sh('flor', 820, 400, 200, 0, amarillo)}
  <path d="M170 890L280 730L390 890Z" fill="${verde}"/><path d="M280 730V890" stroke="${verdeClaro}" stroke-width="6"/>
  ${[[460, rojo], [540, naranja], [620, azul]].map(([x, c]) => `<rect x="${x - 34}" y="600" width="68" height="44" rx="10" fill="${c}"/><circle cx="${x - 18}" cy="648" r="8" fill="${negro}"/><circle cx="${x + 18}" cy="648" r="8" fill="${negro}"/>`).join('')}
  <path d="M480 1110V1050A60 60 0 0 1 600 1050V1110" fill="none" stroke="${negro}" stroke-width="16"/>
  ${num(300, 420, '1', naranja)}${num(790, 700, '2', azul)}${num(820, 400, '3', negro)}${num(280, 800, '4', verde)}${num(540, 560, '5', rojo)}${num(540, 990, '6', negro)}`;
const leyenda = [['1', 'PANTALLA PRINCIPAL'], ['2', 'PANTALLA LAGO'], ['3', 'DOMO DE CORTOS'], ['4', 'CARPA DE CONFERENCIAS'], ['5', 'FOOD TRUCKS'], ['6', 'INGRESO Y PULSERAS']];

export const carousels = [
  {
    title: 'Kit para la noche de cine', text: 'Qué llevar al predio para disfrutar las funciones al aire libre.', stats: [264, 31, 58, 92],
    slides: [
      slide(verde, 'Kit · portada', `${ph('pareja-pasto', 0, 0, 1080, 860, verde, 0.55)}
        ${sh('flor', 960, 860, 240, 0, amarillo)}${sh('hojas', 110, 860, 200, 0, verdeClaro)}
        ${R(90, 980, 40, 'GUÍA PRÁCTICA', { c: amarillo, ls: 4 })}${T(90, 1120, 140, 'KIT PARA LA')}${T(90, 1260, 140, 'NOCHE DE CINE', { c: amarillo })}
        ${R(990, 1290, 30, 'DESLIZÁ →', { a: 'end', ls: 3 })}`),
      slide(amarillo, 'Kit · reposera o manta', `${R(90, 170, 40, '01', { c: verde, ls: 3 })}${T(90, 290, 110, 'REPOSERA O MANTA', { c: negro })}
        ${ph('parque-dia', 90, 340, 900, 640, amarillo, 0.85)}${win(90, 340, 900, 640, amarillo, arch(90, 340, 900, 640))}
        ${sh('rombo', 990, 1250, 240, 0, verde)}${eye(860, 880, 200, 'hojas', verdeClaro, negro)}
        ${R(90, 1080, 34, 'EL PREDIO ES DE PASTO: VENÍ CÓMODO', { c: negro, w: 700 })}${R(90, 1135, 34, 'Y LLEGÁ TEMPRANO PARA ELEGIR LUGAR.', { c: negro, w: 700 })}`),
      slide(azul, 'Kit · agua y repelente', `${R(90, 170, 40, '02', { c: amarillo, ls: 3 })}
        ${T(90, 400, 200, 'AGUA Y')}${T(90, 610, 200, 'REPELENTE', { c: amarillo })}
        ${R(90, 710, 36, 'AGOSTO EN AUSTIN ES CALUROSO.', { w: 700 })}${R(90, 765, 36, 'HAY PUNTOS DE HIDRATACIÓN GRATIS.', { w: 700 })}
        <path d="M930 170C930 170 1010 270 1010 330A80 80 0 0 1 850 330C850 270 930 170 930 170Z" fill="${blanco}"/>
        ${ph('manos-publico', 0, 860, 1080, 490, azul, 0.75)}${sh('flor', 980, 860, 220, 0, amarillo)}${sh('cor', 110, 860, 180, -15, rojo)}`),
      slide(negro, 'Kit · la pulsera siempre puesta', `${R(90, 140, 40, '03', { c: amarillo, ls: 3 })}
        ${phc('manos-pulseras', 140, 160, 800, 800)}${win(140, 160, 800, 800, negro, circ(540, 560, 398))}
        ${sh('cor', 950, 240, 190, -15, rojo)}${sh('hojas', 120, 900, 180, 0, verdeClaro)}
        ${T(90, 1110, 150, 'TU PULSERA')}${R(92, 1180, 32, 'ES TU ENTRADA: NO LA CORTES NI LA PRESTES.', { w: 700 })}
        ${R(92, 1235, 32, 'UNA POR DÍA O GENERAL POR LOS 3 DÍAS.', { c: amarillo, w: 700 })}`),
      slide(naranja, 'Kit · llegá antes del atardecer', `${phc('autocine-atardecer', 0, 0, 1080, 820)}
        ${sh('circ', 980, 820, 220, 0, azul)}
        ${R(90, 920, 40, '04', { c: negro, ls: 3 })}${T(90, 1070, 150, 'LLEGÁ ANTES', { c: negro })}${T(90, 1220, 150, 'DEL ATARDECER')}
        ${R(92, 1290, 30, 'LA MEJOR FUNCIÓN EMPIEZA CUANDO BAJA EL SOL.', { c: negro, w: 700 })}`),
    ],
  },
  {
    title: 'Detrás de la pantalla', text: 'Cómo se arma un cine al aire libre: pantalla, proyección y sonido.', stats: [198, 24, 33, 71],
    slides: [
      slide(negro, 'Detrás de la pantalla · portada', `${phc('proyector', 0, 0, 1080, 1350)}${sh('flor', 990, 130, 230, 0, amarillo)}${sh('tri', 90, 120, 240, 200, naranja)}
        ${R(90, 900, 40, 'BACKSTAGE', { c: amarillo, ls: 6 })}${T(90, 1110, 170, 'DETRÁS DE')}${T(90, 1280, 170, 'LA PANTALLA', { c: amarillo })}`),
      slide(verde, 'Detrás de la pantalla · 18 metros', `${phc('pantalla-guirnaldas', 0, 0, 1080, 700)}${sh('circ', 990, 700, 230, 0, azul)}${sh('hojas', 100, 700, 200, 0, verdeClaro)}
        ${T(90, 1030, 300, '18 M', { c: amarillo })}${R(92, 1120, 32, 'DE PANTALLA INFLABLE EN LA PANTALLA PRINCIPAL', { w: 700 })}
        ${R(92, 1175, 32, 'SE VE DESDE CUALQUIER PUNTO DEL PREDIO.', { c: verdeClaro, w: 700 })}`),
      slide(azul, 'Detrás de la pantalla · proyección', `<polygon points="80,1040 1000,300 1000,620" fill="${blanco}" opacity=".12"/><polygon points="80,1040 1000,380 1000,540" fill="${blanco}" opacity=".14"/>
        ${T(90, 560, 420, '4', { c: amarillo })}${T(330, 380, 120, 'PROYECTORES')}${T(330, 520, 120, 'LÁSER', { c: amarillo })}
        ${R(92, 690, 30, '4K · PENSADOS PARA EXTERIOR · CERO PARPADEO', { w: 700 })}
        ${ph('pantalla-lejos-noche', 0, 780, 1080, 570, azul, 0.55)}${sh('flor', 990, 780, 220, 0, amarillo)}${eye(160, 780, 200, 'play', naranja)}`),
      slide(rojo, 'Detrás de la pantalla · sonido', `${[160, 230, 300].map((r) => `<circle cx="860" cy="330" r="${r}" fill="none" stroke="${blanco}" stroke-width="10" opacity="${(0.9 - r / 400).toFixed(2)}"/>`).join('')}<circle cx="860" cy="330" r="90" fill="${negro}"/>
        ${T(90, 560, 300, '360°')}${T(90, 730, 140, 'DE SONIDO', { c: negro })}${R(92, 810, 30, 'TORRES DE PARLANTES ALREDEDOR DEL PÚBLICO', { w: 700 })}
        ${ph('publico-luces', 0, 900, 1080, 450, rojo, 0.7)}${sh('rombo', 990, 900, 220, 0, verde)}`),
      slide(amarillo, 'Detrás de la pantalla · cierre', `${phc('pantalla-lejos-noche', 0, 0, 1080, 1000)}${logo(910, 50, 110)}${sh('cor', 110, 1000, 200, -15, rojo)}
        ${T(90, 1130, 100, 'CUANDO BAJA EL SOL,', { c: negro })}${T(90, 1250, 100, 'EMPIEZA LA FUNCIÓN', { c: verde })}`),
    ],
  },
  {
    title: 'Mapa del predio', text: 'Cuatro pantallas, una carpa y food trucks: cómo moverse en Plinth.', stats: [301, 46, 87, 140],
    slides: [
      slide(verdeClaro, 'Mapa · portada', `${edges45}${eye(540, 300, 280, 'play', naranja)}
        ${T(540, 560, 190, 'MAPA DEL', { a: 'middle', c: negro })}${T(540, 760, 190, 'PREDIO', { a: 'middle', c: verde })}
        ${R(540, 860, 36, 'CÓMO MOVERTE EN PLINTH', { a: 'middle', c: negro, ls: 3 })}`),
      slide(crema, 'Mapa · el predio', `${T(90, 170, 110, 'EL PREDIO', { c: verde })}${mapa}
        ${leyenda.map(([n, t], k) => R(150 + (k % 2) * 470, 1192 + Math.floor(k / 2) * 52, 26, `${n} · ${t}`, { c: negro, w: 700 })).join('')}`),
      slide(negro, 'Mapa · seguí el ojo', `${eye(540, 400, 440, 'play', naranja)}
        ${T(540, 800, 200, 'SEGUÍ', { a: 'middle' })}${T(540, 1000, 200, 'EL OJO', { a: 'middle', c: amarillo })}
        ${R(540, 1090, 30, 'CADA PANTALLA TIENE SU COLOR Y SU ÍCONO', { a: 'middle', w: 700 })}
        ${CATS.map(([ic, c], k) => eye(180 + k * 180, 1220, 140, ic, c)).join('')}`),
      slide(azul, 'Mapa · puntos clave', `${T(90, 260, 130, 'PUNTOS CLAVE')}
        ${[['circ', amarillo, 'HIDRATACIÓN GRATIS'], ['cor', rojo, 'PRIMEROS AUXILIOS'], ['flor', naranja, 'PUNTO DE ENCUENTRO'], ['hojas', verde, 'CARGA DE CELULARES']].map(([s, c, t], k) => `${pill(90, 360 + k * 180, 900, 130, blanco)}${sh(s, 175, 425 + k * 180, 80, 0, c)}${T(250, 450 + k * 180, 70, t, { c: negro })}`).join('')}
        ${R(90, 1180, 34, 'PLINTHFILMFEST.COM/MAPA', { ls: 2 })}${sh('flor', 1000, 1270, 220, 0, amarillo)}`),
    ],
  },
];

// ── Historias (9:16) ──
const edges916 = `${sh('tri', 90, 120, 330, 200, naranja)}${sh('flor', 1010, 330, 270, 0, amarillo)}${sh('circ', 20, 980, 240, 0, azul)}
  ${sh('cor', 1070, 1120, 250, -90, rojo)}${sh('hojas', 60, 1700, 250, 0, verdeClaro)}${sh('rombo', 990, 1850, 320, 0, verde)}`;
const sched = [
  ['play', naranja, 'LARGOMETRAJES', '12:00 · 15:00 · 19:00'], ['heart', rojo, 'PREMIERE', 'ALONE TOGETHER · 17:00'],
  ['square', blanco, 'DOCUMENTALES', '13:00 · 14:20 · 19:00'], ['flor', amarillo, 'CORTOMETRAJES', '12:00 · 18:50'],
  ['hojas', verdeClaro, 'CONFERENCIAS', '15:00 · 19:00'],
];
export const stories = [
  story(negro, 'Cuenta regresiva', `${edges916}
    ${R(540, 400, 46, 'PLINTH FILM FEST', { a: 'middle', c: amarillo, ls: 6 })}
    ${T(540, 590, 190, 'FALTAN', { a: 'middle' })}${T(540, 1290, 680, '3', { a: 'middle', c: amarillo })}
    ${T(540, 1530, 210, 'DÍAS', { a: 'middle' })}${R(540, 1625, 44, '20 · 21 · 22 DE AGOSTO', { a: 'middle', ls: 2 })}`),
  story(amarillo, 'Programación del viernes', `
    ${T(80, 430, 190, 'VIERNES 20', { c: negro })}
    <rect x="60" y="500" width="960" height="1110" rx="36" fill="${negro}"/>
    ${sched.map(([ic, c, name, h], k) => `${eye(190, 630 + k * 205, 180, ic, c)}${T(320, 640 + k * 205, 66, name)}${R(322, 692 + k * 205, 32, h, { c, w: 700 })}`).join('')}
    ${R(540, 1740, 40, 'PLINTHFILMFEST.COM', { a: 'middle', c: negro, ls: 2 })}`),
  story(verde, 'Encuesta', `${sh('circ', 990, 260, 280, 0, azul)}${sh('flor', 1000, 1800, 320, 0, amarillo)}
    ${T(90, 540, 170, '¿QUÉ NO TE')}${T(90, 720, 170, 'PERDÉS?', { c: amarillo })}
    ${CATS.slice(0, 4).map(([ic, c, name], k) => `${pill(90, 820 + k * 170, 900, 130, blanco)}${sh(FORMA[ic], 195, 885 + k * 170, 96, 0)}${T(290, 912 + k * 170, 66, name, { c: negro })}${R(940, 902 + k * 170, 30, `${[38, 27, 21, 14][k]}%`, { a: 'end', c: verde })}`).join('')}
    ${R(540, 1580, 36, 'VOTÁ Y COMPARTÍ', { a: 'middle', c: verdeClaro, ls: 4 })}`),
  story(rojo, 'Hoy: Somewhere You Feel Free', `${sh('hojas', 70, 300, 240, 0, verdeClaro)}${sh('rombo', 1000, 260, 280, 0, verde)}
    ${R(540, 380, 50, 'HOY · DOMINGO 22', { a: 'middle', c: negro, ls: 3 })}
    ${ph('pantalla-guirnaldas', 140, 440, 800, 660, rojo, 0.5, 'xMinYMid')}${win(140, 440, 800, 660, rojo, arch(140, 440, 800, 660))}
    ${eye(860, 1060, 220, 'heart', rojo)}
    ${T(540, 1290, 190, 'SOMEWHERE', { a: 'middle' })}${T(540, 1460, 150, 'YOU FEEL FREE', { a: 'middle', c: negro })}
    ${R(540, 1570, 46, '17:00 · PANTALLA PRINCIPAL', { a: 'middle', c: negro })}`),
  story(azul, 'Últimas entradas', `${sh('cor', 1010, 300, 260, -20, rojo)}${sh('hojas', 50, 1100, 230, 0, verdeClaro)}${sh('flor', 120, 1800, 330, 0, amarillo)}${sh('tri', 980, 1780, 300, 30, naranja)}
    ${logo(390, 330, 300)}
    ${T(540, 980, 200, 'ÚLTIMAS', { a: 'middle' })}${T(540, 1190, 200, 'PULSERAS', { a: 'middle', c: amarillo })}
    ${pill(240, 1300, 600, 110, blanco)}${R(540, 1370, 38, 'PLINTHFILMFEST.COM', { a: 'middle', c: azul })}`),
  story(negro, 'Gracias, Austin', `${phc('publico-confeti', 0, 0, 1080, 1920)}<rect width="1080" height="1920" fill="${negro}" opacity=".45"/>
    ${sh('flor', 1010, 330, 270, 0, amarillo)}${sh('rombo', 990, 1850, 320, 0, verde)}${sh('tri', 90, 120, 330, 200, naranja)}
    ${eye(540, 560, 300, 'heart', rojo)}
    ${T(540, 900, 230, 'GRACIAS', { a: 'middle' })}${T(540, 1140, 230, 'AUSTIN', { a: 'middle', c: amarillo })}
    ${R(540, 1260, 54, 'NOS VEMOS EN 2022', { a: 'middle', ls: 3 })}`),
];

// ── Identidad: íconos de categorías ──
export const icons = piece(1600, 520, negro, 'Íconos de categorías', '1600/520',
  CATS.map(([ic, c, name], k) => `${eye(200 + k * 300, 215, 230, ic, c)}${R(200 + k * 300, 390, 28, name, { a: 'middle', ls: 2 })}`).join(''));

// ── Afiches de las premieres (2:3) ──
const posterBody = {
  alone: `<rect width="1000" height="1500" fill="${verde}"/>${logo(70, 60, 100)}${R(930, 110, 34, 'PREMIERE · 20 AGO', { a: 'end', c: amarillo, ls: 3 })}
    ${ph('pareja-pasto', 100, 240, 800, 800, verdeClaro, 0.75)}${win(100, 240, 800, 800, verde, circ(500, 640, 398))}
    ${sh('flor', 840, 300, 230, 0, amarillo)}${sh('hojas', 140, 1010, 200, 0, verdeClaro)}
    ${T(500, 1250, 210, 'ALONE', { a: 'middle', c: amarillo })}${T(500, 1440, 210, 'TOGETHER', { a: 'middle', c: amarillo })}`,
  dancing: `<rect width="1000" height="1500" fill="${azul}"/>${logo(70, 60, 100)}${R(930, 110, 34, 'PREMIERE · 21 AGO', { a: 'end', ls: 3 })}
    ${ph('publico-luces', 110, 300, 780, 680, azul, 0.55)}${win(110, 300, 780, 680, azul, ell(500, 410, 385, 100) + ell(500, 640, 385, 100) + ell(500, 870, 385, 100))}
    ${sh('cor', 870, 250, 190, -15, rojo)}${sh('tri', 130, 1020, 190, 0, naranja)}
    ${T(500, 1170, 150, 'DANCING WITH', { a: 'middle' })}${T(500, 1390, 210, 'THE DEVIL', { a: 'middle', c: amarillo })}`,
  somewhere: `<rect width="1000" height="1500" fill="${naranja}"/>${logo(70, 60, 100, 'negro')}${R(930, 110, 34, 'PREMIERE · 22 AGO', { a: 'end', c: negro, ls: 3 })}
    ${ph('pantalla-noche-pasto', 150, 250, 700, 780, rojo, 0.6)}${win(150, 250, 700, 780, naranja, arch(150, 250, 700, 780))}
    ${sh('rombo', 890, 950, 160, 0, verde)}${sh('circ', 130, 330, 190, 0, azul)}
    ${T(500, 1230, 200, 'SOMEWHERE', { a: 'middle', c: negro })}${T(500, 1410, 150, 'YOU FEEL FREE', { a: 'middle' })}`,
};
const poster = (k, alt) => ({ svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500">${posterBody[k]}</svg>`, alt, ratio: '2/3' });
export const posters = { alone: poster('alone', 'Afiche premiere · Alone Together'), dancing: poster('dancing', 'Afiche premiere · Dancing with the Devil'), somewhere: poster('somewhere', 'Afiche premiere · Somewhere You Feel Free') };

// ── Vía pública animada ──
// Valla digital (sobre la foto de la valla): 4 cuadros de 3 s que se alternan; las formas entran con rebote.
const vaStyle = `<style>.va-f{opacity:0;animation:vaC 12s infinite}.va-p{transform-box:fill-box;transform-origin:center;animation:vaP 12s infinite backwards}.va-m{animation:vaM 12s linear infinite}.va-t{animation:vaT 1.4s ease-in-out infinite}
@keyframes vaC{0%{opacity:0}2%,24%{opacity:1}26%,100%{opacity:0}}@keyframes vaP{0%{transform:scale(0) rotate(-40deg)}5%{transform:scale(1.12)}7%,100%{transform:none}}@keyframes vaM{0%{transform:translateX(0)}25%,100%{transform:translateX(-2200px)}}@keyframes vaT{50%{opacity:.15}}</style>`;
const vaEdges = (d) => [['tri', 60, 40, 220, 200, naranja], ['flor', 1340, 80, 200, 0, amarillo], ['circ', 20, 360, 190, 0, azul], ['cor', 1380, 380, 180, -90, rojo], ['hojas', 70, 640, 190, 0, verdeClaro], ['rombo', 1330, 650, 230, 0, verde]]
  .map(([n, x, y, s, r, c], i) => an('va-p', d + 0.1 + i * 0.08, sh(n, x, y, s, r, c))).join('');
export const valla = {
  w: 1400, h: 660, led: true,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 660" preserveAspectRatio="none">${vaStyle}<rect width="1400" height="660" fill="${negro}"/>
    ${an('va-f', 0, `<rect width="790" height="660" fill="${amarillo}"/>${T(100, 200, 150, 'FILM FEST')}${an('va-p', 0.2, sh('tri', 330, 360, 200, 0, naranja))}
      ${T(395, 540, 84, '20-21-22', { a: 'middle' })}${T(395, 630, 84, 'AGO', { a: 'middle' })}
      <rect x="790" width="260" height="250" fill="${verde}"/>${an('va-p', 0.35, eye(920, 125, 200, 'heart', rojo))}<rect x="790" y="250" width="260" height="410" fill="${naranja}"/>${R(920, 470, 30, 'AUSTIN, TX.', { a: 'middle' })}
      <rect x="1050" width="350" height="660" fill="${azul}"/>${T(1225, 140, 100, '20', { a: 'middle' })}${logo(1150, 190, 150)}${T(1225, 620, 100, '21', { a: 'middle' })}`)}
    ${an('va-f', 3, `<rect width="1400" height="660" fill="${negro}"/>${vaEdges(3)}${an('va-p', 3.1, logo(590, 80, 220))}${R(700, 530, 54, 'AGOSTO 2021 · AUSTIN, TX', { a: 'middle', c: amarillo, ls: 4 })}`)}
    ${an('va-f', 6, `<rect width="1400" height="660" fill="${verde}"/>${[[900, 90], [1010, 160], [1180, 70], [1290, 190], [980, 560], [1320, 560], [1100, 610]].map(([x, y], i) => `<circle class="va-t" cx="${x}" cy="${y}" r="10" fill="${amarillo}" style="animation-delay:${(i * 0.23).toFixed(2)}s"/>`).join('')}
      ${T(90, 280, 190, 'BAJO LAS')}${T(90, 470, 190, 'ESTRELLAS', { c: amarillo })}${R(92, 560, 40, 'TRES NOCHES DE CINE AL AIRE LIBRE', { w: 700 })}${an('va-p', 6.2, eye(1150, 330, 300, 'play', naranja))}`)}
    ${an('va-f', 9, `<rect width="1400" height="660" fill="${rojo}"/>${R(90, 130, 50, 'PREMIERES · 17:00', { c: negro, ls: 4 })}
      ${an('va-m', 9, T(90, 420, 170, 'ALONE TOGETHER · DANCING WITH THE DEVIL · SOMEWHERE YOU FEEL FREE · ALONE TOGETHER ·'))}${R(90, 600, 44, 'PLINTHFILMFEST.COM', { c: negro, ls: 2 })}`)}
  </svg>`,
};
// MUPI digital (sobre la foto del refugio): los 3 afiches de las premieres pasan con un barrido.
export const mupi = {
  w: 1000, h: 1500,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" preserveAspectRatio="none"><style>.mu-f{transform:translateY(1500px);animation:muC 12s cubic-bezier(.7,0,.2,1) infinite}
    @keyframes muC{0%{transform:translateY(1500px)}5%,33%{transform:translateY(0)}38%,100%{transform:translateY(-1500px)}}</style><rect width="1000" height="1500" fill="${negro}"/>
    ${['alone', 'dancing', 'somewhere'].map((k, i) => an('mu-f', i * 4, posterBody[k])).join('')}</svg>`,
};
// Pantalla principal (sobre la foto de la proyección al aire libre): cuenta regresiva de película 3-2-1 y la apertura del festival.
export const leader = {
  w: 1600, h: 900,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="none"><style>.cd-n{opacity:0;animation:cdN 8s steps(1) infinite}.cd-w{transform-origin:800px 450px;animation:cdW 1s linear infinite}
    .cd-i{opacity:0;animation:cdI 8s infinite}.cd-p{transform-box:fill-box;transform-origin:center;animation:cdP 8s infinite}.cd-x{animation:cdX .18s steps(2) infinite}
    @keyframes cdN{0%{opacity:1}12.5%,100%{opacity:0}}@keyframes cdW{to{transform:rotate(360deg)}}@keyframes cdI{0%,37%{opacity:0}39%,96%{opacity:1}100%{opacity:0}}
    @keyframes cdP{0%,38%{transform:scale(0)}44%{transform:scale(1.1)}47%,100%{transform:scale(1)}}@keyframes cdX{50%{opacity:.07}}</style>
    <rect width="1600" height="900" fill="#d8d2c4"/><circle cx="800" cy="450" r="300" fill="none" stroke="${negro}" stroke-width="8"/><circle cx="800" cy="450" r="250" fill="none" stroke="${negro}" stroke-width="5"/>
    <path d="M0 450H1600M800 0V900" stroke="${negro}" stroke-width="5"/><g class="cd-w"><path d="M800 450V150A300 300 0 0 1 1100 450Z" fill="${negro}" opacity=".22"/></g>
    ${['3', '2', '1'].map((n, i) => `<g class="cd-n" style="animation-delay:${i}s">${T(800, 600, 420, n, { a: 'middle', c: negro })}</g>`).join('')}
    <rect class="cd-x" width="1600" height="900" fill="${blanco}" opacity="0"/>
    <g class="cd-i"><rect width="1600" height="900" fill="#F6EEE4"/>${[['tri', 100, 90, 300, 200, naranja], ['flor', 1500, 120, 260, 0, amarillo], ['circ', 120, 760, 240, 0, azul], ['cor', 1500, 760, 240, -20, rojo], ['hojas', 380, 800, 150, 0, verdeClaro], ['rombo', 1220, 820, 170, 0, verde]].map(([n, x, y, s, r, c], i) => an('cd-p', 0.1 * i, sh(n, x, y, s, r, c))).join('')}
      ${an('cd-p', 0.4, logo(690, 70, 220, 'negro'))}${T(800, 660, 150, 'PLINTH FILM FEST', { a: 'middle', c: negro })}${R(800, 740, 46, '20 · 21 · 22 AGOSTO 2021', { a: 'middle', c: negro, ls: 4 })}</g></svg>`,
};
// Pantallas laterales del escenario: el logo y el nombre
export const lateral = { w: 960, h: 500, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 500" preserveAspectRatio="none"><rect width="960" height="500" fill="#07040d"/>${logo(90, 62, 296)}${T(440, 232, 176, 'PLINTH')}${T(440, 404, 132, 'FILM FEST', { c: amarillo })}</svg>` };
// Pantalla de premieres: placa de título (el ojo parpadea, las formas flotan). Lo de abajo al centro queda detrás de las butacas.
export const titleCard = {
  w: 1600, h: 900,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="none"><style>.tc-e{transform-box:fill-box;transform-origin:center;animation:tcE 4s infinite}.tc-fl{animation:tcF 5s ease-in-out infinite}.tc-u{animation:tcU 6s cubic-bezier(.2,.8,.2,1) infinite}
    @keyframes tcE{0%,88%,100%{transform:scaleY(1)}93%{transform:scaleY(.08)}}@keyframes tcF{50%{transform:translateY(-24px)}}@keyframes tcU{0%{transform:translateY(80px);opacity:0}10%,90%{transform:none;opacity:1}100%{opacity:0}}</style>
    <rect width="1600" height="900" fill="${verde}"/>${an('tc-fl', 0, sh('flor', 180, 720, 300, 0, amarillo))}${an('tc-fl', -2, sh('circ', 1440, 730, 260, 0, azul))}${an('tc-fl', -1, sh('hojas', 1450, 170, 210, 0, verdeClaro))}
    <g class="tc-e">${eye(190, 160, 230, 'heart', rojo)}</g>
    ${an('tc-u', 0, R(800, 214, 48, 'PREMIERE · VIERNES 20 · 17:00', { a: 'middle', c: amarillo, ls: 5 }))}${an('tc-u', 0, T(800, 478, 250, 'ALONE', { a: 'middle' }))}${an('tc-u', 0, T(800, 738, 250, 'TOGETHER', { a: 'middle', c: amarillo }))}</svg>`,
};
// Pendones para columnas de alumbrado (300 × 940). Adelante: texto grande en vertical, un color y una forma. Atrás: bloques apilados y el logo.
const pendon = (bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 940" preserveAspectRatio="none"><rect width="300" height="940" fill="${bg}"/>${body}</svg>`;
const frente = (bg, fg, shape) => pendon(bg, `${sh(shape, 92, 118, 158, 0)}
  ${T(34, 228, 172, 'PLINTH', { c: fg, tr: 'rotate(90 34 228)' })}${T(196, 228, 92, '2021', { c: fg, tr: 'rotate(90 196 228)' })}
  ${T(34, 824, 45, '20-22 AGOSTO', { c: fg })}${T(34, 878, 45, 'AUSTIN, TX', { c: fg })}`);
const pila = (list) => pendon(negro, `${list.map((n, k) => (n ? `<image href="${W}/formas/Bloque%20${n}.png" y="${k * 300}" width="300" height="300"/>` : logo(62, k * 300 + 38, 176))).join('')}${R(150, 929, 25, '20 · 21 · 22 AGO', { a: 'middle' })}`);
export const banners = {
  amarillo: frente(amarillo, negro, 'circ'), rojo: frente(rojo, negro, 'tri'), azul: frente(azul, negro, 'flor'),
  pilaA: pila([5, 1, 2]), pilaB: pila([6, 2, 4]), pilaC: pila([0, 4, 6]),
};
// ── Reels animados (9:16) ──
export const reels = [
  {
    alt: 'Las formas arman la marca', ratio: '9/16',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.r1-s{animation:r1S 8s cubic-bezier(.3,1.3,.5,1) infinite}.r1-l{transform-box:fill-box;transform-origin:center;animation:r1L 8s cubic-bezier(.3,1.4,.5,1) infinite}.r1-t{animation:r1T 8s ease infinite}
      @keyframes r1S{0%{transform:translate(var(--x),var(--y)) rotate(-120deg);opacity:0}16%{transform:none;opacity:1}86%{transform:none;opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(90deg);opacity:0}}
      @keyframes r1L{0%,18%{transform:scale(0)}28%{transform:scale(1.08)}33%,86%{transform:scale(1)}96%,100%{transform:scale(0)}}@keyframes r1T{0%,30%{opacity:0;transform:translateY(60px)}38%,86%{opacity:1;transform:none}94%,100%{opacity:0}}</style>
      <rect width="1080" height="1920" fill="${negro}"/>
      ${[['flor', 250, 520, 300, 0, amarillo, -900, -700], ['cor', 840, 520, 260, -20, rojo, 900, -700], ['hojas', 160, 900, 220, 0, verdeClaro, -900, 0], ['rombo', 920, 900, 240, 0, verde, 900, 0], ['tri', 260, 1290, 260, 20, naranja, -900, 900], ['circ', 830, 1290, 260, 0, azul, 900, 900]]
        .map(([n, x, y, s, r, c, dx, dy], i) => `<g class="r1-s" style="--x:${dx}px;--y:${dy}px;animation-delay:${(i * 0.06).toFixed(2)}s">${sh(n, x, y, s, r, c)}</g>`).join('')}
      <g class="r1-l">${logo(360, 670, 360)}</g>
      <g class="r1-t">${T(540, 1560, 120, '20·21·22 AGO', { a: 'middle' })}${R(540, 1650, 44, 'PLINTH FILM FEST 2021', { a: 'middle', c: amarillo, ls: 4 })}</g></svg>`,
  },
  {
    alt: 'Cuenta regresiva bajo las estrellas', ratio: '9/16',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.r2-n{opacity:0;animation:r2N 8s steps(1) infinite}.r2-w{transform-origin:540px 860px;animation:r2W 1s linear infinite}.r2-a{opacity:0;animation:r2A 8s infinite}
      .r2-f{opacity:0;animation:r2F 8s infinite}.r2-p{transform-box:fill-box;transform-origin:center;animation:r2P 8s cubic-bezier(.3,1.4,.5,1) infinite}
      @keyframes r2N{0%{opacity:1}12.5%,100%{opacity:0}}@keyframes r2W{to{transform:rotate(360deg)}}@keyframes r2A{0%,37%{opacity:0}40%,95%{opacity:1}100%{opacity:0}}
      @keyframes r2F{0%,36%{opacity:0}38%{opacity:1}42%,100%{opacity:0}}@keyframes r2P{0%,40%{transform:scale(0)}48%{transform:scale(1.1)}52%,100%{transform:scale(1)}}</style>
      <rect width="1080" height="1920" fill="${negro}"/>${phc('proyector', 0, 0, 1080, 1920)}<rect width="1080" height="1920" fill="${negro}" opacity=".55"/>
      <circle cx="540" cy="860" r="380" fill="none" stroke="${blanco}" stroke-width="10" opacity=".85"/><circle cx="540" cy="860" r="320" fill="none" stroke="${blanco}" stroke-width="6" opacity=".6"/>
      <path d="M0 860H1080M540 380V1340" stroke="${blanco}" stroke-width="5" opacity=".6"/><g class="r2-w"><path d="M540 860V480A380 380 0 0 1 920 860Z" fill="${blanco}" opacity=".18"/></g>
      ${['3', '2', '1'].map((n, i) => `<g class="r2-n" style="animation-delay:${i}s">${T(540, 1020, 460, n, { a: 'middle' })}</g>`).join('')}
      <g class="r2-a">${phc('pantalla-lejos-noche', 0, 0, 1080, 1920)}<rect y="1180" width="1080" height="740" fill="${negro}" opacity=".55"/>
        ${an('r2-p', 0, sh('flor', 940, 260, 260, 0, amarillo))}${an('r2-p', 0.1, sh('cor', 140, 300, 220, -15, rojo))}${an('r2-p', 0.2, sh('circ', 950, 1240, 200, 0, azul))}
        ${T(540, 1420, 150, 'ESTA NOCHE', { a: 'middle' })}${T(540, 1590, 150, 'AL AIRE LIBRE', { a: 'middle', c: amarillo })}${R(540, 1690, 44, 'PLINTH FILM FEST · AUSTIN', { a: 'middle', ls: 3 })}</g>
      <rect class="r2-f" width="1080" height="1920" fill="${blanco}"/></svg>`,
  },
  {
    alt: 'Line up 2021', ratio: '9/16',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.r3-l{animation:r3L 16s linear infinite}@keyframes r3L{to{transform:translateY(-2800px)}}</style>
      ${ph('manos-publico', 0, 0, 1080, 1920, azul, 0.8)}
      <g class="r3-l">${[0, 2800].map((o) => ['HERE BEFORE', 'OUR FATHER', 'RECOVERY', 'BANTÚ MAMA', 'BEST SUMMER EVER', 'THE THOUSAND', 'HOW IT ENDS', 'WITCH HUNT', 'SPRING VALLEY', 'MADE FOR LOVE', '4 FEET HIGH', 'FEMME', 'SASQUATCH', 'CRUEL SUMMER', 'THE JOURNEY', 'SISTERS', 'OPERA', 'BRUISER', 'SOAK', 'PLAY IT SAFE']
        .map((t, i) => T(80, 420 + o + i * 140, 112, t, { c: [blanco, amarillo, negro, blanco, verdeClaro][i % 5] })).join('')).join('')}</g>
      <rect width="1080" height="300" fill="${azul}"/>${T(80, 230, 150, 'LINE UP 2021')}${sh('flor', 990, 150, 200, 0, amarillo)}
      <rect y="1480" width="1080" height="200" fill="${rojo}"/>${R(80, 1598, 46, 'PLINTHFILMFEST.COM', { ls: 3 })}${eye(845, 1580, 160, 'play', naranja)}</svg>`,
  },
];

// ── Acreditaciones ──
// Pulseras de tela (una por día + general): banda en perspectiva con las formas estampadas, placa de PVC y traba.
const band = (id, bg, cols, main, sub, accent, tileBg, label) => {
  const formas = [['flor', amarillo], ['circ', azul], ['tri', naranja], ['cor', rojo], ['hojas', verdeClaro]].filter(([, c]) => c !== bg).map(([n]) => n); // sin la del color de la tela
  const pts = [];
  for (let k = 0; k <= 16; k++) { const a = Math.PI * (0.03 + 0.94 * (k / 16)); pts.push([500 + 360 * Math.cos(a), 335 + 150 * Math.sin(a), Math.sin(a)]); }
  const shapes = pts.map(([x, y, s], k) => (s > 0.25 ? sh(formas[k % formas.length], x.toFixed(1), y.toFixed(1), 56, k % 2 ? 8 : -8, cols[k % cols.length], s) : '')).join('');
  const front = 'M140 300A360 150 0 0 0 860 300L860 370A360 150 0 0 1 140 370Z';
  return {
    alt: label, label, ratio: '880/480', bg: tileBg,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="90 150 880 480"><defs>
      <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".18" stop-color="#000" stop-opacity=".06"/><stop offset=".5" stop-color="#fff" stop-opacity=".14"/><stop offset=".82" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
      <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
      <pattern id="${id}w" width="5" height="4" patternUnits="userSpaceOnUse"><rect width="5" height="1.6" fill="#fff" opacity=".08"/></pattern>
      <radialGradient id="${id}h"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="500" cy="545" rx="430" ry="60" fill="url(#${id}h)"/>
      <path d="M140 300A360 150 0 0 1 860 300L860 370A360 150 0 0 0 140 370Z" fill="${bg}"/><path d="M140 300A360 150 0 0 1 860 300L860 370A360 150 0 0 0 140 370Z" fill="#000" opacity=".42"/>
      <path d="${front}" fill="${bg}"/>${shapes}<path d="${front}" fill="url(#${id}w)"/><path d="${front}" fill="url(#${id}v)"/><path d="${front}" fill="url(#${id}s)"/>
      <path d="M140 300A360 150 0 0 0 860 300M860 370A360 150 0 0 1 140 370" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="3"/>
      <path d="M770 452C812 520 870 556 940 566L934 600C852 590 790 546 744 462Z" fill="${bg}"/><path d="M770 452C812 520 870 556 940 566L934 600C852 590 790 546 744 462Z" fill="#000" opacity=".25"/>
      <rect x="722" y="402" width="74" height="70" rx="12" fill="#f4f4f2" stroke="#cfcfcf" stroke-width="2" transform="rotate(14 759 437)"/><rect x="734" y="414" width="50" height="10" rx="4" fill="#dedede" transform="rotate(14 759 437)"/>
      <g transform="rotate(-4 500 470)"><rect x="362" y="392" width="276" height="150" rx="14" fill="#111"/><rect x="362" y="392" width="276" height="70" rx="14" fill="#fff" opacity=".06"/>
        ${logo(378, 408, 66)}${T(460, 462, 48, main, { c: accent })}${R(462, 494, 18, sub, { w: 700 })}${R(462, 522, 13, '07C213A41506080', { c: '#9a9a9a', w: 700, ls: 1 })}</g></svg>`,
  };
};
export const wristbands = [
  band('wbg', negro, [amarillo, azul, naranja, rojo, verdeClaro], 'GENERAL', 'VIE · SÁB · DOM', amarillo, '#ECE8DF', 'General · 3 días'),
  band('wbv', verde, [amarillo, rojo, naranja], 'VIE 20', 'ACCESO 1 DÍA', amarillo, '#E1ECE6', 'Viernes 20'),
  band('wbs', azul, [amarillo, verdeClaro, rojo], 'SÁB 21', 'ACCESO 1 DÍA', amarillo, '#E2E8F3', 'Sábado 21'),
  band('wbd', rojo, [amarillo, azul, verde], 'DOM 22', 'ACCESO 1 DÍA', naranja, '#F4E3DB', 'Domingo 22'),
];
// Credencial de prensa (datos inventados): frente y dorso
const qr = (x, y, s, seed = 7) => {
  const n = 21, c = s / n, cells = []; let v = seed;
  const rnd = () => ((v = (v * 16807) % 2147483647) / 2147483647);
  const finder = (i, j) => (i < 7 && j < 7) || (i < 7 && j >= n - 7) || (i >= n - 7 && j < 7);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!finder(i, j) && rnd() > 0.52) cells.push(`<rect x="${(x + j * c).toFixed(1)}" y="${(y + i * c).toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}"/>`);
  const f = (fx, fy) => `<rect x="${fx}" y="${fy}" width="${7 * c}" height="${7 * c}"/><rect x="${fx + c}" y="${fy + c}" width="${5 * c}" height="${5 * c}" fill="${blanco}"/><rect x="${fx + 2 * c}" y="${fy + 2 * c}" width="${3 * c}" height="${3 * c}"/>`;
  return `<rect x="${x - c}" y="${y - c}" width="${s + 2 * c}" height="${s + 2 * c}" fill="${blanco}"/><g fill="${negro}">${cells.join('')}${f(x, y)}${f(x + (n - 7) * c, y)}${f(x, y + (n - 7) * c)}</g>`;
};
// Kit de bienvenida: el sobre abierto con dos tarjetas adentro y la pulsera encima (composición de la foto que pasó Ramiro).
// La pulsera es un recorte de su propia foto (brazalete-1.jpg). Los <svg> de adentro recortan sin usar ids.
const som = (y, b, o) => `style="filter:drop-shadow(${Math.round(y * 0.45)}px ${y}px ${b}px rgba(0,0,0,${o}))"`;
const bloq = (n, x, y, s) => `<image href="${W}/formas/Bloque%20${n}.png" x="${x}" y="${y}" width="${s + 0.6}" height="${s + 0.6}"/>`;
export const sobre = { alt: 'Sobre de bienvenida', ratio: '1800/1217', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1217">
  <defs><linearGradient id="kitLuz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
    <linearGradient id="kitDentro" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-opacity="0"/><stop offset="1" stop-opacity=".5"/></linearGradient></defs>
  <rect width="1800" height="1217" fill="#E9E5DB"/><image href="${W}/fotos/textura-papel.jpg" width="1800" height="1400" preserveAspectRatio="none" opacity=".4" style="mix-blend-mode:multiply"/>
  <g transform="translate(330 232) rotate(-2.2 570 480)">
    <g ${som(20, 22, 0.42)}><path d="M0 400L22 64Q25 40 50 40H1090Q1115 40 1118 64L1140 400V460H0Z" fill="${rojo}"/></g><path d="M0 400L22 64Q25 40 50 40H1090Q1115 40 1118 64L1140 400V460H0Z" fill="url(#kitDentro)"/>
    <g ${som(8, 12, 0.45)}><g transform="translate(600 -178) rotate(9)"><svg width="468" height="624" viewBox="0 0 468 624">
      ${[4, 1, 2, 6, 0, 5, 3, 4, 1, 5, 2, 6].map((n, i) => (n ? bloq(n, (i % 3) * 156, Math.floor(i / 3) * 156, 156) : `<rect x="156" y="156" width="156.6" height="156.6" fill="${negro}"/>${logo(187, 175, 94)}`)).join('')}</svg></g></g>
    <g ${som(8, 12, 0.5)}><g transform="translate(62 78) rotate(-3.5)"><rect width="660" height="440" rx="4" fill="${crema}"/>
      ${T(40, 98, 76, '¡LLEGÓ LA HORA!', { c: rojo })}${T(40, 172, 58, 'ESTA ES TU PULSERA', { c: negro })}${logo(540, 32, 84, 'negro')}
      ${['Es tu entrada a los tres días de Plinth Film Fest.', 'Ponétela antes de salir de casa y no te la saques', 'hasta el domingo: abre todas las pantallas.'].map((t, i) => R(40, 214 + i * 31, 24.5, t, { c: negro, w: 500 })).join('')}</g></g>
    <g ${som(-3, 7, 0.55)}><path d="M0 392Q0 386 7 386H40Q52 386 56 396L60 402H1080L1084 396Q1088 386 1100 386H1133Q1140 386 1140 392V900H0Z" fill="${negro}"/></g>
    <svg x="0" y="402" width="1140" height="498" viewBox="0 0 1140 498">${sh('hojas', 60, 452, 250, 90)}${sh('tri', 600, 470, 200, -90)}${sh('cor', 1106, 96, 230, -28)}${sh('flor', 1106, 462, 236, 12)}${logo(784, 170, 184)}</svg>
    <path d="M0 402H1140V900H0Z" fill="url(#kitLuz)"/><path d="M60 403H1080" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>
  </g>
  <image href="${W}/pulsera-recorte.png" x="150" y="650" width="900" height="384" transform="rotate(-1 600 840)" ${som(16, 12, 0.6)}/>
</svg>` };
export const badge = {
  front: { alt: 'Credencial de prensa · frente', ratio: '7/10', svg: svg(700, 1000, negro, `
    <rect width="700" height="340" fill="${amarillo}"/>${R(46, 174, 25, '20 · 21 · 22 AGO · AUSTIN, TX', { c: negro })}${T(42, 312, 134, 'PRENSA', { c: negro })}${logo(516, 142, 140, 'negro')}
    <circle cx="350" cy="488" r="112" fill="${azul}"/>${T(350, 532, 112, 'RP', { a: 'middle' })}${sh('flor', 446, 404, 76, 0, amarillo)}${sh('cor', 250, 584, 64, -15, rojo)}
    ${T(350, 690, 70, 'RAMIRO PRIETO', { a: 'middle' })}${R(350, 740, 26, 'DISEÑADOR GRÁFICO', { a: 'middle', c: amarillo })}
    ${CATS.map(([ic, c], k) => eye(110 + k * 120, 850, 96, ic, c)).join('')}${R(350, 950, 22, 'ACREDITACIÓN N° PFF21-0482', { a: 'middle', w: 700, ls: 2 })}`) },
  back: { alt: 'Credencial de prensa · dorso', ratio: '7/10', svg: svg(700, 1000, crema, `
    ${T(60, 126, 62, 'ACCESOS', { c: negro })}
    ${[['play', naranja, 'PANTALLA PRINCIPAL'], ['heart', rojo, 'PANTALLA LAGO'], ['flor', amarillo, 'DOMO DE CORTOS'], ['hojas', verdeClaro, 'CARPA DE CONFERENCIAS'], ['square', verde, 'ZONA DE PRENSA']]
      .map(([ic, c, t], k) => `${sh(FORMA[ic], 110, 200 + k * 80, 62, 0)}${R(175, 211 + k * 80, 28, t, { c: negro })}<path d="M610 ${196 + k * 80}l14 14 26-30" fill="none" stroke="${verde}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    ${qr(70, 640, 230)}
    ${R(350, 680, 24, 'CREDENCIAL PERSONAL', { c: negro })}${R(350, 714, 24, 'E INTRANSFERIBLE', { c: negro })}
    ${R(350, 768, 20, 'VÁLIDA DEL 20 AL 22', { c: verde, w: 700 })}${R(350, 798, 20, 'DE AGOSTO DE 2021.', { c: verde, w: 700 })}${R(350, 838, 20, 'PRESENTALA CON', { c: verde, w: 700 })}${R(350, 868, 20, 'TU DOCUMENTO.', { c: verde, w: 700 })}
    ${[['flor', amarillo], ['circ', azul], ['tri', naranja], ['cor', rojo], ['hojas', verdeClaro], ['rombo', verde]].map(([n, c], k) => sh(n, 75 + k * 110, 945, 70, 0, c)).join('')}`) },
};
