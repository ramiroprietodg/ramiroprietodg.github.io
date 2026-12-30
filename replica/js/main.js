// Arranque de la réplica: datos (+ demo), header, panel de contacto, footer, router con transición y galería.
import { site } from '/src/data/site.js';
import { getProject } from '/src/data/projects.js';
import { applyDemo } from '/src/demo/content.js';
import { copy } from './copy.js';
import { esc, list, R, btn, arrow, pic, bigTitle, loop, copyBtn } from './ui.js';
import { resolve } from './pages.js';
import { enter, reveal, reduced } from './motion.js';
import './preview.js'; // previsualización rápida al pasar el mouse por las tarjetas

if (site.prototype.demoContent) applyDemo();
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const C = copy;
const socials = () => site.socials.filter((s) => s.url);

// ── Header ──
$('#header').innerHTML = `
<header class="hdr">
  <nav class="hdr__nav" aria-label="Principal">
    <a class="hdr__a hdr__a--nav" href="${R('/work')}" data-nav="work">Trabajos</a><a class="hdr__a hdr__a--nav" href="${R('/#sobre-mi')}">Sobre mí</a>
    <a class="hdr__a hdr__a--back" href="${R('/work')}" aria-label="${esc(C.project.back)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8H2.5M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span><span class="hdr__long">Volver a </span>trabajos</span></a>
  </nav>
  <a class="hdr__logo" href="${R('/')}" aria-label="${esc(site.name)} — inicio">${esc(C.brand)}</a>
  <div class="hdr__end">
    ${site.cvUrl ? `<a class="hdr__a hdr__cv" href="${esc(site.cvUrl)}" download>${esc(C.cv)}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a>` : ''}
    <button class="btn btn--accent btn--sm" type="button" data-contact><span class="btn__t">${esc(C.cta)}</span>${arrow()}</button>
  </div>
</header>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
  <!-- Grano de tinta: ruido fractal como máscara de alfa sobre el texto (bordes gastados, como el logo "PORTfolio"). -->
  <filter id="grain" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.3 0 0 0 0.82" result="m"/>
    <feComposite in="SourceGraphic" in2="m" operator="in"/>
  </filter></defs></svg>`;

