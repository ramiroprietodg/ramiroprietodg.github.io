// Caso de estudio modular (proyectos con p.showcase, hoy: Pasitos → src/data/pasitos.js).
// Cabecera (logo + texto + collage) y bloques interactivos: identidad (bento), feed con scroll horizontal,
// carruseles con interfaz de Instagram, historias en un iPhone, reels con selector, papelería y aplicaciones
// (afiches en pared, carpeta que se despliega, taza, tarjeta que gira, stickers que se pegan en un cuaderno).
// Estilos: bloque "Caso de estudio" en replica.css.
// Cada pieza: { src, alt, ratio, bg? } (imagen) o { type: 'video', src, alt } (video).
// Visor: solo se abren las piezas con data-zoom y recorre únicamente las de su grupo ([data-zoom-group] o la sección).
import { esc, list, bigTitle } from './ui.js';
import { reduced, appear } from './motion.js';
import { cine, mountCine } from './showcase-cine.js';
import { griffeScene, mountGriffe } from './griffe-scene.js';
import { bloque, iconos, mountIconos } from './plinth-formas.js';
import { gafete, mountGafete } from './gafete.js';

const hover = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
const slice = (s) => s.replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"');

// Pieza: imagen, video o arte SVG de demo. fit 'cover' llena el recuadro; 'meet' la muestra entera.
const M = (m, fit = 'cover') => {
  if (!m) return '<div class="media media--empty"></div>';
  const st = fit === 'meet' ? ' style="object-fit:contain"' : '';
  // Videos: sin src hasta que se reproducen (data-src); mientras tanto muestran un fotograma (ver grab()).
  if (m.src && m.type === 'video') return `<video class="media"${st} data-src="${esc(m.src)}"${m.poster ? ` data-poster="${esc(m.poster)}"` : ''} muted loop playsinline preload="none" aria-label="${esc(m.alt || '')}"></video>`;
  if (m.src) return `<img class="media"${st} src="${esc(m.src)}" alt="${esc(m.alt || '')}" loading="lazy" decoding="async" draggable="false">`;
  return `<div class="media media--svg" role="img" aria-label="${esc(m.alt || '')}">${fit === 'cover' ? slice(m.svg) : m.svg}</div>`;
};
const zoomAttrs = (m) => `data-zoom="${esc(m.alt || '')}" data-ar="${esc(m.ratio || '4/3')}"`;
// Recuadro de grilla: --c columnas × --r filas (escritorio) · --m columnas en mobile (de 2).
const tile = (m, { c = 4, r = 4, mob = 2, cls = '', fit = 'cover', zoom = true } = {}) =>
  `<figure class="cs-t ${cls}" style="--c:${c};--rw:${r};--m:${mob};--ar:${esc(m.ratio || '4/3')}${m.bg ? `;background:${esc(m.bg)}` : ''}" data-rise="mask" ${zoom ? zoomAttrs(m) : ''}>
    <div class="cs-m">${M(m, fit)}</div>${m.alt ? `<figcaption class="cs-cap">${esc(m.alt)}</figcaption>` : ''}</figure>`;

// Piezas de los bloques propios (showcase.blocks[].items): imagen común o una de estas variantes
//  variants: [piezas] → versiones con botones (se inclinan con el mouse) · flip: [frente, dorso] → credencial colgando
//  screens/over: foto con pantallas animadas montadas en perspectiva (quad = 4 esquinas en % de la foto) o piezas encima
//  reel: pieza 9:16 animada con la interfaz de un reel
// Tarjeta que se da vuelta al tocarla (turn: [frente, dorso]): se ve un solo lado, centrada sobre el fondo de la card.
const turnCard = (m) => `<div class="cs-t tc"${m.hover ? ' data-hov' : ''} style="--c:${m.c || 12};--rw:${m.r || 6};--m:${m.cm || 2}${m.bg ? `;background:${esc(m.bg)}` : ''}" data-rise="mask">
    <button type="button" class="tc__card" style="--ar:${esc(m.turn[0].ratio || '16/9')}" aria-label="Dar vuelta: ${esc(m.alt || 'tarjeta')}" aria-pressed="false"><span class="tc__f">${M(m.turn[0], 'cover')}</span><span class="tc__f tc__f--b">${M(m.turn[1], 'cover')}</span></button>
    <p class="cs-board__hint">${m.hover && hover() ? 'Pasá el mouse o tocala' : 'Tocala'} para darla vuelta</p></div>`;
// Mosaico de recursos de la marca ({ mosaic: [[fondo, recurso, recurso chico encima]…] }), todo quieto
const mosaicCard = (m) => `<div class="cs-t mz${m.full ? ' mz--full' : ''}" style="--c:${m.c || 12};--rw:${m.r || 6};--m:2" data-rise="mask" role="img" aria-label="${esc(m.alt || '')}">${list(m.mosaic, ([bg, a, b]) => `<i style="background:${esc(bg)}"><img src="${esc(a)}" alt="" draggable="false">${b ? `<img class="is-in" src="${esc(b)}" alt="" draggable="false">` : ''}</i>`)}</div>`;
const blockItem = (m) => {
  if (m.mosaic) return mosaicCard(m);
  if (m.turn) return turnCard(m);
  const st = `--c:${m.c || 6};--rw:${m.r || 5};--m:${m.cm || 2};--ar:${esc(m.ratio || '4/3')}${m.bg ? `;background:${esc(m.bg)}` : ''}`;
  if (m.variants) return `<div class="cs-t cs-logos xv" style="${st}" data-rise="mask" data-logos data-tilt>
    <div class="cs-logos__stage">${list(m.variants, (v, i) => `<div class="cs-logos__v ${i ? '' : 'is-on'}"${v.bg ? ` style="background:${esc(v.bg)}"` : ''}><div class="xv__in">${M(v, 'meet')}</div></div>`)}</div>
    <div class="cs-logos__ui" role="group" aria-label="${esc(m.alt || 'Versiones')}">${list(m.variants, (v, i) => `<button type="button" class="cs-chip ${i ? '' : 'is-on'}" data-v="${i}" aria-pressed="${!i}">${esc(v.label || v.alt)}</button>`)}</div>
    ${m.hint ? `<p class="cs-board__hint xv__hint">${esc(m.hint)}</p>` : ''}</div>`;
  // Cuadro que alterna piezas a corte, como un GIF (frames: [piezas], ms)
  if (m.frames) return `<div class="cs-t fr" style="${st}" data-rise="mask" data-frames="${m.ms || 900}" role="img" aria-label="${esc(m.alt || '')}">${list(m.frames, (f, i) => `<div class="fr__f${i ? '' : ' is-on'}">${M(f).replace('loading="lazy"', '')}</div>`)}</div>`;
  if (m.gafete) return `<div class="cs-t gf" style="${st}" data-rise="mask" data-gf>${gafete(m.gafete.map((x) => M(x, 'meet')), m)}</div>`;
  if (m.flip) return `<div class="cs-t xb" style="${st}" data-rise="mask">
    <div class="xb__swing"><i class="xb__strap" aria-hidden="true"${m.strap ? ` style="${esc(m.strap)}"` : ''}></i>
      <button type="button" class="xb__card" aria-label="Dar vuelta: ${esc(m.alt || '')}"><span class="xb__f">${M(m.flip[0], 'meet')}</span><span class="xb__f xb__f--b">${M(m.flip[1], 'meet')}</span></button></div>
    <p class="cs-board__hint">${hover() ? 'Pasá el mouse o tocala' : 'Tocala'} para darla vuelta</p></div>`;
  // Dos fotos en un cuadro (swap: [a, b]): cambia al pasar el mouse, o al tocarla en celular
  if (m.swap) return `<figure class="cs-t sw" style="${st}" data-rise="mask" data-swap>${list(m.swap, (f) => M(f))}${m.alt ? `<figcaption class="cs-cap">${esc(m.alt)}</figcaption>` : ''}</figure>`;
  if (m.screens || m.over) return `<figure class="cs-t xo" style="${st}" data-rise="mask" data-xo="${esc(m.ratio)}" data-pos="${parseFloat(m.pos ?? 50) / 100}">
    <img class="media" src="${esc(m.src)}" alt="${esc(m.alt || '')}" loading="lazy" decoding="async" draggable="false" style="object-position:${parseFloat(m.pos ?? 50)}% 50%">
    <div class="xo__l">${list(m.screens || [], (s) => `<div class="xo__s${s.led ? ' is-led' : ''}${s.luz ? ' is-luz' : ''}${s.tela ? ' is-tela' : ''}${s.marco ? ' is-marco' : ''}" data-quad="${s.quad.join(',')}" style="width:${s.w}px;height:${s.h}px">${s.svg}</div>`)}${list(m.over || [], (o) => `<div class="xo__o${o.sway ? ' is-sway' : ''}" style="left:${o.x}%;top:${o.y}%;width:${o.w}%;--d:${o.d || 0}s">${o.svg}</div>`)}</div>
    ${m.alt ? `<figcaption class="cs-cap">${esc(m.alt)}</figcaption>` : ''}</figure>`;
  if (m.reel) return `<figure class="cs-t xr" style="${st}" data-rise="mask">${reelIn(m)}</figure>`;
  return tile(m, { c: m.c || 6, r: m.r || 5, mob: m.cm || 2, fit: m.fit || 'cover' });
};
const reelIn = (m) => `<div class="cs-m">${M(m)}</div>
    <span class="xr__k" aria-hidden="true">${svg('<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9v6l5-3z" fill="currentColor"/>')} Reels</span>
    <span class="xr__ui" aria-hidden="true">${I.heart}${I.comment}${I.send}</span>
    <figcaption class="xr__cap"><b>${esc(m.user || 'plinthfilmfest')}</b> ${esc(m.alt || '')}</figcaption>`;

// Cuerpo de un bloque propio: pared de afiches (wall), pegatina callejera (paste) y grilla (items).
const blockBody = (b) => `${b.wall?.length ? `<div class="wall wall--fit" style="grid-template-columns:${b.wall.map((m) => `minmax(0, ${m.fr || 1}fr)`).join(' ')}${b.bg ? `;background-color:${esc(b.bg)}` : ''}">${list(b.wall, (m, i) => `<figure class="wall__p" style="--i:${i};aspect-ratio:${esc(m.ratio || '3/4')}" ${zoomAttrs(m)} data-rise><div class="cs-m">${M(m)}</div><i class="wall__tape" aria-hidden="true"></i></figure>`)}</div>` : ''}
  ${b.paste?.length ? `<div class="paste" data-zoom-group>${list(b.paste, (m, i) => `<figure class="paste__p${m.tall ? ' is-tall' : ''}${m.peel ? ' is-peel' : ''}" style="--i:${i};--r0:${[-1.2, 0.8, -0.4, 1.4, -1.8, 0.6, -0.9, 1.1][i % 8]}deg" ${m.dup ? '' : zoomAttrs(m)}${m.pan ? ' data-pan' : ''} data-rise><div class="cs-m">${M(m)}</div></figure>`)}</div>` : ''}
  ${b.muro ? `<div class="muro" style="--cielo:url('${esc(b.muro.cielo)}');--pasto:url('${esc(b.muro.pasto)}')" data-zoom-group data-rise="mask"><div class="muro__w">${list(b.muro.afiches, (m, i) => `<figure class="muro__p" style="--r0:${[-0.5, 0.35, -0.25, 0.5][i % 4]}deg;--ar:${esc(m.ratio)};--fr:${m.ratio.split('/').reduce((a, c) => a / c)}" ${zoomAttrs(m)}><div class="cs-m">${M(m)}</div></figure>`)}</div></div>` : ''}
  ${b.items?.length ? `<div class="cs-grid">${list(b.items, blockItem)}</div>` : ''}`;

const head = (n, title, text) => `
<header class="cs-h">
  <span class="cs-h__n" data-rise>${n}</span>
  ${bigTitle([title], { tag: 'h2', cls: 'big--section big--left cs-h__t' })}
  ${text ? `<p class="cs-h__p" data-rise>${esc(text)}</p>` : ''}
</header>`;

