// Trazos a mano de "Sobre mí" (birome y resaltador de Ramiro, assets/trazos/sm-*.png, recortados de "Sobre mí@3x" y "areas-experiencias@3x").
// Cada uno va atado a su texto o a la foto, así acompaña cualquier tamaño de pantalla, y se dibuja con el scroll: avanza
// a medida que se baja y no se borra al subir. Las medidas salen de su captura del PSD. Frases marcadas: copy.js (aboutMarks).
import { reduced, watch, progress } from './motion.js';
import { tracer } from './trazo.js';

const DIR = '/replica/assets/trazos/sm-';
// Recorridos de la punta, en píxeles de cada PNG.
const LINES = {
  marco: 'M12 45L1021 11L1039 281L1108 1332L72 1362L47 772L17 33',
  garabato: 'M37 139L194 25L47 172L276 31L118 176L362 53L200 186L437 70L284 200L509 80L354 209L566 96L401 223L603 127',
  ovalo: 'M362 122L194 122L55 112L14 87L55 50L153 26L337 12L501 18L603 44L634 71L593 99L480 118L357 128L276 134',
  flecha: 'M215 856L123 768L57 662L20 549L4 427L12 304L51 192L112 89L184 14L137 14L184 14L184 61',
  estrella: 'M36 211L212 31L15 101L167 164L79 13L71 181',
  'estrella-2': 'M31 161L45 100L49 60L55 15L63 5L72 15L92 55L103 80L116 105L113 114L103 113L75 97L45 80L5 58L8 50L45 38L75 25L110 13L128 8L130 16L100 58L72 98L50 130L31 161',
  'zigzag-1': 'M18 93L100 18L75 92L175 18L140 98L240 45',
  'zigzag-2': 'M14 65L98 20L58 80L145 30L112 85L215 30L180 90L295 40L268 100L370 55',
  'zigzag-3': 'M15 85L100 25L60 92L165 15L135 85L225 25L185 100L280 40L250 102L355 50',
};
const load = (n) => { const im = new Image(); im.src = `${DIR}${n}.png`; return im.decode().then(() => im); };
const clamp = (v) => Math.min(1, Math.max(0, v));
const near = (host, fn) => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: '120% 0px' }); io.observe(host); };

// Lleva cada trazo hacia lo que pide el scroll, con un poco de inercia, como una mano.
function hand(draw) {
  let now = 0, to = 0, last = 0, on = false;
  const step = (t) => {
    const dt = Math.min(.1, (t - last) / 1000 || .016); last = t;
    now += (to - now) * (1 - Math.exp(-dt * 9)); if (to - now < .002) now = to;
    draw(now);
    if (now < to) requestAnimationFrame(step); else on = false;
  };
  return (p) => { if (p <= to) return; to = p; if (!on) { on = true; last = performance.now(); requestAnimationFrame(step); } };
}