// La barra se esconde al bajar (no tapa el contenido) y vuelve al subir un poco, al acercar el mouse al borde de arriba,
// con el teclado, al principio y al final de la página. Al scrollear, lo que queda detrás se ve desenfocado a través del vidrio (.hdr::before).
const hdr = $('.hdr');
let hy = scrollY, turn = scrollY, hDown = false;
const showHdr = (on = true) => { hdr.classList.toggle('is-off', !on); turn = scrollY; };
const onScroll = () => {
  const y = Math.max(0, scrollY), down = y > hy;
  if (y === hy) return;
  if (down !== hDown) { hDown = down; turn = hy; } // cambió de sentido: se mide desde acá
  hy = y;
  hdr.classList.toggle('is-solid', y > 24);
  hdr.style.setProperty('--read', Math.min(1, y / Math.max(1, $('#footer').offsetTop - innerHeight)).toFixed(4)); // línea de avance (proyectos)
  if (y < 90 || y + innerHeight > document.documentElement.scrollHeight - 60) showHdr();
  else if (down && y - turn > 50 && !hdr.matches(':focus-within:has(:focus-visible)')) hdr.classList.add('is-off');
  else if (!down && turn - y > 12) hdr.classList.remove('is-off');
};
// Tono del vidrio: mira qué hay detrás de la barra. Portadas de proyecto, fondos oscuros y amarillos (cinta, pie) → ahumado con texto claro.
let toning = false;
const tone = () => {
  toning = false;
  const x = innerWidth / 2, y = hdr.offsetTop + hdr.offsetHeight / 2;
  for (const el of document.elementsFromPoint(x, y)) {
    if (hdr.contains(el)) continue;
    if (el.closest('.cs-hero:not(.is-light) .cs-hero__stage, .mx-hero, .band, .ftr')) return hdr.classList.add('is-dark');
    const c = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (!c || c.length < 3 || (c[3] ?? 1) < 0.5) continue;
    const k = /^color\(/.test(getComputedStyle(el).backgroundColor) ? 255 : 1;
    return hdr.classList.toggle('is-dark', (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) * k < 130);
  }
  hdr.classList.remove('is-dark');
};
const queueTone = () => { if (!toning) { toning = true; requestAnimationFrame(tone); } };
['scroll', 'resize'].forEach((k) => addEventListener(k, queueTone, { passive: true }));
new MutationObserver(queueTone).observe($('main'), { childList: true });
addEventListener('scroll', onScroll, { passive: true });
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && e.clientY < 70 && hdr.classList.contains('is-off')) showHdr(); }, { passive: true });
hdr.addEventListener('focusin', () => showHdr());
// ── Panel de contacto (se abre como un círculo desde el botón) ──
$('#contact').innerHTML = `
<div class="ct" role="dialog" aria-modal="true" aria-label="Contacto" hidden>
  <div class="ct__top"><span class="ct__logo">${esc(C.brand)}</span>
    <button class="pill pill--light" type="button" data-close>✕ ${esc(C.contact.close)}</button></div>
  <div class="ct__body">
    <div class="ct__l">${bigTitle(C.contact.title, { tag: 'h2', cls: 'big--ct' })}<p class="ct__sub">${esc(C.contact.sub)}</p></div>
    <dl class="ct__r">${list(C.contact.rows.filter((r) => site.contact[r.key]), (r) => `<div><dt>${esc(r.label)}</dt><dd>
      <a href="${r.key === 'email' ? 'mailto:' + esc(site.contact.email) : 'tel:' + esc(site.contact.phone.replace(/[^\d+]/g, ''))}">${esc(site.contact[r.key])}</a>${r.key === 'email' ? copyBtn(site.contact.email) : ''}</dd></div>`)}
      ${site.cvUrl ? `<div>${btn(C.cv, site.cvUrl, { cls: 'btn--dark', attrs: 'download' })}</div>` : ''}</dl>
  </div>
  <div class="ct__foot">${list(socials(), (s) => `<a class="pill pill--ghost" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`)}</div>
</div>`;
const ct = $('.ct');
let lastFocus;
const openContact = (from) => {
  lastFocus = document.activeElement;
  const r = from?.getBoundingClientRect();
  ct.style.setProperty('--cx', r ? `${r.left + r.width / 2}px` : '50%');
  ct.style.setProperty('--cy', r ? `${r.top + r.height / 2}px` : '50%');
  ct.hidden = false;
  document.documentElement.classList.add('ct-open');
  requestAnimationFrame(() => requestAnimationFrame(() => { ct.classList.add('is-open'); reveal(ct); }));
  $('[data-close]', ct).focus({ preventScroll: true });
};
const closeContact = () => {
  ct.classList.remove('is-open');
  document.documentElement.classList.remove('ct-open');
  setTimeout(() => { ct.hidden = true; ct.querySelectorAll('.is-in').forEach((e) => e.classList.remove('is-in')); }, reduced() ? 0 : 700);
  lastFocus?.focus({ preventScroll: true });
};
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-contact]');
  if (o) { e.preventDefault(); openContact(o); }
  if (e.target.closest('[data-close]')) closeContact();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!ct.hidden) closeContact(); if (!gal.hidden) closeGal(); } });

// ── Copiar el mail ──
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const m = $('.copy__m', b);
  let ok = true;
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch { ok = false; }
  m.textContent = ok ? '¡Copiado!' : 'No se pudo copiar';
  b.classList.toggle('is-ok', ok); b.classList.add('is-msg');
  clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('is-ok', 'is-msg'); setTimeout(() => { if (!b.matches('.is-msg')) m.textContent = ''; }, 300); }, 1800);
});

