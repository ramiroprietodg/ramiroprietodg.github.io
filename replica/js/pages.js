// Páginas de la réplica: Home (con ficha "Sobre mí"), Work (+ categorías) y Proyecto.
// Cada página devuelve { title, html, cls? }. El contenido real sale de /src/data (+ demo).
import { site } from '/src/data/site.js';
import { categories, getCategory } from '/src/data/categories.js';
import { projects, getProject, byCategory, pageProjects } from '/src/data/projects.js';
import { copy } from './copy.js';
import { esc, list, R, pic, visual, btn, arrow, bigTitle, head, loop, cards, artOf, copyBtn } from './ui.js';
import { showcase, mountShowcase } from './showcase.js';
import { birome } from './birome.js';
import { mix, mountMix } from './mix.js';

const C = copy;
const paras = (v) => list([].concat(v || []), (t) => `<p>${esc(t)}</p>`);
// Carrusel del inicio: piezas elegidas en site.strip. Cada una lleva a su proyecto (o a su sección de Popurrí).
// La segunda vuelta es copia para que la cinta no tenga fin: queda fuera del teclado y de los lectores de pantalla.
const stripArt = (s, p) => {
  if (!s.art) return `<img src="/assets/projects/${s.src}" alt="" loading="lazy" decoding="async" draggable="false" style="${s.pos ? `object-position:${s.pos};` : ''}${s.bg ? `object-fit:contain;padding:16%;background:${s.bg}` : ''}">${s.video ? `<video data-src="/assets/projects/${s.video}" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>` : ''}`;
  const y = { '0%': 'YMin', '100%': 'YMax' }[(s.pos || '').split(' ')[1]] || 'YMid';
  return (artOf(p, s.art)?.svg || '').replace('<svg', `<svg preserveAspectRatio="xMid${y} slice"`);
};
const stripItem = (s, copy) => {
  const [slug, sec] = s.to.split('#'), p = getProject(slug); if (!p) return '';
  const x = p.sections?.find((k) => k.id === sec), name = x?.title || p.title, about = x?.kicker || p.sector || '';
  return `<a class="strip__i" href="${R(`/work/${s.to}`)}" draggable="false" ${copy ? 'tabindex="-1" aria-hidden="true"' : `aria-label="${esc(`${name}: ${s.what}. Ver proyecto`)}"`}>
    <span class="strip__art">${stripArt(s, p)}</span>
    <span class="strip__info"><span class="strip__t"><b>${esc(name)}</b><span>${esc(s.what)}${about ? ` · ${esc(about)}` : ''}</span></span>${arrow('disc--accent')}</span></a>`;
};

// ── Ficha "Sobre mí" (debajo del hero): foto + datos + formación + herramientas + experiencia ──
function profile() {
  const P = C.profile;
  const h = (lines) => bigTitle(lines, { tag: 'h2', cls: 'big--fh' });
  const ct = site.contact;
  const links = [
    ct.email && ['Email', `<a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a>${copyBtn(ct.email)}`],
    ct.phone && ['Teléfono', `<a href="tel:${esc(ct.phone.replace(/[^\d+]/g, ''))}">${esc(ct.phone)}</a>`],
    ct.location && ['Ubicación', esc(ct.location)],
    ...site.socials.filter((s) => s.url && s.url !== '#').map((s) => [s.label, `<a href="${esc(s.url)}" target="_blank" rel="noopener">Ver perfil ↗</a>`]),
  ].filter(Boolean);
  return `
<section class="ficha" id="${P.id}" aria-label="Sobre mí">
  <div class="ficha__col ficha__col--l">
    <div class="fphoto"><figure class="ficha__photo" data-rise="lado"><span class="ficha__img"><img src="${P.photo}" alt="${esc(P.photoAlt)}" loading="lazy" data-par="in"></span><figcaption class="ficha__badge"><i aria-hidden="true"></i>${esc(P.badge)}</figcaption></figure></div>
    <div class="fblock">${h(P.dataTitle)}<dl class="fdata" data-rise="list">${list([...P.data, ...links], ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v.startsWith('<') ? v : esc(v)}</dd></div>`)}</dl></div>
  </div>
  <div class="fblock ficha__about">${h(P.aboutTitle)}<div class="fblock__p" data-rise><p data-fill>${esc(P.about.join(' '))}</p></div></div>
  <div class="ficha__col">
    <div class="fblock">${h(P.eduTitle)}${list(P.edu, (e) => `<div class="fedu" data-rise><p class="fedu__t">${esc(e.t)}</p><p class="fedu__w">${esc(e.where)}</p><span class="fdate">${esc(e.when)}</span></div>`)}</div>
    <div class="fblock">${h(P.areasTitle)}<ul class="fchips" role="list" data-rise="list">${list(P.skills, (s) => `<li>${esc(s)}</li>`)}</ul></div>
    <div class="fblock">${h(P.softTitle)}<ul class="fsoft" role="list" data-rise="list">${list(P.soft, (s) => `<li>${esc(s)}</li>`)}</ul></div>
  </div>
  <div class="ficha__col">
    <div class="fblock">${h(P.toolsTitle)}<ul class="ftools" role="list" data-rise="list">${list(P.tools, ([k, n]) => `<li><span class="ftools__k" aria-hidden="true">${esc(k)}</span>${esc(n)}</li>`)}</ul></div>
  </div>
  <div class="fblock ficha__exp">${h(P.expTitle)}<div class="fexp" data-steps>${list(P.exp, (x, i) => `<article class="fjob" data-rise style="--i:${i}">
      <header class="fjob__head"><div class="fjob__top"><span class="fjob__n">${String(i + 1).padStart(2, '0')}</span><span class="fdate">${esc(x.when)}</span></div><h3 class="fjob__org">${esc(x.org)}</h3><p class="fjob__role">${esc(x.role)} <span class="fmeta">· ${esc(x.where)}</span></p></header>
      <ul class="fjob__list">${list(x.points, (p) => `<li>${esc(p)}</li>`)}</ul></article>`)}</div></div>
