// Popurrí (/work/popurri). Datos y tipos de bloque en src/data/popurri.js. Estilos: "Popurrí" al final de replica.css.
// Hero: video en loop a todo el ancho; intenta sonar y, si el navegador no lo deja, arranca mudo con botón para activarlo.
// No se abre en el visor. El resto: índice numerado → secciones (proyectos grandes y categorías) → cierre.
// Todo lo demás se abre en el visor ([data-zoom]) y recorre solo las piezas de su sección.
import { esc, list, bigTitle, arrow } from './ui.js';
import { vinylHTML, mountVinyl } from './unboxing/section.js';

const media = (m) => m.type === 'video'
  ? `<video class="media" data-src="${esc(m.prev || m.src)}" data-full="${esc(m.src)}"${m.poster ? ` data-poster="${esc(m.poster)}"` : ''} muted loop playsinline preload="none" aria-label="${esc(m.alt || '')}"></video>`
  : `<img class="media" src="${esc(m.src)}" alt="${esc(m.alt || '')}" loading="lazy" decoding="async">`;
const zoom = (m, title) => `data-zoom="${esc(`${title} · ${m.alt || ''}`)}" data-ar="${esc(m.ratio || '4/5')}" data-cur="${m.type === 'video' ? '▶ Play' : 'Ver'}"`;
const fig = (m, title, cls = '', style = '') => `<figure class="${cls}" style="--ar:${esc(m.ratio || '4/5')};${style}" ${zoom(m, title)} data-rise><div class="cs-m">${media(m)}</div>${m.type === 'video' ? '<span class="mx-play" aria-hidden="true">▶</span>' : ''}</figure>`;

const num = (r) => { const [a, b = 1] = String(r || '1').split('/').map(Number); return a / b; };

const block = (b, s) => {
  const T = s.title;
  switch (b.t) {
    // Fila completa: mismo alto para todas; el ancho de cada una sale de su proporción (nada recortado ni suelto).
    case 'row': return `<div class="mx-j">${list(b.items, (m) => { const r = b.ratio || m.ratio; return fig({ ...m, ratio: r }, T, 'mx-m', `flex:${num(r).toFixed(4)} 1 0%`); })}</div>`;
    case 'label': return `<p class="mx-label" data-rise>${esc(b.text)}</p>`;
    // Celulares: la fila queda fija y el scroll de la página la recorre de costado (runPhones).
    case 'phones': return `<div class="mx-slide" data-slide><div class="mx-slide__pin"><div class="mx-phones">${list(b.items, (m) => `<figure class="mx-ph" ${zoom(m, T)} data-rise><div class="mx-ph__scr"><div class="cs-m">${media(m)}</div></div><figcaption>${esc(m.alt || '')}</figcaption></figure>`)}</div>
      <div class="mx-slide__bar" aria-hidden="true"><i></i></div></div></div>`;
    // Pósters: en la página se ve la versión con textura de papel (m.paste); en el visor, el original (.cs-m). Entran desenrollándose.
    case 'wall': return `<div class="mx-wall">${list(b.items, (m, i) => `<figure class="mx-wall__p" style="--ar:${esc(m.ratio)};--r:${[-1.6, 1.1, -0.6, 1.8, -1.2, 0.7, -1.9, 1.3][i % 8]}deg" ${zoom(m, T)} data-big data-rise><span class="mx-wall__in"><img class="mx-wall__i" src="${esc(m.paste)}" alt="" loading="lazy" decoding="async"></span><div class="cs-m" hidden>${media(m)}</div><figcaption>${esc(m.alt || '')}</figcaption></figure>`)}</div>`;
    // Antes y después: el paquete original (foto recortada) y la caja nueva (3D en CSS, con sus caras reales) sobre el fondo de la sesión.
    case 'versus': return `<div class="mx-vs" data-vs><div class="mx-vs__st"><img class="mx-vs__bg" src="${esc(b.dir)}/papel.webp" alt="" decoding="async">
      <div class="mx-vs__old"><img src="${esc(b.dir)}/antes.webp" alt="Paquete original de La Posadeña" decoding="async"></div>
      <div class="mx-vs__new" role="group" tabindex="0" aria-label="Paquete rediseñado de La Posadeña en 3D: se gira con el mouse o con las flechas"><div class="mx-vs__sh"><u></u></div><div class="mx-vs__box"><i class="is-t"></i><i class="is-d"></i><i class="is-b" style="background-image:url(${esc(b.dir)}/cara-frente.webp)"></i><i class="is-f" style="background-image:url(${esc(b.dir)}/cara-frente.webp)"></i><i class="is-l" style="background-image:url(${esc(b.dir)}/cara-pasos.webp)"></i><i class="is-r" style="background-image:url(${esc(b.dir)}/cara-sol.webp)"></i></div></div>
      ${[['b', b.before], ['a', b.after]].map(([k, t]) => `<p class="mx-vs__t is-${k}"><b><span>${esc(t)}</span></b></p>`).join('')}</div></div>`;
    // Caja del vinilo: se abre con el scroll y cada pieza se explora en 3D (carpeta unboxing/).
    case 'unboxing': return vinylHTML();
    default: return '';
  }
};