// ── Footer ──
$('#footer').innerHTML = `
<footer class="ftr" id="contacto">
  ${loop('c', 'ftr__loop', '0 0 1280 600')}
  <div class="ftr__grid">
    <div class="ftr__l">${bigTitle(C.footer.title, { tag: 'h2', cls: 'big--ftr' })}
      <p class="ftr__btns" data-rise>${btn(C.cta, '#', { cls: 'btn--dark', attrs: 'data-contact' })}${site.cvUrl ? btn(C.cv, site.cvUrl, { cls: 'btn--line', attrs: 'download' }) : ''}</p>
      ${site.contact.email ? `<p class="ftr__mail" data-rise><span>${esc(C.footer.emailLabel)}</span><span class="ftr__copyrow"><a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a>${copyBtn(site.contact.email)}</span></p>` : ''}</div>
    <div class="ftr__menu" data-rise><p>${esc(C.footer.menu)}</p><a href="${R('/work')}">Trabajos</a><a href="${R('/#sobre-mi')}">Sobre mí</a></div>
    <div class="ftr__social" data-rise>${list(socials(), (s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} <span aria-hidden="true">↗</span></a>`)}</div>
    <div class="ftr__loc" data-rise><p>${esc(site.contact.location || '')}</p><p class="ftr__copy">${esc(C.footer.copyright)}</p></div>
  </div>
  <p class="ftr__name" role="img" aria-label="${esc(C.brand)}" data-rise="escribe"></p>
