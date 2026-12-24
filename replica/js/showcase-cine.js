// Caso de estudio con puesta de festival de cine al aire libre (proyectos con p.showcase.layout = 'cine'; hoy: Plinth).
// Mismo lenguaje del portfolio (títulos, pills, visor, carrusel e historias de showcase.js) con un recorrido propio:
//  · Portada "función": cielo de noche, guirnaldas, público en silueta y el haz del proyector sobre una pantalla que
//    hace la cuenta regresiva y proyecta el logo. Al scrollear la pantalla crece hasta ocupar todo y se convierte en la página.
//  · Ficha como cartelera (grilla de datos) + cinta de servicios.
//  · Secciones en bandas de día / noche / color, con cortes de cine al entrar (iris o barrido) y tira de película en el título.
//  · Identidad: logos en tira de película, tablero para armar un afiche con las formas, paleta en tira y marquesina tipográfica.
//  · Redes en una sola sección con pestañas (posteos en tira de película, carruseles, historias y reels).
//  · La calle (afiches + vía pública) y Acreditaciones.
// Estilos: bloque "Caso de cine" al final de replica.css (clases cn-).
import { esc, list } from './ui.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const smooth = (t) => t * t * (3 - 2 * t);
const onScroll = (el, fn) => {
  let t = false;
  const run = () => { t = false; if (!el.isConnected) { removeEventListener('scroll', h); removeEventListener('resize', h); return; } fn(); };
  const h = () => { if (!t) { t = true; requestAnimationFrame(run); } };
  addEventListener('scroll', h, { passive: true }); addEventListener('resize', h); fn();
};
// Semilla fija: el público y las estrellas son siempre iguales
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

// Público en silueta (dos filas de cabezas y hombros, algunos brazos en alto y un par de celulares)
function crowd() {
  const r = rnd(11), out = [];
  const row = (y0, k, fill, step) => {
    for (let x = -30; x < 1480; x += step * (0.75 + r() * 0.5)) {
      const y = y0 + r() * 18, hr = (14 + r() * 5) * k, sw = (40 + r() * 14) * k;
      out.push(`<ellipse cx="${x}" cy="${y}" rx="${hr * 0.9}" ry="${hr}" fill="${fill}"/>`,
        `<path d="M${x - sw} 300V${y + hr * 3}C${x - sw} ${y + hr * 1.5} ${x - sw * 0.5} ${y + hr * 1.35} ${x} ${y + hr * 1.35}C${x + sw * 0.5} ${y + hr * 1.35} ${x + sw} ${y + hr * 1.5} ${x + sw} ${y + hr * 3}V300Z" fill="${fill}"/>`);
      if (r() < 0.05) out.push(`<rect class="cn-ph" x="${x + 6}" y="${y + hr * 1.6}" width="${11 * k}" height="${18 * k}" rx="2"/>`);
    }
  };
  row(150, 0.8, '#08080d', 52); row(200, 1, '#000', 66);
  return `<svg class="cn-hero__crowd" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${out.join('')}</svg>`;
}
// Guirnaldas de lamparitas (dos curvas que cuelgan de lado a lado)
function lights() {
  const curve = (x0, y0, cx, cy, x1, y1, n, d) => {
    let s = `<path d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}" fill="none" stroke="#2b2b2b" stroke-width="2"/>`;
    for (let i = 1; i < n; i++) {
      const t = i / n, x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1 + 7;
      s += `<g class="cn-bulb" style="--d:${((i * 0.37 + d) % 2.4).toFixed(2)}s"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="#ffcf70" opacity=".18"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#ffe2a6"/></g>`;
    }
    return s;
  };
  return `<svg class="cn-hero__lights" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    ${curve(-20, 20, 720, 250, 1460, 30, 26, 0)}${curve(-20, 90, 480, 210, 900, -10, 14, 1.1)}</svg>`;
}
// Cola de película: cuenta regresiva 3-2-1 que se ve en la pantalla antes del logo
const leader = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="1600" height="900" fill="#d9d2c3"/><circle cx="800" cy="450" r="330" fill="none" stroke="#111" stroke-width="9"/><circle cx="800" cy="450" r="275" fill="none" stroke="#111" stroke-width="5"/>
  <path d="M0 450H1600M800 0V900" stroke="#111" stroke-width="5"/><g class="cn-ld__w"><path d="M800 450V120A330 330 0 0 1 1130 450Z" fill="#111" opacity=".22"/></g>
  ${list(['3', '2', '1'], (n, i) => `<text class="cn-ld__n" style="--i:${i}" x="800" y="610" font-family="Anton, Impact, sans-serif" font-size="440" text-anchor="middle" fill="#111">${n}</text>`)}</svg>`;

export function cine(p, more, h) {
  const { M, zoomAttrs, blockItem, blockBody, head, hover, dark, carsHtml, storiesHtml } = h;
  const S = p.showcase, H = S.hero || {}, C = S.cine || {}, B = S.branding || {}, pal = p.palette || [];
  const vars = Object.entries(S.colors || {}).map(([k, v]) => `--k-${k}:${v}`).join(';');
  let sn = 0;
  // Título de sección del portfolio + "Función" y tira de película debajo
  const fh = (title, text) => { const n = String(++sn).padStart(2, '0'); return head(n, title, text).replace('class="cs-h"', 'class="cs-h cn-h"').replace(`data-rise>${n}</span>`, `data-rise><i>Función</i> ${n}</span>`) + '<div class="cn-strip" aria-hidden="true" data-rise></div>'; };
  // Banda de color: tone = day | night | color (bg) · cut = cómo entra (iris | wipe) tapando con el color de la anterior
  let prev = 'var(--cn-day)';
  const band = (tone, cut, label, body, bg) => {
    const html = `<section class="cn-band cn-band--${tone}" data-cut="${cut}" aria-label="${esc(label)}" style="--prev:${prev}${bg ? `;--cn-bg:${bg}` : ''}"><i class="cn-cut" aria-hidden="true"></i><div class="cn-band__in">${body}</div></section>`;
    prev = tone === 'day' ? 'var(--cn-day)' : tone === 'night' ? 'var(--cn-night)' : bg;
    return html;
  };
  const starBg = Array.from({ length: 46 }, (_, i) => { const r = rnd(i * 7 + 3); r(); return `radial-gradient(circle at ${(r() * 100).toFixed(1)}% ${(r() * 58).toFixed(1)}%, rgba(255,255,255,${(0.3 + r() * 0.6).toFixed(2)}) 0 ${r() < 0.2 ? 1.6 : 1}px, transparent 2.2px)`; }).join(',');
  const scr = C.screen || {};

  // ── Portada ──
  const heroHtml = `