const section = (s, i) => `<section class="mx-sec${s.dark ? ' is-dark' : ''}${s.cls ? ' ' + s.cls : ''}" id="${esc(s.id)}" aria-label="${esc(s.title)}">
  <header class="mx-head" data-rise>
    <p class="mx-head__n">${String(i + 1).padStart(2, '0')}</p>
    <div>${s.kicker ? `<p class="mx-head__k">${esc(s.kicker)}</p>` : ''}<h2 class="mx-head__t">${esc(s.title)}${s.year ? ` <span>${esc(s.year)}</span>` : ''}</h2></div>
    ${s.text ? `<p class="mx-head__p">${esc(s.text)}</p>` : ''}
  </header>
  <div class="mx-body">${list(s.blocks || [], (b) => block(b, s))}</div>
  ${list(s.extra || [], (m) => `<div hidden ${zoom(m, s.title)}><div class="cs-m">${media(m)}</div></div>`)}
</section>`;

export const mix = (p, more) => {
  const S = p.sections || [];
  const skills = list(p.skills || [], (s) => `<span>${esc(s)}</span><i aria-hidden="true">✺</i>`);
  const h = p.hero;
  return `
${h ? `<section class="mx-hero" aria-label="${esc(p.title)}">
  <video class="mx-hero__v" src="${esc(h.src)}"${h.poster ? ` poster="${esc(h.poster)}"` : ''} loop playsinline autoplay muted preload="auto" aria-label="${esc(h.alt || '')}"></video>
  <button class="mx-sound" type="button" aria-pressed="false"><span class="mx-sound__i" aria-hidden="true"></span><span class="mx-sound__t">Activar sonido</span></button>
</section>` : ''}
<div class="mix-tape" aria-label="Disciplinas: ${esc((p.skills || []).join(', '))}"><div class="mix-tape__t" aria-hidden="true">${skills}${skills}</div></div>
<nav class="mx-index" aria-label="Secciones" data-rise><ol>${list(S, (s, i) => `<li><button type="button" data-go="${esc(s.id)}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(s.title)}</button></li>`)}</ol></nav>
${list(S, section)}
${p.cta ? `<section class="mix-cta">${bigTitle(p.cta.title, { tag: 'h2', cls: 'big--accent' })}<p data-rise>${esc(p.cta.text || '')}</p>
  <button class="btn btn--accent" type="button" data-contact data-rise><span class="btn__t">Escribime</span>${arrow()}</button></section>` : ''}
${more}`;
};

// Celulares de Tadeo: la sección mide lo que mide la fila; mientras se baja, la fila se corre de costado hasta el último.
function runPhones(box) {
  const pin = box.firstElementChild, tr = pin.querySelector('.mx-phones'), bar = pin.querySelector('.mx-slide__bar i');
  let dist = 0;
  const top = () => box.getBoundingClientRect().top;
  const put = () => {
    if (!box.isConnected) { removeEventListener('scroll', put); ro.disconnect(); return; }
    const p = dist ? Math.min(1, Math.max(0, -top() / dist)) : 0;
    tr.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`; bar.style.transform = `scaleX(${p.toFixed(4)})`;
  };
  const size = () => { dist = Math.max(0, tr.offsetWidth - pin.clientWidth); box.style.height = `${pin.offsetHeight + dist}px`; put(); };
  const ro = new ResizeObserver(size); ro.observe(tr); ro.observe(pin); size();
  addEventListener('scroll', put, { passive: true });
  // Con el teclado: la página baja hasta mostrar el celular enfocado.
  tr.addEventListener('focusin', (e) => {
    pin.scrollLeft = 0;
    const f = e.target.closest('.mx-ph'); if (!f?.matches(':focus-visible')) return;
    scrollTo({ top: scrollY + top() + Math.min(dist, Math.max(0, f.offsetLeft - (pin.clientWidth - f.offsetWidth) / 2)), behavior: 'instant' });
  });
}

