// Piezas de interfaz compartidas por todas las páginas de la réplica.
import { esc, list, media } from '/src/core/dom.js';

export { esc, list };
export const R = (path = '') => path || '/'; // rutas del sitio (la réplica es la página principal en :8080)

const has = (m) => m && (m.src || m.svg);
// SVG de demo: llenar el recuadro (como object-fit: cover).
const cover = (m) => (m.svg ? { ...m, svg: m.svg.replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"') } : m);
export const visual = (p) => [p.mockups?.[0], p.applications?.[0], p.gallery?.[0], p.social?.[0], p.cover, p.logo].find(has);
export const pic = (m, label = '') => (m ? media({ ...cover(m), type: undefined }, label) : `<div class="media media--empty" role="img" aria-label="${esc(label)}"></div>`);
export const logoOf = (p) => [p.logo, p.gallery?.[0]].find(has);

export const arrow = (cls = '') => `<span class="disc ${cls}" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
export const btn = (label, href, { cls = '', attrs = '' } = {}) =>
  `<a class="btn ${cls}" href="${href}" ${attrs}><span class="btn__t">${esc(label)}</span>${arrow()}</a>`;

// *palabra* → cursiva serif (combinación "PORTfolio").
export const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em class="it">$1</em>');
export const plain = (s) => String(s).replace(/\*/g, '');

// Titular gigante: cada línea por separado (las letras suben desde una máscara, ver motion.js).
// pills: [{ t, at: [línea, left%], r: grados }]
export const bigTitle = (lines, { tag = 'h1', cls = '', pills = [], id = '' } = {}) => `
<${tag} class="big ${cls}" ${id ? `id="${id}"` : ''} aria-label="${esc(plain(lines.join(' ')))}" data-chars>
  ${list(lines, (l, i) => `<span class="big__line" aria-hidden="true">${rich(l)}${list(pills.filter((p) => p.at[0] === i), (p) =>
    `<span class="tag" style="left:${p.at[1]}%;--r:${p.r || 0}deg">${esc(p.t)}</span>`)}</span>`)}
</${tag}>`;

// Encabezado de sección: rótulo a la izquierda + título centrado.
export const head = (eyebrow, lines, cls = '') => `
<div class="shead ${cls}">
  <p class="eyebrow" data-rise>${esc(eyebrow)}</p>
  ${bigTitle(lines, { tag: 'h2', cls: 'big--section' })}
</div>`;

// Ilustración provisoria (lugar reservado): usa las ilustraciones de tinta del sitio. Reemplazar por las propias.
const ART = { bloom: '/assets/illustrations/bloom.svg', sprig: '/assets/illustrations/sprig.svg', moth: '/assets/illustrations/moth.svg' };
export const ill = (name, cls = '', par = '') => `<img class="ill ${cls}" src="${ART[name]}" alt="" aria-hidden="true" draggable="false" data-pop${par ? ` data-par="${par}"` : ''}>`;

// Trazos de línea gruesa (ornamento propio, se dibujan con el scroll o al cargar).
const LOOPS = {
  a: 'M-40 120 C 120 40, 260 140, 210 260 S 40 380, 110 470 S 330 520, 300 640',
  b: 'M420 -20 C 300 90, 180 60, 200 180 S 420 260, 360 380 S 120 420, 170 560',
  c: 'M-30 300 C 160 160, 360 420, 520 260 S 760 80, 880 260 S 1100 460, 1300 300',
};
export const loop = (k, cls = '', vb = '0 0 440 620') =>
  `<svg class="loop ${cls}" viewBox="${vb}" aria-hidden="true" preserveAspectRatio="none"><path d="${LOOPS[k]}" pathLength="1" data-draw/></svg>`;

// Tarjeta de proyecto: pieza grande (p.card si existe; video = loop mudo) + logo en círculo + NOMBRE + RUBRO
// + datos (año · servicios) + flecha.
// Portada: el logo del proyecto en negro sobre blanco; al hover aparece su versión a color (la del hero) y pasan las piezas (preview.js).
// Sin logo (p. ej. Popurrí) se usa p.card o la primera pieza.
export const brandOf = (p) => {
  const H = p.showcase?.hero;
  if (!H?.logo) return null;
  return { logo: H.logo, bg: H.bg || p.showcase.colors?.azul || 'var(--accent-tint)' };
};
const cardMedia = (p) => {
  const b = brandOf(p);
  if (b) {
    // Dos capas iguales: logo negro sobre blanco y, encima, la versión a color que se abre al pasar el mouse (preview.js).
    const img = (alt) => `<img src="${esc(b.logo)}" alt="${alt}" loading="lazy" decoding="async" draggable="false">`;
    return `<span class="pcard__brand">${img(`Logo de ${esc(p.title)}`)}</span><span class="pcard__brand pcard__rv" style="background:${esc(b.bg)}" aria-hidden="true">${img('')}</span>`;
  }
  const m = p.card || visual(p);
  if (m?.type === 'video') return `<video class="media" src="${esc(m.src)}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(m.alt || p.title)}"></video>`;
  return pic(m, p.title);
};
export const card = (p, i = 0) => {
  const page = p.kind === 'full';
  const tag = page ? 'a' : 'button';
  const attrs = page ? `href="${R(`/work/${p.slug}`)}"` : `type="button" data-gallery="${esc(p.slug)}" aria-label="Ver piezas de ${esc(p.title)}"`;
  const meta = [p.showcase ? p.showcase.year : p.year, ...(p.services || []).slice(0, 2)].filter(Boolean).join(' · ');
  return `<li class="pcard-cell" data-rise style="--i:${i % 3}">
  <${tag} class="pcard" ${attrs}>
    <span class="pcard__media">${cardMedia(p)}</span>
    <span class="pcard__foot">
      <span class="pcard__logo">${pic(logoOf(p), '')}</span>
      <span class="pcard__txt"><span class="pcard__name">${esc(p.title)}</span><span class="pcard__sector">${esc(p.sector || '')}</span></span>
      ${meta ? `<span class="pcard__meta">${esc(meta)}</span>` : ''}
      ${arrow('disc--accent')}
    </span>
  </${tag}>
</li>`;
};
export const cards = (items, cls = '') => `<ul class="pgrid ${cls}" role="list">${list(items, card)}</ul>`;

export const artOf = (o, alt, d = 0) => { // busca en el proyecto la pieza en vector con ese título
  if (!o || typeof o !== 'object' || d > 9) return null;
  if (o.svg && o.alt === alt) return o;
  for (const k in o) { const r = artOf(o[k], alt, d + 1); if (r) return r; }
  return null;
};

// Botón chico para copiar un dato (mail): el ícono pasa a tilde y avisa "¡Copiado!" (main.js).
export const copyBtn = (text) => `<button class="copy" type="button" data-copy="${esc(text)}" aria-label="Copiar ${esc(text)}"><svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g class="copy__a"><rect x="5.5" y="5.5" width="8" height="8" rx="2"/><path d="M10.5 3.5V3a1.5 1.5 0 0 0-1.5-1.5H4A2 2 0 0 0 2 3.5v5A1.5 1.5 0 0 0 3.5 10"/></g><path class="copy__b" d="M3 8.5 6.5 12 13 4.5" pathLength="1"/></svg><span class="copy__m" role="status"></span></button>`;