<section class="cn-hero" data-cn-hero aria-label="${esc(p.title)}">
  <div class="cn-hero__pin">
    <i class="cn-hero__sky" aria-hidden="true" style="background-image:${starBg}"></i>
    ${lights()}
    <i class="cn-hero__beam" aria-hidden="true"><i class="cn-hero__dust"></i></i>
    <div class="cn-hero__screen">
      <div class="cn-hero__show">
        ${list(scr.shapes || [], (s, i) => `<img class="cn-hero__s" src="${esc(s.src)}" alt="" draggable="false" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;--r:${s.r || 0}deg;--i:${i}">`)}
        <h1 class="cn-hero__logo"><span class="sr">${esc(p.title)}</span><img src="${esc(scr.logo || H.logo)}" alt="" draggable="false"></h1>
        ${scr.date ? `<p class="cn-hero__date">${esc(scr.date)}</p>` : ''}
      </div>
      <div class="cn-hero__leader">${leader}</div>
      <i class="cn-hero__glow" aria-hidden="true"></i>
    </div>
    ${crowd()}
    <p class="cn-hero__meta">${list(C.meta || [], (m) => `<span>${esc(m)}</span>`)}</p>
    <p class="cn-hero__hint" aria-hidden="true">Scrolleá · empieza la función</p>
  </div>
