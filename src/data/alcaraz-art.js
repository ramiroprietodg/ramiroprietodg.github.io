// Alcaraz Nutricionista — piezas nuevas diseñadas en SVG con el sistema de la marca (rosa, oliva, crema, arena y blanco;
// títulos en serif bold, textos en sans, la flor del isotipo, flores de pétalos redondos y verduras dibujadas a línea, como en la ficha).
// Tipografías (archivos en web/fonts, @font-face en replica.css): Abhaya Libre ExtraBold (logo), Lora (títulos), Poppins (textos).
// Datos, textos y recetas de las piezas: propuesta (provisorios).
const W = '/assets/projects/Alcaraz%20Nutricionista/web';
export const P = { rosa: '#DFA194', oliva: '#666427', crema: '#EDE9D0', arena: '#BAB095', blanco: '#FFFFFF', oscuro: '#4F4A1C', rosaClaro: '#F3D9D2' };
const { rosa, oliva, crema, arena, blanco, oscuro, rosaClaro } = P;

// ── Tipografías ──
// T: títulos (Lora Bold) · Ti: frases (Lora Italic) · S: textos (Poppins) · B: rótulos (Poppins SemiBold, mayúsculas)
const txt = (x, y, s, t, st, { c = oliva, a = 'start', ls = 0, op = 1 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" style="${st}"${ls ? ` letter-spacing="${ls}"` : ''}${op < 1 ? ` opacity="${op}"` : ''}>${t}</text>`;
const T = (x, y, s, t, o) => txt(x, y, s, t, "font-family:'Alc Lora',Lora,Georgia,serif;font-weight:700", o);
const Ti = (x, y, s, t, o) => txt(x, y, s, t, "font-family:'Alc Lora',Lora,Georgia,serif;font-style:italic;font-weight:400", o);
const S = (x, y, s, t, o) => txt(x, y, s, t, "font-family:'Alc Sans',Poppins,Arial,sans-serif;font-weight:400", o);
const B = (x, y, s, t, o) => txt(x, y, s, t, "font-family:'Alc Sans',Poppins,Arial,sans-serif;font-weight:600", { ls: 3, ...o });
const lines = (fn, x, y, s, arr, lh, o) => arr.map((t, i) => fn(x, y + i * lh, s, t, o)).join('');

// ── Recursos gráficos ──
const f1 = (v) => +v.toFixed(1);
// Flor del isotipo (PNG teñido): rosa, oliva, crema, arena o blanco
const flor = (x, y, s, c = 'blanco', rot = 0, op = 1) => `<image href="${W}/flor-${c}.png" x="${x}" y="${y}" width="${s}" height="${s}"${rot ? ` transform="rotate(${rot} ${x + s / 2} ${y + s / 2})"` : ''}${op < 1 ? ` opacity="${op}"` : ''}/>`;
// Logo completo (1018 × 655)
const logo = (x, y, w, c = 'oliva') => `<image href="${W}/logo-${c}.png" x="${x}" y="${y}" width="${w}" height="${Math.round((w * 655) / 1018)}"/>`;
// Flor de pétalos redondos (la crema de la ficha)
const petals = (cx, cy, R, c, n = 6) => {
  let s = `<circle cx="${cx}" cy="${cy}" r="${f1(R * 0.6)}" fill="${c}"/>`;
  for (let i = 0; i < n; i++) { const a = (i * 2 * Math.PI) / n; s += `<circle cx="${f1(cx + R * 0.5 * Math.cos(a))}" cy="${f1(cy + R * 0.5 * Math.sin(a))}" r="${f1(R * 0.5)}" fill="${c}"/>`; }
  return s;
};
// Cruz de pétalos (la rosa de la ficha): cuatro gotas en X
const cruz = (cx, cy, R, c, rot = 45) => [0, 90, 180, 270].map((a) => `<path d="M0 0C${f1(R * 0.34)} ${f1(-R * 0.2)} ${f1(R * 0.5)} ${f1(-R * 0.62)} 0 ${f1(-R)}C${f1(-R * 0.5)} ${f1(-R * 0.62)} ${f1(-R * 0.34)} ${f1(-R * 0.2)} 0 0Z" fill="${c}" transform="translate(${cx} ${cy}) rotate(${a + rot})"/>`).join('');
// Verduras y frutas a línea (dibujo de 100 × 100)
const VEG = {
  palta: '<path d="M50 6C68 6 78 38 83 58C89 84 72 96 50 96S11 84 17 58C22 38 32 6 50 6Z"/><circle cx="50" cy="66" r="15"/>',
  morron: '<path d="M30 32C18 32 13 54 18 72C23 90 41 94 50 87C59 94 77 90 82 72C87 54 82 32 70 32C62 32 58 38 50 38S38 32 30 32Z"/><path d="M50 38C50 28 54 18 64 13"/>',
  frutilla: '<path d="M50 94C30 82 15 60 19 42C23 29 39 27 50 32C61 27 77 29 81 42C85 60 70 82 50 94Z"/><path d="M34 31L42 18L50 28L58 18L66 31"/><path d="M40 50h0M60 50h0M50 62h0M38 70h0M62 70h0M50 80h0" stroke-width="7"/>',
  limon: '<circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="32"/><path d="M50 18V82M18 50H82M27 27L73 73M73 27L27 73"/>',
  berenjena: '<path d="M44 26C62 28 74 52 76 72C78 92 56 99 42 91C28 83 31 62 35 48C38 38 36 28 44 26Z"/><path d="M32 30C38 22 50 20 56 28M44 26C44 18 48 10 54 6"/>',
  zanahoria: '<path d="M30 30L78 86C82 90 88 84 84 80L34 26Z"/><path d="M32 28C22 18 18 10 20 6M32 28C30 16 34 8 40 6M32 28C40 20 48 18 54 20"/><path d="M50 52l8-6M62 66l8-6"/>',
};
const veg = (n, x, y, s, c, sw = 4) => `<g transform="translate(${x} ${y}) scale(${f1(s / 100)})" fill="none" stroke="${c}" stroke-width="${f1((sw * 100) / s)}" stroke-linecap="round" stroke-linejoin="round">${VEG[n]}</g>`;
// Línea ondulada (como el trazo de las historias originales)
const wave = (x, y, w, c, sw = 6, amp = 26, n = 4) => {
  let d = `M${x} ${y}`; const step = w / n;
  for (let i = 0; i < n; i++) d += `q${f1(step / 2)} ${i % 2 ? amp : -amp} ${f1(step)} 0`;
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`;
};
const pill = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
const card = (x, y, w, h, c, r = 34) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const img = (n, x, y, w, h, fit = 'xMidYMid meet') => `<image href="${W}/${n}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${fit}"/>`;

const svg = (w, h, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
const piece = (w, h, bg, alt, ratio, body) => ({ svg: svg(w, h, bg, body), alt, ratio });
const post = (bg, alt, body) => piece(1080, 1350, bg, alt, '4/5', body);
const story = (bg, alt, body) => piece(1080, 1920, bg, alt, '9/16', body);
const handle = (y = 1290, c = oliva) => B(540, y, 26, '@NUTRI.ALCARAZ', { a: 'middle', c, ls: 4 });
const next = (y = 1290, c = oliva) => B(1010, y, 26, 'DESLIZÁ →', { a: 'end', c });

// ── Posteos (4:5) ──
export const posts = {
  simple: post(rosa, 'Comer bien es simple', `${petals(900, 220, 300, '#e6b2a7')}${flor(700, 40, 360, 'blanco', 0, 0.9)}
    ${lines(T, 80, 760, 150, ['Comer bien', 'es simple.'], 160, { c: blanco })}
    ${Ti(84, 1060, 50, 'Sin dietas extremas, sin culpa.', { c: oscuro })}${wave(84, 1150, 420, blanco, 7)}${handle(1290, blanco)}`),
  avena: post(crema, 'Receta · bowl de avena', `${B(80, 140, 28, 'RECETA DE LA SEMANA', { c: rosa })}${lines(T, 80, 250, 92, ['Bowl de avena', 'y frutas'], 100)}
    <circle cx="790" cy="990" r="240" fill="${rosaClaro}"/>${petals(690, 925, 70, blanco)}${veg('frutilla', 760, 830, 120, rosa, 6)}<circle cx="890" cy="925" r="42" fill="${arena}"/><circle cx="935" cy="950" r="30" fill="#c9bf9f"/>
    <path d="M580 950h420c0 140-94 236-210 236S580 1090 580 950Z" fill="${oliva}"/><path d="M570 950h440" stroke="${oscuro}" stroke-width="10" stroke-linecap="round"/>
    ${B(80, 520, 26, 'INGREDIENTES', { c: rosa })}${lines(S, 80, 580, 36, ['½ taza de avena', '1 taza de leche o bebida vegetal', 'Frutillas y banana', 'Semillas de chía', 'Un toque de canela'], 56)}
    ${Ti(80, 1140, 44, 'Listo en 5 minutos.', { c: rosa })}${handle()}`),
  mito: post(oliva, 'Mito · el pan engorda', `${cruz(880, 260, 220, rosa, 45)}${B(80, 160, 28, 'MITO O REALIDAD', { c: arena })}
    ${lines(T, 80, 420, 120, ['¿El pan', 'engorda?'], 130, { c: crema })}
    ${pill(80, 680, 280, 92, rosa)}${B(220, 738, 34, 'MITO', { a: 'middle', c: blanco, ls: 8 })}
    ${lines(S, 80, 880, 40, ['Ningún alimento engorda por sí solo:', 'importa la cantidad, la frecuencia', 'y con qué lo acompañás. Elegí pan', 'integral y disfrutalo sin culpa.'], 60, { c: crema })}
    ${veg('zanahoria', 820, 1080, 170, arena, 5)}${handle(1290, crema)}`),
  agua: post(crema, 'Tip · hidratación', `${B(80, 140, 28, 'TIP DE HIDRATACIÓN', { c: rosa })}${lines(T, 80, 260, 100, ['8 vasos', 'al día'], 110)}
    ${Array.from({ length: 8 }, (_, i) => { const x = 110 + (i % 4) * 230; const y = 600 + Math.floor(i / 4) * 290; return `<path d="M${x} ${y}h140l-18 210h-104Z" fill="none" stroke="${oliva}" stroke-width="7" stroke-linejoin="round"/><path d="M${x + 10} ${y + 70}h120l-12 140h-96Z" fill="${i < 5 ? rosa : 'none'}"/>`; }).join('')}
    ${Ti(80, 1210, 44, 'Sumá agua antes de tener sed.', { c: rosa })}${handle()}`),
  frase: post(crema, 'Frase · cuidado', `${flor(-160, 760, 760, 'arena', 0, 0.55)}${petals(930, 150, 200, rosaClaro)}
    ${lines(Ti, 540, 450, 78, ['Tu cuerpo no', 'necesita castigo,', 'necesita'], 96, { a: 'middle' })}${T(540, 760, 150, 'cuidado.', { a: 'middle', c: rosa })}
    ${logo(390, 1000, 300, 'oliva')}`),
  plato: post(rosaClaro, 'El plato saludable', `${B(80, 140, 28, 'ARMÁ TU PLATO', { c: oliva })}${lines(T, 80, 250, 92, ['El plato', 'saludable'], 100)}
    ${img('plato.webp', 140, 430, 800, 577)}
    ${pill(70, 1060, 300, 70, oliva)}${B(220, 1105, 24, '½ VERDURAS', { a: 'middle', c: blanco, ls: 2 })}${pill(390, 1060, 300, 70, rosa)}${B(540, 1105, 24, '¼ PROTEÍNAS', { a: 'middle', c: blanco, ls: 2 })}${pill(710, 1060, 300, 70, arena)}${B(860, 1105, 24, '¼ CEREALES', { a: 'middle', c: oscuro, ls: 2 })}
    ${handle()}`),
  consulta: post(oliva, 'Tu primera consulta', `${petals(960, 1280, 360, '#74722f')}${B(80, 140, 28, 'TU PRIMERA CONSULTA', { c: arena })}${lines(T, 80, 250, 88, ['¿Qué pasa en', 'la primera visita?'], 98, { c: crema })}
    ${[['01', 'Charlamos', 'Tus hábitos, tu historia clínica', 'y lo que querés lograr.'], ['02', 'Medimos', 'Peso, medidas y composición', 'corporal, sin juicios.'], ['03', 'Planificamos', 'Un plan a tu medida, con', 'comidas reales y posibles.']].map(([n, t, a, b], i) => `${T(80, 560 + i * 230, 92, n, { c: rosa })}${T(240, 530 + i * 230, 50, t, { c: crema })}${lines(S, 240, 585 + i * 230, 32, [a, b], 44, { c: crema, op: 0.85 })}`).join('')}
    ${handle(1290, crema)}`),
  colaciones: post(crema, 'Colaciones', `${B(80, 140, 28, 'IDEAS PARA LA TARDE', { c: rosa })}${lines(T, 80, 250, 92, ['Colaciones', 'que suman'], 100)}
    ${[['palta', 'Tostada con palta'], ['frutilla', 'Yogur con frutas'], ['zanahoria', 'Bastones con hummus'], ['limon', 'Agua saborizada']].map(([v, t], i) => { const x = 80 + (i % 2) * 470; const y = 440 + Math.floor(i / 2) * 380; return `${card(x, y, 450, 350, i % 3 ? blanco : rosaClaro)}${veg(v, x + 150, y + 40, 150, i % 2 ? rosa : oliva, 5)}${S(x + 225, y + 270, 34, t, { a: 'middle' })}`; }).join('')}
    ${handle()}`),
};

// ── Carruseles ──
const mitoSlide = (n, q, a, verdict, bg, tc) => post(bg, `Mitos · ${q}`, `${B(80, 140, 28, `MITO ${n} DE 3`, { c: tc === crema ? arena : rosa })}
  ${lines(T, 80, 300, 84, q.split('|'), 96, { c: tc })}${pill(80, 560, 330, 92, verdict === 'MITO' ? rosa : oliva)}${B(245, 618, 34, verdict, { a: 'middle', c: blanco, ls: 8 })}
  ${lines(S, 80, 760, 38, a, 58, { c: tc })}${flor(760, 1020, 260, tc === crema ? 'arena' : 'rosa', 0, 0.7)}${next(1290, tc)}`);
const parte = (n, t, frac, txts, bg, tc, v) => post(bg, `Plato · ${t}`, `${T(80, 260, 200, n, { c: rosa })}${T(80, 400, 84, t, { c: tc })}${B(84, 470, 28, frac, { c: tc === crema ? arena : rosa })}
  ${lines(S, 80, 560, 38, txts, 58, { c: tc })}${veg(v[0], 560, 820, 260, tc, 5)}${veg(v[1], 300, 920, 200, rosa, 5)}${next(1290, tc)}`);
export const carousels = [
  {
    title: 'Mitos sobre la nutrición', text: 'Tres creencias que escuchamos en cada consulta, y lo que dice la evidencia.', stats: [212, 18, 41, 96],
    slides: [
      post(rosa, 'Mitos · portada', `${petals(540, 600, 520, '#e6b2a7')}${flor(330, 260, 420, 'blanco')}${lines(T, 540, 900, 110, ['Mitos y', 'realidades'], 120, { a: 'middle', c: blanco })}
        ${Ti(540, 1150, 46, '“Comer saludable siempre es más caro”', { a: 'middle', c: oscuro })}${next(1290, blanco)}`),
      mitoSlide(1, 'Comer sano es|más caro', ['Legumbres, huevos, verduras de estación', 'y frutas locales son de lo más', 'económico de la góndola.'], 'MITO', crema, oliva),
      mitoSlide(2, 'Hay que comer|cada 3 horas', ['No es obligatorio: depende de tu', 'rutina y de tu hambre real.', 'Escuchar al cuerpo también es salud.'], 'MITO', oliva, crema),
      mitoSlide(3, 'El desayuno|importa', ['Un buen desayuno da energía y', 'ordena el resto del día, pero no', 'hace falta que sea abundante.'], 'REALIDAD', crema, oliva),
      post(oliva, 'Mitos · cierre', `${flor(390, 260, 300, 'crema')}${lines(T, 540, 760, 84, ['¿Tenés dudas', 'con otro mito?'], 96, { a: 'middle', c: crema })}
        ${pill(240, 980, 600, 96, rosa)}${B(540, 1040, 30, 'ESCRIBIME POR DM', { a: 'middle', c: blanco })}${handle(1290, crema)}`),
    ],
  },
  {
    title: 'Armá tu plato', text: 'El método del plato, explicado parte por parte.', stats: [264, 22, 57, 133],
    slides: [
      post(rosaClaro, 'Plato · portada', `${img('plato.webp', 90, 300, 900, 649)}${lines(T, 80, 180, 96, ['Armá tu plato'], 100)}${Ti(80, 1060, 50, 'Una guía simple para cada comida.', { c: rosa })}${next()}`),
      parte('½', 'Verduras', 'LA MITAD DEL PLATO', ['De todos los colores, crudas o cocidas.', 'Aportan fibra, vitaminas y saciedad.'], crema, oliva, ['morron', 'berenjena']),
      parte('¼', 'Proteínas', 'UN CUARTO DEL PLATO', ['Carnes magras, pescado, huevo', 'o legumbres.'], oliva, crema, ['palta', 'limon']),
      parte('¼', 'Cereales', 'UN CUARTO DEL PLATO', ['Arroz, fideos, papa, pan o', 'quinoa: mejor si son integrales.'], crema, oliva, ['zanahoria', 'frutilla']),
      post(rosa, 'Plato · cierre', `${petals(540, 620, 420, '#e6b2a7')}${lines(T, 540, 560, 92, ['Y de postre,', 'una fruta.'], 104, { a: 'middle', c: blanco })}
        ${veg('frutilla', 380, 700, 150, blanco, 6)}${veg('limon', 560, 710, 140, oscuro, 5)}${logo(390, 1000, 300, 'blanco')}`),
    ],
  },
];

// ── Historias nuevas (9:16) ──
const poll = (x, y, opts, pick) => opts.map(([t, v], i) => `${pill(x, y + i * 130, 760, 100, blanco)}<rect x="${x}" y="${y + i * 130}" width="${f1(760 * v)}" height="100" rx="50" fill="${i === pick ? rosa : '#e9e4cf'}"/>
  ${B(x + 44, y + i * 130 + 62, 32, t, { c: oliva, ls: 2 })}${B(x + 716, y + i * 130 + 62, 32, `${Math.round(v * 100)}%`, { a: 'end', c: oliva, ls: 0 })}`).join('');
export const stories = [
  story(crema, 'Encuesta · desayuno', `${petals(930, 160, 300, rosaClaro)}${lines(T, 80, 560, 110, ['¿Qué', 'desayunás', 'hoy?'], 124)}
    ${poll(160, 1000, [['INFUSIÓN Y TOSTADAS', 0.42], ['YOGUR Y FRUTA', 0.27], ['NADA, NO LLEGO', 0.31]], 0)}
    ${flor(400, 1560, 280, 'arena', 0, 0.8)}`),
  story(oliva, 'Receta del día', `${B(80, 260, 32, 'RECETA DEL DÍA', { c: arena })}${lines(T, 80, 400, 104, ['Tostadas', 'con palta', 'y huevo'], 118, { c: crema })}
    <circle cx="540" cy="1200" r="330" fill="${crema}"/>${veg('palta', 330, 980, 260, oliva, 5)}${petals(720, 1220, 180, blanco)}<circle cx="720" cy="1220" r="58" fill="#E9B949"/>
    ${pill(260, 1640, 560, 110, rosa)}${B(540, 1710, 32, 'VER RECETA', { a: 'middle', c: blanco })}`),
  story(rosa, 'Turnos disponibles', `${flor(240, 220, 600, 'blanco', 0, 0.95)}${lines(T, 540, 1040, 120, ['Turnos', 'disponibles'], 132, { a: 'middle', c: blanco })}
    ${S(540, 1360, 42, 'Presencial y online', { a: 'middle', c: oscuro })}${pill(240, 1500, 600, 110, oliva)}${B(540, 1570, 32, 'RESERVÁ TU TURNO', { a: 'middle', c: blanco })}`),
];

// ── Reel animado (9:16): la flor gira y arma el logo ──
export const reels = [
  {
    alt: 'La flor arma la marca', ratio: '9/16',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.a1-f{transform-origin:540px 760px;animation:a1F 7s cubic-bezier(.3,1.3,.5,1) infinite}
      .a1-p{transform-origin:540px 760px;animation:a1P 7s ease infinite}.a1-t{animation:a1T 7s ease infinite}
      @keyframes a1F{0%{transform:scale(0) rotate(-180deg)}22%{transform:scale(1.08) rotate(10deg)}30%,86%{transform:scale(1) rotate(0)}100%{transform:scale(0) rotate(120deg)}}
      @keyframes a1P{0%,10%{transform:scale(0)}30%,86%{transform:scale(1)}100%{transform:scale(0)}}@keyframes a1T{0%,36%{opacity:0;transform:translateY(60px)}46%,86%{opacity:1;transform:none}96%,100%{opacity:0}}</style>
      <rect width="1080" height="1920" fill="${rosa}"/>
      <g class="a1-p">${petals(540, 760, 560, '#e6b2a7')}</g><g class="a1-f">${flor(290, 510, 500, 'blanco')}</g>
      <g class="a1-t">${lines(T, 540, 1380, 120, ['Alcaraz'], 120, { a: 'middle', c: blanco })}${B(540, 1470, 36, 'NUTRICIONISTA', { a: 'middle', c: oscuro, ls: 8 })}${Ti(540, 1620, 48, 'Comer bien es simple.', { a: 'middle', c: blanco })}</g></svg>`,
  },
];

// ── Aplicaciones ──
export const tarjeta = {
  front: { alt: 'Tarjeta personal · frente', ratio: '7/4', svg: svg(1400, 800, rosa, `${petals(1300, 100, 300, '#e6b2a7')}${flor(1080, -60, 360, 'blanco', 0, 0.85)}${logo(120, 200, 560, 'blanco')}`) },
  back: { alt: 'Tarjeta personal · dorso', ratio: '7/4', svg: svg(1400, 800, crema, `${flor(1080, 460, 420, 'arena', 0, 0.6)}${T(120, 250, 78, 'Sol Alcaraz')}${B(124, 320, 28, 'LICENCIADA EN NUTRICIÓN', { c: rosa })}
    ${lines(S, 124, 470, 34, ['Atención presencial y online', 'Turnos por WhatsApp', '@nutri.alcaraz'], 58)}${wave(124, 690, 380, rosa, 6, 18)}`) },
};
export const recetario = piece(1000, 1300, '#F3EFE6', 'Recetario', '10/13', `<rect x="140" y="60" width="720" height="1180" fill="${blanco}"/>
  <rect x="140" y="60" width="720" height="200" fill="${rosa}"/>${logo(190, 80, 230, 'blanco')}${petals(800, 120, 150, '#e6b2a7')}${flor(720, 60, 140, 'blanco')}
  ${T(190, 360, 52, 'Plan alimentario')}${B(192, 410, 20, 'PACIENTE ·  FECHA', { c: rosa })}
  ${['DESAYUNO', 'ALMUERZO', 'MERIENDA', 'CENA'].map((t, i) => `${B(192, 510 + i * 170, 22, t, { c: oliva })}<path d="M192 ${540 + i * 170}h616M192 ${590 + i * 170}h616" stroke="${arena}" stroke-width="3"/>`).join('')}
  ${veg('palta', 690, 1120, 90, rosa, 5)}${veg('morron', 590, 1120, 90, oliva, 5)}`);
export const bolsa = piece(1200, 1000, crema, 'Bolsa de tela', '6/5', `${petals(150, 880, 300, rosaClaro)}
  <path d="M470 230C470 110 730 110 730 230" fill="none" stroke="${oliva}" stroke-width="22"/><path d="M380 250H820L860 900H340Z" fill="${oliva}"/>
  ${flor(470, 380, 260, 'crema')}${T(600, 760, 64, 'Alcaraz', { a: 'middle', c: crema })}${B(600, 812, 22, 'NUTRICIONISTA', { a: 'middle', c: arena, ls: 6 })}
  ${veg('frutilla', 940, 160, 150, rosa, 5)}`);