// Antes y después: el scroll marca el destino y la escena lo sigue con suavidad. --o: el original se corre; --e: entra la caja; --g / --k: giro.
// Al final (is-ready) la caja se agarra con el mouse o el dedo y se da vuelta para cualquier lado; al volver a subir, retoma su lugar.
function runVersus(box) {
  const st = box.firstElementChild, pack = st.querySelector('.mx-vs__new');
  const lim = (v, a, z) => Math.min(z, Math.max(a, v));
  const ease = (p, a, z) => { const t = lim((p - a) / (z - a), 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2; };
  const out = (p, a, z) => 1 - (1 - lim((p - a) / (z - a), 0, 1)) ** 3;
  const FIN = -30, FACES = { f: [0, 0, 1], b: [0, 0, -1], l: [-1, 0, 0], r: [1, 0, 0], t: [0, -1, 0], d: [0, 1, 0] };
  let cur = 0, tilt = 0, tiltTo = 0, raf = 0, seen = false, ready = false;
  let yaw = 0, pitch = 0, vy = 0, vp = 0, grab = null, used = false;
  const draw = (p) => {
    const g = 118 + (FIN - 118) * out(p, 0.2, 0.86) + tilt + yaw;
    const set = (k, v) => st.style.setProperty(k, v);
    set('--z', p.toFixed(4)); set('--o', ease(p, 0.1, 0.62).toFixed(4)); set('--e', out(p, 0.18, 0.74).toFixed(4));
    set('--g', `${g.toFixed(2)}deg`); set('--k', `${pitch.toFixed(2)}deg`); set('--up', Math.abs(Math.sin(pitch * Math.PI / 180)).toFixed(4));
    // Luz desde arriba a la izquierda: cada cara se oscurece según hacia dónde mira.
    const G = g * Math.PI / 180, K = pitch * Math.PI / 180;
    for (const [n, [x, y, z]] of Object.entries(FACES)) {
      const x1 = x * Math.cos(G) + z * Math.sin(G), z1 = z * Math.cos(G) - x * Math.sin(G);
      const y2 = y * Math.cos(K) - z1 * Math.sin(K), z2 = y * Math.sin(K) + z1 * Math.cos(K);
      set(`--s${n}`, lim(0.5 - 0.5 * (z2 * 0.86 - x1 * 0.45 - y2 * 0.3), 0, 0.6).toFixed(3));
    }
    st.classList.toggle('is-one', p < 0.17); st.classList.toggle('is-two', p > 0.6);
    if (ready !== p > 0.84) { ready = !ready; st.classList.toggle('is-ready', ready); if (ready && !used) pack.dataset.cur = 'Girala'; else delete pack.dataset.cur; }
  };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches; // sin animación: queda la escena final, que igual se puede girar
  if (!still) box.classList.add('is-run');
  const goal = () => { if (still) return 1; const n = box.offsetHeight - st.offsetHeight; return lim(((parseFloat(getComputedStyle(st).top) || 0) - box.getBoundingClientRect().top) / (n || 1), 0, 1); };
  const tick = () => {
    raf = 0;
    if (!box.isConnected) { io.disconnect(); return; }
    const to = goal(), d = to - cur;
    cur = Math.abs(d) < 0.0005 ? to : cur + d * 0.1;
    tilt += ((used ? 0 : tiltTo) - tilt) * 0.08;
    if (!ready && !grab) { yaw = ((yaw + 180) % 360 + 360) % 360 - 180; yaw *= 0.88; pitch *= 0.88; vy = vp = 0; }
    else if (!grab) { yaw += vy; vy *= 0.93; pitch = (pitch + vp) * 0.93; vp *= 0.9; } // al soltarla vuelve a apoyarse, del lado que quedó
    draw(cur);
    if (seen) raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(tick); });
  if (still) cur = 1;
  draw(cur); io.observe(st);
  // Antes de agarrarla, la caja acompaña apenas al mouse.
  st.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !grab) { const r = st.getBoundingClientRect(); tiltTo = ((e.clientX - r.left) / r.width - 0.5) * 24; } });
  st.addEventListener('pointerleave', () => { tiltTo = 0; });
  // Agarrar y girar.
  const take = () => { if (!used) { used = true; yaw += tilt; tilt = 0; } delete pack.dataset.cur; };
  pack.addEventListener('pointerdown', (e) => {
    if (!ready || e.button) return;
    take(); grab = { x: e.clientX, y: e.clientY }; vy = vp = 0;
    pack.setPointerCapture(e.pointerId); st.classList.add('is-grab');
  });
  pack.addEventListener('pointermove', (e) => {
    if (!grab) return;
    const dx = (e.clientX - grab.x) * 0.45, dy = -(e.clientY - grab.y) * 0.3; grab = { x: e.clientX, y: e.clientY };
    yaw += dx; pitch = lim(pitch + dy, -58, 58); vy = lim(dx, -5, 5); vp = 0;
  });
  const drop = () => { grab = null; st.classList.remove('is-grab'); };
  pack.addEventListener('pointerup', drop); pack.addEventListener('pointercancel', drop); pack.addEventListener('lostpointercapture', drop);
  pack.addEventListener('dragstart', (e) => e.preventDefault());
  pack.addEventListener('keydown', (e) => {
    const m = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key];
    if (m && ready) { e.preventDefault(); take(); vy = m[0]; vp = m[1]; }
  });
}