const dark = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 140; };
const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}>${d}</svg>`;
const play = svg('<path class="i-play" d="M8 5v14l11-7z"/><path class="i-pause" d="M7 5h4v14H7zM13 5h4v14h-4z"/>');
const sound = svg('<path d="M4 9v6h4l5 4V5L8 9z"/><path class="i-on" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="i-off" d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>');
const swap = svg('<path d="M7 7h11l-3-3M17 17H6l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>');
// Íconos de Instagram (trazo)
const ig = (d) => svg(d, 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"');
const I = {
  heart: ig('<path d="M12 20s-7.5-4.6-9.2-9.3C1.7 7.5 3.8 4.5 7 4.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.2 0 5.3 3 4.2 6.2C19.5 15.4 12 20 12 20z"/>'),
  comment: ig('<path d="M20.5 12a8.5 8.5 0 1 1-3.6-6.95A8.5 8.5 0 0 1 20.5 12zM20.5 20.5l-2.3-4.6"/>'),
  repost: ig('<path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>'),
  send: ig('<path d="M21.5 3L10 14M21.5 3l-7 18-4.5-7-7-4.5z"/>'),
  save: ig('<path d="M19 21l-7-5-7 5V3.5h14z"/>'),
  more: svg('<circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/>', 'fill="currentColor"'),
  prev: svg('<path d="M14.5 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
  next: svg('<path d="M9.5 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
};
// Barra de estado del iPhone
const status = `<div class="iph__st" aria-hidden="true"><b>9:41</b><span>${svg('<path d="M2 18h3v-4H2zM7 18h3v-7H7zM12 18h3V8h-3zM17 18h3V5h-3z"/>', 'fill="currentColor"')}${svg('<path d="M12 18.5l2.2-2.6a3.2 3.2 0 0 0-4.4 0zM6.6 12.8l1.7 2a5.7 5.7 0 0 1 7.4 0l1.7-2a8.3 8.3 0 0 0-10.8 0zM3.3 9l1.7 2a10.7 10.7 0 0 1 14 0l1.7-2a13.3 13.3 0 0 0-17.4 0z"/>', 'fill="currentColor"')}<i class="iph__bat"></i></span></div>`;

// Identidad como escena (branding.board, hoy solo Pasitos): la hoja arranca en blanco con el logo; la O se despega y a los saltos va
// llenando las cards (paleta, formas, tipografía) hasta ocupar la suya. Movimiento en `board`, expresiones en `mood`.
function identityBoard(p, B) {
  const D = B.board, m = (f) => `--mask:url('${esc(`${D.dir}/${f}`)}')`;
  // Caras del isotipo, en las coordenadas del dibujo (705 × 1069).
  const face = `<svg class="idn__f" viewBox="0 0 705 1069" fill="none" stroke="currentColor" stroke-width="44" stroke-linecap="round" stroke-linejoin="round">
        <g class="e-eyes"><g class="e-dot" fill="currentColor" stroke="none"><circle cx="268.5" cy="586" r="18.5"/><circle cx="438" cy="591" r="18.5"/></g></g>
        <g class="e-wink" stroke-width="26"><circle cx="268.5" cy="586" r="18.5" fill="currentColor" stroke="none"/><path d="M412 594q26-26 52 0"/></g>
        <g class="e-happy" stroke-width="26"><path d="M240 598q28-36 56 0M410 602q28-36 56 0"/></g>
        <g class="e-shut" stroke-width="24"><path d="M242 586q26 20 52 0M412 590q26 20 52 0"/></g>
        <g class="e-spin" stroke-width="12"><path d="M268 588c5-7 15-1 12 8-4 12-23 11-28-3-6-18 12-33 30-27 22 7 28 35 12 52"/><path d="M438 592c5-7 15-1 12 8-4 12-23 11-28-3-6-18 12-33 30-27 22 7 28 35 12 52"/></g>
        <path class="m-smile" d="M264 683c0 60 32 92 82 92s86-34 86-90"/>
        <path class="m-open" d="M262 684h170c0 66-34 106-85 106s-85-40-85-106z" fill="currentColor" stroke-width="36"/>
        <path class="m-wave" d="M258 724q22-34 44 0t44 0 44 0 44 0" stroke-width="32"/>
        <ellipse class="m-yawn" cx="347" cy="728" rx="40" ry="52" fill="currentColor" stroke="none"/>
      </svg>`;
  return `<div class="idn" data-idn><div class="idn__st"><div class="idn__g">
      <div class="idn__c is-logo" role="group" aria-label="Versiones del logo de ${esc(p.title)}">
        <span class="idn__k">Logotipo</span>
        <div class="idn__v">
          <div class="idn__dots" role="group" aria-label="Fondo">${list([{ name: 'Blanco', value: '' }, ...p.palette], (c, i) => `<button type="button" class="${i ? '' : 'is-on'}" data-c="${esc(c.value)}" data-n="${esc(c.name)}" style="--col:${esc(c.value || '#fff')}" aria-pressed="${!i}" aria-label="Fondo ${esc(c.name.toLowerCase())}"></button>`)}</div>
          <p class="idn__h" aria-hidden="true"><span>Elegí</span><svg viewBox="0 0 40 34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7C11 2 24 5 22 13c-2 7-11 4-8-2C17 5 31 11 35 30"/><path d="M28 25 35 30 38.5 22"/></svg></p>
          <div class="idn__faces" role="group" aria-label="Carita"><button type="button" class="is-on" aria-pressed="true" aria-label="Con carita"><i style="${m('pasitos-isotipo-azul.png')}"></i></button><button type="button" aria-pressed="false" aria-label="Sin carita"><i style="${m('iso-cuerpo.png')}"></i></button></div>
        </div>
      </div>
      <div class="idn__c is-pal" role="group" aria-label="Paleta: tocá un color para copiarlo y ver el logo encima"><span class="idn__k">Paleta</span>${list(p.palette, (c, i) =>
        `<button type="button" class="idn__p" data-hex="${esc(c.value)}" style="--d:${Math.abs(i - (p.palette.length - 1) / 2)};--col:${esc(c.value)}" aria-label="${esc(c.name)} ${esc(c.value)}"><span>${esc(c.name)}</span><b>${esc(c.value)}</b></button>`)}</div>
      <div class="idn__c is-shapes" role="img" aria-label="Formas de la marca">${list(D.shapes, ([f, k], i) => `<i style="${m(f)};--col:var(--k-${esc(k)});--i:${i}"></i>`)}<span class="idn__k">Recursos gráficos</span></div>
      <div class="idn__c is-type">${list(D.type, (t) => `<div><p class="idn__aa" aria-hidden="true">${t.masks ? list(t.masks, (f) => `<i style="${m(f)}"></i>`) : 'Aa'}</p><span>${esc(t.name)}</span><b>${esc(t.role)}</b></div>`)}<span class="idn__k">Tipografía</span></div>
      <button type="button" class="idn__c is-iso" aria-label="Isotipo de ${esc(p.title)}: tocalo y mirá qué cara pone"><span class="idn__k">Isotipo</span><span class="idn__n">Tocame</span></button>
      <div class="idn__logo" aria-hidden="true"><i style="${m('logo-letras.png')}"></i><i class="is-o" style="${m('logo-o.png')}"></i><i class="is-alt" style="${m('logotipo-azul.png')}"></i></div>
      <div class="idn__o" aria-hidden="true"><u></u><div><span class="idn__in"><i class="is-borde" style="${m('iso-borde.png')}"></i><i style="${m('iso-cuerpo.png')}"></i><i class="is-rulo" style="${m('iso-rulo.png')}"></i>${face}</span></div></div>
    </div></div></div>`;
}

export function showcase(p, more) {
  const S = p.showcase, d = [].concat(p.description || []);
  const B = S.branding || {}, P = S.print || {}, K = S.colors || {};
  const pal = p.palette || [], year = S.year ?? p.year;
  const handle = S.handle || p.title.toLowerCase();
  const avatar = `<span class="ig__av">${M(B.symbol || S.intro.logo, 'meet')}</span>`;
  const vars = Object.entries(K).map(([k, v]) => `--k-${k}:${v}`)
    .concat(S.font ? [`--k-tf:'${S.font.family}'`, `--k-tw:${S.font.weight ?? 700}`] : []).join(';');
  // Numeración de secciones: correlativa según las que tenga cada proyecto (Pasitos: 01 a 06).
  let sn = 0; const num = () => String(++sn).padStart(2, '0');
  const intro = S.intro.collage ? `
  <div class="cs-col" data-rise>
    <figure class="cs-col__a"><div class="cs-m">${M(S.intro.collage[0])}</div></figure>
    <figure class="cs-col__b"><div class="cs-m">${M(S.intro.collage[1])}</div></figure>
    ${S.intro.collage[2] ? `<img class="cs-col__s" src="${esc(S.intro.collage[2].src)}" alt="" draggable="false">` : ''}
    ${S.intro.tagline ? `<p class="cs-intro__sticker">${esc(S.intro.tagline)}</p>` : ''}
  </div>` : `
  <figure class="cs-intro__img" data-rise="mask">
    <div class="cs-m">${M(S.intro.image)}</div>
    ${S.intro.tagline ? `<figcaption class="cs-intro__sticker">${esc(S.intro.tagline)}</figcaption>` : ''}
  </figure>`;
  const [r0, ...rs] = S.reels || [];
  const card = P.card;
  // Hero (p.showcase.hero): primera vista azul con papel y aros de crayón celestes de fondo (se dibujan al entrar),
  // imagotipo blanco con rebote; al scrollear el azul se achica a card y los trazos se abren. Debajo, la ficha
  // sobre el fondo común, con formas de la marca en los costados.
  const H = S.hero;
  const heroHtml = H ? (() => {
    // [cx, cy, rx, ry, giro, capa]: aros a mano que se encadenan arriba y abajo y dejan libre el centro para el logo.
    // capa 0/1: al scrollear se abren a distinta velocidad.
    const strokes = (cls, vb, w, loops) => `<svg class="cs-hero__strokes ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      ${list([0, 1], (c) => `<g${LITE() ? '' : ' filter="url(#csCrayon)"'}><g class="cs-hero__g" style="--s:${c ? 0.2 : 0.09}" fill="none" stroke="currentColor" stroke-linecap="round">
        ${list(loops.map((l, i) => [l, i]).filter(([l]) => l[5] === c), ([[x, y, rx, ry, r], i]) =>
          `<path pathLength="1" style="--i:${i};--d:${(1.3 + ((i * 37) % 7) / 10).toFixed(1)}s" stroke-width="${w}" d="${loopPath(x, y, rx, ry, r, i + 1)}"/>`)}
      </g></g>`)}
    </svg>`;
    const crayon = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="csCrayon" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="4" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="1.5" xChannelSelector="R" yChannelSelector="G" result="d"/>
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" result="g"/>
        <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1 1.55" result="m"/>
        <feComposite in="d" in2="m" operator="in"/>
      </filter></svg>`;
    const wide = strokes('is-wide', '0 0 1440 900', 38, [
      [-40, 120, 230, 165, -8, 0], [370, 30, 240, 150, 6, 1], [790, 55, 235, 150, -4, 0], [1210, 95, 250, 175, 10, 1], [1560, 300, 190, 170, 0, 0],
      [50, 870, 240, 165, 6, 1], [470, 905, 250, 160, -6, 0], [890, 860, 240, 165, 8, 1], [1310, 895, 245, 170, -10, 0],
      [-70, 520, 160, 150, 0, 1], [1505, 640, 150, 140, 0, 1],
    ]);
    const tall = strokes('is-tall', '0 0 400 860', 26, [
      [-30, 60, 150, 100, -8, 0], [240, 30, 150, 95, 6, 1], [470, 110, 130, 110, 0, 0],
      [-20, 810, 150, 110, 6, 1], [250, 840, 150, 100, -6, 0], [480, 760, 140, 115, 10, 1],
      [-70, 440, 100, 120, 0, 1], [470, 470, 100, 120, 0, 0],
    ]);
    // Formas en los bordes del panel (en lugar de los trazos, p. ej. Plinth): entran con rebote y al scrollear se abren.
    const edges = (H.edges || []).map((s, i) => `<img class="cs-hero__e${s.mobile ? ' is-m' : ''}" src="${esc(s.src)}" alt="" draggable="false" style="--x:${s.x};--y:${s.y};--w:${s.w};--r:${s.rot}deg;--xm:${s.xm || s.x};--ym:${s.ym || s.y};--wm:${s.wm || s.w};--i:${i}">`).join('');
    const panel = H.paper ? `<div class="cs-hero__panel" style="--paper:url('${esc(H.paper)}')">${LITE() ? '' : crayon}${wide}${tall}${LITE() ? '<i class="cs-hero__grain"></i>' : ''}</div>`
      : `<div class="cs-hero__panel is-flat" style="--hb:${esc(H.bg || 'var(--ink)')}">${H.blocks ? `<div class="cs-hero__blocks">${H.blocks.map((g, k) => `<div>${g.map((n, i) => bloque(n, 'cs-hero__b', `--i:${k * 3 + i}`)).join('')}</div>`).join('')}</div>` : `<div class="cs-hero__edges">${edges}</div>`}</div>`;
    const L = { sector: 'Rubro', duration: 'Duración', solution: 'Solución', ...H.labels };
    const lw = [H.logoWidth && `--lw:${H.logoWidth}`, H.logoWidthMobile && `--lwm:${H.logoWidthMobile}`].filter(Boolean).join(';');
    const f = (H.shapes || []).map((s, i) => `<img class="cs-hero__f${s.right ? ' is-r' : ''}${s.mobile ? ' is-m' : ''}" src="${esc(s.src)}" alt="" draggable="false" style="--x:${s.x};--y:${s.y};--w:${s.w};--r:${s.rot}deg;--s:${s.speed};--i:${i}">`).join('');
    // Recursos en los blancos de la ficha (H.icons): uno por margen (side) y una fila debajo del año (row). Flotan suave.
    const ico = (s, i, c = '') => `<i class="fi${c}" style="--i:${i}${s.y ? `;--y:${s.y}` : ''}"><img src="${esc(s.src)}" alt="" draggable="false"></i>`;
    const side = H.icons?.side || [], row = H.icons?.row || [];
    return `
<section class="cs-hero is-wait${H.entrance === 'soft' ? ' is-soft' : ''}${H.light ? ' is-light' : ''}" data-hero>
  <div class="cs-hero__stage">
    <div class="cs-hero__top">
      ${panel}
      <h1 class="cs-hero__logo"${lw ? ` style="${lw}"` : ''}><span class="sr">${esc(p.title)}</span><img src="${esc(H.logo)}" alt="" draggable="false"></h1>
    </div>
  </div>
  <div class="cs-hero__body">
    <div class="cs-hero__deco" aria-hidden="true" data-hin>${f}${side.map((s, i) => ico(s, i, s.right ? ' is-r' : '')).join('')}</div>
    <div class="cs-hero__info">
      <div class="cs-hero__row" data-hin>
        <div><p class="cs-hero__k">${esc(L.sector)}</p><p class="cs-hero__sector">${esc(H.sector)}</p></div>
        <p class="cs-hero__about">${esc(H.about)}</p>
      </div>
      <div class="cs-hero__row" data-hin>
        <div><p class="cs-hero__k">${esc(L.duration)}</p><p class="cs-hero__years">${esc(H.years || '')}</p><p class="cs-hero__v">${esc(H.duration)}</p></div>
        <div><p class="cs-hero__k">${esc(L.solution)}</p><p class="cs-hero__v">${esc(H.solution)}</p></div>
      </div>
      <ul class="cs-hero__tags" role="list" data-hin>${list(H.tags || [], (t, i) => `<li style="--i:${i}">${esc(t)}</li>`)}</ul>
      ${row.length || H.shapesRow ? `<div class="cs-hero__icons" aria-hidden="true" data-hin>${row.map((s, i) => ico(s, i)).join('')}${[...side, ...(H.shapesRow ? H.shapes : [])].map((s, i) => ico(s, row.length + i, ' is-mob')).join('')}</div>` : ''}
    </div>
  </div>
</section>`;
  })() : '';
  // Carruseles e historias (también los usa la página de cine de Plinth: replica/js/showcase-cine.js)
  // Con un solo carrusel, al costado van sus láminas (is-solo) en vez de la lista de portadas.
  const solo = S.carousels?.length === 1;
  const carsHtml = S.carousels?.length ? `
    <div class="cs-cars${solo ? ' is-solo' : ''}" data-car>
      <article class="ig" data-rise>
        <header class="ig__hd">${avatar}<div><b>${esc(handle)}</b>${S.place ? `<span>${esc(S.place)}</span>` : ''}</div><i class="ig__more">${I.more}</i></header>
        <div class="car__frame">
          <div class="car__track" tabindex="0" aria-label="Carrusel" data-zoom-group></div>
          <span class="car__n" aria-live="polite">1/1</span>
          <button type="button" class="car__b car__b--p" data-dir="-1" aria-label="Slide anterior">${I.prev}</button>
          <button type="button" class="car__b car__b--n" data-dir="1" aria-label="Slide siguiente">${I.next}</button>
        </div>
        <div class="ig__bar">
          <div class="ig__acts">
            <button type="button" class="ig__a ig__like" aria-pressed="false" aria-label="Me gusta">${I.heart}<span data-stat="0"></span></button>
            <span class="ig__a">${I.comment}<span data-stat="1"></span></span>
            <span class="ig__a">${I.repost}<span data-stat="2"></span></span>
            <span class="ig__a">${I.send}<span data-stat="3"></span></span>
          </div>
          <div class="car__dots" aria-hidden="true"></div>
          <span class="ig__a ig__save">${I.save}</span>
        </div>
        <p class="ig__cap"><b>${esc(handle)}</b> <span class="car__t"></span> <span class="car__p"></span></p>
      </article>
      <div class="cs-cars__side">
        ${solo ? '' : `<p class="cs-cars__k" data-rise>${S.carousels.length} carruseles · elegí uno</p>`}
        <ul class="cs-cars__list" role="list" data-rise="list">${solo ? list(S.carousels[0].slides, (m, k) => `<li><button type="button" class="cs-cars__b ${k ? '' : 'is-on'}" data-s="${k}" aria-label="Ver lámina ${k + 1}">${M(m)}</button></li>`) : list(S.carousels, (c, k) => `<li><button type="button" class="cs-cars__b ${k ? '' : 'is-on'}" data-k="${k}" aria-label="Ver carrusel: ${esc(c.title)}" title="${esc(c.title)}">${M(c.slides[0])}</button></li>`)}</ul>
      </div>
      ${list(S.carousels, (c, k) => `<template data-k="${k}" data-title="${esc(c.title)}" data-text="${esc(c.text || '')}" data-stats="${esc((c.stats || []).join(','))}">${list(c.slides, (m) => `<div class="car__s" style="--ar:${esc(m.ratio || '4/5')}" ${zoomAttrs(m)}><div class="cs-m">${M(m)}</div></div>`)}</template>`)}
    </div>
` : '';
  const storiesHtml = S.stories?.length ? `
    <div class="cs-stories">
      <div class="iph" data-rise>
        <div class="story" data-story>
          ${status}<i class="iph__isl" aria-hidden="true"></i>
          <div class="story__view">
            <div class="story__bars" aria-hidden="true">${list(S.stories, () => '<i><b></b></i>')}</div>
            <div class="story__hd">${avatar}<b>${esc(handle)}</b><span>2 h</span></div>
            <button type="button" class="story__snd" aria-label="Activar sonido" aria-pressed="false">${sound}</button>
            <div class="story__slides">${list(S.stories, (m, i) => `<div class="story__s ${i ? '' : 'is-on'}">${M(m)}</div>`)}</div>
            <button type="button" class="story__nav story__nav--p" aria-label="Historia anterior"></button>
            <button type="button" class="story__nav story__nav--n" aria-label="Historia siguiente"></button>
            <button type="button" class="story__pp" aria-label="Pausar">${play}</button>
          </div>
          <div class="story__ft" aria-hidden="true"><span>Enviar mensaje</span>${I.heart}${I.send}</div>
          <i class="iph__home" aria-hidden="true"></i>
        </div>
      </div>
      <ul class="story-th" role="list">${list(S.stories, (m, i) => `<li style="--i:${i % 6}" data-rise><button type="button" class="story-th__b ${i ? '' : 'is-on'}" data-go="${i}" aria-label="Ver ${esc(m.alt)}">${M(m)}${m.type === 'video' ? '<span class="story-th__v" aria-hidden="true">▶</span>' : ''}</button></li>`)}</ul>
    </div>
` : '';
  // Cards de identidad: las usan la grilla de Identidad y el mural.
  const idLogos = B.versions?.length ? `<div class="cs-t cs-logos" style="--c:8;--rw:6;--m:2" data-rise="mask" data-logos>
        <div class="cs-logos__stage">${list(B.versions, (m, i) => `<div class="cs-logos__v ${i ? '' : 'is-on'}" style="${m.bg ? `background:${esc(m.bg)}` : ''}">${M(m, 'meet')}</div>`)}</div>
        <div class="cs-logos__ui" role="group" aria-label="Versiones del logo">${list(B.versions, (m, i) => `<button type="button" class="cs-chip ${i ? '' : 'is-on'}" data-v="${i}" aria-pressed="${!i}">${esc(m.alt)}</button>`)}</div>
      </div>` : '';
  const idPal = pal.length ? `<div class="cs-t cs-pal" style="--c:4;--rw:6;--m:2" data-rise="mask" role="group" aria-label="Paleta: tocá un color para copiarlo">${list(pal, (c, i) =>
        `<button type="button" class="cs-pal__c ${i ? '' : 'is-on'}" style="--col:${esc(c.value)};--on:${dark(c.value) ? '#fff' : 'var(--ink)'}" data-hex="${esc(c.value)}" aria-label="Copiar ${esc(c.name)} ${esc(c.value)} "><span>${esc(c.name)}</span><b>${esc(c.value)}</b></button>`)}</div>` : '';
  // Con muestras (typography[].sample) cada tipografía se ve en uso; si no, un "Aa" grande.
  const idType = p.typography?.[0]?.sample ? `<div class="cs-t ts" style="--c:8;--rw:6;--m:2" data-rise="mask">${list(p.typography, (t) => `<div class="ts__r is-${esc(t.size)}"><p class="ts__k"><b>${esc(t.family)}</b><span>${esc(t.role)}</span></p><p class="ts__s" style="${esc(t.css)}">${esc(t.sample)}</p></div>`)}</div>` : (p.typography || []).length ? `<div class="cs-t cs-type" style="--c:8;--rw:6;--m:2;--ar:4/3" data-rise="mask">
        <div class="cs-type__l">
          <p class="cs-type__k">${list(p.typography, (t) => `<span><b>${esc(t.family)}</b> · ${esc(t.role)}</span>`)}</p>
          ${B.type ? `<img class="cs-type__img" src="${esc(B.type.src)}" alt="${esc(B.type.alt)}" draggable="false">` : '<p class="cs-type__big" aria-hidden="true">Aa</p>'}
          <p class="cs-type__abc" aria-hidden="true">Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Ññ Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789 ¿?¡!</p>
        </div>
      </div>` : '';
  // Mural (showcase.mural, casos con pocas piezas): sin secciones ni títulos. Filas de piezas enteras: cada una ocupa según su
  // proporción, así toda la fila queda a la misma altura sin recortar. Fila = lista de piezas o { strip: [piezas] } (pegadas).
  // Pieza: 'marca' | 'logos' | 'paleta' | 'tipografia' | imagen o arte | { flip: [frente, dorso] }.
  // Cuadro de la marca (showcase.marca): se pinta con el color abierto en la paleta de al lado (mountMarca)
  const idMarca = S.marca?.logos ? `<button type="button" class="cs-t mk mk--img" style="--c:8;--rw:6;--m:2;--ar:4/3" data-rise="mask" data-ms="${S.marca.ms || 3000}" data-hov data-mk="${esc(JSON.stringify(S.marca.logos.map((l) => [l[1]])))}" aria-label="Logo ${esc(p.title)}: cambiar de color">${S.marca.logos.map(([src, bg, solo]) => `<i${solo ? ' class="is-solo"' : ''} style="background:${esc(bg)}"><img src="${esc(src)}" alt="" draggable="false"></i>`).join('')}</button>` : S.marca ? `<button type="button" class="cs-t mk" data-rise="mask" data-mk="${esc(JSON.stringify(S.marca.combos))}" aria-label="Logo ${esc(p.title)}: cambiar de color">
        ${S.marca.shape ? `<span class="mk__shape" style="--shape:url(${esc(S.marca.shape)})"></span>` : `<span class="mk__rays"><svg viewBox="-100 -100 200 200" preserveAspectRatio="none" aria-hidden="true"><polygon points="${Array.from({ length: 36 }, (_, i) => { const a = (i * Math.PI) / 18, r = i % 2 ? 60 : 190; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/></svg></span>`}
        <span class="mk__logo" style="--logo:url(${esc(S.marca.logo)})${S.marca.ratio ? `;aspect-ratio:${esc(S.marca.ratio)}` : ''}"></span></button>` : '';
  const murFr = { marca: 1.9, logos: 2.1, paleta: 0.75, tipografia: 1.9 };
  const murItem = (m) => {
    const fr = murFr[m] || m.fr || m.ratio.split('/').reduce((a, b) => a / b);
    return `<div class="mur__i${m === 'tipografia' ? ' mur__i--tipo' : ''}" style="--fr:${fr}">${m === 'marca' ? idMarca : m === 'logos' ? idLogos : m === 'paleta' ? idPal : m === 'tipografia' ? idType : blockItem(m)}</div>`;
  };
  const muralHtml = S.mural ? `<section class="mur cs-id" aria-label="Piezas" data-zoom-group>
    ${list(S.mural, (row) => { if (row.big) return `<div class="mur__r is-big">${list([row.big, ...row.grid], murItem)}</div>`; const it = row.strip || row; return `<div class="mur__r is-${it.length}${row.strip ? ' is-strip' : ''}">${list(it, murItem)}</div>`; })}
  </section>` : '';
  if (S.layout === 'cine') return cine(p, more, { M, zoomAttrs, blockItem, blockBody, head, hover, dark, carsHtml, storiesHtml });
  return `
<div class="cs-page" style="${vars}">${heroHtml}
<section class="cs-intro"${H ? ' hidden' : ''}>
  <div class="cs-intro__l">
    <p class="cs-intro__k" data-rise>${esc(p.sector || '')}${year ? ` · ${esc(year)}` : ''}</p>
    <h1 class="cs-intro__logo" data-rise><span class="sr">${esc(p.title)}</span>${M(S.intro.logo, 'meet')}</h1>
    <p class="cs-intro__p" data-rise>${esc(d[0] || '')}</p>
    ${p.services?.length ? `<ul class="cs-intro__tags" role="list" data-rise>${list(p.services, (s) => `<li>${esc(s)}</li>`)}</ul>` : ''}
  </div>
  ${intro}
</section>


${S.scene ? griffeScene(S.scene, M) : ''}
<div class="cs">${muralHtml || `
  <section class="cs-sec" aria-label="Identidad">
    ${head(num(), 'Identidad', d[1] || p.concept)}
    ${B.board ? identityBoard(p, B) : `<div class="cs-grid cs-id">
      ${S.marca ? idMarca : idLogos}
      ${idPal}
      ${B.symbol ? `<div class="cs-t cs-iso" style="--c:4;--rw:6;--m:2;--ar:16/10" data-rise="mask" data-iso>
        <button type="button" class="cs-iso__b" aria-label="${esc(B.symbol.alt || 'Isotipo')} de ${esc(p.title)} (tocalo)"><span class="cs-iso__m" style="--mask:url('${esc(B.symbol.src)}')${B.symbol.mask ? `;aspect-ratio:${esc(B.symbol.mask)}` : ''}"></span></button>
        <p class="cs-board__hint">${hover() ? 'Seguí con el mouse · tocalo' : 'Tocalo'}</p></div>` : ''}
      ${idType}
      ${B.side ? blockItem(B.side) : ''}
      ${'' /* bandejas de formas (cambiar color) y patrón (pasá el mouse): quitadas a pedido */}
      ${list(B.extra || [], (m) => m.mosaic ? mosaicCard(m) : m.turn ? turnCard(m) : tile(m, { c: m.c || 12, r: m.r || 4, mob: m.cm || 2, fit: m.fit || 'cover' }))}
    </div>${B.iconos ? iconos(B.iconos) : ''}`}
  </section>

  ${S.posts?.length ? `<section class="cs-sec cs-sec--feed" aria-label="Posteos">
    ${head(num(), S.redes ? 'Redes sociales' : 'Posteos', S.texts?.posts || 'Un año de feed: piezas educativas, juegos para interactuar y frases para acompañar.')}
  </section>
  <section class="hs" data-hs aria-label="Feed de posteos (desplazamiento horizontal)">
    <div class="hs__pin"><div class="hs__track">
      ${list(S.posts, (m) => `<figure class="hs__it" data-rise style="--ar:${esc(m.ratio || '4/5')}" ${zoomAttrs(m)}>
        <div class="cs-m">${M(m)}</div><figcaption class="cs-cap">${esc(m.alt || '')}</figcaption></figure>`)}
    </div><div class="hs__bar" aria-hidden="true"><i></i></div></div>
  </section>` : ''}

  ${S.redes ? `<section class="cs-sec redes" aria-label="Carruseles, historias y reels"><div class="redes__w">
    <div class="redes__c"><p class="redes__k" data-rise>Carruseles</p>${carsHtml}</div>
    <div class="redes__c"><p class="redes__k" data-rise>Historias</p>${storiesHtml}</div>
    <div class="redes__c" data-rs><p class="redes__k" data-rise>Reels</p><div class="rs" data-rise>${list(S.redes.reels, (m, i) => `<figure class="xr rs__v${i ? '' : ' is-on'}">${reelIn(m)}</figure>`)}</div>
      <ul class="rs__th" role="list" data-rise>${list(S.redes.reels, (m, i) => `<li><button type="button" class="${i ? '' : 'is-on'}" aria-label="Ver reel: ${esc(m.alt)}">${M(m)}</button></li>`)}</ul></div>
  </div></section>` : ''}

  ${S.carousels?.length && !S.redes ? `<section class="cs-sec" aria-label="Carruseles">
    ${head(num(), solo ? 'Carrusel' : 'Carruseles', S.texts?.carousels || 'Deslizá como en Instagram o elegí otro carrusel de la lista.')}
    ${carsHtml}
  </section>` : ''}

  ${S.stories?.length && !S.redes ? `<section class="cs-sec" aria-label="Historias">
    ${head(num(), 'Historias', 'Tocá los costados para avanzar o retroceder. Mantené apretado para pausar.')}
    ${storiesHtml}
    ${S.team?.length ? `<div class="cs-team">
      <p class="cs-team__t" data-rise>Destacadas · <em>Team Pasitos</em></p>
      <ul class="deck" role="list" data-rise data-zoom-group>${list(S.team, (m, i) => `<li style="--i:${i};--n:${S.team.length}"><figure class="deck__c" ${zoomAttrs(m)}><div class="cs-m">${M(m)}</div></figure></li>`)}</ul>
    </div>` : ''}
  </section>` : ''}

  ${r0 ? `<section class="cs-sec" aria-label="Reels">
    ${head(num(), 'Reels', hover() ? 'Elegí un reel de la grilla para verlo en grande. Pasá el mouse para una vista previa.' : 'Tocá un reel de la grilla para verlo en grande.')}
    <div class="rl-w"><div class="rl" data-reels>
      <figure class="rl__main" data-alt="${esc(r0.alt)}" data-rise="mask">
        <div class="cs-m">${M(r0)}</div>
        <button type="button" class="rl__tap" aria-label="Reproducir o pausar"></button>
        <button type="button" class="rl__btn rl__pp" aria-label="Reproducir" tabindex="-1">${play}</button>
        <button type="button" class="rl__btn rl__snd" aria-label="Activar sonido" aria-pressed="false">${sound}</button>
        <div class="rl__seek" role="slider" tabindex="0" aria-label="Línea de tiempo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="rl__bar"><i></i><b></b></div><span class="rl__time">0:00 / 0:00</span>
        </div>
        <figcaption class="rl__cap">${esc(r0.alt)}</figcaption>
      </figure>
      <ul class="rl__grid" role="list">${list(rs, (m, i) => `<li style="--i:${i}" data-rise><button type="button" class="rl__th" data-alt="${esc(m.alt)}" aria-label="Ver en grande: ${esc(m.alt)}">
        ${M(m)}<span class="rl__ic" aria-hidden="true">${swap}</span><span class="rl__tcap">${esc(m.alt)}</span></button></li>`)}</ul>
    </div></div>
  </section>` : ''}

  ${P.posters?.length || P.folder || P.mug || card ? `<section class="cs-sec" aria-label="Papelería y aplicaciones">
    ${head(num(), 'Papelería y aplicaciones', 'Afiches para el consultorio, carpeta de informes, taza, tarjeta personal y stickers.')}
    ${P.posters?.length ? `<div class="wall">${list(P.posters, (m, i) => `<figure class="wall__p" style="--i:${i}" ${zoomAttrs(m)} data-rise><div class="cs-m">${M(m)}</div><i class="wall__tape" aria-hidden="true"></i></figure>`)}</div>` : ''}
    <div class="cs-grid cs-apps">
      ${P.folder ? `<figure class="cs-t fold-t" style="--c:12;--rw:8;--m:2;--ar:4/3" data-rise="mask" ${zoomAttrs(P.folder)} data-fold>
        <div class="fold" style="--img:url('${esc(P.folder.src)}')"><div class="fold__r"></div><div class="fold__l"><i class="fold__f"></i><i class="fold__b"></i></div></div><div class="cs-m" hidden>${M(P.folder, 'meet')}</div>
        <figcaption class="cs-cap">${esc(P.folder.alt)}</figcaption><p class="cs-board__hint">${hover() ? 'Pasá el mouse para desplegarla' : 'Tocá para desplegarla'}</p></figure>` : ''}
      ${P.mug ? tile(P.mug, { c: 5, r: 6, fit: 'meet', cls: 'cs-mug' }) : ''}
      ${card ? `<div class="cs-t cs-card" style="--c:7;--rw:6;--m:2;--ar:3/2" data-rise="mask">
        <button type="button" class="cs-flip__in" aria-label="Dar vuelta la tarjeta">
          <span class="cs-flip__f bc bc--f"><img class="bc__shape" src="${esc(card.shape)}" alt="" draggable="false"><img class="bc__logo" src="${esc(card.logo)}" alt="Pasitos" draggable="false"></span>
          <span class="cs-flip__f cs-flip__f--b bc bc--b"><img class="bc__mark" src="${esc(card.mark)}" alt="" draggable="false">
            <span class="bc__who"><b>${esc(card.name)}</b><span>${esc(card.role)}</span></span>
            <span class="bc__data">${list(card.lines, (l) => `<span>${esc(l)}</span>`)}</span></span>
        </button>
        <p class="cs-board__hint">${hover() ? 'Pasá el mouse' : 'Tocá'} para darla vuelta</p></div>` : ''}
    </div>
    ${S.stickers?.length ? `<div class="stk" data-stk data-rise="mask">
      <div class="sheet"><img class="sheet__logo" src="/assets/projects/Pasitos/web/marca/imagotipo-azul.png" alt="" draggable="false"><ul class="sheet__in" role="list">
        ${list(S.stickers, (m, i) => `<li class="sheet__c" style="--rot:${[-4, 3, -2, 5, -5, 2][i % 6]}deg"><img src="${esc(m.src)}" alt="Sticker ${i + 1}" draggable="false" loading="lazy"></li>`)}
      </ul></div>
      <div class="nb">
        <div class="nb__page">
          <p class="nb__t"><i role="img" aria-label="Mis pasitos de hoy" style="--mask:url('/assets/projects/Pasitos/web/marca/neulis-cuaderno.svg')"></i><svg viewBox="0 0 220 16" aria-hidden="true"><path d="M3 11c30-7 52 3 80-2s50-6 74-1 40 3 60-3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></p>
          <p class="nb__hint" aria-hidden="true"><svg viewBox="0 0 90 60"><path d="M84 8C60 6 30 14 16 44M16 44l-2-16M16 44l15-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><i style="--mask:url('/assets/projects/Pasitos/web/marca/neulis-pega.svg')"></i></p>
        </div>
        <button type="button" class="nb__clear">Limpiar cuaderno</button>
      </div>
    </div>` : ''}
  </section>` : ''}

  ${list(S.blocks || [], (b) => `<section class="cs-sec" aria-label="${esc(b.title)}">
    ${head(num(), b.title, b.text)}
    ${blockBody(b)}
  </section>`)}`}
</div>
</div>
${more}`;
}

// ── Interacciones (se montan después de cada render; se limpian solas al salir de la página) ──
export function mountShowcase(root) {
  root.querySelectorAll('[data-hero]').forEach(hero);
  sections(root);
  root.querySelectorAll('[data-logos]').forEach(logos);
  mountCine(root);
  root.querySelectorAll('[data-xo]').forEach(overlay);
  root.querySelectorAll('[data-tilt]').forEach(tilt);
  root.querySelectorAll('.tc__card').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.classList.toggle('is-flipped')))));
  // data-hov: además gira al pasar el mouse (el área es la card entera, así no parpadea mientras gira)
  root.querySelectorAll('.tc[data-hov]').forEach((c) => { const b = c.querySelector('.tc__card'), set = (on) => (e) => { if (e.pointerType === 'mouse') { b.classList.toggle('is-flipped', on); b.setAttribute('aria-pressed', String(on)); } }; c.addEventListener('pointerenter', set(true)); c.addEventListener('pointerleave', set(false)); });
  root.querySelectorAll('.xb__card').forEach((b) => b.addEventListener('click', () => b.classList.toggle('is-flipped')));
  // Paleta: copia el hex y pinta el patrón con ese color.
  const pat = root.querySelector('[data-pat]'), pals = root.querySelectorAll('.cs-pal__c, .idn__p');
  const paint = (hex) => { if (!pat) return; pat.style.setProperty('--pb', hex); pat.style.setProperty('--pc', `color-mix(in srgb, ${hex} 58%, ${dark(hex) ? '#fff' : '#332B1D'})`); };
  pals.forEach((b) => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.hex);
    pals.forEach((o) => o.classList.toggle('is-on', o === b)); paint(b.dataset.hex);
    b.classList.add('is-copied'); setTimeout(() => b.classList.remove('is-copied'), 1200);
  }));
  if (pals[0]) paint(pals[0].dataset.hex);
  const cols = [...pals].map((b) => b.dataset.hex);
  root.querySelectorAll('[data-iso]').forEach(iso);
  root.querySelectorAll('[data-idn]').forEach(board);
  // (las formas no usan el color más claro: es el fondo de su card)
  root.querySelectorAll('[data-shapes]').forEach((box) => shapes(box, box.dataset.cols ? box.dataset.cols.split(',') : cols.filter((h) => dark(h) || parseInt(h.slice(1), 16) < 0xd0d0d0)));
  if (pat) pattern(pat);
  root.querySelectorAll('[data-hs]').forEach(hscroll);
  root.querySelectorAll('[data-gs]').forEach(mountGriffe);
  // Piezas con movimiento del mural: se frenan fuera de pantalla
  root.querySelectorAll('.mur .media--svg, .mur .mz').forEach((el) => seen(el, (on) => el.classList.toggle('is-quieto', !on), 0));
  // Las animaciones que no están a la vista se pausan (si no, corren todas a la vez y la página se pone pesada)
  const fuera = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-fuera', !e.isIntersecting)), { rootMargin: '120px' });
  root.querySelectorAll('.cs-hero, .xo, .redes').forEach((e) => fuera.observe(e));
  root.querySelectorAll('[data-gf]').forEach((b) => mountGafete(b, seen));
  root.querySelectorAll('[data-fz]').forEach((b) => mountIconos(b, seen));
  root.querySelectorAll('[data-swap]').forEach((b) => b.addEventListener('click', () => b.classList.toggle('is-on')));
  root.querySelectorAll('[data-rs]').forEach((b) => { const v = [...b.querySelectorAll('.rs__v')], t = [...b.querySelectorAll('.rs__th button')]; t.forEach((x, k) => x.addEventListener('click', () => { v.forEach((o, n) => o.classList.toggle('is-on', n === k)); t.forEach((o, n) => o.classList.toggle('is-on', n === k)); })); });
  root.querySelectorAll('[data-frames]').forEach((b) => { let id = 0, i = 0; seen(b, (on) => { clearInterval(id); if (on) id = setInterval(() => { if (!b.isConnected) return clearInterval(id); b.children[i].classList.remove('is-on'); i = (i + 1) % b.children.length; b.children[i].classList.add('is-on'); }, +b.dataset.frames); }); });
  root.querySelectorAll('[data-mk]').forEach((b) => mountMarca(b, [...root.querySelectorAll('.cs-pal__c')]));
  root.querySelectorAll('[data-car]').forEach(carousel);
  root.querySelectorAll('[data-story]').forEach((s) => story(s, root));
  root.querySelectorAll('[data-reels]').forEach(reels);
  root.querySelectorAll('[data-stk]').forEach(stickers);
  root.querySelectorAll('[data-fold]').forEach((f) => f.addEventListener('click', (e) => {
    if (hover()) return; // en escritorio se despliega con el mouse y el clic abre el visor
    if (!f.classList.contains('is-open')) { e.stopPropagation(); f.classList.add('is-open'); }
  }, true));
  root.querySelectorAll('.cs-card .cs-flip__in').forEach((b) => b.addEventListener('click', () => b.classList.toggle('is-flipped')));
  // Videos del feed (GIF animado): se reproducen solos mientras se ven.
  root.querySelectorAll('.hs__it video').forEach((v) => seen(v, (on) => (on && !reduced() ? vOn(v) : vOff(v))));
  // Fotograma de cada video al acercarse a la pantalla.
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); grab(e.target); } }), { rootMargin: '600px 0px' });
  root.querySelectorAll('video[data-src]').forEach((v) => io.observe(v));
}

// ── Hero: aro dibujado a mano (ruido suave en el radio y el final pasa por encima del comienzo, un poco más adentro).
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
function loopPath(cx, cy, rx, ry, rot, seed) {
  const r = rnd(seed * 7919 + 17); r();
  const a0 = r() * 6.283, turn = 6.283 + 0.35 + r() * 0.5, n = 24, k1 = r() * 6.28, k2 = r() * 6.28;
  const cr = Math.cos((rot * Math.PI) / 180), sr = Math.sin((rot * Math.PI) / 180), pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = a0 + t * turn, w = 1 + 0.012 * Math.sin(a * 2 + k1) - 0.06 * t;
    const x = Math.cos(a) * rx * w, y = Math.sin(a) * ry * w;
    pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
  }
  const q = (v) => v.toFixed(1);
  let d = `M${q(pts[0][0])} ${q(pts[0][1])}`;
  for (let i = 0; i < n; i++) { // Catmull-Rom → Bézier
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += `C${q(p1[0] + (p2[0] - p0[0]) / 6)} ${q(p1[1] + (p2[1] - p0[1]) / 6)} ${q(p2[0] - (p3[0] - p1[0]) / 6)} ${q(p2[1] - (p3[1] - p1[1]) / 6)} ${q(p2[0])} ${q(p2[1])}`;
  }
  return d;
}
// Apariciones de las secciones del caso (títulos, textos y piezas con data-chars / data-rise): se marcan con
// is-seen al verse y se animan aunque el sistema pida reducir movimiento (decisión del autor).
// Entran de a una, por turnos. No cambia el diseño: solo cómo aparece cada cosa (CSS: .cs-motion en replica.css).
function sections(root) {
  const page = root.querySelector('.cs-page');
  if (!page) return;
  page.classList.add('cs-motion');
  appear([...page.querySelectorAll('.cs [data-chars], .cs [data-rise]')], 'is-seen'); // cuándo y en qué orden: motion.js
}

// Versión liviana del hero (html.lite, la pone index.html en pantallas táctiles, Safari y Firefox): sin el filtro de crayón, que ahí
// se recalcula en cada cuadro y traba todo. El grano es una textura fija del color del fondo, encima de los trazos.
const LITE = () => document.documentElement.classList.contains('lite');
let grainUrl = '';
function grain() {
  if (grainUrl) return grainUrl;
  const c = document.createElement('canvas'), n = c.width = c.height = 256, x = c.getContext('2d'), im = x.createImageData(n, n);
  for (let i = 0; i < im.data.length; i += 4) { const v = (Math.random() + Math.random() + Math.random()) / 3; im.data.set([146, 185, 232, Math.max(0, v - 0.5) * 300], i); }
  x.putImageData(im, 0, 0);
  return (grainUrl = c.toDataURL());
}
// La entrada arranca recién con el logo, el papel y las formas ya descargados (2,5 s como mucho): con datos móviles
// la animación terminaba antes de que llegaran las imágenes y no se veía.
function ready(h) {
  const g = h.querySelector('.cs-hero__grain'); if (g) g.style.backgroundImage = `url(${grain()})`;
  const srcs = [...h.querySelectorAll('.cs-hero__logo img, .cs-hero__e, .cs-hero__b img')].filter((i) => getComputedStyle(i).display !== 'none').map((i) => i.src);
  const paper = h.querySelector('.cs-hero__panel').style.getPropertyValue('--paper').match(/url\(['"]?(.*?)['"]?\)/)?.[1];
  if (paper) srcs.push(paper);
  const load = (s) => { const i = new Image(); i.src = s; return i.decode().catch(() => {}); };
  Promise.race([Promise.all(srcs.map(load)), new Promise((r) => setTimeout(r, 2500))]).then(() => requestAnimationFrame(() => h.classList.remove('is-wait')));
}

// Hero: un solo gesto (rueda, tecla o dedo) hacia abajo lleva a la ficha con una transición por tiempo (no atada al
// scroll): el azul se achica a card (clase is-out → --p de 0 a 1), el logo se aleja y los trazos se abren mientras la
// página se desliza sola. Hacia arriba desde la ficha vuelve al inicio. La ficha y las formas aparecen al verse.
// (se anima siempre, aunque el sistema pida reducir movimiento: decisión del autor)
function hero(h) {
  const top = h.querySelector('.cs-hero__top'), body = h.querySelector('.cs-hero__body');
  const fs = [...h.querySelectorAll('.cs-hero__f')];
  let busy = false;
  ready(h);
  const touch = matchMedia('(hover: none)').matches;
  const target = () => Math.round(body.getBoundingClientRect().top + scrollY);
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  const glide = (to, ms = 1100) => {
    const from = scrollY, t0 = performance.now(); busy = true;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      scrollTo({ top: from + (to - from) * ease(t), behavior: 'instant' });
      if (t < 1) requestAnimationFrame(step); else busy = false;
    };
    requestAnimationFrame(step);
  };
  const go = (dir, e) => {
    if (busy) { e.preventDefault(); return; }
    const t = target();
    if (dir > 0 && scrollY < t - 8) { e.preventDefault(); top.classList.add('is-out'); glide(t); }
    else if (dir < 0 && scrollY > 0 && scrollY <= t + 8) { e.preventDefault(); top.classList.remove('is-out'); glide(0); }
  };
  const wheel = (e) => { if (!h.isConnected) return off(); if (!e.ctrlKey && e.deltaY) go(Math.sign(e.deltaY), e); };
  const key = (e) => {
    if (!h.isConnected) return off();
    if (e.target.closest?.('input, textarea, [contenteditable]')) return;
    const d = ['ArrowDown', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowUp', 'PageUp'].includes(e.key) ? -1 : 0;
    if (d) go(d, e);
  };
  // Con el dedo: el gesto se toma desde el primer movimiento, antes de que el teléfono empiece a scrollear. Así no hay
  // inercia peleando con la transición. Si igual se llega al medio con impulso (gesto ya empezado), rest() lo completa.
  let down = null, idle = 0, lastY = scrollY, way = 1;
  const tstart = (e) => { down = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, dir: null } : { dir: 0 }; };
  const tmove = (e) => {
    if (busy) { if (e.cancelable) e.preventDefault(); return; }
    if (!down || !e.cancelable) return;
    if (down.dir === null) {
      const dx = down.x - e.touches[0].clientX, dy = down.y - e.touches[0].clientY;
      if (!dx && !dy) return;
      down.dir = Math.abs(dy) > Math.abs(dx) ? Math.sign(dy) : 0;
      if (down.dir) go(down.dir, e);
    }
  };
  const tend = (e) => { if (!e.touches.length) { down = null; rest(); } };
  const rest = () => {
    clearTimeout(idle);
    idle = setTimeout(() => {
      if (busy || down || !h.isConnected) return;
      const t = target();
      if (scrollY > 8 && scrollY < t - 8) { top.classList.toggle('is-out', way > 0); glide(way > 0 ? t : 0, 700); }
    }, 160);
  };
  if (touch) {
    h.addEventListener('touchstart', tstart, { passive: true }); h.addEventListener('touchmove', tmove, { passive: false });
    h.addEventListener('touchend', tend); h.addEventListener('touchcancel', tend);
  }
  const sync = () => {
    if (!h.isConnected) return off();
    if (touch && !busy) { if (scrollY !== lastY) way = Math.sign(scrollY - lastY); rest(); }
    lastY = scrollY;
    if (!busy) top.classList.toggle('is-out', scrollY > (touch ? (top.classList.contains('is-out') ? 12 : 48) : innerHeight * 0.3));
    const b = body.getBoundingClientRect(), off2 = b.top + b.height / 2 - innerHeight / 2;
    if (b.bottom > -200 && b.top < innerHeight + 200) fs.forEach((f) => f.style.setProperty('--py', `${(-off2 * f.style.getPropertyValue('--s') * 0.2).toFixed(1)}px`));
  };
  const opt = { passive: false };
  addEventListener('wheel', wheel, opt); addEventListener('keydown', key); addEventListener('scroll', sync, { passive: true });
  function off() {
    removeEventListener('wheel', wheel, opt); removeEventListener('keydown', key); removeEventListener('scroll', sync);
  }
  sync();
  // Apariciones de la ficha (por tiempo, apenas se ve cada bloque)
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -12% 0px' });
  h.querySelectorAll('[data-hin]').forEach((el) => io.observe(el));
}

// ── Videos livianos: el navegador solo puede decodificar unos pocos a la vez, así que cada <video> arranca sin src
// y muestra un fotograma (poster) capturado de a uno; recién al reproducirse se le asigna el archivo, y se libera al parar.
const grabQ = []; let grabbing = false;
const grab = (v) => { if (v.dataset.poster) { v.poster = v.dataset.poster; delete v.dataset.poster; return; } // ya tiene portada hecha: no baja el video
  grabQ.push(v); if (!grabbing) grabNext(); };
async function grabNext() {
  grabbing = true;
  while (grabQ.length) { const v = grabQ.shift(); if (v.isConnected && !v.poster && !v.getAttribute('src')) await frame(v); }
  grabbing = false;
}
const frame = (v) => new Promise((res) => {
  const t = document.createElement('video');
  t.muted = true; t.preload = 'auto'; t.src = v.dataset.src;
  const done = () => { clearTimeout(to); t.removeAttribute('src'); t.load(); res(); };
  const to = setTimeout(done, 10000);
  t.addEventListener('loadedmetadata', () => { t.currentTime = Math.min(0.5, (t.duration || 1) / 2); }, { once: true });
  t.addEventListener('seeked', () => {
    try {
      const w = Math.min(540, t.videoWidth), c = document.createElement('canvas');
      c.width = w; c.height = Math.round((t.videoHeight / t.videoWidth) * w);
      c.getContext('2d').drawImage(t, 0, 0, c.width, c.height);
      v.poster = c.toDataURL('image/jpeg', 0.82);
    } catch {}
    done();
  }, { once: true });
  t.addEventListener('error', done, { once: true });
});
// Sonido: uno a la vez en toda la página (historias y reels).
const soundOnly = (who) => document.dispatchEvent(new CustomEvent('cs-sound', { detail: who }));
const onSound = (el, fn) => { const h = (e) => { if (!el.isConnected) return document.removeEventListener('cs-sound', h); if (e.detail !== el) fn(); }; document.addEventListener('cs-sound', h); };
const vOn =(v) => { if (!v.getAttribute('src')) v.src = v.dataset.src; return v.play().catch(() => {}); };
const vOff = (v) => { v.pause(); if (v.getAttribute('src')) { v.removeAttribute('src'); v.load(); } };

// Al ver un elemento (para pausar lo que no se ve).
const seen = (el, fn, threshold = 0.35) => new IntersectionObserver(([e]) => fn(e.isIntersecting), { threshold }).observe(el);
// Scroll compartido de la página (se borra solo cuando el elemento deja de existir).
const onScroll = (el, fn) => {
  let t = false;
  const run = () => { t = false; if (!el.isConnected) { removeEventListener('scroll', h); removeEventListener('resize', h); return; } fn(); };
  const h = () => { if (!t) { t = true; requestAnimationFrame(run); } };
  addEventListener('scroll', h, { passive: true }); addEventListener('resize', h); fn();
};

function logos(box) {
  const vs = box.querySelectorAll('.cs-logos__v'), bs = box.querySelectorAll('.cs-chip');
  let i = 0, vis = false, over = false;
  const set = (n) => { i = n % vs.length; vs.forEach((v, k) => v.classList.toggle('is-on', k === i)); bs.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-pressed', k === i); }); };
  bs.forEach((b) => b.addEventListener('click', () => set(+b.dataset.v)));
  box.addEventListener('pointerenter', () => (over = true)); box.addEventListener('pointerleave', () => (over = false));
  seen(box, (v) => (vis = v));
  if (reduced()) return;
  const t = setInterval(() => { if (!box.isConnected) return clearInterval(t); if (vis && !over) set(i + 1); }, 2400);
}

// Foto con pantallas montadas en perspectiva: la capa .xo__l copia el recorte de la foto (object-fit: cover) y cada
// pantalla [data-quad] se lleva a sus 4 esquinas con una matriz de homografía (matrix3d).
function homography(w, h, p) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p;
  const sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2;
  const det = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / det, k = (dx1 * sy - sx * dy1) / det;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].map((v) => +v.toFixed(9)).join(',')})`;
}
function overlay(fig) {
  const l = fig.querySelector('.xo__l'), [nw, nh] = fig.dataset.xo.split('/').map(Number);
  const fit = () => {
    if (!fig.isConnected) return ro.disconnect();
    const W = fig.clientWidth, H = fig.clientHeight, s = Math.max(W / nw, H / nh), w = nw * s, h = nh * s;
    Object.assign(l.style, { width: `${w}px`, height: `${h}px`, left: `${(W - w) * +fig.dataset.pos}px`, top: `${(H - h) / 2}px` });
    l.querySelectorAll('[data-quad]').forEach((el) => {
      const q = el.dataset.quad.split(',').map(Number);
      el.style.transform = homography(el.offsetWidth, el.offsetHeight, [0, 1, 2, 3].map((n) => [(q[n * 2] / 100) * w, (q[n * 2 + 1] / 100) * h]));
    });
  };
  const ro = new ResizeObserver(fit); ro.observe(fig); fit();
}
// Inclinación 3D siguiendo el mouse
function tilt(box) {
  if (!hover()) return;
  box.addEventListener('pointermove', (e) => {
    const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    box.style.setProperty('--ry', `${(x * 22).toFixed(1)}deg`); box.style.setProperty('--rx', `${(-y * 16).toFixed(1)}deg`);
  });
  box.addEventListener('pointerleave', () => { box.style.removeProperty('--ry'); box.style.removeProperty('--rx'); });
}

