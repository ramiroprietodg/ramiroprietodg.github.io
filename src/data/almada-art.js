// Alcaraz & Almada Estudio Jurídico — piezas nuevas diseñadas en SVG con el sistema de la marca (topo, arena y marfil, más un
// grafito de contraste —propuesta—; serif romana en mayúsculas como "ESTUDIO JURÍDICO", la cursiva de "Alcaraz & Almada",
// el monograma A&A y el "&" gigante en cinta de la tarjeta). Íconos a línea (balanza, columna, libro) en web/formas.
// Tipografías: Times New Roman (serif, del sistema) y Great Vibes (cursiva; archivo en web/fonts, @font-face en replica.css).
// Datos y textos de las piezas: propuesta (provisorios). Sin teléfonos ni mails reales en las piezas nuevas.
const W = '/assets/projects/Almada%20Estudio%20Juridico/web';
export const P = { taupe: '#A49E95', arena: '#D8D3CB', marfil: '#F4F1EC', blanco: '#FFFFFF', grafito: '#3D3935', piedra: '#E9E4DC' };
const { taupe, arena, marfil, blanco, grafito, piedra } = P;

// ── Tipografías ──
// R: serif romana bold (mayúsculas espaciadas) · Rr: serif regular · It: serif itálica · V: cursiva (Great Vibes)
const txt = (x, y, s, t, st, { c = grafito, a = 'start', ls = 0, op = 1 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" style="${st}"${ls ? ` letter-spacing="${ls}"` : ''}${op < 1 ? ` opacity="${op}"` : ''}>${t}</text>`;
const SERIF = "font-family:'Times New Roman',Times,serif";
const R = (x, y, s, t, o) => txt(x, y, s, t, `${SERIF};font-weight:700`, { ls: Math.round(s * 0.06), ...o });
const Rr = (x, y, s, t, o) => txt(x, y, s, t, `${SERIF};font-weight:400`, o);
const It = (x, y, s, t, o) => txt(x, y, s, t, `${SERIF};font-style:italic`, o);
const V = (x, y, s, t, o) => txt(x, y, s, t, "font-family:'Alm Script','Great Vibes',cursive", o);
const lines = (fn, x, y, s, arr, lh, o) => arr.map((t, i) => fn(x, y + i * lh, s, t, o)).join('');

// ── Recursos ──
const f1 = (v) => +v.toFixed(1);
const logo = (x, y, w, c = '') => `<image href="${W}/logo${c ? `-${c}` : ''}.png" x="${x}" y="${y}" width="${w}" height="${Math.round((w * 1400) / 1294)}"/>`;
const mono = (x, y, w, c = '') => `<image href="${W}/monograma${c ? `-${c}` : ''}.png" x="${x}" y="${y}" width="${w}" height="${Math.round((w * 836) / 1400)}"/>`;
// "&" gigante en cinta (995 × 1012)
const amp = (x, y, w, c = 'arena', op = 1, rot = 0) => `<image href="${W}/formas/amp-${c}.png" x="${x}" y="${y}" width="${w}" height="${Math.round((w * 1012) / 995)}"${op < 1 ? ` opacity="${op}"` : ''}${rot ? ` transform="rotate(${rot} ${x + w / 2} ${y + w / 2})"` : ''}/>`;
const icon = (n, x, y, s, c = 'taupe') => `<image href="${W}/formas/${n}-${c}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const rule = (x, y, w, c = taupe, sw = 3) => `<path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="${sw}"/>`;
// Marco de doble filete (formal)
const frame = (x, y, w, h, c = taupe) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="3"/><rect x="${x + 16}" y="${y + 16}" width="${w - 32}" height="${h - 32}" fill="none" stroke="${c}" stroke-width="1.5"/>`;
// Veta suave de mármol (como el fondo de la carpeta)
const marble = (w, h, c = '#e4ded5') => `<path d="M-40 ${h * 0.3}C${w * 0.2} ${h * 0.22} ${w * 0.35} ${h * 0.42} ${w * 0.6} ${h * 0.36}S${w * 0.9} ${h * 0.5} ${w + 40} ${h * 0.44}" fill="none" stroke="${c}" stroke-width="3" opacity=".8"/>
  <path d="M-40 ${h * 0.74}C${w * 0.25} ${h * 0.68} ${w * 0.5} ${h * 0.84} ${w * 0.75} ${h * 0.76}S${w} ${h * 0.7} ${w + 40} ${h * 0.8}" fill="none" stroke="${c}" stroke-width="2" opacity=".7"/>`;
const pill = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
const img = (n, x, y, w, h, extra = '') => `<image href="${W}/${n}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"${extra}/>`;

const svg = (w, h, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
const piece = (w, h, bg, alt, ratio, body) => ({ svg: svg(w, h, bg, body), alt, ratio });
const post = (bg, alt, body) => piece(1080, 1350, bg, alt, '4/5', body);
const story = (bg, alt, body) => piece(1080, 1920, bg, alt, '9/16', body);
const foot = (y = 1280, c = taupe) => R(540, y, 22, 'ESTUDIO JURÍDICO · ALCARAZ &amp; ALMADA', { a: 'middle', c });
const next = (y = 1280, c = taupe) => R(1000, y, 22, 'DESLIZÁ →', { a: 'end', c });

// ── Posteos (4:5) ──
export const posts = {
  estudio: post(marfil, 'Presentación del estudio', `${marble(1080, 1350)}${amp(560, 380, 720, 'arena', 0.6)}${logo(250, 170, 580)}
    ${It(540, 1000, 46, 'Abogadas y procuradoras', { a: 'middle', c: taupe })}${rule(440, 1050, 200)}${Rr(540, 1120, 34, 'Asesoramiento cercano, con respaldo profesional.', { a: 'middle' })}`),
  areas: post(grafito, 'Áreas de práctica', `${amp(600, 640, 620, 'taupe', 0.25)}${R(80, 170, 30, 'ÁREAS DE PRÁCTICA', { c: arena })}
    ${V(80, 330, 130, 'Cómo te ayudamos', { c: blanco })}
    ${['Derecho de familia', 'Derecho laboral', 'Sucesiones', 'Derecho civil', 'Previsional'].map((t, i) => `${rule(80, 470 + i * 140, 920, '#5a5550', 2)}${Rr(80, 545 + i * 140, 54, t, { c: blanco })}${Rr(1000, 545 + i * 140, 40, `0${i + 1}`, { a: 'end', c: taupe })}`).join('')}
    ${foot(1280, taupe)}`),
  frase: post(piedra, 'Frase · ser escuchado', `${amp(-120, 200, 760, 'blanco', 0.9)}
    ${lines(It, 540, 560, 76, ['“Toda solución', 'empieza por', 'escuchar.”'], 96, { a: 'middle' })}${V(540, 940, 110, 'Alcaraz &amp; Almada', { a: 'middle', c: taupe })}${foot()}`),
  sabias: post(marfil, '¿Sabías que? · recibo de sueldo', `${frame(50, 50, 980, 1250)}${icon('libro', 440, 150, 200)}${R(540, 450, 32, '¿SABÍAS QUE?', { a: 'middle', c: taupe })}
    ${lines(Rr, 540, 560, 56, ['Tenés derecho a recibir', 'una copia firmada de', 'tu recibo de sueldo', 'todos los meses.'], 72, { a: 'middle' })}
    ${It(540, 940, 38, 'Guardalo: es tu respaldo ante cualquier reclamo.', { a: 'middle', c: taupe })}${mono(420, 1030, 240)}`),
  divorcio: post(grafito, 'Preguntas frecuentes · divorcio', `${R(80, 170, 30, 'PREGUNTAS FRECUENTES', { c: arena })}${V(80, 320, 120, 'Divorcio', { c: blanco })}
    ${[['¿Hace falta que estemos de acuerdo?', 'No: puede pedirlo una sola de las partes.'], ['¿Hay que esperar un plazo?', 'No: se puede iniciar en cualquier momento.'], ['¿Qué pasa con los hijos?', 'Se acuerda un plan de parentalidad.']].map(([q, a], i) => `${Rr(80, 500 + i * 240, 46, q, { c: blanco })}${It(80, 565 + i * 240, 38, a, { c: taupe })}`).join('')}
    ${icon('balanza', 840, 1060, 160, 'taupe')}${foot(1280, taupe)}`),
  sucesion: post(marfil, 'Sucesiones paso a paso', `${marble(1080, 1350)}${R(80, 170, 30, 'SUCESIONES', { c: taupe })}${V(80, 320, 120, 'Paso a paso', {})}
    ${[['I', 'Reunir la documentación'], ['II', 'Iniciar el juicio sucesorio'], ['III', 'Declaratoria de herederos'], ['IV', 'Inscribir los bienes']].map(([n, t], i) => `<circle cx="140" cy="${510 + i * 175}" r="54" fill="none" stroke="${taupe}" stroke-width="3"/>${R(140, 524 + i * 175, 40, n, { a: 'middle', c: taupe })}${Rr(230, 526 + i * 175, 50, t)}`).join('')}
    ${foot()}`),
  consulta: post(taupe, 'Agendá tu consulta', `${amp(300, 120, 900, 'arena', 0.55)}${logo(340, 160, 400, 'blanco')}
    ${lines(Rr, 540, 820, 64, ['Agendá tu', 'primera consulta'], 80, { a: 'middle', c: blanco })}${pill(290, 1000, 500, 90, grafito)}${R(540, 1056, 28, 'ESCRIBINOS', { a: 'middle', c: blanco })}
    ${It(540, 1200, 36, 'Presencial o por videollamada', { a: 'middle', c: grafito })}`),
  dia: post(piedra, 'Día de la abogacía', `${frame(50, 50, 980, 1250, taupe)}${R(540, 260, 34, '29 DE AGOSTO', { a: 'middle', c: taupe })}${V(540, 470, 150, 'Feliz día', { a: 'middle' })}
    ${lines(Rr, 540, 620, 54, ['a quienes eligen', 'defender derechos', 'todos los días.'], 70, { a: 'middle' })}${mono(380, 900, 320)}`),
};

// ── Carruseles ──
const derecho = (n, t, txts, bg, tc, ic) => post(bg, `Derechos laborales · ${t}`, `${R(80, 170, 28, `DERECHO ${n} DE 3`, { c: taupe })}${V(80, 340, 110, t, { c: tc })}
  ${lines(Rr, 80, 500, 46, txts, 64, { c: tc })}${icon(ic, 760, 920, 240, tc === blanco ? 'taupe' : 'taupe')}${next(1280, taupe)}`);
const pasoD = (n, t, txts, bg, tc) => post(bg, `Divorcio · ${t}`, `${Rr(80, 330, 240, n, { c: taupe })}${R(80, 470, 40, t.toUpperCase(), { c: tc })}${rule(80, 510, 160, taupe)}
  ${lines(Rr, 80, 600, 46, txts, 64, { c: tc })}${amp(620, 860, 420, tc === blanco ? 'taupe' : 'arena', 0.6)}${next(1280, taupe)}`);
export const carousels = [
  {
    title: 'Derechos laborales', text: 'Tres derechos que todo trabajador tiene que conocer.', stats: [188, 14, 63, 120],
    slides: [
      post(grafito, 'Derechos laborales · portada', `${amp(380, 200, 760, 'taupe', 0.3)}${R(80, 180, 30, 'GUÍA RÁPIDA', { c: arena })}
        ${lines(V, 80, 640, 140, ['Derechos', 'laborales'], 150, { c: blanco })}${It(80, 900, 46, 'que tenés que conocer', { c: taupe })}${next(1280, arena)}`),
      derecho(1, 'Vacaciones', ['Entre 14 y 35 días corridos al año,', 'según tu antigüedad, pagados', 'antes de empezar a tomarlas.'], marfil, grafito, 'libro'),
      derecho(2, 'Aguinaldo', ['Medio sueldo extra, en dos cuotas:', 'en junio y en diciembre.'], piedra, grafito, 'columna'),
      derecho(3, 'Registración', ['Trabajar registrado te da obra social,', 'aportes jubilatorios y cobertura', 'ante accidentes.'], marfil, grafito, 'balanza'),
      post(taupe, 'Derechos laborales · cierre', `${mono(360, 220, 360, 'blanco')}${lines(Rr, 540, 700, 62, ['¿Tenés dudas', 'con tu situación?'], 80, { a: 'middle', c: blanco })}
        ${pill(290, 900, 500, 90, grafito)}${R(540, 956, 28, 'CONSULTANOS', { a: 'middle', c: blanco })}${foot(1280, grafito)}`),
    ],
  },
  {
    title: 'Divorcio en 4 pasos', text: 'Cómo es el proceso, explicado sin vueltas.', stats: [241, 19, 88, 152],
    slides: [
      post(marfil, 'Divorcio · portada', `${marble(1080, 1350)}${amp(520, 300, 640, 'arena', 0.8)}${R(80, 180, 30, 'PASO A PASO', { c: taupe })}
        ${lines(V, 80, 600, 150, ['Divorcio', 'en 4 pasos'], 160)}${next()}`),
      pasoD('I', 'Consulta', ['Conocemos tu situación y te', 'explicamos las opciones.'], marfil, grafito),
      pasoD('II', 'Propuesta', ['Armamos la propuesta reguladora:', 'bienes, vivienda e hijos.'], grafito, blanco),
      pasoD('III', 'Presentación', ['Iniciamos el trámite ante el', 'juzgado de familia.'], marfil, grafito),
      post(grafito, 'Divorcio · sentencia', `${Rr(80, 330, 240, 'IV', { c: taupe })}${R(80, 470, 40, 'SENTENCIA', { c: blanco })}${rule(80, 510, 160, taupe)}
        ${lines(Rr, 80, 600, 46, ['El juzgado dicta el divorcio y', 'te acompañamos en lo que sigue.'], 64, { c: blanco })}${logo(700, 880, 280, 'blanco')}`),
    ],
  },
];

// ── Historias nuevas (9:16) ──
export const stories = [
  story(marfil, 'Presentación', `${marble(1080, 1920)}${amp(380, 900, 900, 'arena', 0.7)}${logo(250, 260, 580)}
    ${It(540, 1100, 52, 'Abogadas y procuradoras', { a: 'middle', c: taupe })}${rule(440, 1160, 200)}${Rr(540, 1250, 40, 'Familia · Laboral · Sucesiones', { a: 'middle' })}`),
  story(grafito, 'Encuesta', `${R(540, 420, 34, 'ENCUESTA', { a: 'middle', c: taupe })}${lines(V, 540, 640, 130, ['¿Sabés cuántos días', 'de vacaciones te', 'corresponden?'], 140, { a: 'middle', c: blanco })}
    ${pill(160, 1160, 760, 120, blanco)}${R(540, 1236, 38, 'SÍ, LOS SÉ', { a: 'middle' })}${pill(160, 1320, 760, 120, taupe)}${R(540, 1396, 38, 'NI IDEA', { a: 'middle', c: blanco })}
    ${mono(390, 1620, 300, 'blanco')}`),
  story(taupe, 'Turnos', `${amp(140, 260, 800, 'arena', 0.7)}${lines(Rr, 540, 1180, 96, ['Turnos', 'disponibles'], 110, { a: 'middle', c: blanco })}
    ${It(540, 1420, 46, 'Presencial o por videollamada', { a: 'middle', c: grafito })}${pill(240, 1560, 600, 110, grafito)}${R(540, 1630, 32, 'RESERVÁ TU CONSULTA', { a: 'middle', c: blanco })}`),
];

// ── Aplicaciones ──
// Set de papelería: las piezas planas originales sobre mármol, con sombra suave.
const sh = (x, y, w, h, r = 0) => `<rect x="${x + 14}" y="${y + 22}" width="${w}" height="${h}" fill="#000" opacity=".12" filter="url(#bl)"${r ? ` transform="rotate(${r} ${x + w / 2} ${y + h / 2})"` : ''}/>`;
const lay = (n, x, y, w, h, r = 0) => `${sh(x, y, w, h, r)}<image href="${W}/${n}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"${r ? ` transform="rotate(${r} ${x + w / 2} ${y + h / 2})"` : ''}/>`;
export const papeleria = piece(1600, 1100, piedra, 'Set de papelería', '16/11', `<defs><filter id="bl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter></defs>${marble(1600, 1100, '#d9d2c7')}
  ${lay('carpeta.jpg', 120, 120, 566, 800, -4)}${lay('anotador.jpg', 620, 170, 541, 700, 3)}${lay('sobre.jpg', 1120, 260, 380, 626, -2)}
  ${lay('tarjeta-1.jpg', 575, 790, 450, 250, 4)}`); // una sola tarjeta (frente)
export const placa = piece(1200, 1000, '#cfc9c0', 'Placa de acceso', '6/5', `<defs><linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cbb48a"/><stop offset=".5" stop-color="#e8d8b4"/><stop offset="1" stop-color="#b99f72"/></linearGradient><filter id="bl2"><feGaussianBlur stdDeviation="16"/></filter></defs>
  ${marble(1200, 1000, '#bdb6ac')}<rect x="290" y="190" width="640" height="640" rx="10" fill="#000" opacity=".22" filter="url(#bl2)"/><rect x="270" y="160" width="640" height="640" rx="10" fill="url(#br)"/>
  <rect x="300" y="190" width="580" height="580" rx="4" fill="none" stroke="#9c845a" stroke-width="3"/>${[[310, 200], [850, 200], [310, 740], [850, 740]].map(([x, y]) => `<circle cx="${x + 10}" cy="${y + 10}" r="9" fill="#a88f63"/>`).join('')}
  ${logo(370, 230, 440, 'grafito')}`);
export const mail = piece(1400, 900, marfil, 'Firma de mail', '14/9', `<rect x="80" y="80" width="1240" height="740" rx="18" fill="${blanco}" stroke="${arena}" stroke-width="2"/>
  <rect x="80" y="80" width="1240" height="70" rx="18" fill="${piedra}"/><circle cx="130" cy="115" r="10" fill="${arena}"/><circle cx="165" cy="115" r="10" fill="${arena}"/><circle cx="200" cy="115" r="10" fill="${arena}"/>
  ${Rr(160, 250, 34, 'Hola, ¿cómo estás?', {})}${[300, 350, 400].map((y, i) => `<rect x="160" y="${y}" width="${[920, 780, 520][i]}" height="16" rx="8" fill="${piedra}"/>`).join('')}
  ${rule(160, 500, 1080, arena, 2)}${mono(160, 550, 260)}${R(470, 600, 28, 'ESTUDIO JURÍDICO', { c: taupe })}${V(470, 690, 70, 'Alcaraz &amp; Almada', {})}${It(470, 750, 28, 'Abogadas &amp; procuradoras', { c: taupe })}`);

// ── Mockups de papelería: cada pieza en uso, para que se entienda qué es y para qué sirve ──
// (ids de filtros y degradés únicos por pieza: el SVG va inline en la página)
const mk = (id) => `<defs><filter id="sh${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter>
  <linearGradient id="gl${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>
  <linearGradient id="sp${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>`;
const drop = (id, x, y, w, h) => `<rect x="${x + 18}" y="${y + 28}" width="${w}" height="${h}" fill="#000" opacity=".18" filter="url(#sh${id})"/><rect x="${x + 2}" y="${y + 4}" width="${w}" height="${h}" fill="#000" opacity=".07"/>`;
const sheet = (id, n, x, y, w, h) => `${drop(id, x, y, w, h)}<image href="${W}/${n}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gl${id})"/>`;
const rot = (a, cx, cy, body) => `<g transform="rotate(${a} ${cx} ${cy})">${body}</g>`;
const pen = (x, y, a) => rot(a, x + 280, y + 13, `<rect x="${x + 10}" y="${y + 22}" width="560" height="26" rx="13" fill="#000" opacity=".16" filter="url(#shP)"/>
  <rect x="${x}" y="${y}" width="470" height="26" rx="13" fill="${grafito}"/><rect x="${x + 470}" y="${y + 2}" width="70" height="22" rx="4" fill="#c9b48c"/><path d="M${x + 540} ${y + 3}L${x + 590} ${y + 13}L${x + 540} ${y + 23}Z" fill="#b9b3aa"/>
  <rect x="${x + 40}" y="${y - 8}" width="150" height="10" rx="5" fill="#c9b48c"/><rect x="${x}" y="${y + 3}" width="470" height="6" rx="3" fill="#fff" opacity=".12"/>`);
const penDefs = `<defs><filter id="shP" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="10"/></filter></defs>`;

// Carpeta: tapa con lomo y canto (espesor), hojas membretadas asomando. Hoja y sobre: los originales solos, apenas girados y con sombra.
export const mkCarpeta = piece(1200, 1500, piedra, 'Carpeta · para entregar escritos y documentación al cliente', '4/5', `${mk('C')}${marble(1200, 1500, '#ddd6cb')}
  <g transform="translate(90 112) scale(.86)">${rot(-4, 600, 750, `${drop('C', 236, 254, 740, 1046)}<rect x="236" y="254" width="740" height="1046" fill="#ddd7cd"/><rect x="226" y="246" width="740" height="1046" fill="#e8e3da"/>
    ${sheet('C', 'anotador.jpg', 300, 178, 700, 906)}
    <rect x="${200 + 8}" y="${232 + 10}" width="740" height="1046" fill="#000" opacity=".1" filter="url(#shC)"/>
    ${sheet('C', 'carpeta.jpg', 200, 232, 740, 1046)}<rect x="200" y="232" width="40" height="1046" fill="url(#spC)"/><path d="M240 232v1046" stroke="#000" stroke-opacity=".06" stroke-width="2"/>`)}</g>`);

export const mkHoja = piece(1200, 1500, piedra, 'Hoja membretada · escritos, notas y presupuestos', '4/5', `${mk('H')}${marble(1200, 1500, '#ddd6cb')}
  ${rot(-2, 600, 750, sheet('H', 'anotador.jpg', 250, 297, 700, 906))}`);

export const mkSobre = piece(1200, 1500, piedra, 'Sobre · envío de cartas y documentación', '4/5', `${mk('S')}${marble(1200, 1500, '#ddd6cb')}
  ${rot(2, 600, 750, sheet('S', 'sobre.jpg', 330, 260, 540, 890))}`);

// Solo para la previsualización de la tarjeta de proyecto (previews.js)
export const mkTarjeta = piece(1200, 1500, piedra, 'Tarjeta personal · frente', '4/5', `${mk('T')}${marble(1200, 1500, '#ddd6cb')}
  ${rot(-4, 600, 750, sheet('T', 'tarjeta-1.jpg', 110, 478, 980, 544))}`);
