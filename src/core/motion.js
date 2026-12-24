// Capa de movimiento. Lenguaje único: todo "emerge desde abajo" (palabras, imágenes, páginas, menú)
// con la misma curva (--ease-out) y tiempos (--dur-*) definidos en tokens.css. Estilos en styles/motion.css.
// Con prefers-reduced-motion: reduce, todo aparece sin animación y se desactivan cursor y parallax.

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const scrollBehavior = () => (reducedMotion() ? 'auto' : 'smooth');
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

// ── Texto en palabras: [data-split] → cada palabra sube desde una máscara ──
export function split(root = document) {
  root.querySelectorAll('[data-split]:not([data-split-done])').forEach((el) => {
    el.setAttribute('data-split-done', '');
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.className = 'w__i';
            inner.style.setProperty('--wi', i++);
            inner.textContent = part;
            w.append(inner);
            frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', 'split');
  });
}

// ── Apariciones al hacer scroll: [data-reveal] (fade-up) · ="mask" (cortina) · ="split" (palabras) ──
let io;
export function reveal(root = document) {
  split(root);
  const els = root.querySelectorAll('[data-reveal]:not(.is-in)');
  if (reducedMotion() || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  io ??= new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
  els.forEach((el) => io.observe(el));
  parallax();
  inkFill(root);
  countUp(root);
}

// ── Texto que se entinta con el scroll: [data-fill] → cada palabra pasa de gris a tinta, en orden de lectura ──
let fillEls = [];
let fillBound = false;
const fillFrame = () => {
  const vh = innerHeight;
  fillEls = fillEls.filter((el) => el.isConnected);
  fillEls.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.65))); // empieza al entrar; termina con el texto a 1/4 de pantalla
    const words = el._words, n = words.length, soft = 3;
    words.forEach((w, i) => w.style.setProperty('--o', Math.min(1, Math.max(0, (p * (n + soft) - i) / soft)).toFixed(3)));
  });
};
let fillTick = false;
const fillSchedule = () => { if (!fillTick) { fillTick = true; requestAnimationFrame(() => { fillTick = false; fillFrame(); }); } };
export function inkFill(root = document) {
  root.querySelectorAll('[data-fill]:not([data-fill-done])').forEach((el) => {
    el.setAttribute('data-fill-done', '');
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 1) return walk(n);
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(part); return; }
        const w = document.createElement('span');
        w.className = 'fw';
        w.textContent = part;
        frag.append(w);
      });
      n.replaceWith(frag);
    });
    walk(el);
    el._words = [...el.querySelectorAll('.fw')];
    fillEls.push(el);
  });
  if (reducedMotion()) return;
  if (!fillBound) { fillBound = true; addEventListener('scroll', fillSchedule, { passive: true }); addEventListener('resize', fillSchedule); }
  fillSchedule();
}

// ── Cifras que cuentan al aparecer: [data-count="60"] (el valor final queda escrito si JS/animación no corre) ──
let countIo;
export function countUp(root = document) {
  const els = root.querySelectorAll('[data-count]:not([data-count-done])');
  if (reducedMotion() || !('IntersectionObserver' in window)) return;
  countIo ??= new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIo.unobserve(e.target);
    const el = e.target, to = Number(el.dataset.count), t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.4 });
  els.forEach((el) => { el.setAttribute('data-count-done', ''); el.textContent = '0'; countIo.observe(el); });
}

// ── Transición entre páginas (View Transitions API; sin soporte → cambio directo) ──
export function transition(update) {
  if (!document.startViewTransition || reducedMotion()) { update(); return; }
  document.startViewTransition(update);
}

// ── Parallax suave: [data-parallax="0.15"] → --py ──
let pxEls = [];
let ticking = false;
const pxFrame = () => {
  ticking = false;
  const vh = innerHeight;
  pxEls.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    el.style.setProperty('--py', `${(-(r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax)).toFixed(1)}px`);
  });
};
const pxSchedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(pxFrame); } };
let pxBound = false;
export function parallax() {
  if (reducedMotion()) return;
  pxEls = [...document.querySelectorAll('[data-parallax]')];
  if (!pxBound) { pxBound = true; addEventListener('scroll', pxSchedule, { passive: true }); addEventListener('resize', pxSchedule); }
  pxSchedule();
}

// ── Elemento que sigue al puntero dentro de un área (mouse o touch) ──
export function follow(area, el, onMove) {
  if (!area || !el) return;
  const move = (e) => {
    const r = area.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - r.left, r.width));
    const y = Math.max(0, Math.min(e.clientY - r.top, r.height));
    el.style.setProperty('--x', `${x}px`);
    el.style.setProperty('--y', `${y}px`);
    onMove?.(x, y, r);
  };
  area.addEventListener('pointermove', move);
  area.addEventListener('pointerdown', move);
}

// ── Progreso de scroll global (0–1) en --scroll ──
export function trackScroll() {
  const set = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--scroll', max > 0 ? (scrollY / max).toFixed(3) : 0);
  };
  addEventListener('scroll', set, { passive: true });
  set();
}

// ── Header que se oculta al bajar y vuelve al subir ──
export function autoHideHeader(header) {
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    const hide = y > innerHeight * 0.6 && y > last && !document.documentElement.classList.contains('menu-open');
    header.classList.toggle('is-hidden', hide);
    header.classList.toggle('is-scrolled', y > 20);
    last = y;
  }, { passive: true });
}

// ── Cursor personalizado (solo mouse; crece y muestra etiqueta sobre [data-cursor]) ──
export function cursor() {
  if (!finePointer() || reducedMotion()) return;
  const c = document.createElement('div');
  c.className = 'cursor';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<span class="cursor__label"></span>';
  document.body.append(c);
  const label = c.firstElementChild;
  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; c.classList.add('is-visible'); }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('is-visible'));
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor], a, button, summary, input');
    c.classList.toggle('is-link', !!t);
    const text = t?.closest('[data-cursor]')?.dataset.cursor || '';
    c.classList.toggle('has-label', !!text);
    label.textContent = text;
  });
  const loop = () => {
    cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
    c.style.translate = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    requestAnimationFrame(loop);
  };
  loop();
}

// ── "Videos" de demo (animaciones SVG): botón play/pausa delegado ──
export function mediaControls() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.play');
    if (!btn) return;
    const box = btn.closest('.media--video');
    const on = !box.classList.contains('is-playing');
    box.classList.toggle('is-playing', on);
    btn.setAttribute('aria-pressed', on);
    btn.setAttribute('aria-label', on ? 'Pausar' : 'Reproducir');
  });
}