</section>`;

  // ── Ficha: cartelera ──
  const tags = H.tags || p.services || [];
  const seps = (B.shapes || []).map((m) => m.src);
  const tick = list(tags, (t, i) => `<span>${esc(t)}</span><i style="--mask:url('${esc(seps[i % Math.max(1, seps.length)] || '')}');--col:${esc(pal[(i * 3 + 1) % Math.max(1, pal.length)]?.value || '#111')}"></i>`);
  const bill = band('day', 'none', 'Ficha del proyecto', `
    <div class="cn-bill" data-rise>${list(C.bill || [], (b, i) => `<div class="cn-bill__c" style="--i:${i};--hc:${esc(pal[(i * 2 + 2) % Math.max(1, pal.length)]?.value || '#111')}"><p class="cn-bill__k">${esc(b.k)}</p><p class="cn-bill__v">${esc(b.v)}</p></div>`)}</div>
    <div class="cn-bill__txt">
      <p class="cn-bill__about" data-rise>${esc(H.about || '')}</p>
      <div data-rise><p class="cn-bill__k">Solución</p><p class="cn-bill__sol">${esc(H.solution || '')}</p></div>
    </div>`);
  const ticker = `<div class="cn-ticker" aria-label="Servicios: ${esc(tags.join(', '))}"><div class="cn-ticker__t" aria-hidden="true">${tick}${tick}${tick}</div></div>`;

  // ── Identidad ──
  const vers = B.versions || [];
  const frames = list(vers, (m, i) => `<figure class="cn-reel__f" style="background:${esc(m.bg || '#fff')}"><div class="cs-m">${M(m, 'meet')}</div><figcaption>${String(i + 1).padStart(2, '0')} · ${esc(m.alt)}</figcaption></figure>`);
  const shapesUi = B.shapes || [];
  const kit = C.kit || [];
  const identity = band('night', 'iris', 'Identidad', `
    ${fh('Identidad', p.description?.[1] || '')}
    <div class="cn-reel" data-rise="mask" aria-label="Versiones del logo"><div class="cn-reel__t">${frames}${frames}</div></div>
    <div class="cn-id">
      <div class="cn-mk" data-mk data-rise="mask" data-cols="${esc(pal.map((c) => c.value).join(','))}" data-logos="${esc(C.logos?.join(',') || '')}">
        <div class="cn-mk__poster" style="--pb:#000">
          <img class="cn-mk__logo" src="${esc(C.logos?.[1] || H.logo)}" alt="Logo" draggable="false">
          ${list(kit, (s, i) => `<i class="cn-mk__s" style="--mask:url('${esc(s.src)}');--col:${esc(s.c)};left:${s.x}%;top:${s.y}%;width:${s.w}%;--r:${s.r || 0}deg" data-c="${i}"></i>`)}
          <p class="cn-mk__d">${esc(scr.date || '')}</p>
        </div>
        <div class="cn-mk__ui">
          <p class="cn-mk__t">Armá tu afiche</p>
          <p class="cn-mk__p">${hover() ? 'Arrastrá las formas, tocá una para cambiarle el color y doble clic para sacarla.' : 'Arrastrá las formas y tocá una para cambiarle el color.'}</p>
          <p class="cn-mk__k">Sumá formas</p>
          <div class="cn-mk__add">${list(shapesUi, (m) => `<button type="button" style="--mask:url('${esc(m.src)}')" data-src="${esc(m.src)}" aria-label="Sumar forma"></button>`)}</div>
          <p class="cn-mk__k">Fondo</p>
          <div class="cn-mk__bg">${list(pal, (c, i) => `<button type="button" class="${i === 1 ? 'is-on' : ''}" style="--c:${esc(c.value)}" data-hex="${esc(c.value)}" aria-label="Fondo ${esc(c.name)}"></button>`)}</div>
          <div class="cn-mk__acts"><button type="button" class="pill" data-mix>Mezclar</button><button type="button" class="pill" data-reset>Volver a empezar</button></div>
        </div>
      </div>
      <div class="cn-pal" data-rise="mask" role="group" aria-label="Paleta: tocá un color para copiarlo">${list(pal, (c) => `<button type="button" class="cn-pal__c" style="--col:${esc(c.value)};--on:${dark(c.value) ? '#fff' : '#111'}" data-hex="${esc(c.value)}"><span>${esc(c.name)}</span><b>${esc(c.value)}</b></button>`)}</div>
    </div>
    <div class="cn-type" data-rise="mask">
      <div class="cn-type__board">
        <p class="cn-type__k">${list(p.typography || [], (t) => `<span><b>${esc(t.family)}</b> · ${esc(t.role)}</span>`)}<span>Escribí en la marquesina</span></p>
        <textarea rows="2" maxlength="44" spellcheck="false" aria-label="Probá la tipografía">${esc(C.marquee || 'Esta noche: cine bajo las estrellas')}</textarea>
        <p class="cn-type__abc" aria-hidden="true">Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Ññ Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789</p>
      </div>
    </div>
    ${list(B.extra || [], (m) => `<div class="cs-grid cn-icons">${blockItem({ ...m, c: 12, r: 3 })}</div>`)}`);

  // ── Redes ──
  const T = S.texts || {};
  const tabs = [
    ['Posteos', S.posts?.length, T.posts],
    ['Carruseles', S.carousels?.length, T.carousels],
    ['Historias', S.stories?.length, T.stories],
    ['Reels', C.reels?.length, T.reels],
  ].filter((t) => t[1]);
  const film = `<div class="cn-film" data-film>
      <div class="cn-film__t" tabindex="0" aria-label="Posteos" data-zoom-group>${list(S.posts || [], (m, i) => `<figure class="cn-film__f" ${zoomAttrs(m)}><div class="cs-m">${M(m)}</div><figcaption><span>PLINTH 2021</span><span>▸ ${i + 1}A</span></figcaption></figure>`)}</div>
      <button type="button" class="cn-film__b" data-dir="-1" aria-label="Anterior">←</button><button type="button" class="cn-film__b" data-dir="1" aria-label="Siguiente">→</button>
    </div>`;
  const panes = { Posteos: film, Carruseles: carsHtml, Historias: storiesHtml, Reels: `<div class="cs-grid cn-reels">${list(C.reels || [], (r) => blockItem({ ...r, reel: true, c: 4, r: 9, cm: 2 }))}</div>` };
  const redes = band('day', 'wipe', 'Redes', `
    ${fh('Redes', S.texts?.redes || 'Posteos, carruseles, historias y reels.')}
    <div class="cn-tabs" data-tabs>
      <div class="cn-tabs__l" role="tablist" aria-label="Redes" data-rise>${list(tabs, ([t, n], i) => `<button type="button" role="tab" class="cn-tab ${i ? '' : 'is-on'}" aria-selected="${!i}" data-t="${i}">${esc(t)} <span>${n}</span></button>`)}</div>
      <p class="cn-tabs__p" data-rise aria-live="polite">${esc(tabs[0]?.[2] || '')}</p>
      ${list(tabs, ([t, , txt], i) => `<div class="cn-pane" role="tabpanel" aria-label="${esc(t)}" data-p="${i}" data-text="${esc(txt || '')}"${i ? ' hidden' : ''}>${panes[t]}</div>`)}
    </div>`);

  // ── La calle y Acreditaciones ──
  const calle = C.calle ? band('color', 'wipe', 'La calle', `${fh('La calle', C.calle.text)}${blockBody(C.calle)}`, C.calle.bg) : '';
  const acred = C.acred ? band('night', 'iris', 'Acreditaciones', `${fh('Acreditaciones', C.acred.text)}${blockBody(C.acred)}`) : '';

  return `