export function mountMix(root) {
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Hero: intenta reproducir con sonido; si el navegador lo bloquea, sigue mudo y el botón lo activa.
  const hv = root.querySelector('.mx-hero__v');
  const sb = root.querySelector('.mx-sound');
  const setSound = (on) => { hv.muted = !on; sb.setAttribute('aria-pressed', on); sb.classList.toggle('is-on', on); sb.querySelector('.mx-sound__t').textContent = on ? 'Silenciar' : 'Activar sonido'; };
  if (hv) {
    hv.muted = false;
    hv.play().then(() => setSound(true)).catch(() => { setSound(false); hv.play().catch(() => {}); });
    sb.addEventListener('click', () => { setSound(hv.muted); hv.play().catch(() => {}); });
    // Si se abre otro video con sonido (visor) o se sale de la vista, el hero se calla.
    new IntersectionObserver(([e]) => { if (!e.isIntersecting && !hv.muted) setSound(false); }, { threshold: 0.1 }).observe(hv);
  }

  // Índice: lleva a cada sección.
  root.querySelector('.mx-index')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    if (b) root.querySelector(`#${CSS.escape(b.dataset.go)}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  root.querySelectorAll('[data-slide]').forEach(runPhones);
  root.querySelectorAll('[data-vs]').forEach(runVersus);
  root.querySelectorAll('.vb').forEach(mountVinyl);

  // Teclado en las piezas.
  root.querySelectorAll('[data-zoom]:not([hidden])').forEach((el) => { el.tabIndex = 0; el.setAttribute('role', 'button'); });
  root.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-zoom]')) { e.preventDefault(); e.target.click(); } });

  // Solo mientras se ven: videos mudos en reproducción e historias que pasan solas.
  const timers = new Map();
  const io = new IntersectionObserver((es) => es.forEach(({ target: el, isIntersecting: on }) => {
    if (!el.isConnected) { clearInterval(timers.get(el)); return io.unobserve(el); }
    if (el.tagName === 'VIDEO') { if (on) { if (!el.getAttribute('src')) el.src = el.dataset.src; el.play().catch(() => {}); } else el.pause(); return; }
    clearInterval(timers.get(el));
    if (!on) return;
    const s = [...el.querySelectorAll('.mx-s')];
    let i = s.findIndex((x) => x.classList.contains('is-on'));
    timers.set(el, setInterval(() => { s[i].classList.remove('is-on'); i = (i + 1) % s.length; s[i].classList.add('is-on'); }, 2400));
  }), { threshold: 0.25 });
  root.querySelectorAll('.mx-sec video').forEach((v) => io.observe(v));
  // Antes de llegar a una sección: portada de todos sus videos y empieza a bajar la versión corta de los que entran en pantalla.
  const near = new IntersectionObserver((es) => es.forEach(({ target: s, isIntersecting: on }) => {
    if (!on) return;
    near.unobserve(s);
    s.querySelectorAll('video[data-src]').forEach((v) => {
      if (v.dataset.poster) v.poster = v.dataset.poster;
      if (!v.getAttribute('src') && v.getBoundingClientRect().left < innerWidth) { v.preload = 'auto'; v.src = v.dataset.src; }
    });
  }), { rootMargin: '100% 0px' });
  root.querySelectorAll('.mx-sec:has(video)').forEach((s) => near.observe(s));

  // Rótulo que sigue al mouse sobre las piezas ("Ver", "▶ Play").
  if (!fine) return;
  const cur = document.createElement('div');
  cur.className = 'mix-cur'; cur.setAttribute('aria-hidden', 'true');
  root.append(cur);
  root.addEventListener('pointermove', (e) => {
    const c = e.target.closest('[data-cur]');
    cur.style.translate = `${e.clientX}px ${e.clientY}px`;
    cur.classList.toggle('is-on', !!c);
    if (c) cur.textContent = c.dataset.cur;
  });
  root.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
}