// Recorrido de la O (identityBoard). Cada parada S[n] tiene lugar, alto, momento de llegada (t) y duración del salto (air).
function board(box) {
  const g = box.querySelector('.idn__g'), $ = (s) => g.querySelector(s);
  const logo = $('.idn__logo'), o = $('.idn__o'), sh = o.firstElementChild, body = o.lastElementChild, eyes = $('.e-eyes');
  const cLogo = $('.is-logo'), cPal = $('.is-pal'), cShp = $('.is-shapes'), cType = $('.is-type'), cIso = $('.is-iso'), cols = [...g.querySelectorAll('.idn__p')];
  const lim = (v, a = 0, z = 1) => Math.min(z, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, io = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
  // Un salto por card, en ronda: paleta → formas → tipografía → la suya. Al caer (is-lit) cada una dispara su animación (CSS).
  const path = [cPal, cShp, cType, cIso].map((e, i) => ({ e, t: 1 + i, air: 0.62 }));
  const N = path.length, LAST = path[N - 1].t, END = LAST + 0.6, still = reduced();
  let S = [], L = null, cur = 0, raf = 0, end = false;
  if (still) box.classList.add('is-still');
  const face = mood(cIso, o, eyes, () => end);
  // Cards y celdas en píxeles enteros (y pares): con medio píxel, el navegador dibuja unas letras más gruesas que otras.
  const snap = (el) => {
    Object.assign(el.style, { gridTemplateColumns: '', gridTemplateRows: '', gap: '' });
    const c = getComputedStyle(el), even = (v) => v.split(' ').map((n) => `${Math.floor(parseFloat(n) / 2) * 2}px`).join(' '), gap = `${Math.round(parseFloat(c.rowGap))}px`, cs = even(c.gridTemplateColumns), rs = even(c.gridTemplateRows);
    Object.assign(el.style, { gridTemplateColumns: cs, gridTemplateRows: rs, gap });
  };
  const measure = () => {
    g.style.marginLeft = ''; const gx = g.getBoundingClientRect().left; g.style.marginLeft = `${Math.ceil(gx) - gx}px`;
    snap(g); snap(cPal);
    const W = g.clientWidth, H = g.clientHeight, tall = matchMedia('(max-width: 760px), (max-width: 1100px) and (orientation: portrait)').matches, at = (e) => { let x = 0, y = 0; for (let n = e; n && n !== g; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y, w: e.offsetWidth, h: e.offsetHeight }; };
    const a = at(cLogo), big = Math.min(W * 0.74, H * 1.8), sm = Math.min(a.w * 0.8, a.h * (tall ? 0.36 : 0.42) * 3.55);
    logo.style.width = `${big}px`;
    L = { W, H, a, k: sm / big, x1: a.x + a.w / 2, y1: a.y + a.h * (tall ? 0.41 : 0.5) };
    S = [{ x: W / 2 + big * 0.2391, y: H / 2 + big / 7.1, h: big / 3.55 }, ...path.map(({ e }) => {
      const r = at(e), h = e === cIso ? (tall ? Math.min(r.h * 0.68, r.w * 1.12) : Math.min(r.h * 0.74, r.w * 0.98)) : Math.min(r.h * 0.52, r.w * 0.6);
      return { x: r.x + r.w / 2, y: r.y + r.h / 2 + h / 2, h };
    })];
    o.style.height = `${S[N].h}px`;
  };
  const draw = (t) => {
    // La hoja blanca (la card del logo) arranca ocupando todo y se achica hasta su lugar.
    const k = io(lim((t - 0.2) / 0.75)), { a, W, H } = L;
    cLogo.style.setProperty('--sheet', `${-(a.y) * (1 - k)}px ${-(W - a.x - a.w) * (1 - k)}px ${-(H - a.y - a.h) * (1 - k)}px ${-(a.x) * (1 - k)}px`);
    logo.style.transform = `translate(${mix(W / 2, L.x1, k)}px, ${mix(H / 2, L.y1, k)}px) translate(-50%, -50%) scale(${mix(1, L.k, k)})`;
    logo.classList.toggle('is-out', t > 0.04); logo.classList.toggle('is-back', t > 1.3);
    let i = 0; while (i < N - 1 && t >= path[i].t) i++;
    const A = S[i], Z = S[i + 1], { t: T, air: D } = path[i], u = lim((t - T + D) / D), f = u * u * (3 - 2 * u), air = Math.sin(Math.PI * u);
    const h = mix(A.h, Z.h, f), z = h / S[N].h, lift = air * Math.max(h * 0.5, 44), dir = Math.sign(Z.x - A.x);
    // La O nunca se deforma (regla de la marca): solo se mueve, se inclina y escala pareja. Lo que reacciona es la card donde cae.
    o.style.transform = `translate(${mix(A.x, Z.x, f)}px, ${mix(A.y, Z.y, f)}px)`;
    body.style.transform = `translate(-50%, 0) translateY(${-lift}px) rotate(${(dir * 9 * Math.sin(Math.PI * 2 * u)).toFixed(2)}deg) scale(${z.toFixed(4)})`;
    sh.style.transform = `translate(-50%, -50%) scale(${(z * (1 - air * 0.5)).toFixed(3)})`; sh.style.opacity = (t < 0.3 || t > LAST - 0.02 ? 0 : 1 - air * 0.6).toFixed(2);
    o.classList.toggle('is-out', t > 0.3); o.classList.toggle('is-hid', t <= 0.04); o.classList.toggle('is-home', t > LAST - 0.08);
    path.forEach(({ e, t: T2 }) => { e.classList.toggle('is-lit', t > T2 - 0.07); });
    cLogo.classList.toggle('is-set', t > 1);
    if (end !== t > LAST - 0.02) { end = !end; box.classList.toggle('is-end', end); if (!end) reset(); }
    if (!end) face(air > 0.4 ? 'jump' : '');
  };
  // Versiones del logo: los puntos eligen el fondo (sobre blanco, el original azul; sobre color, blanco) y las dos O, con o sin carita.
  // Pasar el mouse por la paleta prueba ese fondo; el clic lo deja. Nada cambia solo.
  const dots = [...g.querySelectorAll('.idn__dots button')], faces = [...g.querySelectorAll('.idn__faces button')];
  let bg = 0, plain = false;
  const mark = (els, n) => els.forEach((e, i) => { e.classList.toggle('is-on', i === n); e.setAttribute('aria-pressed', String(i === n)); });
  const paint = (n = bg) => {
    const hex = dots[n].dataset.c;
    [cLogo, logo].forEach((e) => { e.classList.toggle('is-col', !!hex); }); logo.classList.toggle('is-swap', plain);
    if (hex) cLogo.style.setProperty('--col', hex); cLogo.style.setProperty('--on', hex ? '#fff' : '#1C160B');
    mark(dots, n); mark(faces, +plain);
  };
  dots.forEach((d, i) => d.addEventListener('click', () => { bg = i; paint(); }));
  faces.forEach((f, i) => f.addEventListener('click', () => { plain = !!i; paint(); }));
  cols.forEach((c, i) => {
    if (hover()) { c.addEventListener('pointerenter', () => paint(i + 1)); c.addEventListener('pointerleave', () => paint()); }
    c.addEventListener('click', () => { bg = i + 1; paint(); });
  });
  const reset = () => { bg = 0; plain = false; paint(); };
  paint();

  const goal = () => (still ? END : lim(-box.getBoundingClientRect().top / Math.max(1, box.offsetHeight - innerHeight)) * END);
  const run = () => {
    raf = 0; if (!box.isConnected) return;
    const to = goal(), d = to - cur; cur = still || Math.abs(d) < 0.002 ? to : cur + d * 0.13;
    draw(cur); if (cur !== to) raf = requestAnimationFrame(run);
  };
  const kick = () => { if (!box.isConnected) { removeEventListener('scroll', kick); return; } if (!raf) raf = requestAnimationFrame(run); };
  new ResizeObserver(() => { if (box.isConnected) { measure(); draw(cur); kick(); } }).observe(g);
  measure(); cur = goal(); draw(cur);
  addEventListener('scroll', kick, { passive: true });
}
// Expresiones del isotipo: guiño → contento → carcajada → mareado, según cuántos toques seguidos. Quieto: parpadea y, si nadie lo toca, bosteza.
// Devuelve la función que pone una cara. Sin enojo: la marca habla de paciencia.
function mood(btn, o, eyes, ready) {
  const inn = o.querySelector('.idn__in');
  let face = '', hits = 0, back = 0, last = Date.now(), dizzy = false;
  const set = (f) => { if (f === face) return; if (face) o.classList.remove(`f-${face}`); face = f; if (f) o.classList.add(`f-${f}`); };
  const rest = (ms) => { clearTimeout(back); back = setTimeout(() => { hits = 0; dizzy = false; set(''); }, ms); };
  btn.addEventListener('click', () => {
    if (!ready()) return;
    last = Date.now(); hits++;
    if (!reduced()) inn.animate([{ translate: '0 0', rotate: '0deg' }, { translate: '0 -7%', rotate: '-4deg' }, { translate: '0 0', rotate: '3deg' }, { translate: '0 -2%', rotate: '-1deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 560, easing: 'ease-out' });
    if (dizzy) return rest(2600);
    dizzy = hits > 7; set(dizzy ? 'dizzy' : hits > 3 ? 'laugh' : hits > 1 ? 'happy' : 'wink'); rest(dizzy ? 2600 : hits > 3 ? 1500 : 1000);
  });
  const tick = setInterval(() => {
    if (!btn.isConnected) return clearInterval(tick);
    if (!ready() || face || reduced()) return;
    if (Date.now() - last > 14000) { last = Date.now(); set('yawn'); rest(1900); } else { set('blink'); setTimeout(() => face === 'blink' && set(''), 140); }
  }, 3600);
  // Mirada: con mouse lo sigue; en pantallas táctiles mira hacia donde tocás y, solo, pasea la vista por las cards.
  const look = (cx, cy) => {
    const r = inn.getBoundingClientRect(), x = cx - r.left - r.width / 2, y = cy - r.top - r.height * 0.56, d = Math.hypot(x, y) || 1, q = Math.min(1, d / 220);
    eyes.style.transform = `translate(${(x / d * q * 34).toFixed(1)}px, ${(y / d * q * 26).toFixed(1)}px)`;
  };
  const scene = btn.parentElement;
  scene.addEventListener(hover() ? 'pointermove' : 'pointerdown', (e) => { last = Date.now(); look(e.clientX, e.clientY); });
  if (!hover() && !reduced()) { const wander = setInterval(() => {
    if (!btn.isConnected) return clearInterval(wander);
    if (!ready() || face || Date.now() - last < 2500) return;
    const all = scene.querySelectorAll('.idn__c:not(.is-iso)'), r = all[Math.floor(Math.random() * all.length)].getBoundingClientRect();
    look(r.left + r.width / 2, r.top + r.height / 2);
  }, 2200); }
  return set;
}

// Isotipo como personaje: se inclina hacia el cursor; al tocarlo, rebote gelatinoso.
function iso(box) {
  const m = box.querySelector('.cs-iso__m'), b = box.querySelector('.cs-iso__b');
  if (hover()) {
    box.addEventListener('pointermove', (e) => {
      const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      m.style.transform = `translate(${(x * 22).toFixed(1)}px, ${(y * 16).toFixed(1)}px) rotate(${(x * 16).toFixed(1)}deg)`;
    });
    box.addEventListener('pointerleave', () => (m.style.transform = ''));
  }
  b.addEventListener('click', () => { b.classList.remove('is-jelly'); void b.offsetWidth; b.classList.add('is-jelly'); });
}

// Formas de marca: cada toque la pinta con el siguiente color de la paleta.
function shapes(box, cols) {
  box.querySelectorAll('.cs-shapes__s').forEach((s) => {
    const set = () => s.style.setProperty('--col', cols[+s.dataset.c % cols.length] || 'var(--ink)');
    set();
    s.addEventListener('click', () => { s.dataset.c = (+s.dataset.c + 1) % cols.length; set(); s.classList.remove('is-pop'); void s.offsetWidth; s.classList.add('is-pop'); });
  });
}

// Patrón: las piezas cercanas al cursor (o al dedo) se apartan y giran.
function pattern(box) {
  const ps = [...box.querySelectorAll('.cs-pat__p')];
  let pos = null, raf = 0, ctr = [];
  const measure = () => { const b = box.getBoundingClientRect(); ctr = ps.map((p) => { const r = p.getBoundingClientRect(); return [r.left - b.left + r.width / 2, r.top - b.top + r.height / 2]; }); };
  const R = () => box.clientWidth * 0.22;
  const draw = () => {
    raf = 0;
    ps.forEach((p, i) => {
      if (!pos) { p.style.transform = ''; return; }
      const dx = ctr[i][0] - pos[0], dy = ctr[i][1] - pos[1], d = Math.hypot(dx, dy), k = Math.max(0, 1 - d / R());
      if (!k) { p.style.transform = ''; return; }
      const f = k * k * 46 / (d || 1);
      p.style.transform = `translate(${(dx * f).toFixed(1)}px, ${(dy * f).toFixed(1)}px) rotate(${(k * 70).toFixed(0)}deg) scale(${(1 + k * 0.25).toFixed(2)})`;
    });
  };
  const at = (e) => { const b = box.getBoundingClientRect(); pos = [e.clientX - b.left, e.clientY - b.top]; if (!ctr.length) measure(); if (!raf) raf = requestAnimationFrame(draw); };
  box.addEventListener('pointerenter', measure);
  box.addEventListener('pointermove', at);
  box.addEventListener('pointerdown', (e) => { measure(); at(e); });
  const leave = () => { pos = null; if (!raf) raf = requestAnimationFrame(draw); };
  box.addEventListener('pointerleave', leave); box.addEventListener('pointercancel', leave); box.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') leave(); });
  addEventListener('resize', () => (ctr = []), { passive: true });
}

// Feed: la sección se "fija" y el scroll vertical la recorre en horizontal, también en celular (ahí además se puede
// deslizar de costado con el dedo, que mueve el mismo scroll, y el recorrido es un poco más corto).
function hscroll(sec) {
  const pin = sec.querySelector('.hs__pin'), track = sec.querySelector('.hs__track'), bar = sec.querySelector('.hs__bar i');
  const mq = matchMedia('(min-width: 761px)');
  let dist = 0, len = 1, from = 0;
  const draw = () => {
    const p = Math.min(1, Math.max(0, (from - sec.getBoundingClientRect().top) / len));
    track.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
    bar.style.transform = `scaleX(${p.toFixed(3)})`;
  };
  const size = () => {
    const h = pin.offsetHeight;
    dist = Math.max(0, track.scrollWidth - pin.clientWidth); len = Math.max(1, dist * (mq.matches ? 1 : 0.7));
    pin.style.setProperty('--ph', `${h}px`); from = parseFloat(getComputedStyle(pin).top) || 0;
    sec.style.height = `${len + h}px`; draw();
  };
  new ResizeObserver(size).observe(track);
  size();
  onScroll(sec, draw);
  let x = null, v = 0, t = 0;
  pin.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') { x = e.clientX; v = 0; t = e.timeStamp; } });
  pin.addEventListener('pointermove', (e) => {
    if (x === null || e.pointerType !== 'touch') return;
    const d = (x - e.clientX) * (len / Math.max(1, dist)); v = d / Math.max(1, e.timeStamp - t); t = e.timeStamp; x = e.clientX;
    scrollBy({ top: d, behavior: 'instant' });
  });
  pin.addEventListener('pointerup', () => { if (x !== null && Math.abs(v) > 0.2) scrollBy({ top: v * 260, behavior: 'smooth' }); x = null; });
  pin.addEventListener('pointercancel', () => (x = null));
}
// En celular las opciones van arriba de lo que se mira: al elegir, el bloque se acomoda bajo la barra y se ven las dos cosas.
const focusTop = (box) => { if (matchMedia('(max-width: 760px)').matches) box.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' }); };

// Carruseles con interfaz de Instagram: uno visible a la vez (las slides viven en <template>); la lista cambia de
// carrusel. Deslizar / arrastrar / flechas sobre la imagen; contador arriba y puntitos abajo.
function carousel(c) {
  const tr = c.querySelector('.car__track'), num = c.querySelector('.car__n'), dotsBox = c.querySelector('.car__dots');
  const tpls = c.querySelectorAll('template'), btns = c.querySelectorAll('.cs-cars__b');
  const like = c.querySelector('.ig__like'), stats = c.querySelectorAll('[data-stat]');
  const solo = c.classList.contains('is-solo');
  let n = 0, dots = [], nums = [];
  const fmt = (v) => (v ? String(v) : '');
  const at = () => Math.round(tr.scrollLeft / tr.clientWidth);
  const go = (k) => tr.scrollTo({ left: Math.max(0, Math.min(n - 1, k)) * tr.clientWidth, behavior: reduced() ? 'auto' : 'smooth' });
  const sync = () => {
    const k = at(); num.textContent = `${k + 1}/${n}`;
    dots.forEach((d, j) => d.classList.toggle('is-on', j === k));
    if (solo) btns.forEach((b, j) => { b.classList.toggle('is-on', j === k); b.setAttribute('aria-pressed', j === k); });
    c.classList.toggle('is-first', k === 0); c.classList.toggle('is-last', k >= n - 1);
  };
  const load = (k) => {
    const t = tpls[k];
    tr.replaceChildren(t.content.cloneNode(true)); tr.scrollLeft = 0;
    n = tr.children.length;
    c.querySelector('.car__t').textContent = t.dataset.title; c.querySelector('.car__p').textContent = t.dataset.text;
    tr.setAttribute('aria-label', t.dataset.title);
    nums = t.dataset.stats.split(',').map(Number);
    stats.forEach((s, j) => (s.textContent = fmt(nums[j])));
    like.classList.remove('is-on'); like.setAttribute('aria-pressed', 'false');
    dotsBox.innerHTML = '<i></i>'.repeat(n); dots = [...dotsBox.children];
    if (!solo) btns.forEach((b, j) => { b.classList.toggle('is-on', j === k); b.setAttribute('aria-pressed', j === k); });
    sync();
  };
  like.addEventListener('click', () => {
    const on = !like.classList.contains('is-on');
    like.classList.toggle('is-on', on); like.setAttribute('aria-pressed', on);
    stats[0].textContent = fmt(nums[0] + (on ? 1 : 0));
  });
  btns.forEach((b) => b.addEventListener('click', () => { if (solo) go(+b.dataset.s); else load(+b.dataset.k); focusTop(c); }));
  c.querySelectorAll('.car__b').forEach((b) => b.addEventListener('click', () => go(at() + +b.dataset.dir)));
  tr.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(at() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(at() - 1); } });
  tr.addEventListener('scroll', sync, { passive: true });
  // Arrastrar con el mouse (en táctil desliza nativo). Si se arrastró, el clic no abre el visor.
  let x0 = null, s0 = 0, moved = false;
  tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = tr.scrollLeft; moved = false; });
  tr.addEventListener('pointermove', (e) => {
    if (x0 === null) return;
    if (!moved && Math.abs(e.clientX - x0) > 6) { moved = true; tr.classList.add('is-drag'); tr.setPointerCapture(e.pointerId); }
    if (moved) tr.scrollLeft = s0 - (e.clientX - x0);
  });
  const up = (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; tr.classList.remove('is-drag'); if (moved) go(Math.round(s0 / tr.clientWidth) + (dx < -40 ? 1 : dx > 40 ? -1 : 0)); };
  tr.addEventListener('pointerup', up); tr.addEventListener('pointercancel', up);
  tr.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); moved = false; } }, true);
  load(0);
}

