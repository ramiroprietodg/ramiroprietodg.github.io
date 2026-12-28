// Movimiento de la réplica (sin librerías). Estilos de cada efecto en replica.css (bloque "Movimiento").
//  [data-chars]  titulares: las letras suben desde una máscara, línea por línea; luego "caen" las pills
//  [data-rise]   bloques: suben + fade · ="mask": imagen con cortina
//  [data-pop]    ilustraciones y pills: aparecen con rebote
//  [data-fill]   texto que pasa de color tenue a tinta, palabra por palabra, con el scroll
//  [data-draw]   trazos SVG que se dibujan · [data-marquee] cintas infinitas que aceleran con el scroll
//  [data-svc]    camino de servicios que se dibuja con el scroll
//  [data-rise="list"] lista: sus filas entran de a una · [data-par] parallax · [data-steps] línea de tiempo atada al scroll
//  [data-stretch] hero: difuminado en la zona del mouse (el texto no se mueve) + grano (#grain en main.js)
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Letras ──
function splitChars(root) {
  root.querySelectorAll('[data-chars]:not([data-done])').forEach((el) => {
    el.setAttribute('data-done', '');
    let k = 0;
    el.querySelectorAll('.big__line').forEach((line, li) => {
      line.style.setProperty('--li', li);
      const walk = (box) => [...box.childNodes].forEach((n) => {
        if (n.nodeType === 1 && !n.classList.contains('tag')) return walk(n); // cursiva y spans internos: también se parten
        if (n.nodeType !== 3) return;
        // Palabra (no se corta) → letras (cada una sube desde su máscara).
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const wd = document.createElement('span');
          wd.className = 'wd';
          [...part].forEach((ch) => {
            const o = document.createElement('span');
            o.className = 'ch';
            const i = document.createElement('span');
            i.className = 'ch__i';
            i.style.setProperty('--ci', k++);
            i.textContent = ch;
            o.append(i);
            wd.append(o);
          });
          frag.append(wd);
        });
        n.replaceWith(frag);
      });
      walk(line);
    });
    el.style.setProperty('--n', k);
  });
}