<div class="cs-page cn-page" style="${vars}">${heroHtml}
<div class="cs cn">
  ${bill}
  ${ticker}
  ${identity}
  ${redes}
  ${calle}
  ${acred}
</div>
</div>
${more}`;
}

// ── Interacciones ──
export function mountCine(root) {
  const page = root.querySelector('.cn-page');
  if (!page) return;
  page.querySelectorAll('[data-cn-hero]').forEach(hero);
  cuts(page);
  page.querySelectorAll('[data-tabs]').forEach(tabs);
  page.querySelectorAll('[data-film]').forEach(film);
  page.querySelectorAll('[data-mk]').forEach(maker);
  page.querySelectorAll('.cn-pal__c').forEach((b) => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.hex);
    b.classList.add('is-copied'); setTimeout(() => b.classList.remove('is-copied'), 1200);
  }));
}

// Portada: la sección mide 210svh y su interior queda fijo; el avance (0 → 1) agranda la pantalla hasta cubrir todo
// (su color es el del fondo de la página, así que al terminar "se convierte" en la ficha). El haz sigue a la pantalla.
function hero(h) {
  const pin = h.querySelector('.cn-hero__pin'), scr = h.querySelector('.cn-hero__screen'), beam = h.querySelector('.cn-hero__beam');
  let g = null;
  const measure = () => {
    scr.style.transform = 'none';
    const r = scr.getBoundingClientRect(), pr = pin.getBoundingClientRect();
    g = { x: r.left - pr.left + r.width / 2, y: r.top - pr.top + r.height / 2, w: r.width / 2, h: r.height / 2, W: pr.width, H: pr.height };
    g.s = Math.max(g.W / r.width, g.H / r.height) * 1.06;
    g.dx = g.W / 2 - g.x; g.dy = g.H / 2 - g.y;
  };
  const draw = () => {
    if (!g) measure();
    const r = h.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - innerHeight)), e = smooth(clamp(p / 0.9));
    const s = 1 + (g.s - 1) * e, cx = g.x + g.dx * e, cy = g.y + g.dy * e;
    scr.style.transform = `translate(${(g.dx * e).toFixed(1)}px, ${(g.dy * e).toFixed(1)}px) scale(${s.toFixed(4)})`;
    h.style.setProperty('--p', p.toFixed(3));
    const px = g.W / 2, py = g.H + 30;
    beam.style.clipPath = `polygon(${px - 10}px ${py}px, ${(cx - g.w * s).toFixed(1)}px ${(cy - g.h * s).toFixed(1)}px, ${(cx + g.w * s).toFixed(1)}px ${(cy - g.h * s).toFixed(1)}px, ${px + 10}px ${py}px)`;
  };
  onScroll(h, draw);
  addEventListener('resize', () => { g = null; if (h.isConnected) draw(); }, { passive: true });
  requestAnimationFrame(() => h.classList.add('is-run'));
}

// Cortes entre bandas: la tapa (color de la banda anterior) se abre en iris o se barre mientras la banda entra.
function cuts(page) {
  const bs = [...page.querySelectorAll('.cn-band:not([data-cut="none"])')];
  onScroll(page, () => bs.forEach((b) => {
    const t = b.getBoundingClientRect().top;
    b.style.setProperty('--cut', smooth(clamp((innerHeight * 0.98 - t) / (innerHeight * 0.6))).toFixed(3));
  }));
}

// Redes: pestañas (al mostrar una, se recalculan las piezas que dependen del tamaño y aparecen sus animaciones)
function tabs(box) {
  const bs = box.querySelectorAll('.cn-tab'), ps = box.querySelectorAll('.cn-pane'), txt = box.querySelector('.cn-tabs__p');
  bs.forEach((b) => b.addEventListener('click', () => {
    const k = +b.dataset.t;
    bs.forEach((o, j) => { o.classList.toggle('is-on', j === k); o.setAttribute('aria-selected', j === k); });
    ps.forEach((pn, j) => (pn.hidden = j !== k));
    txt.textContent = ps[k].dataset.text;
    ps[k].querySelector('.car__track')?.dispatchEvent(new Event('scroll'));
    ps[k].querySelectorAll('[data-xo]').forEach(() => dispatchEvent(new Event('resize')));
    dispatchEvent(new Event('scroll'));
  }));
}

// Posteos en tira de película: arrastrar con el mouse o flechas (si se arrastró, el clic no abre el visor)
function film(box) {
  const tr = box.querySelector('.cn-film__t');
  const step = () => (tr.querySelector('.cn-film__f')?.offsetWidth || 300) + 26;
  box.querySelectorAll('.cn-film__b').forEach((b) => b.addEventListener('click', () => tr.scrollBy({ left: step() * +b.dataset.dir, behavior: 'smooth' })));
  let x0 = null, s0 = 0, moved = false;
  tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = tr.scrollLeft; moved = false; });
  tr.addEventListener('pointermove', (e) => {
    if (x0 === null) return;
    if (!moved && Math.abs(e.clientX - x0) > 6) { moved = true; tr.classList.add('is-drag'); tr.setPointerCapture(e.pointerId); }
    if (moved) tr.scrollLeft = s0 - (e.clientX - x0);
  });
  const up = () => { x0 = null; tr.classList.remove('is-drag'); };
  tr.addEventListener('pointerup', up); tr.addEventListener('pointercancel', up);
  tr.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); moved = false; } }, true);
}

// Tablero para armar un afiche: formas arrastrables (posición en %), clic = siguiente color, doble clic = sacar.
function maker(box) {
  const poster = box.querySelector('.cn-mk__poster'), logo = box.querySelector('.cn-mk__logo');
  const cols = box.dataset.cols.split(','), logos = box.dataset.logos.split(',');
  const start = poster.innerHTML;
  const isDark = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 140; };
  let bg = '#000000';
  const setBg = (hex) => {
    bg = hex; poster.style.setProperty('--pb', hex);
    const l = poster.querySelector('.cn-mk__logo'); if (l && logos.length > 1) l.src = isDark(hex) ? logos[1] : logos[0];
    poster.classList.toggle('is-light', !isDark(hex));
    box.querySelectorAll('.cn-mk__bg button').forEach((b) => b.classList.toggle('is-on', b.dataset.hex === hex));
  };
  const nextCol = (s) => { let k = (+s.dataset.c + 1) % cols.length; if (cols[k] === bg) k = (k + 1) % cols.length; s.dataset.c = k; s.style.setProperty('--col', cols[k]); };
  let drag = null;
  poster.addEventListener('pointerdown', (e) => {
    const s = e.target.closest('.cn-mk__s, .cn-mk__logo'); if (!s) return;
    e.preventDefault();
    const r = poster.getBoundingClientRect();
    drag = { s, r, dx: e.clientX - s.getBoundingClientRect().left, dy: e.clientY - s.getBoundingClientRect().top, x: e.clientX, y: e.clientY, moved: false };
    s.setPointerCapture(e.pointerId); s.classList.add('is-drag'); poster.append(s);
  });
  poster.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 4) drag.moved = true;
    const { s, r } = drag;
    s.style.left = `${(((e.clientX - drag.dx - r.left) / r.width) * 100).toFixed(2)}%`;
    s.style.top = `${(((e.clientY - drag.dy - r.top) / r.height) * 100).toFixed(2)}%`;
  });
  const up = () => { if (!drag) return; const { s, moved } = drag; s.classList.remove('is-drag'); if (!moved && s.classList.contains('cn-mk__s')) { nextCol(s); s.classList.remove('is-pop'); void s.offsetWidth; s.classList.add('is-pop'); } drag = null; };
  poster.addEventListener('pointerup', up); poster.addEventListener('pointercancel', up);
  poster.addEventListener('dblclick', (e) => e.target.closest('.cn-mk__s')?.remove());
  box.querySelectorAll('.cn-mk__add button').forEach((b) => b.addEventListener('click', () => {
    if (poster.querySelectorAll('.cn-mk__s').length > 18) return;
    const i = document.createElement('i'), k = Math.floor(Math.random() * cols.length);
    i.className = 'cn-mk__s is-pop'; i.dataset.c = k;
    i.style.cssText = `--mask:url('${b.dataset.src}');--col:${cols[k]};left:${(10 + Math.random() * 60).toFixed(1)}%;top:${(10 + Math.random() * 60).toFixed(1)}%;width:${(16 + Math.random() * 16).toFixed(1)}%;--r:${Math.round(Math.random() * 60 - 30)}deg`;
    if (cols[k] === bg) nextCol(i);
    poster.append(i);
  }));
  box.querySelectorAll('.cn-mk__bg button').forEach((b) => b.addEventListener('click', () => setBg(b.dataset.hex)));
  box.querySelector('[data-mix]').addEventListener('click', () => poster.querySelectorAll('.cn-mk__s').forEach((s, i) => {
    const edge = i % 2 ? 62 + Math.random() * 26 : -6 + Math.random() * 22;
    s.style.left = `${(Math.random() < 0.5 ? edge : Math.random() * 80).toFixed(1)}%`;
    s.style.top = `${(Math.random() * 86 - 4).toFixed(1)}%`;
    s.style.setProperty('--r', `${Math.round(Math.random() * 90 - 45)}deg`);
    nextCol(s);
  }));
  box.querySelector('[data-reset]').addEventListener('click', () => { poster.innerHTML = start; setBg('#000000'); });
  void logo;
}