// Historias: avanzan solas mientras se ven (las de video, al terminar el video); costados = anterior/siguiente;
// mantener apretado = pausa.
function story(el, root) {
  const ss = el.querySelectorAll('.story__s'), bars = el.querySelectorAll('.story__bars b'), th = root.querySelectorAll('.story-th__b'), pp = el.querySelector('.story__pp');
  const n = ss.length, DUR = 5000, snd = el.querySelector('.story__snd');
  let i = 0, t = 0, last = 0, vis = false, hold = false, held = false, paused = false; // held: tras mantener apretado, soltar no cambia de historia
  let soundOn = false;
  const vid = () => ss[i].querySelector('video');
  const applySound = () => {
    const v = vid(); if (v) v.muted = !soundOn;
    el.classList.toggle('is-sound', soundOn); snd.setAttribute('aria-pressed', soundOn); snd.setAttribute('aria-label', soundOn ? 'Silenciar' : 'Activar sonido');
  };
  snd.addEventListener('click', () => { soundOn = !soundOn; if (soundOn) soundOnly(el); applySound(); });
  onSound(el, () => { if (soundOn) { soundOn = false; applySound(); } });
  const running = () => vis && !hold && !paused;
  const syncVideo = () => { const v = vid(); if (v) running() ? vOn(v) : v.pause(); };
  const show = (k) => {
    const prev = vid(); if (prev) vOff(prev);
    i = (k + n) % n; t = 0;
    ss.forEach((s, j) => s.classList.toggle('is-on', j === i));
    th.forEach((b, j) => b.classList.toggle('is-on', j === i));
    bars.forEach((b, j) => (b.style.transform = `scaleX(${j < i ? 1 : 0})`));
    const v = vid(); if (v) { v.loop = false; v.currentTime = 0; v.muted = !soundOn; v.onended = () => show(i + 1); }
    syncVideo();
  };
  const tick = (now) => {
    if (!el.isConnected) return;
    const dt = last ? now - last : 0; last = now;
    const v = vid();
    if (v) t = v.duration ? v.currentTime / v.duration : 0;
    else if (running()) { t += dt / DUR; if (t >= 1) show(i + 1); }
    bars[i].style.transform = `scaleX(${Math.min(1, t).toFixed(3)})`;
    requestAnimationFrame(tick);
  };
  el.querySelector('.story__nav--p').addEventListener('click', () => { if (!held) show(i - 1); });
  el.querySelector('.story__nav--n').addEventListener('click', () => { if (!held) show(i + 1); });
  th.forEach((b) => b.addEventListener('click', () => { show(+b.dataset.go); const w = el.closest('.cs-stories'); if (matchMedia('(max-width: 760px)').matches && w) focusTop(w); else el.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); }));
  pp.addEventListener('click', () => { paused = !paused; el.classList.toggle('is-paused', paused); pp.setAttribute('aria-label', paused ? 'Reproducir' : 'Pausar'); syncVideo(); });
  let holdT;
  el.addEventListener('pointerdown', (e) => { if (pp.contains(e.target) || snd.contains(e.target)) return; holdT = setTimeout(() => { hold = true; el.classList.add('is-hold'); syncVideo(); }, 220); });
  const release = () => { clearTimeout(holdT); if (hold) { hold = false; held = true; el.classList.remove('is-hold'); syncVideo(); setTimeout(() => (held = false), 50); } };
  el.addEventListener('pointerup', release); el.addEventListener('pointerleave', release); el.addEventListener('pointercancel', release);
  seen(el, (v) => { vis = v; syncVideo(); });
  show(0);
  requestAnimationFrame(tick);
}

