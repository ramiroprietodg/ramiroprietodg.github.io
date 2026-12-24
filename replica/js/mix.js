// Popurrí (/work/popurri). Datos y tipos de bloque en src/data/popurri.js. Estilos: "Popurrí" al final de replica.css.
// Hero: video en loop a todo el ancho; intenta sonar y, si el navegador no lo deja, arranca mudo con botón para activarlo.
// No se abre en el visor. El resto: índice numerado → secciones (proyectos grandes y categorías) → cierre.
// Todo lo demás se abre en el visor ([data-zoom]) y recorre solo las piezas de su sección.
import { esc, list, bigTitle, arrow } from './ui.js';
import { vinylHTML, mountVinyl } from './unboxing/section.js';

const media = (m) => m.type === 'video'
  ? `<video class="media" data-src="${esc(m.src)}" muted loop playsinline preload="none" aria-label="${esc(m.alt || '')}"></video>`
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
    case 'phones': return `<div class="mx-slide" data-slide><div class="mx-phones">${list(b.items, (m, i) => `<figure class="mx-ph" style="--i:${i}" ${zoom(m, T)} data-rise><div class="mx-ph__scr"><div class="cs-m">${media(m)}</div></div><figcaption>${esc(m.alt || '')}</figcaption></figure>`)}</div>
      <div class="mx-ctl">${b.note ? `<p class="mx-ctl__p">${esc(b.note)}</p>` : ''}<span class="mx-ctl__n" aria-live="polite"></span>
        <button type="button" class="mx-ctl__b is-prev" data-step="-1" aria-label="Videos anteriores">${arrow()}</button><button type="button" class="mx-ctl__b" data-step="1" aria-label="Más videos">${arrow()}</button></div></div>`;
    case 'wall': return `<div class="mx-wall">${list(b.items, (m, i) => `<figure class="mx-wall__p" style="--ar:${esc(m.ratio)};--r:${[-1.6, 1.1, -0.6, 1.8, -1.2, 0.7, -1.9, 1.3][i % 8]}deg" ${zoom(m, T)} data-rise><div class="cs-m">${media(m)}</div><i class="mx-tape" aria-hidden="true"></i><figcaption>${esc(m.alt || '')}</figcaption></figure>`)}</div>`;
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
  <video class="mx-hero__v" src="${esc(h.src)}" loop playsinline autoplay muted preload="auto" aria-label="${esc(h.alt || '')}"></video>
  <button class="mx-sound" type="button" aria-pressed="false"><span class="mx-sound__i" aria-hidden="true"></span><span class="mx-sound__t">Activar sonido</span></button>
</section>` : ''}
<div class="mix-tape" aria-label="Disciplinas: ${esc((p.skills || []).join(', '))}"><div class="mix-tape__t" aria-hidden="true">${skills}${skills}</div></div>
<nav class="mx-index" aria-label="Secciones" data-rise><ol>${list(S, (s, i) => `<li><button type="button" data-go="${esc(s.id)}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(s.title)}</button></li>`)}</ol></nav>
${list(S, section)}
${p.cta ? `<section class="mix-cta">${bigTitle(p.cta.title, { tag: 'h2', cls: 'big--accent' })}<p data-rise>${esc(p.cta.text || '')}</p>
  <button class="btn btn--accent" type="button" data-contact data-rise><span class="btn__t">Escribime</span>${arrow()}</button></section>` : ''}
${more}`;
};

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

  // Slider de celulares: siempre piezas enteras; las flechas pasan de a una pantalla y con el dedo se desliza.
  root.querySelectorAll('[data-slide]').forEach((box) => {
    const tr = box.querySelector('.mx-phones'), its = [...tr.children], n = box.querySelector('.mx-ctl__n'), bs = [...box.querySelectorAll('[data-step]')];
    const step = () => (its[1] ? its[1].offsetLeft - its[0].offsetLeft : tr.clientWidth), per = () => Math.max(1, Math.round(tr.clientWidth / step()));
    const sync = () => {
      const i = Math.round(tr.scrollLeft / step()), k = per();
      const s = `${i + 1}–${Math.min(its.length, i + k)} de ${its.length}`; if (n.textContent !== s) n.textContent = s;
      bs[0].disabled = i <= 0; bs[1].disabled = i + k >= its.length;
    };
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) tr.scrollBy({ left: b.dataset.step * per() * step(), behavior: 'smooth' }); });
    tr.addEventListener('scroll', sync, { passive: true });
    new ResizeObserver(sync).observe(tr);
  });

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