// Trazo con recorrido, sobre un canvas. at() = cuánto pide el scroll (0 a 1).
async function pen(host, name, at, { cls = '', nib, reach } = {}) {
  const cv = document.createElement('canvas'); cv.className = `tz tz--${name} ${cls}`; cv.width = cv.height = 0; cv.setAttribute('aria-hidden', 'true');
  host.append(cv);
  near(host, async () => {
    let im; try { im = await load(name); } catch { return; }
    if (!cv.isConnected) return;
    const to = tracer(cv, im, [LINES[name]], nib, reach);
    if (reduced()) return to(1);
    const go = hand(to); watch(cv, () => go(at(cv)));
  });
  return cv;
}
// Pasadas rectas (resaltador, subrayado): una por renglón de la frase, una después de la otra.
function swipe(host, name, rects, at, cls = '') {
  let els = [], shown = 0;
  const paint = (p) => { shown = p; const all = els.reduce((s, e) => s + e.w, 0); let x = p * all; els.forEach((e) => { e.i.style.clipPath = `inset(0 ${(100 - clamp(x / e.w) * 100).toFixed(2)}% 0 0)`; x -= e.w; }); };
  const place = () => {
    const rs = rects();
    while (els.length < rs.length) { const i = new Image(); i.src = `${DIR}${name}.png`; i.alt = ''; i.draggable = false; i.className = `tz ${cls}`; host.append(i); els.push({ i }); }
    while (els.length > rs.length) els.pop().i.remove();
    rs.forEach((r, n) => { els[n].w = r.w; Object.assign(els[n].i.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px` }); });
    paint(shown);
  };
  place(); new ResizeObserver(place).observe(host); document.fonts.ready.then(place);
  if (reduced()) return paint(1);
  const go = hand(paint); watch(host, () => go(at()));
}

export function markAbout(root, phrases) {
  const sec = root.querySelector('.ficha:not([data-tz])');
  if (!sec) return;
  sec.setAttribute('data-tz', '');
  const vh = () => innerHeight, top = (e) => e.getBoundingClientRect().top;
  const by = (e, a, b) => () => clamp((vh() * a - top(e)) / (vh() * (a - b)));   // empieza con e al a % de la pantalla, termina al b %

  // Foto: marco y, desde "Mis datos", la flecha
  const photo = sec.querySelector('.fphoto');
  pen(photo, 'marco', by(photo, .7, .25), { nib: 5, reach: 16 });
  pen(photo, 'flecha', (cv) => clamp((vh() * .97 - cv.getBoundingClientRect().bottom) / (vh() * .3)), { reach: 34 }).then((cv) => {
    // Sale siempre del título "Mis datos" y llega a la foto: si el título queda más abajo, la flecha baja y crece apenas.
    const t = photo.parentElement.querySelector('h2'), f = () => {
      const o = photo.getBoundingClientRect(), W = o.width * (innerWidth > 760 ? .148 : .072), H = W * 858 / 228;
      const end = t.getBoundingClientRect().top - o.top + .28 * parseFloat(getComputedStyle(t).fontSize), k = Math.min(1.35, Math.max(1, (end - o.height * .96) / H));
      Object.assign(cv.style, { width: `${W * k}px`, top: `${end - H * k}px` });
    };
    f(); new ResizeObserver(f).observe(photo.parentElement); document.fonts.ready.then(f);
  });

  // Títulos: garabato sobre "Sobre mí", estrella en "Herramientas"
  const about = sec.querySelector('.ficha__about'), h = about.querySelector('h2');
  const em = (host, el, cv, x, y, w) => { const f = () => { const s = parseFloat(getComputedStyle(el).fontSize); Object.assign(cv.style, { [x < 0 ? 'left' : 'right']: `${x < 0 ? x * s : x}px`, top: `${el.offsetTop + y * s}px`, width: `${w * s}px` }); }; f(); new ResizeObserver(f).observe(host); };
  pen(about, 'garabato', by(h, .8, .5), { cls: 'is-mark', nib: 25, reach: 70 }).then((cv) => em(about, h, cv, -.587, -.413, 4.58));
  const tools = sec.querySelector('.ftools').parentElement, th = tools.querySelector('h2');
  pen(tools, 'estrella', by(th, .8, .55), { nib: 6 }).then((cv) => em(tools, th, cv, 2, .565, 1.61));

  // Texto: las marcas van detrás de la lectura (cuando las palabras de la frase ya se entintaron)
  const box = sec.querySelector('.fblock__p'), p = box.querySelector('p'), words = [...p.querySelectorAll('.fw')], n = words.length;
  const find = (t) => { const k = t.split(' '), i = words.findIndex((_, a) => k.every((w, b) => words[a + b]?.textContent === w)); return i < 0 ? null : [i, i + k.length - 1]; };
  const read = () => progress(p, .85, .35) * (n + 2);
  const lines = (els, host) => { // renglones que ocupa un grupo de palabras, en coordenadas del bloque
    const o = host.getBoundingClientRect(), out = [];
    els.forEach((e) => [...e.getClientRects()].forEach((r) => { const l = out.at(-1); if (l && Math.abs(l.t - r.top) < 6) l.r = r.right; else out.push({ t: r.top, l: r.left, r: r.right }); }));
    return out.map((r) => ({ l: r.l - o.left, r: r.r - o.left, t: r.t - o.top }));
  };
  const fs = () => parseFloat(getComputedStyle(p).fontSize);
  phrases.forEach(([kind, text]) => {
    const at = find(text); if (!at) return;
    const els = words.slice(at[0], at[1] + 1), a = Math.min(at[0] + 3, n - 1), b = Math.min(at[1] + 7, n + 1);
    const prog = () => clamp((read() - a) / (b - a));
    if (kind === 'ovalo') {
      pen(box, 'ovalo', prog, { nib: 6, reach: 30 }).then((cv) => { const f = () => { const [r] = lines(els, box), s = fs(); if (r) Object.assign(cv.style, { left: `${r.l - 1.275 * s}px`, top: `${r.t - .417 * s}px`, width: `${9.03 * s}px` }); }; f(); new ResizeObserver(f).observe(box); document.fonts.ready.then(f); });
      return;
    }
    const [x0, x1, y, hh] = kind === 'resaltado-1' ? [.2, .13, .21, .875] : [-.37, .6, .125, 1.25];
    swipe(box, kind, () => { const s = fs(); return lines(els, box).map((r, i) => ({ x: r.l + (i ? -.15 : x0) * s, w: r.r - r.l + (x1 - (i ? -.15 : x0)) * s, y: r.t + y * s, h: hh * s })); }, prog, 'is-mark');
  });

  // Formación: subrayado del título
  const edu = sec.querySelector('.fedu'), et = edu?.querySelector('.fedu__t');
  if (et) swipe(edu, 'subrayado', () => {
    const g = document.createRange(); g.selectNodeContents(et);
    const s = parseFloat(getComputedStyle(et).fontSize);
    return lines([g], edu).map((r) => ({ x: r.l - .44 * s, w: r.r - r.l + 1.55 * s, y: r.t + .9 * s, h: .75 * s }));
  }, by(et, .85, .6));

  // Áreas: garabato de resaltador en las tres primeras, una después de la otra [x, y, ancho] en px (la etiqueta no cambia de tamaño)
  const chips = [...sec.querySelectorAll('.fchips li')];
  [[0, 1, 86.3], [4.6, -1, 127.3], [2.7, -4.3, 122.7]].forEach(([x, y, w], i) => {
    const li = chips[i]; if (!li) return;
    pen(li, `zigzag-${i + 1}`, () => clamp((vh() * .84 - top(li.parentElement)) / (vh() * .3) * 3 - i), { cls: 'is-mark', nib: 24, reach: 60 })
      .then((cv) => Object.assign(cv.style, { left: `${x - 1.5}px`, top: `${y - 1.5}px`, width: `${w}px` }));
  });

  // Mis datos: resaltador en la ubicación
  const loc = [...sec.querySelectorAll('.fdata dt')].find((d) => d.textContent === 'Ubicación')?.nextElementSibling;
  if (loc) swipe(loc.parentElement, 'resaltado-3', () => { const g = document.createRange(); g.selectNodeContents(loc.firstChild); return lines([g], loc.parentElement).map((r) => ({ x: r.l - 6.7, w: r.r - r.l + 17, y: r.t + 4.5, h: 17.7 })); }, by(loc, .86, .66), 'is-mark');

  // Experiencia: estrella en el título (al costado; si no hay margen, después de la palabra) y subrayado de cada lugar
  const exp = sec.querySelector('.ficha__exp'), eh = exp.querySelector('h2');
  pen(exp, 'estrella-2', by(eh, .85, .6), { nib: 5 }).then((cv) => {
    const f = () => {
      const s = parseFloat(getComputedStyle(eh).fontSize), o = exp.getBoundingClientRect(), r = [...eh.querySelectorAll('.wd')].at(-1).getBoundingClientRect(), side = o.left > 1.05 * s;
      Object.assign(cv.style, { left: `${side ? -.945 * s : r.right - o.left + .3 * s}px`, top: `${eh.offsetTop - (side ? .744 : .2) * s}px`, width: `${.993 * s}px` });
    };
    f(); new ResizeObserver(f).observe(exp); document.fonts.ready.then(f);
  });
  // Cada subrayado sale cuando la línea de su trabajo va por la mitad (--p, motion.js: steps)
  [[-.19, 4.51, 27 / 487], [-.055, 3.93, 29 / 424], [.25, 5.16, 27 / 557]].forEach(([x, w, k], i) => {
    const job = exp.querySelectorAll('.fjob')[i], org = job?.querySelector('.fjob__org'); if (!org) return;
    swipe(job, `raya-${i + 1}`, () => { const s = parseFloat(getComputedStyle(org).fontSize); return [{ x: x * s, w: w * s, y: org.offsetTop + .95 * s, h: w * k * s }]; }, () => clamp((parseFloat(job.style.getPropertyValue('--p') || 0) - .45) / .55));
  });
}