// Reels: uno grande (tocar = pausa/reproducir, sonido, línea de tiempo arrastrable con el tiempo) y una grilla que
// funciona como selector: al tocar un reel chico, pasa al lugar del grande y el grande ocupa su lugar. Los chicos
// muestran una vista previa muda de los primeros segundos (al pasar el mouse; en táctil, mientras se ven).
function reels(box) {
  const main = box.querySelector('.rl__main'), v = main.querySelector('video'), pp = main.querySelector('.rl__pp'), snd = main.querySelector('.rl__snd');
  const seek = main.querySelector('.rl__seek'), fill = main.querySelector('.rl__bar i'), knob = main.querySelector('.rl__bar b'), time = main.querySelector('.rl__time'), cap = main.querySelector('.rl__cap');
  const PREV = 3; // segundos de vista previa
  let vis = false, userPaused = false, uiT = 0;
  const mmss = (s) => `${Math.floor((s || 0) / 60)}:${String(Math.floor((s || 0) % 60)).padStart(2, '0')}`;
  const sync = () => { const on = !v.paused; main.classList.toggle('is-playing', on); pp.setAttribute('aria-label', on ? 'Pausar' : 'Reproducir'); };
  const draw = () => {
    const p = v.duration ? v.currentTime / v.duration : 0;
    fill.style.transform = `scaleX(${p.toFixed(4)})`; knob.style.left = `${(p * 100).toFixed(2)}%`;
    time.textContent = `${mmss(v.currentTime)} / ${mmss(v.duration)}`; seek.setAttribute('aria-valuenow', Math.round(p * 100));
  };
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
  v.addEventListener('timeupdate', draw); v.addEventListener('loadedmetadata', draw);
  const start = () => vOn(v);
  const toggle = () => { if (v.paused) { userPaused = false; start(); } else { userPaused = true; v.pause(); } };
  // En táctil (sin hover) los controles aparecen al tocar y se ocultan solos.
  const showUi = () => { main.classList.add('is-ui'); clearTimeout(uiT); uiT = setTimeout(() => main.classList.remove('is-ui'), 2800); };
  main.querySelector('.rl__tap').addEventListener('click', () => { toggle(); if (!hover()) showUi(); });
  pp.addEventListener('click', toggle);
  snd.addEventListener('click', () => {
    v.muted = !v.muted;
    main.classList.toggle('is-sound', !v.muted); snd.setAttribute('aria-pressed', !v.muted); snd.setAttribute('aria-label', v.muted ? 'Activar sonido' : 'Silenciar');
    if (!v.muted) { soundOnly(main); userPaused = false; start(); }
  });
  onSound(main, () => { if (!v.muted) snd.click(); });
  // Línea de tiempo: clic o arrastre.
  const to = (e) => {
    const r = seek.querySelector('.rl__bar').getBoundingClientRect(), p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const set = () => { v.currentTime = p * v.duration; draw(); };
    if (v.duration) set(); else { start(); v.addEventListener('loadedmetadata', set, { once: true }); }
  };
  let drag = false;
  seek.addEventListener('pointerdown', (e) => { drag = true; seek.setPointerCapture(e.pointerId); main.classList.add('is-seek'); to(e); showUi(); });
  seek.addEventListener('pointermove', (e) => { if (drag) { to(e); showUi(); } });
  const end = () => { drag = false; main.classList.remove('is-seek'); };
  seek.addEventListener('pointerup', end); seek.addEventListener('pointercancel', end);
  seek.addEventListener('keydown', (e) => {
    if (!v.duration || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault(); v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + (e.key === 'ArrowRight' ? 5 : -5))); draw();
  });
  seen(main, (on) => { vis = on; if (!on) v.pause(); else if (!userPaused && !reduced()) start(); }, 0.5);

  box.querySelectorAll('.rl__th').forEach((th) => {
    const tv = th.querySelector('video');
    const preview = (on) => { if (reduced()) return; if (on) vOn(tv); else vOff(tv); };
    tv.addEventListener('timeupdate', () => { if (tv.currentTime > PREV) tv.currentTime = 0; });
    if (hover()) { th.addEventListener('pointerenter', () => preview(true)); th.addEventListener('pointerleave', () => preview(false)); }
    else seen(th, preview, 0.6);
    th.addEventListener('click', () => {
      // Intercambio: el chico pasa a grande y el grande toma su lugar.
      const big = { src: v.dataset.src, poster: v.poster, alt: main.dataset.alt }, small = { src: tv.dataset.src, poster: tv.poster, alt: th.dataset.alt };
      vOff(tv); vOff(v);
      tv.dataset.src = big.src; tv.poster = big.poster; tv.setAttribute('aria-label', big.alt);
      th.dataset.alt = big.alt; th.setAttribute('aria-label', `Ver en grande: ${big.alt}`); th.querySelector('.rl__tcap').textContent = big.alt;
      v.dataset.src = small.src; v.poster = small.poster; v.setAttribute('aria-label', small.alt);
      if (!tv.poster) grab(tv); if (!v.poster) grab(v);
      main.dataset.alt = small.alt; cap.textContent = small.alt; draw();
      main.classList.remove('is-swap'); void main.offsetWidth; main.classList.add('is-swap');
      userPaused = false; start(); // lo eligió el usuario: arranca aunque el sistema pida menos movimiento
      if (matchMedia('(max-width: 760px)').matches) focusTop(box); else if (!vis) main.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
    });
  });
}