// ── Apariciones ──
// Cada cosa aparece cuando ya entró de verdad en pantalla (no apenas asoma) y de a una, por turnos:
//  · hay que haber visto una parte de la pieza: AP.min de la pantalla, o AP.part de su alto si es grande (tope AP.max)
//  · en una fila, cada columna pide un poco más de scroll que la anterior (AP.col): no entran en bloque
//  · si el scroll se detiene (AP.idle ms) aparece lo que ya está a la vista, para que nunca quede un hueco
const AP = { min: .07, part: .18, max: .16, col: .04, gap: 80, idle: 200, rest: .02 };
const pend = new Map(), queue = [];
let qTimer = 0, idleT = 0, scanRaf = 0, apBound = false;
const show = (el) => { const c = pend.get(el); pend.delete(el); if (c && el.isConnected) el.classList.add(...c); };
const colOf = (el, b) => {
  let n = 0;
  for (const s of el.parentElement?.children || []) { if (s === el) continue; const r = s.getBoundingClientRect(); if (r.width && Math.abs(r.top - b.top) < 48 && r.right <= b.left + 4) n++; }
  return Math.min(n, 3);
};
function turn() {
  let el; while ((el = queue.shift()) && !pend.has(el));
  if (!el) { qTimer = 0; return; }
  show(el);
  qTimer = setTimeout(turn, queue.length > 6 ? AP.gap / 3 : queue.length > 3 ? AP.gap * .6 : AP.gap); // si se scrollea rápido, los turnos se apuran
}
function scan(rest) {
  const vh = innerHeight, now = [], end = scrollY + vh >= document.documentElement.scrollHeight - 4;
  for (const [el] of [...pend]) {
    if (!el.isConnected) { pend.delete(el); continue; }
    const b = el.getBoundingClientRect();
    if (!b.width && !b.height) continue;          // en una pestaña cerrada: espera
    if (b.bottom < 0) { show(el); continue; }      // ya quedó arriba: sin turno
    if (b.top >= vh || queue.includes(el)) continue;
    if (b.left > innerWidth * .9 && el.matches('.hs__it, .mx-ph')) continue; // galería horizontal: espera a entrar por el costado
    const need = end ? 0 : rest === true ? AP.rest : Math.max(AP.min, Math.min(AP.max, b.height / vh * AP.part)) + colOf(el, b) * AP.col;
    if (b.top <= vh * (1 - need)) now.push([el, b]);
  }
  now.sort((p, q) => (Math.abs(p[1].top - q[1].top) < 48 ? p[1].left - q[1].left : p[1].top - q[1].top)).forEach(([el]) => queue.push(el));
  if (queue.length && !qTimer) turn();
}
const plan = () => {
  scanRaf ||= requestAnimationFrame(() => { scanRaf = 0; if (pend.size) scan(); });
  clearTimeout(idleT); if (pend.size) idleT = setTimeout(() => scan(true), AP.idle);
};
export function appear(els, cls = 'is-in') {
  els.forEach((el) => { if (!el.classList.contains(cls)) pend.set(el, (pend.get(el) || new Set()).add(cls)); });
  if (!apBound) {
    apBound = true;
    addEventListener('scroll', plan, { passive: true, capture: true }); addEventListener('resize', plan); addEventListener('click', () => setTimeout(plan, 60));
    new ResizeObserver(plan).observe(document.documentElement);
    document.addEventListener('focusin', (e) => { for (let n = e.target; n; n = n.parentElement) show(n); }); // con teclado: lo enfocado se ve siempre
  }
  plan();
}
export function reveal(root = document) {
  splitChars(root);
  root.querySelectorAll('[data-rise="list"]').forEach((l) => [...l.children].forEach((c, i) => c.style.setProperty('--k', i)));
  // Los trazos se marcan a través de su <svg> (CSS: .loop.is-in path).
  const els = [...root.querySelectorAll('[data-chars], [data-rise], [data-pop], svg.loop')];
  if (reduced()) els.forEach((e) => e.classList.add('is-in'));
  else {
    // El logo del hero espera su tipografía (1,2 s como mucho): si no, entra con otra letra y salta.
    const wm = els.filter((e) => e.matches('[data-chars][data-stretch]'));
    appear(els.filter((e) => !wm.includes(e)));
    if (wm.length) Promise.race([document.fonts.load('800 1em Poppins'), new Promise((r) => setTimeout(r, 1200))]).catch(() => {}).then(() => appear(wm));
  }
  fill(root);
  marquees(root);
  strips(root);
  services(root);
  parallax(root);
  steps(root);
  footLoop(root);
  stretch(root);
}