</section>`;
}

// ── Home ──
function home() {
  const featured = site.featured.map(getProject).filter(Boolean);
  const H = C.home.hero;
  return {
    title: null,
    cls: 'is-home',
    html: `
<section class="hero" aria-labelledby="hero-t">
  <div class="hero__head" data-par="hero">
    <h1 class="big wm" id="hero-t" aria-label="${esc(`${H.big}${H.it} — ${H.lead} ${H.sub}`)}">
      <span class="wm__box" aria-hidden="true"><img class="wm__in" src="/replica/assets/titulo-portfolio.png" width="2310" height="594" alt="" decoding="sync" fetchpriority="high" draggable="false"></span>${birome()}
    </h1>
    <p class="hero__sub" data-rise><span class="hl"><strong>${esc(H.lead)}</strong> ${esc(H.sub)}<img class="hl__i" src="/replica/assets/resaltador-1.png" width="1629" height="54" alt="" draggable="false"></span></p>
  </div>
</section>
<div class="band" aria-hidden="true"><div class="band__track" data-marquee>${list(Array(8).fill(C.home.marquee), (m) => list(m, ([n, w]) => `<img src="/replica/assets/biro/${n}.svg" width="${w}" height="1490" alt="" draggable="false"><i>•</i>`))}</div></div>

${profile()}

<section class="strip" data-rise aria-label="Piezas de mis proyectos">
  <div class="strip__track" data-strip>${list([false, true], (copy) => list(site.strip, (s) => stripItem(s, copy)))}</div>
</section>

<section class="works works--home" id="selected-works">
  <div class="shead shead--left">${bigTitle(C.home.worksTitle, { tag: 'h2', cls: 'big--section big--left' })}</div>
  ${cards(featured.slice(0, 3), 'pgrid--3')}
  <p class="works__all center" data-rise>${btn(C.home.moreBtn, R('/work'), { cls: 'btn--dark' })}</p>
</section>
`,
  };
}

// ── Work / categorías ──
// Encabezado compacto (título + bajada) → filtros → grilla de 2 columnas. Primero los casos completos.
function work(slug) {
  const cat = slug ? getCategory(slug) : null;
  if (slug && !cat) return null;
  const done = (p) => (p.showcase || p.sections ? 0 : 1);
  const items = byCategory(slug).map((p, i) => [p, i]).sort((a, b) => done(a[0]) - done(b[0]) || a[1] - b[1]).map(([p]) => p);
  const f = (href, label, n, on) => `<li><a class="chip ${on ? 'is-on' : ''}" href="${href}" ${on ? 'aria-current="page"' : ''}>${esc(label)} <span class="chip__n">${n}</span></a></li>`;
  return {
    title: cat ? cat.label : 'Trabajos',
    html: `
<section class="whead">
  ${bigTitle([cat ? cat.label : 'Trabajos'], { cls: 'big--accent whead__t' })}
  <p class="whead__intro" data-rise>${esc(C.work.intro)}</p>
</section>
<nav class="chips" aria-label="Filtrar" data-rise><ul role="list">
  ${f(R('/work'), 'Todos', projects.length, !cat)}${list(categories.filter((c) => byCategory(c.slug).length), (c) => f(R(`/work/${c.slug}`), c.label, byCategory(c.slug).length, c === cat))}