// Stickers: se despegan de la plancha y se pegan en el cuaderno (se pueden volver a mover). Soltados fuera del
// cuaderno vuelven a su lugar; con un toque se pegan solos. "Limpiar cuaderno" los devuelve todos.
function stickers(box) {
  const book = box.querySelector('.nb__page'), nb = box.querySelector('.nb'), clear = box.querySelector('.nb__clear');
  const cells = [...box.querySelectorAll('.sheet__c')];
  let z = 10;
  const home = (i) => { const c = cells[i]; c.classList.remove('is-empty'); };
  const update = () => nb.classList.toggle('has-stk', !!book.querySelector('.nb__s'));
  // Caja real de la imagen (sin la rotación): centro en pantalla y tamaño propio.
  const real = (el) => { const r = el.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight; return { w, h, x: r.left + r.width / 2 - w / 2, y: r.top + r.height / 2 - h / 2 }; };
  // La hoja está apoyada torcida: pasa un punto de la pantalla a las medidas de la hoja y al revés.
  const ang = () => (parseFloat(getComputedStyle(nb).rotate) || 0) * Math.PI / 180;
  const turn = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const mid = () => { const b = book.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
  const tilt12 = () => Math.round(Math.random() * 24 - 12);
  const deg = (el) => parseFloat(getComputedStyle(el).rotate) || 0;
  const state = (img) => { const r = real(img); return { x: r.x + r.w / 2, y: r.y + r.h / 2, k: parseFloat(getComputedStyle(img).scale) || 1, a: deg(img) + deg(img.closest('.sheet, .nb')), p: 0 }; };
  // Despegue: mientras se tira, el sticker sigue pegado y se dobla desde el borde (p: 0 plano → 1 doblado entero) mostrando el
  // reverso; pasado FREE se suelta, se endereza y sigue al puntero. on = { hide, show, home, tap, drop }.
  const FREE = 0.6, WAY = [0.8, -0.6];
  const peel = (img, e, grow, tilt, on) => {
    const A = state(img), O = { ...A }, w = img.offsetWidth, h = img.offsetHeight, f = document.createElement('div');
    f.className = 'stk-fly'; f.style.width = `${w}px`; f.style.height = `${h}px`;
    f.innerHTML = `<img src="${esc(img.getAttribute('src'))}" alt=""><span><i style="--mask:url('${esc(img.getAttribute('src'))}')"></i></span>`;
    const front = f.firstChild, wrap = f.lastChild, rev = wrap.firstChild;
    let dx = 0, dy = 0, far = 0, dir = WAY, way = Math.atan2(WAY[1], WAY[0]), aim = way, last = performance.now(), free = false, T = null, up = null, over = false;
    const paint = () => {
      f.style.transform = `translate(${A.x - w / 2}px, ${A.y - h / 2}px) rotate(${A.a}deg) scale(${A.k})`;
      const on2 = A.p > 0.004; wrap.style.visibility = on2 ? '' : 'hidden';
      if (!on2) { front.style.clipPath = ''; return; }
      const [ux, uy] = turn(...dir, -A.a * Math.PI / 180), R = Math.abs(w / 2 * ux) + Math.abs(h / 2 * uy), s = R * (2 * A.p - 1), L = 2000;
      const half = (k) => `polygon(${[[-L, 0], [L, 0], [L, k * L], [-L, k * L]].map(([a, b]) => `${(w / 2 + s * ux - uy * a + ux * b).toFixed(1)}px ${(h / 2 + s * uy + ux * a + uy * b).toFixed(1)}px`).join(', ')})`;
      front.style.clipPath = half(1); rev.style.clipPath = half(-1);
      rev.style.transform = `matrix(${1 - 2 * ux * ux}, ${-2 * ux * uy}, ${-2 * ux * uy}, ${1 - 2 * uy * uy}, ${2 * s * ux}, ${2 * s * uy})`;
      const q = A.p * 100; // luz del rollo: brillo antes del doblez y sombra en el doblez
      rev.style.background = `linear-gradient(${Math.atan2(ux, -uy)}rad, #eef1f5 ${q - 46}%, #dfe4ec ${q - 26}%, #fff ${q - 13}%, #f3f5f8 ${q - 6}%, #b9c3d2 ${q}%)`;
    };
    // Cuánto pide doblarse según lo que se tiró del sticker.
    const pull = () => { const m = Math.hypot(dx, dy), [ux, uy] = turn(Math.cos(aim), Math.sin(aim), -A.a * Math.PI / 180); return Math.min(1, m * 0.45 / (Math.abs(w / 2 * ux) + Math.abs(h / 2 * uy))); };
    const to = (target, ms, done) => { T = { from: { ...A }, target, ms: reduced() ? 0 : ms, t: performance.now(), done }; };
    const end = (fn) => { over = true; fn(); f.remove(); };
    const goHome = () => { f.classList.remove('is-up'); to(() => state(on.home()), 420, () => end(on.show)); };
    const settle = () => {
      if (up === 'cancel') return goHome();
      const [bx, by] = mid(), W = book.offsetWidth, H = book.offsetHeight, [lx, ly] = turn(A.x - bx, A.y - by, -ang());
      if (Math.abs(lx) > W / 2 || Math.abs(ly) > H / 2) return goHome();
      f.classList.remove('is-up');
      to(() => ({ k: grow }), 160, () => end(() => on.drop({ x: (lx + W / 2 - w * grow / 2) / W, y: (ly + H / 2 - h * grow / 2) / H, w: w * grow / W }, tilt)));
    };
    const loose = () => { free = true; f.classList.add('is-up'); to(() => ({ x: O.x + dx, y: O.y + dy, p: 0, k: grow * 1.1, a: tilt + deg(nb) }), 460, () => { if (up) settle(); }); };
    const tick = (now) => {
      if (T) {
        const { from, target, ms, t, done } = T, u = ms ? Math.min(1, Math.max(0, now - t) / ms) : 1, v = 1 - (1 - u) ** 3, z = target();
        for (const k in z) A[k] = from[k] + (z[k] - from[k]) * v;
        if (u === 1) { T = null; done?.(); }
      } else if (free) { A.x = O.x + dx; A.y = O.y + dy; } else {
        // Apenas se agarra, la punta se levanta sola; después acompaña al puntero, con un tope de velocidad para que siempre se vea.
        const dt = Math.min(0.05, (now - last) / 1000), gap = Math.atan2(Math.sin(aim - way), Math.cos(aim - way));
        way += gap * Math.min(1, dt * 14); dir = [Math.cos(way), Math.sin(way)];
        const goal = Math.max(0.27, pull());
        A.p += Math.max(-1.6, Math.min(1.6, (goal - A.p) * 16)) * dt;
        if (A.p >= FREE || (reduced() && far > 5)) loose();
      }
      last = now;
      if (over) return;
      paint(); requestAnimationFrame(tick);
    };
    const move = (ev) => {
      dx = ev.clientX - e.clientX; dy = ev.clientY - e.clientY; const m = Math.hypot(dx, dy); far = Math.max(far, m);
      if (m > 5 && !free && A.p < 0.4) aim = Math.atan2(dy, dx);
    };
    const drop = (ev) => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', drop); removeEventListener('pointercancel', drop);
      up = ev.type === 'pointerup' ? 'up' : 'cancel';
      if (free) { if (!T) settle(); return; }
      if (up === 'up' && pull() >= FREE) return; // lo soltó rápido: termina de despegarse y cae ahí
      if (up === 'up' && far < 6 && on.tap) { const [x, y] = on.tap(); dx = x - O.x; dy = y - O.y; to(() => ({ p: FREE }), 480, loose); } else to(() => ({ p: 0, k: 1 }), 240, () => end(on.show));
    };
    paint(); document.body.append(f); on.hide(); requestAnimationFrame(tick);
    addEventListener('pointermove', move); addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  };
  // Toque simple: se despega y se pega solo en el lugar más libre de la hoja. Devuelve ese punto en la pantalla.
  const SPOTS = [[.3, .3], [.68, .28], [.48, .52], [.78, .55], [.27, .62], [.6, .76], [.34, .84], [.82, .8], [.52, .24], [.24, .46], [.8, .4], [.62, .62]];
  const coming = []; // lugares hacia los que ya va volando otro
  const spot = () => {
    const W = book.offsetWidth, H = book.offsetHeight, taken = [...book.querySelectorAll('.nb__s')].map((s) => [(s.offsetLeft + s.offsetWidth / 2) / W, (s.offsetTop + s.offsetHeight / 2) / H]).concat(coming);
    const room = (p) => Math.min(9, ...taken.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1]))), best = SPOTS.reduce((a, b) => (room(b) > room(a) + 0.001 ? b : a));
    coming.push(best); setTimeout(() => coming.shift(), 1200);
    const [bx, by] = mid(), [x, y] = turn((best[0] - .5) * W, (best[1] - .5) * H, ang());
    return [bx + x, by + y];
  };
  const stick = (src, i, pos, rot) => {
    const s = document.createElement('img');
    s.className = 'nb__s'; s.src = src; s.alt = ''; s.draggable = false; s.dataset.i = i;
    Object.assign(s.style, { left: `${(pos.x * 100).toFixed(2)}%`, top: `${(pos.y * 100).toFixed(2)}%`, width: `${(pos.w * 100).toFixed(2)}%`, zIndex: ++z });
    s.style.setProperty('--rot', `${rot}deg`);
    book.append(s); update();
    s.addEventListener('pointerdown', (e) => {
      e.preventDefault(); let out = false; const cell = cells[i].querySelector('img');
      peel(s, e, 1, rot, {
        hide: () => { s.style.visibility = 'hidden'; }, home: () => { out = true; return cell; },
        show: () => { if (out) { s.remove(); update(); home(i); } else s.style.visibility = ''; },
        drop: (p, r) => { s.remove(); stick(src, i, p, r); },
      });
    });
  };
  cells.forEach((c, i) => {
    const img = c.querySelector('img');
    img.addEventListener('pointerdown', (e) => {
      if (c.classList.contains('is-empty')) return;
      e.preventDefault();
      peel(img, e, 1.2, tilt12(), { hide: () => c.classList.add('is-empty'), show: () => home(i), home: () => img, tap: spot, drop: (p, r) => stick(img.getAttribute('src'), i, p, r) });
    });
  });
  clear.addEventListener('click', () => { book.querySelectorAll('.nb__s').forEach((s) => { home(+s.dataset.i); s.remove(); }); update(); });
}

