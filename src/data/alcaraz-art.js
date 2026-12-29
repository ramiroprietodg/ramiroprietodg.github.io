// Alcaraz Nutricionista — piezas nuevas diseñadas en SVG con el sistema de la marca (rosa, oliva, crema, arena y blanco).
// Recursos: los de Ramiro (Recurso 2 a 14.png), pasados a vector en web/formas/<nombre>-<color>.svg: flor, flor-linea, cruz, cruz-linea,
// palta, morron y berenjena. Logo e isotipo originales en web/logo-<color>.svg, logo-nutricionista-<color>.svg e iso-<color>.svg.
// Tipografías de la marca: Playfair Display (títulos), Playfair Display Italic (destacar palabras) y Lora Regular (textos).
// Datos, textos y recetas de las piezas: propuesta (provisorios).
const W = '/assets/projects/Alcaraz%20Nutricionista/web';
export const P = { rosa: '#DFA194', oliva: '#666427', crema: '#EDE9D0', arena: '#BAB095', blanco: '#FFFFFF', oscuro: '#4F4A1C', terracota: '#BA867B', gris: '#4C4A43', rosaClaro: '#F3D9D2' };
const { rosa, oliva, crema, arena, blanco, oscuro, rosaClaro } = P;

// ── Tipografías ──
// T: títulos (Playfair Display Black) · Ti: destacados (Playfair Display Italic) · S: textos (Lora Regular) · B: rótulos (Playfair Bold) · em: palabra destacada dentro de un título
const txt = (x, y, s, t, st, { c = oliva, a = 'start', ls = 0, op = 1 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" style="${st}"${ls ? ` letter-spacing="${ls}"` : ''}${op < 1 ? ` opacity="${op}"` : ''}>${t}</text>`;
const PF = "font-family:'Playfair Display',Georgia,serif;font-variant-numeric:lining-nums";
const T = (x, y, s, t, o) => txt(x, y, s, t, `${PF};font-weight:900`, o);
const Ti = (x, y, s, t, o) => txt(x, y, s, t, `${PF};font-style:italic;font-weight:600`, o);
const S = (x, y, s, t, o) => txt(x, y, s, t, "font-family:'Alc Lora',Lora,Georgia,serif;font-weight:400", o);
const B = (x, y, s, t, o) => txt(x, y, s, t, `${PF};font-weight:700`, { ls: 2, ...o });
const em = (t, c) => `<tspan style="font-style:italic;font-weight:700"${c ? ` fill="${c}"` : ''}>${t}</tspan>`;
const lines = (fn, x, y, s, arr, lh, o) => arr.map((t, i) => fn(x, y + i * lh, s, t, o)).join('');

// ── Recursos gráficos ──
const f1 = (v) => +v.toFixed(1);
const im = (src, x, y, w, h, rot = 0, op = 1) => `<image href="${W}/${src}.svg" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${rot ? ` transform="rotate(${rot} ${f1(x + w / 2)} ${f1(y + h / 2)})"` : ''}${op < 1 ? ` opacity="${op}"` : ''}/>`;
// Recurso: r(nombre-color, centro x, centro y, tamaño)
const r = (n, cx, cy, s, rot) => im(`formas/${n}`, cx - s / 2, cy - s / 2, s, s, rot);
// Isotipo y logo (816 × 412)
const iso = (x, y, s, c = 'blanco', op = 1) => im(`iso-${c}`, x, y, s, s, 0, op);
// El logo blanco es el PNG de Ramiro tal cual (Logo.png → web/logo.png, 796 × 402): no redibujarlo ni recolorearlo.
const logo = (x, y, w, c = 'oliva') => (c === 'blanco' ? img('logo.png', x, y, w, f1((w * 402) / 796)) : im(`logo-${c}`, x, y, w, (w * 412) / 816));
const mv = (cls, d) => `<g class="${cls}">${d}</g>`;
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
  simple: post(rosa, 'Comer bien es simple', `${mv('al-gira', r('flor-tono', 830, 300, 760))}${mv('al-mece', r('palta-crema', 830, 300, 330))}
    ${T(80, 830, 150, 'Comer bien', { c: crema })}${T(80, 990, 150, `es ${em('simple.')}`, { c: crema })}
    ${S(84, 1100, 46, 'Sin dietas extremas, sin culpa.', { c: crema })}${handle(1290, crema)}`),
  receta: post(crema, 'Receta · milanesas de berenjena', `${B(80, 140, 28, 'RECETA DE LA SEMANA', { c: rosa })}${T(80, 260, 100, 'Milanesas de')}${T(80, 370, 100, em('berenjena', rosa))}
    ${mv('al-gira', r('flor-claro', 850, 960, 760))}${mv('al-mece', r('berenjena-oliva', 850, 950, 440))}
    ${B(80, 520, 26, 'INGREDIENTES', { c: rosa })}${lines(S, 80, 590, 38, ['2 berenjenas', '2 huevos', 'Pan rallado integral', 'Ajo y perejil', 'Un toque de orégano'], 60)}
    ${Ti(80, 1140, 46, 'Al horno, en', { c: rosa })}${Ti(80, 1196, 46, '30 minutos.', { c: rosa })}${handle()}`),
  mito: post(oliva, 'Mito · el pan engorda', `${mv('al-gira', r('cruz-crema', 860, 290, 380))}${B(80, 160, 28, 'MITO O REALIDAD', { c: arena })}
    ${T(80, 420, 130, '¿El pan', { c: crema })}${T(80, 560, 130, em('engorda?'), { c: crema })}
    ${pill(80, 680, 280, 92, crema)}${B(220, 738, 34, 'MITO', { a: 'middle', c: oliva, ls: 6 })}
    ${lines(S, 80, 880, 42, ['Ningún alimento engorda por sí solo:', 'importa la cantidad, la frecuencia', 'y con qué lo acompañás. Elegí pan', 'integral y disfrutalo sin culpa.'], 62, { c: crema })}
    ${mv('al-mece', r('morron-crema', 900, 1150, 210))}${handle(1290, crema)}`),
  agua: post(crema, 'Tip · hidratación', `${B(80, 140, 28, 'TIP DE HIDRATACIÓN', { c: rosa })}${T(80, 270, 120, '8 vasos')}${T(80, 395, 120, em('al día', rosa))}
    ${Array.from({ length: 8 }, (_, i) => r(i < 5 ? 'flor-rosa' : 'flor-linea-oliva', 185 + (i % 4) * 237, 640 + Math.floor(i / 4) * 260, 200)).join('')}
    ${S(80, 1120, 40, 'Pintá una flor por cada vaso que tomes.')}${Ti(80, 1185, 44, 'Sumá agua antes de tener sed.', { c: rosa })}${handle()}`),
  frase: post(crema, 'Frase · cuidado', `${r('flor-claro', 540, 620, 1240)}
    ${lines(Ti, 540, 450, 78, ['Tu cuerpo no', 'necesita castigo,', 'necesita'], 96, { a: 'middle' })}${T(540, 805, 150, 'cuidado.', { a: 'middle', c: rosa })}
    ${logo(400, 960, 280, 'oliva')}`),
  plato: post(rosaClaro, 'El plato saludable', `${B(80, 140, 28, 'ARMÁ TU PLATO', { c: oliva })}${T(80, 260, 100, 'El plato')}${T(80, 365, 100, em('saludable'))}
    ${img('plato.webp', 140, 430, 800, 577)}
    ${pill(70, 1060, 300, 70, oliva)}${B(220, 1105, 24, '½ VERDURAS', { a: 'middle', c: blanco, ls: 2 })}${pill(390, 1060, 300, 70, rosa)}${B(540, 1105, 24, '¼ PROTEÍNAS', { a: 'middle', c: blanco, ls: 2 })}${pill(710, 1060, 300, 70, arena)}${B(860, 1105, 24, '¼ CEREALES', { a: 'middle', c: oscuro, ls: 2 })}
    ${handle()}`),
  consulta: post(oliva, 'Tu primera consulta', `${r('flor-olivac', 940, 1180, 780)}${B(80, 140, 28, 'TU PRIMERA CONSULTA', { c: arena })}${T(80, 255, 92, '¿Qué pasa en', { c: crema })}${T(80, 358, 92, `la ${em('primera visita?')}`, { c: crema })}
    ${[['01', 'Charlamos', 'Tus hábitos, tu historia clínica', 'y lo que querés lograr.'], ['02', 'Medimos', 'Peso, medidas y composición', 'corporal, sin juicios.'], ['03', 'Planificamos', 'Un plan a tu medida, con', 'comidas reales y posibles.']].map(([n, t, a, b], i) => `${T(80, 560 + i * 230, 92, n, { c: rosa })}${T(250, 530 + i * 230, 52, t, { c: crema })}${lines(S, 250, 588 + i * 230, 36, [a, b], 48, { c: crema })}`).join('')}
    ${handle(1290, crema)}`),
  colaciones: post(crema, 'Colaciones', `${B(80, 140, 28, 'IDEAS PARA LA TARDE', { c: rosa })}${T(80, 260, 100, 'Colaciones')}${T(80, 365, 100, em('que suman', rosa))}
    ${[['palta', 'Tostada', 'con palta', rosa, 'blanco', blanco], ['morron', 'Bastones de morrón', 'con hummus', blanco, 'oliva', oliva], ['berenjena', 'Dip de berenjena', 'con galletas', oliva, 'crema', crema]].map(([v, a, b, bg, ic, tc], i) => { const y = 440 + i * 262; return `${card(80, y, 920, 236, bg)}${r(`${v}-${ic}`, 210, y + 118, 170)}${T(350, y + 112, 52, a, { c: tc })}${S(350, y + 170, 42, b, { c: tc })}`; }).join('')}
    ${handle()}`),
};
// ── Carruseles ──
const mitoSlide = (n, q, a, verdict, bg, tc) => post(bg, `Mitos · ${q.replace('|', ' ')}`, `${B(80, 140, 28, `MITO ${n} DE 3`, { c: tc === crema ? arena : rosa })}
  ${lines(T, 80, 300, 90, q.split('|'), 104, { c: tc })}${pill(80, 520, 330, 92, verdict === 'MITO' ? rosa : oliva)}${B(245, 578, 34, verdict, { a: 'middle', c: blanco, ls: 6 })}
  ${lines(S, 80, 740, 42, a, 62, { c: tc })}${r(tc === crema ? 'flor-linea-arena' : 'flor-linea-rosa', 860, 1030, 320)}${iso(780, 950, 160, tc === crema ? 'arena' : 'rosa')}${next(1290, tc)}`);
const parte = (n, t, frac, txts, bg, tc, v) => post(bg, `Plato · ${t}`, `${T(80, 260, 200, n, { c: rosa })}${T(80, 400, 96, t, { c: tc })}${B(84, 470, 28, frac, { c: tc === crema ? arena : rosa })}
  ${lines(S, 80, 570, 42, txts, 62, { c: tc })}${r(v[0], 330, 960, 330)}${r(v[1], 760, 960, 330)}${next(1290, tc)}`);
export const carousels = [
  {
    title: 'Mitos sobre la nutrición', text: 'Tres creencias que escuchamos en cada consulta, y lo que dice la evidencia.', stats: [212, 18, 41, 96],
    slides: [
      post(rosa, 'Mitos · portada', `${r('flor-tono', 540, 500, 1000)}${iso(350, 200, 380, 'blanco')}${T(540, 790, 140, 'Mitos y', { a: 'middle', c: blanco })}${T(540, 935, 140, em('realidades'), { a: 'middle', c: blanco })}
        ${S(540, 1130, 42, '“Comer saludable siempre es más caro”', { a: 'middle', c: oscuro })}${next(1290, blanco)}`),
      mitoSlide(1, 'Comer sano es|más caro', ['Legumbres, huevos, verduras de estación', 'y frutas locales son de lo más', 'económico de la góndola.'], 'MITO', crema, oliva),
      mitoSlide(2, 'Hay que comer|cada 3 horas', ['No es obligatorio: depende de tu', 'rutina y de tu hambre real.', 'Escuchar al cuerpo también es salud.'], 'MITO', oliva, crema),
      mitoSlide(3, 'El desayuno|importa', ['Un buen desayuno da energía y', 'ordena el resto del día, pero no', 'hace falta que sea abundante.'], 'REALIDAD', crema, oliva),
      post(oliva, 'Mitos · cierre', `${iso(390, 260, 300, 'crema')}${T(540, 760, 96, '¿Tenés dudas', { a: 'middle', c: crema })}${T(540, 866, 96, em('con otro mito?'), { a: 'middle', c: crema })}
        ${pill(240, 980, 600, 96, rosa)}${B(540, 1040, 30, 'ESCRIBIME POR DM', { a: 'middle', c: blanco })}${handle(1290, crema)}`),
    ],
  },
  {
    title: 'Armá tu plato', text: 'El método del plato, explicado parte por parte.', stats: [264, 22, 57, 133],
    slides: [
      post(rosaClaro, 'Plato · portada', `${img('plato.webp', 90, 320, 900, 649)}${T(80, 200, 116, `Armá ${em('tu plato')}`)}${S(80, 1080, 46, 'Una guía simple para cada comida.', { c: oliva })}${next()}`),
      parte('½', 'Verduras', 'LA MITAD DEL PLATO', ['De todos los colores, crudas o cocidas.', 'Aportan fibra, vitaminas y saciedad.'], crema, oliva, ['morron-oliva', 'berenjena-rosa']),
      parte('¼', 'Proteínas', 'UN CUARTO DEL PLATO', ['Carnes magras, pescado, huevo', 'o legumbres.'], oliva, crema, ['flor-crema', 'cruz-rosa']),
      parte('¼', 'Cereales', 'UN CUARTO DEL PLATO', ['Arroz, fideos, papa, pan o', 'quinoa: mejor si son integrales.'], crema, oliva, ['cruz-linea-rosa', 'flor-linea-oliva']),
      post(rosa, 'Plato · cierre', `${r('flor-tono', 540, 560, 1000)}${T(540, 330, 110, 'Y para sumar,', { a: 'middle', c: blanco })}${T(540, 450, 110, em('palta.'), { a: 'middle', c: blanco })}
        ${r('palta-blanco', 540, 720, 400)}${logo(400, 1080, 280, 'blanco')}`),
    ],
  },
];
// ── Historias nuevas (9:16) ──
const poll = (x, y, opts, pick) => opts.map(([t, v], i) => `${pill(x, y + i * 130, 760, 100, blanco)}<rect x="${x}" y="${y + i * 130}" width="${f1(760 * v)}" height="100" rx="50" fill="${i === pick ? rosa : '#e9e4cf'}"/>
  ${B(x + 44, y + i * 130 + 62, 32, t, { c: oliva, ls: 2 })}${B(x + 716, y + i * 130 + 62, 32, `${Math.round(v * 100)}%`, { a: 'end', c: oliva, ls: 0 })}`).join('');
export const stories = [
  story(crema, 'Encuesta · desayuno', `${r('flor-claro', 860, 330, 760)}${r('palta-rosa', 850, 330, 300)}${T(80, 620, 130, '¿Qué')}${T(80, 760, 130, em('desayunás', rosa))}${T(80, 900, 130, 'hoy?')}
    ${poll(160, 1030, [['INFUSIÓN Y TOSTADAS', 0.42], ['YOGUR Y FRUTA', 0.27], ['NADA, NO LLEGO', 0.31]], 0)}
    ${logo(390, 1560, 300, 'oliva')}`),
  story(oliva, 'Receta del día', `${B(80, 260, 32, 'RECETA DEL DÍA', { c: arena })}${T(80, 410, 126, 'Tostadas', { c: crema })}${T(80, 550, 126, em('con palta'), { c: crema })}
    ${r('flor-crema', 540, 1100, 880)}${r('palta-oliva', 540, 1100, 440)}
    ${pill(260, 1640, 560, 110, rosa)}${B(540, 1710, 32, 'VER RECETA', { a: 'middle', c: blanco })}`),
  story(rosa, 'Turnos disponibles', `${r('flor-tono', 540, 560, 1100)}${iso(280, 300, 520, 'blanco')}${T(540, 1080, 140, 'Turnos', { a: 'middle', c: blanco })}${T(540, 1225, 140, em('disponibles'), { a: 'middle', c: blanco })}
    ${S(540, 1370, 48, 'Presencial y online', { a: 'middle', c: oscuro })}${pill(240, 1500, 600, 110, oliva)}${B(540, 1570, 32, 'RESERVÁ TU TURNO', { a: 'middle', c: blanco })}`),
];

// ── Reel animado (9:16): la flor abre y arma el logo ──
export const reels = [
  {
    alt: 'La flor arma la marca', ratio: '9/16', user: 'nutri.alcaraz',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.a1-f{transform-origin:540px 777px;animation:a1F 7s cubic-bezier(.3,1.3,.5,1) infinite}
      .a1-p{transform-origin:540px 860px;animation:a1P 7s ease infinite}.a1-t{animation:a1T 7s ease infinite}
      @keyframes a1F{0%{transform:scale(0) rotate(-180deg)}22%{transform:scale(1.08) rotate(10deg)}30%,86%{transform:scale(1) rotate(0)}100%{transform:scale(0) rotate(120deg)}}
      @keyframes a1P{0%,10%{transform:scale(0)}30%,86%{transform:scale(1)}100%{transform:scale(0)}}@keyframes a1T{0%,36%{opacity:0;transform:translateY(60px)}46%,86%{opacity:1;transform:none}96%,100%{opacity:0}}</style>
      <rect width="1080" height="1920" fill="${rosa}"/>
      <g class="a1-p">${r('flor-tono', 540, 860, 1280)}</g><g class="a1-f">${im('logo-flor-blanco', 140, 658, 800, 404)}</g>
      <g class="a1-t">${im('logo-letras-blanco', 140, 658, 800, 404)}${Ti(540, 1200, 64, 'Comer bien es simple.', { a: 'middle', c: oscuro })}</g></svg>`,
  },
];

// ── Historias animadas (9:16), con los recursos de la marca ──
// mv(clase, dibujo): lo que se mueve en los posteos (al-gira | al-mece); los movimientos están en replica.css
const ESC = [[rosa, 'flor-tono', 'palta-crema', 'Palta', 'grasas buenas', crema, crema], [oliva, 'flor-olivac', 'morron-crema', 'Morrón', 'vitamina C', crema, arena], [crema, 'flor-arena', 'berenjena-crema', 'Berenjena', 'fibra', oliva, oliva]];
const VASOS = Array.from({ length: 8 }, (_, i) => i);
export const animadas = [
  { alt: 'Sumá color a tu plato', ratio: '9/16', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.ac-s,.ac-f,.ac-v,.ac-t{animation:10s infinite both;animation-delay:var(--d)}.ac-f,.ac-v{transform-box:fill-box;transform-origin:center}
    .ac-s{opacity:0;animation-name:acS}.ac-s.is-fin{opacity:1}.ac-f{animation-name:acF;animation-timing-function:cubic-bezier(.2,.8,.3,1)}.ac-v{animation-name:acV}.ac-t{animation-name:acT;animation-timing-function:cubic-bezier(.2,.8,.3,1)}
    @keyframes acS{0%,24.99%{opacity:1}25%,100%{opacity:0}}@keyframes acF{0%{transform:scale(.2) rotate(-70deg)}7%{transform:scale(1) rotate(0)}25%,100%{transform:scale(1.04) rotate(24deg)}}
    @keyframes acV{0%,2%{transform:scale(0) rotate(-30deg)}7%{transform:scale(1.12) rotate(7deg)}10%{transform:scale(1) rotate(-4deg)}15%{transform:rotate(4deg)}20%{transform:rotate(-3deg)}25%,100%{transform:none}}
    @keyframes acT{0%,3%{opacity:0;transform:translateY(90px)}9%,100%{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.ac-s,.ac-f,.ac-v,.ac-t{animation:none}}</style>
    ${ESC.map(([bg, f, v, t, s, c, c2], i) => `<g class="ac-s" style="--d:${i * 2.5 - 10}s"><rect width="1080" height="1920" fill="${bg}"/>${B(540, 250, 34, 'SUMÁ COLOR A TU PLATO', { a: 'middle', c, ls: 5 })}<g class="ac-f">${r(f, 540, 830, 960)}</g><g class="ac-v">${r(v, 540, 830, 520)}</g><g class="ac-t">${T(540, 1530, 170, t, { a: 'middle', c })}${Ti(540, 1650, 88, s, { a: 'middle', c: c2 })}</g></g>`).join('')}
    <g class="ac-s is-fin" style="--d:-2.5s"><rect width="1080" height="1920" fill="${P.terracota}"/><g class="ac-t">${logo(190, 700, 700, 'blanco')}${Ti(540, 1230, 72, 'Comer bien es simple.', { a: 'middle', c: blanco })}</g></g></svg>` },
  { alt: 'Ocho vasos por día', ratio: '9/16', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920"><style>.av-f{transform-box:fill-box;transform-origin:center}.av-n{opacity:0}.av-n.is-7{opacity:1}
    ${VASOS.map((i) => { const p = 5 + i * 9; return `.av-f.is-${i}{animation:avF${i} 9s infinite}.av-n.is-${i}{animation:avN${i} 9s infinite}@keyframes avF${i}{0%,${p}%{transform:scale(0) rotate(-60deg)}${p + 3}%{transform:scale(1.16) rotate(8deg)}${p + 5}%,95%{transform:none}99%,100%{transform:scale(0) rotate(60deg)}}@keyframes avN${i}{0%,${p}%{opacity:0;transform:translateY(40px)}${p + 2}%,${i < 7 ? p + 8.9 : 96}%{opacity:1;transform:none}${i < 7 ? p + 9 : 99}%,100%{opacity:0;transform:none}}`; }).join('')}
    @media (prefers-reduced-motion:reduce){.av-f,.av-n{animation:none!important}}</style><rect width="1080" height="1920" fill="${crema}"/>
    ${T(540, 340, 124, '¿Cuánta agua', { a: 'middle' })}${T(540, 480, 124, em('tomaste hoy?', rosa), { a: 'middle' })}
    ${VASOS.map((i) => { const X = 180 + (i % 4) * 240, Y = 740 + Math.floor(i / 4) * 260; return `${r('flor-linea-oliva', X, Y, 206)}<g class="av-f is-${i}">${r('flor-rosa', X, Y, 206)}</g>`; }).join('')}
    ${VASOS.map((i) => `<g class="av-n is-${i}">${T(540, 1560, 440, i + 1, { a: 'middle' })}</g>`).join('')}${Ti(540, 1690, 72, 'de 8 vasos por día', { a: 'middle', c: rosa })}</svg>` },
];

// ── Aplicaciones ──
// Tarjeta. Frente: rosa, el logo en crema sobre la flor terracota y, alrededor, la flor de línea mucho más grande.
// Dorso: datos y cuadrícula solo con los recursos 13 (flor), 14 (flor-linea) y 3 (cruz). Cada cuadro: [col, fila, fondo, flor, cruz]
const CUADROS = [[0, 0, rosa, 'flor-crema', 'cruz-rosa'], [1, 0, oliva, 'flor-linea-crema', 'cruz-crema'], [0, 1, P.terracota, 'flor-linea-rosa', 'cruz-rosa'], [1, 1, arena, 'flor-crema', 'cruz-arena'], [0, 2, oliva, 'flor-crema', 'cruz-oliva'], [1, 2, rosa, 'flor-linea-crema', 'cruz-crema']];
export const tarjeta = {
  front: { alt: 'Tarjeta personal · frente', ratio: '7/4', svg: svg(1400, 800, rosa, `${r('flor-linea-crema', 700, 400, 1240)}${r('flor-terracota', 700, 400, 700)}
    <mask id="alc-logo" maskUnits="userSpaceOnUse" x="480" y="260" width="440" height="280">${logo(490, 294, 420, 'blanco')}</mask><rect x="480" y="260" width="440" height="280" fill="${crema}" mask="url(#alc-logo)"/>`) },
  back: { alt: 'Tarjeta personal · dorso', ratio: '7/4', svg: svg(1400, 800, crema, `${CUADROS.map(([c, f, bg, a, b]) => `<rect x="${866 + c * 267}" y="${f1(f * 266.7)}" width="267.5" height="267.2" fill="${bg}"/>${r(a, 999.5 + c * 267, f * 266.7 + 133.3, 214)}${r(b, 999.5 + c * 267, f * 266.7 + 133.3, 122)}`).join('')}
    ${T(96, 236, 92, 'Sol Alcaraz')}${Ti(98, 304, 44, 'Licenciada en Nutrición', { c: rosa })}
    ${lines(S, 98, 540, 42, ['Atención presencial y online', 'Turnos por WhatsApp', '@nutri.alcaraz'], 66)}`) },
};
export const recetario = piece(1000, 1300, '#F3EFE6', 'Recetario', '10/13', `<rect x="140" y="60" width="720" height="1180" fill="${blanco}"/>
  <rect x="140" y="60" width="720" height="200" fill="${rosa}"/>${logo(185, 95, 250, 'blanco')}${r('flor-crema', 720, 160, 180)}${r('morron-oliva', 720, 160, 84)}
  ${T(190, 360, 58, `Plan ${em('alimentario')}`)}${B(192, 410, 20, 'PACIENTE ·  FECHA', { c: rosa })}
  ${['DESAYUNO', 'ALMUERZO', 'MERIENDA', 'CENA'].map((t, i) => `${B(192, 510 + i * 165, 22, t, { c: oliva })}<path d="M192 ${540 + i * 165}h616M192 ${590 + i * 165}h616" stroke="${arena}" stroke-width="3"/>`).join('')}
  ${r('palta-rosa', 760, 1172, 90)}${r('morron-oliva', 650, 1172, 90)}${r('berenjena-rosa', 550, 1172, 90)}`);
export const bolsa = piece(1200, 1000, crema, 'Bolsa de tela', '6/5', `${r('flor-claro', 600, 520, 1150)}
  <path d="M470 230C470 110 730 110 730 230" fill="none" stroke="${oliva}" stroke-width="22"/><path d="M380 250H820L860 900H340Z" fill="${oliva}"/>
  ${logo(440, 330, 320, 'crema')}${r('morron-rosa', 465, 700, 130)}${r('palta-rosa', 600, 700, 130)}${r('berenjena-rosa', 735, 700, 140)}`);