// ── Scroll compartido (un solo rAF) ──
const onScroll = new Set();
let lastY = scrollY, vel = 0, ticking = false;
const frame = () => {
  ticking = false;
  vel = scrollY - lastY; lastY = scrollY;
  onScroll.forEach((fn) => (fn.el && !fn.el.isConnected ? onScroll.delete(fn) : fn()));
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', () => onScroll.forEach((fn) => fn()));
const watch = (el, fn) => { fn.el = el; onScroll.add(fn); fn(); };
const progress = (el, start = 0.9, end = 0.2) => {
  const r = el.getBoundingClientRect(), vh = innerHeight;
  return Math.min(1, Math.max(0, (vh * start - r.top) / (vh * (start - end) + r.height * 0.5)));
};

// ── Texto que se entinta ──
function fill(root) {
  root.querySelectorAll('[data-fill]:not([data-done])').forEach((el) => {
    el.setAttribute('data-done', '');
    el.innerHTML = el.textContent.split(/\s+/).map((w) => `<span class="fw">${w}</span>`).join(' ');
    if (reduced()) return;
    const words = [...el.children], n = words.length;
    watch(el, () => {
      const p = progress(el, 0.85, 0.35);
      words.forEach((w, i) => w.classList.toggle('is-on', p * (n + 2) - i > 1));
      const at = Math.floor(p * (n + 2)); // palabra "activa" en color de acento
      words.forEach((w, i) => w.classList.toggle('is-hot', i >= at - 4 && i < at && p < 1));
    });
  });
}

// ── Parallax (sutil; en celular solo la foto): "hero" = el logo baja más lento y se apaga · "in" = la foto se corre dentro
// de su marco · número = cuánto se adelanta (−) o atrasa (+) un adorno respecto de la página ──
function parallax(root) {
  if (reduced()) return;
  const small = matchMedia('(max-width: 760px)');
  root.querySelectorAll('[data-par]:not([data-pdone])').forEach((el) => {
    el.setAttribute('data-pdone', '');
    const k = el.dataset.par, host = el.parentElement;
    watch(el, () => {
      if (k !== 'in' && small.matches) { el.style.translate = el.style.opacity = ''; el.style.removeProperty('--py'); return; }
      const r = host.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return;
      if (k === 'hero') { const y = Math.max(0, -r.top); el.style.translate = `0 ${(y * .3).toFixed(1)}px`; el.style.opacity = Math.max(0, 1 - y / (vh * .75)).toFixed(3); return; }
      if (k === 'in') { el.style.translate = `0 ${(Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2))) * -6).toFixed(2)}%`; return; }
      el.style.setProperty('--py', `${((r.top - vh * .3) * -k).toFixed(1)}px`); // lo usa la animación "float"
    });
  });
}
// ── Experiencia: la línea de cada trabajo se completa con el scroll, una después de la otra ──
function steps(root) {
  root.querySelectorAll('[data-steps]:not([data-done])').forEach((box) => {
    box.setAttribute('data-done', '');
    const its = [...box.children];
    if (reduced()) return its.forEach((e) => e.style.setProperty('--p', 1));
    watch(box, () => {
      const vh = innerHeight, row = its.length > 1 && its[0].offsetTop === its[1].offsetTop;
      its.forEach((e, i) => {
        const top = box.getBoundingClientRect().top + e.offsetTop - its[0].offsetTop;
        e.style.setProperty('--p', Math.min(1, Math.max(0, (vh * .9 - top) / (vh * .2) - (row ? i * .85 : 0))).toFixed(3));
      });
    });
  });
}
// ── Trazo del pie: se dibuja a medida que se llega al final ──
function footLoop(root) {
  const path = root.querySelector?.('.ftr__loop path');
  if (!path || path.dataset.done || reduced()) return;
  path.dataset.done = ''; path.style.transition = 'none';
  const f = path.closest('.ftr');
  watch(f, () => { const r = f.getBoundingClientRect(); path.style.strokeDashoffset = (1 - Math.min(1, Math.max(0, (innerHeight - r.top) / r.height * 1.08 - .08))).toFixed(4); });
}

// ── Cintas infinitas: velocidad fija, siempre hacia la izquierda (no reaccionan al scroll) ──
function marquees(root) {
  root.querySelectorAll('[data-marquee]:not([data-done])').forEach((track) => {
    track.setAttribute('data-done', ''); // se mueven siempre (también con "reducir movimiento" del sistema)
    const step = 0.6 * parseFloat(track.dataset.speed || 1); // px por cuadro
    let x = 0;
    const loop = () => {
      if (!track.isConnected) return;
      x -= step;
      const half = track.scrollWidth / 2;
      if (x < -half) x += half;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}
// ── Carrusel de piezas (inicio): avanza solo, frena con el mouse encima o con el foco del teclado, y se puede
// deslizar para los dos lados con mouse, dedo o trackpad (al soltar sigue con el impulso y vuelve a su ritmo) ──
const STRIP_V = 130; // px por segundo
function strips(root) {
  root.querySelectorAll('[data-strip]:not([data-done])').forEach((track) => {
    track.setAttribute('data-done', '');
    const box = track.parentElement;
    let x = 0, v = -STRIP_V, last = 0, hover = false, focus = false, raf = 0, d = null, dragged = false;
    const put = () => { const half = track.scrollWidth / 2; x = ((x % half) - half) % half; track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`; };
    const loop = (now) => {
      if (!track.isConnected) return near.disconnect();
      raf = requestAnimationFrame(loop);
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (d?.on) return;
      const to = hover || focus || d ? 0 : -STRIP_V;
      v += (to - v) * (1 - Math.exp(-dt * (Math.abs(v) > STRIP_V * 1.2 ? 2.4 : 6)));   // el impulso se gasta más lento que el freno
      if (Math.abs(v) < .3) return;
      x += v * dt; put();
    };
    // Corre solo cerca de la pantalla; al acercarse baja todas las imágenes, para que ninguna entre vacía.
    const near = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!e.isIntersecting) return;
      track.querySelectorAll('img[loading]').forEach((i) => i.removeAttribute('loading'));
      last = performance.now(); raf = requestAnimationFrame(loop);
    }, { rootMargin: '80% 0px' });
    near.observe(box);
    box.addEventListener('pointerenter', (e) => { hover = e.pointerType === 'mouse'; });
    box.addEventListener('pointerleave', () => { hover = false; });
    // Deslizar
    box.addEventListener('pointerdown', (e) => { if (!e.isPrimary || e.button) return; dragged = false; d = { id: e.pointerId, x: e.clientX, lx: e.clientX, t: performance.now(), v: 0, on: false }; });
    box.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return;
      if (e.pointerType === 'mouse' && !e.buttons) return end();
      if (!d.on) { if (Math.abs(e.clientX - d.x) < 6) return; d.on = dragged = true; d.lx = e.clientX; box.setPointerCapture(d.id); box.classList.add('is-drag'); }
      const now = performance.now(), dx = e.clientX - d.lx; x += dx; put();
      d.v = d.v * .6 + dx / Math.max(.008, (now - d.t) / 1000) * .4; d.lx = e.clientX; d.t = now;
    });
    const end = () => {
      if (!d) return; const was = d; d = null; box.classList.remove('is-drag');
      if (was.on) v = performance.now() - was.t > 90 ? 0 : Math.max(-4500, Math.min(4500, was.v));
    };
    ['pointerup', 'pointercancel'].forEach((k) => box.addEventListener(k, end));
    addEventListener('pointerup', function up() { if (!track.isConnected) return removeEventListener('pointerup', up); end(); });
    box.addEventListener('click', (e) => { if (dragged && e.detail) { e.preventDefault(); e.stopPropagation(); } dragged = false; }, true);   // soltar no abre el proyecto
    box.addEventListener('dragstart', (e) => e.preventDefault());
    box.addEventListener('wheel', (e) => { if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); x -= e.deltaX; put(); }, { passive: false });
    track.addEventListener('focusin', (e) => {
      if (!e.target.matches(':focus-visible')) return;
      focus = true; box.scrollLeft = 0; v = 0;
      const a = e.target; x = (innerWidth - a.offsetWidth) / 2 - a.offsetLeft; put();
    });
    track.addEventListener('focusout', () => { focus = false; });
  });
}
// ── Camino de servicios: curva en S que une los items y se dibuja con el scroll ──
function services(root) {
  root.querySelectorAll('[data-svc]:not([data-done])').forEach((box) => {
    box.setAttribute('data-done', '');
    const svg = box.querySelector('svg'), ghost = svg.querySelector('.svc__ghost'), ink = svg.querySelector('.svc__ink');
    const build = () => {
      const b = box.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
      const pts = [...box.querySelectorAll('.svc__t')].map((t) => {
        const r = t.getBoundingClientRect();
        return [t.closest('.is-r') ? r.left - b.left - 24 : r.right - b.left + 24, r.top - b.top + r.height / 2];
      });
      if (!pts.length) return;
      let d = `M ${b.width * 0.92} 0`;
      let prev = [b.width * 0.92, 0];
      pts.forEach((p) => { const my = (prev[1] + p[1]) / 2; d += ` C ${prev[0]} ${my}, ${p[0]} ${my}, ${p[0]} ${p[1]}`; prev = p; });
      d += ` C ${prev[0]} ${prev[1] + 120}, ${b.width * 0.2} ${b.height - 60}, ${b.width * 0.1} ${b.height}`;
      ghost.setAttribute('d', d); ink.setAttribute('d', d);
    };
    build();
    new ResizeObserver(build).observe(box);
    if (reduced()) { ink.style.strokeDashoffset = 0; return; }
    watch(box, () => { ink.style.strokeDashoffset = (1 - progress(box, 0.8, 0.5)).toFixed(4); });
  });
}

// ── Difuminado bajo el cursor (hero, [data-stretch]) — el texto queda fijo; solo se desenfoca la zona del mouse.
// Se activa solo con el mouse sobre la caja del texto; al salir, el desenfoque se va suave.
// Mobile y tablet (sin mouse / sin hover): sin efecto.
const SX = {
  focusSpread: 0.7,  // alcance del desenfoque (en anchos de letra)
  focusBlur: 0.03,   // desenfoque máximo, como parte del tamaño de letra
  ease: 0.2,         // suavizado por cuadro
};
let stretchers = [], sxBound = false;
function stretch(root) {
  root.querySelectorAll('[data-stretch]:not([data-sdone])').forEach((el) => {
    el.setAttribute('data-sdone', '');
    if (!el.querySelector('.ch__i')) splitPlain(el);
    document.fonts.ready.then(() => setupStretch(el));
  });
  if (sxBound) return;
  sxBound = true;
  addEventListener('resize', () => stretchers.forEach((s) => s.measure()));
}
// Parte en letras un texto común (la bajada); los espacios quedan como texto.
function splitPlain(el) {
  const walk = (box) => [...box.childNodes].forEach((n) => {
    if (n.nodeType === 1) return walk(n);
    if (n.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.append(' '); return; }
      const wd = document.createElement('span');
      wd.className = 'wd';
      [...part].forEach((ch) => {
        const o = document.createElement('span'); o.className = 'ch';
        const i = document.createElement('span'); i.className = 'ch__i'; i.textContent = ch;
        o.append(i); wd.append(o);
      });
      frag.append(wd);
    });
    n.replaceWith(frag);
  });
  walk(el);
}
function setupStretch(el) {
  if (!el.isConnected) return;
  if (!matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1025px)').matches) return; // mobile/tablet: sin efecto
  const L = [...el.querySelectorAll('.ch__i')].map((i) => ({ i, fs: 0, b: 0 }));
  const n = L.length;
  if (!n) return;
  let total = 0;
  const measure = () => {
    const er = el.getBoundingClientRect();
    L.forEach((l) => { l.fs = parseFloat(getComputedStyle(l.i).fontSize); const r = l.i.getBoundingClientRect(); l.c = r.left - er.left + r.width / 2; l.nat = r.width; });
    total = L.reduce((t, l) => t + l.nat, 0);
  };
  measure();
  let running = false, px = null;
  const tick = () => {
    if (!el.isConnected) { stretchers = stretchers.filter((s) => s.el !== el); return; }
    const u = total / n;
    let moving = false;
    L.forEach((l) => {
      const tb = px === null ? 0 : Math.exp(-(((px - l.c) / u) ** 2) / (2 * SX.focusSpread ** 2)) * SX.focusBlur * l.fs;
      l.b += (tb - l.b) * SX.ease;
      if (Math.abs(tb - l.b) > 0.03) moving = true; else l.b = tb;
      l.i.style.filter = l.b > 0.05 ? `blur(${l.b.toFixed(2)}px)` : '';
    });
    if (moving) requestAnimationFrame(tick); else running = false;
  };
  const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
  // Solo dentro de la caja del texto (coordenadas relativas a su borde izquierdo).
  const rel = (e) => e.clientX - el.getBoundingClientRect().left;
  el.addEventListener('pointerenter', (e) => { px = rel(e); kick(); });
  el.addEventListener('pointermove', (e) => { px = rel(e); kick(); });
  el.addEventListener('pointerleave', () => { px = null; kick(); });
  // Las máscaras de entrada recortarían el desenfoque: se liberan cuando terminó la animación de las letras.
  setTimeout(() => el.classList.add('is-live'), reduced() ? 0 : 1600);
  stretchers.push({ el, kick, measure: () => { if (!running) measure(); } });
}
// ── Entrada de página (la usa el router después de cada cambio) ──
export function enter(main) {
  main.classList.remove('is-leaving');
  reveal(main);
}