// Marca + paleta: la paleta se va abriendo sola y la marca se pinta de ese color. Cambia sola cada 3 s (o marca.ms) o con un clic
// (en un color o en la marca), nunca al pasar el mouse. Nada se mueve (pedido de Ramiro): solo cambia el color.
function mountMarca(box, pals) {
  const C = JSON.parse(box.dataset.mk), imgs = [...box.querySelectorAll(':scope > i')], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, id = 0, vis = false;
  const set = (n) => {
    i = n % C.length; const [bg, ray, ink] = C[i];
    box.style.setProperty('--mb', bg); box.style.setProperty('--mr', ray); box.style.setProperty('--ml', ink);
    pals.forEach((o, k) => o.classList.toggle('is-open', k === i)); imgs.forEach((o, k) => o.classList.toggle('is-on', k === i));
  };
  const play = () => { clearInterval(id); if (vis && !calm) id = setInterval(() => (box.isConnected ? set(i + 1) : clearInterval(id)), +box.dataset.ms || 3000); };
  set(imgs.length ? 0 : 1);
  seen(box, (on) => { vis = on; play(); });
  box.addEventListener('click', () => { set(i + 1); play(); });
  pals.forEach((b, k) => b.addEventListener('click', () => { if (k !== i) set(k); play(); }));
  // data-hov (Plinth): también cambia al pasar el mouse por la paleta, y espera ahí hasta que sale
  if ('hov' in box.dataset) pals.forEach((b, k) => {
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { clearInterval(id); if (k !== i) set(k); } });
    b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') play(); });
  });
}