</ul></nav>
<section class="wgrid">${items.length ? cards(items, 'pgrid--2 pgrid--work') : '<p class="center">Todavía no hay trabajos en esta categoría.</p>'}</section>`,
    mount: (main) => { const ul = main.querySelector('.chips ul'), on = ul?.querySelector('.is-on'); if (on) ul.scrollLeft = on.offsetLeft - (ul.clientWidth - on.offsetWidth) / 2; }, // en celular los filtros se deslizan: el activo queda a la vista
  };
}

// ── Proyecto ──
// "Más trabajos": todos los demás proyectos en una fila que se desliza de costado (dedo, trackpad o las flechas).
const moreRow = (slug) => {
  const items = [...new Set([...site.featured.map(getProject), ...projects])].filter((x) => x?.kind === 'full' && x.slug !== slug);
  const go = (d, label) => `<button type="button" class="mrow__go" data-mrow="${d}" aria-label="${label}"${d < 0 ? ' disabled' : ''}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d < 0 ? 'M13 8H3M7.5 3.5 3 8l4.5 4.5' : 'M3 8h10M8.5 3.5 13 8l-4.5 4.5'}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  return `<section class="works works--more" aria-label="${esc(C.project.moreTitle.join(' '))}"><div class="mrow__h">${bigTitle(C.project.moreTitle, { tag: 'h2', cls: 'big--section big--left big--accent' })}<div class="mrow__nav">${go(-1, 'Proyectos anteriores')}${go(1, 'Más proyectos')}</div></div>${cards(items, 'pgrid--3 mrow')}</section>`;
};
document.addEventListener('click', (e) => {
  const b = e.target.closest?.('[data-mrow]'); if (!b) return;
  const row = b.closest('.works--more').querySelector('.mrow'), one = row.children[1].offsetLeft - row.children[0].offsetLeft;
  row.scrollBy({ left: +b.dataset.mrow * one * Math.max(1, Math.floor(row.clientWidth / one) - 1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
document.addEventListener('scroll', (e) => {
  const row = e.target; if (!row.classList?.contains('mrow')) return;
  const [a, b] = row.closest('.works--more').querySelectorAll('[data-mrow]');
  a.disabled = row.scrollLeft < 4; b.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 4;
}, { capture: true, passive: true });

function project(slug) {
  const p = getProject(slug);
  if (!p || p.kind !== 'full') return null;
  const P = C.project;
  const d = [].concat(p.description || []);
  const gallery = [...(p.applications || []), ...(p.mockups || []), ...(p.social || []), ...(p.graphics || []), ...(p.logoVariants || [])].filter((m) => m.svg || m.src);
  const more = moreRow(slug);
  // Caso de estudio modular (cabecera con logo + grilla interactiva), ver showcase.js.
  // Popurrí: secciones por proyecto + categorías, ver mix.js.
  if (p.sections) return { title: p.title, cls: 'is-project is-mix', mount: mountMix, html: mix(p, more) };
  if (p.showcase) return { title: p.title, cls: 'is-project is-case', mount: mountShowcase, html: showcase(p, more) };
  return {
    title: p.title,
    cls: 'is-project',
    html: `
<section class="phero">
  <div class="phero__media">${pic(p.cover || visual(p), p.title)}</div>
  ${bigTitle([p.title], { cls: 'big--phero' })}
</section>
<section class="prow"><p class="prow__label" data-rise>${esc(p.sector || '')}</p>
  <div><h2 class="prow__t" data-rise>${esc(P.context)}</h2><div class="prow__p" data-rise>${paras(d[0] || p.concept)}</div></div></section>
<section class="prow"><p class="prow__label" data-rise>${p.year ? `${esc(P.yearLabel)} — ${esc(p.year)}` : ''}</p>
  <div><h2 class="prow__t" data-rise>${esc(P.solution)}</h2><div class="prow__p" data-rise>${paras([...d.slice(1), p.concept].filter(Boolean))}</div></div></section>
<section class="pgal">${list(gallery, (m, i) => `<figure class="pgal__item ${['is-wide', '', '', 'is-third', 'is-third', 'is-third'][i % 6]}" data-rise="mask">${pic(m, m.alt)}</figure>`)}</section>
${p.services?.length ? `<ul class="ptags" role="list">${list(p.services, (s) => `<li class="tag tag--outline">${esc(s)}</li>`)}</ul>` : ''}
${more}`,
  };
}

const notFound = () => ({ title: 'No encontrada', html: `<section class="nf">${bigTitle(['404', 'Acá no hay', 'nada'], { cls: 'big--accent' })}<p class="center" data-rise>${btn('Volver al inicio', R('/'), { cls: 'btn--dark' })}</p></section>` });

// Resolver ruta → página
export function resolve(path) {
  const p = path.replace(/^\/replica/, '').replace(/\/$/, '') || '/';
  let m;
  if (p === '/') return home();
  if (p === '/work') return work();
  if ((m = p.match(/^\/work\/([\w-]+)$/))) return (getCategory(m[1]) ? work(m[1]) : project(m[1])) || notFound();
  return notFound();
}