</footer>`;

// ── Galería (trabajos sin página propia) ──
$('#contact').insertAdjacentHTML('beforeend', `<div class="gal" role="dialog" aria-modal="true" aria-label="Galería" hidden>
  <button class="pill pill--light gal__close" type="button">✕ ${esc(C.contact.close)}</button>
  <div class="gal__stage"></div><p class="gal__cap"></p>
  <button class="disc disc--big gal__prev" type="button" aria-label="Anterior">←</button><button class="disc disc--big gal__next" type="button" aria-label="Siguiente">→</button></div>`);
const gal = $('.gal');
let gItems = [], gi = 0, gTitle = '';
const showGal = (n) => {
  gi = (n + gItems.length) % gItems.length;
  const st = $('.gal__stage', gal);
  st.style.setProperty('--ar', gItems[gi].ar || '4/3');
  st.innerHTML = gItems[gi].html ?? pic(gItems[gi], gItems[gi].alt);
  // Piezas muy altas (data-pan): se ven al ancho y bajan solas de arriba a abajo (se frena al tocar o scrollear)
  st.classList.toggle('is-pan', !!gItems[gi].pan); st.scrollTop = 0; cancelAnimationFrame(st._pan);
  if (gItems[gi].pan) { const t0 = performance.now() + 700, stop = () => cancelAnimationFrame(st._pan); st.addEventListener('wheel', stop, { once: true }); st.addEventListener('pointerdown', stop, { once: true }); const go = (t) => { st.scrollTop = Math.max(0, (t - t0) * 0.09); if (st.scrollTop < st.scrollHeight - st.clientHeight - 1 || t < t0) st._pan = requestAnimationFrame(go); }; st._pan = requestAnimationFrame(go); }
  // Pósters (data-big): el original solo, con aire alrededor y sin bordes
  gal.classList.toggle('is-big', !!gItems[gi].big);
  const v = st.querySelector('video');
  if (v) { const f = v.dataset.full || v.dataset.src; if (f && v.getAttribute('src') !== f) v.src = f; // en la página corre una versión corta; acá, el video entero
    v.controls = true; v.loop = false; v.muted = false; v.style.objectFit = 'contain'; v.currentTime = gItems[gi].t || 0; v.play().catch(() => {}); }
  gal.classList.toggle('is-single', gItems.length < 2);
  $('.gal__cap', gal).textContent = `${gTitle} — ${gItems[gi].alt || ''}${gItems.length > 1 ? `  ${gi + 1}/${gItems.length}` : ''}`;
};
const closeGal = () => { const gv = $('.gal__stage video', gal); if (gv) { gv.pause(); gv.removeAttribute('src'); gv.load(); } gal.classList.remove('is-open'); setTimeout(() => (gal.hidden = true), reduced() ? 0 : 400); };
document.addEventListener('click', (e) => {
  // Piezas del caso de estudio ([data-zoom]): se ven enteras, en su proporción, y se recorren solo las de su grupo
  // ([data-zoom-group] o la sección). Las que tienen data-zoom-manual se abren únicamente con su botón [data-zoom-btn].
  const zb = e.target.closest('[data-zoom-btn]');
  const z = (zb || e.target).closest('[data-zoom]');
  if (z && (zb || (!e.target.closest('button') && !('zoomManual' in z.dataset)))) {
    const grp = z.closest('[data-zoom-group]') || z.closest('section') || main;
    const all = [...grp.querySelectorAll('[data-zoom]')];
    main.querySelectorAll('video').forEach((v) => v.pause());
    gItems = all.map((el) => ({ alt: el.dataset.zoom, ar: el.dataset.ar, t: el.querySelector('video')?.currentTime || 0, html: el.querySelector('.cs-m').innerHTML.replace('xMidYMid slice', 'xMidYMid meet'), pan: 'pan' in el.dataset, big: 'big' in el.dataset }));
    gTitle = document.title.split(' — ')[0];
    showGal(all.indexOf(z)); gal.hidden = false; requestAnimationFrame(() => gal.classList.add('is-open'));
    $('.gal__close', gal).focus();
    return;
  }
  const g = e.target.closest('[data-gallery]');
  if (g) {
    const p = getProject(g.dataset.gallery);
    gItems = [...(p.gallery || []), ...(p.videos || [])].filter((m) => m.svg || m.src);
    gTitle = p.title;
    if (!gItems.length) return;
    showGal(0); gal.hidden = false; requestAnimationFrame(() => gal.classList.add('is-open'));
    $('.gal__close', gal).focus();
  }
  if (e.target.closest('.gal__close') || e.target === gal) closeGal();
  if (e.target.closest('.gal__prev')) showGal(gi - 1);
  if (e.target.closest('.gal__next')) showGal(gi + 1);
});

// ── Router (History API) con transición de cortina ──
const main = $('#main');
const curtain = document.createElement('div');
curtain.className = 'curtain';
curtain.setAttribute('aria-hidden', 'true');
document.body.append(curtain);
const wait = (ms) => new Promise((r) => setTimeout(r, reduced() ? 0 : ms));

let first = true;
async function render(push) {
  // La página About ya no existe: su contenido es la ficha de la Home.
  // Direcciones viejas /replica/... → la raíz.
  if (location.pathname.startsWith('/replica')) history.replaceState({}, '', (location.pathname.replace(/^\/replica/, '') || '/') + location.hash);
  if (/^\/about\/?$/.test(location.pathname)) history.replaceState({}, '', R('/#sobre-mi'));
  const url = new URL(location.href);
  const page = resolve(url.pathname);
  if (!first && !reduced()) { curtain.className = 'curtain is-in'; await wait(650); }
  document.title = page.title ? `${page.title} — ${site.name}` : `${site.name} — Diseñador gráfico`;
  document.body.className = page.cls || '';
  main.innerHTML = page.html;
  showHdr();
  document.querySelectorAll('[data-nav]').forEach((a) => a.toggleAttribute('aria-current', url.pathname.includes(`/${a.dataset.nav}`) && !page.cls?.includes('project')));
  if (url.hash) $(url.hash)?.scrollIntoView(); else if (push !== 'pop') scrollTo(0, 0);
  if (!first) { curtain.className = 'curtain is-out'; main.focus({ preventScroll: true }); setTimeout(() => (curtain.className = 'curtain'), reduced() ? 0 : 900); }
  enter(main);
  page.mount?.(main);
  if (first) reveal($('#footer'));
  first = false;
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || a.hasAttribute('download') || /\.\w+$/.test(u.pathname)) return; // archivos (CV) no pasan por el router
  e.preventDefault();
  if (u.pathname === location.pathname && u.hash) { $(u.hash)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); history.pushState({}, '', u); return; }
  if (u.href === location.href) return;
  history.pushState({}, '', u);
  render();
});
addEventListener('popstate', () => render('pop'));
render();
