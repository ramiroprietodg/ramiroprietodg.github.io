// Tarjetas de proyecto (Inicio, Trabajos, "Más trabajos"). En reposo: logo negro sobre blanco. Al pasar el mouse (o con el foco
// del teclado) el color de la marca se abre desde el puntero y después pasan 5 piezas del proyecto, de a una.
// Las piezas se eligen en src/data/previews.js. Se arma recién al primer hover (no carga nada antes).
import { getProject } from '/src/data/projects.js';
import { previews } from '/src/data/previews.js';
import { artOf } from './ui.js';

const REVEAL = 620; // la primera pieza entra apenas el color termina de abrirse (.pcard__rv), sin pausa en el logo
const STEP = 1000;  // ms por pieza
const piece = (m, p) => {
  let inner = m.svg || (m.art ? artOf(p, m.art)?.svg : `<img src="/assets/projects/${m.src}" alt="" decoding="async" draggable="false"${m.pos ? ` style="object-position:${m.pos}"` : ''}>`);
  if (inner && m.llena) inner = inner.replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"');
  return inner ? `<span class="pcard__pvi"${m.bg ? ` style="background:${m.bg}"` : ''}>${inner}</span>` : '';
};const slugOf = (a) => (a.getAttribute('href') || '').match(/\/work\/([^/?#]+)/)?.[1];

function build(card) {
  const p = getProject(slugOf(card) || '');
  const html = p ? (previews[p.slug] || []).map((m) => piece(m, p)).join('') : '';
  if (!html) return null;
  const layer = document.createElement('span');
  layer.className = 'pcard__pv';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = html;
  card.querySelector('.pcard__media').appendChild(layer);
  return layer;
}
const loaded = (el) => [...el.querySelectorAll('img')].every((im) => im.complete);

function start(card, e) {
  card._pv ??= build(card) || 'none';
  spot(card, e);
  card.classList.add('is-pv');
  clearTimeout(card._pvT);
  if (card._pv === 'none') return;
  const its = [...card._pv.children];
  its.forEach((el) => el.classList.remove('is-on', 'was-on'));
  let i = -1;
  const next = () => {
    const k = (i + 1) % its.length;
    if (!loaded(its[k])) { card._pvT = setTimeout(next, 120); return; } // nunca entra una pieza a medio cargar
    its.forEach((el, n) => { el.classList.toggle('was-on', n === i && i !== k); el.classList.toggle('is-on', n === k); });
    i = k; card._pvT = setTimeout(next, STEP);
  };
  card._pvT = setTimeout(next, card.querySelector('.pcard__rv') ? REVEAL : 200);
}
function stop(card, e) {
  clearTimeout(card._pvT);
  spot(card, e);
  card.classList.remove('is-pv');
}
// El color nace (y se va) por donde entra o sale el puntero; con teclado, por el centro.
function spot(card, e) {
  const m = card.querySelector('.pcard__media'), r = m.getBoundingClientRect(), pt = e?.clientX !== undefined;
  const c = (v) => `${Math.max(0, Math.min(100, v * 100)).toFixed(1)}%`;
  m.style.setProperty('--x', pt ? c((e.clientX - r.left) / r.width) : '50%');
  m.style.setProperty('--y', pt ? c((e.clientY - r.top) / r.height) : '50%');
}

const cardOf = (e) => { const c = e.target.closest?.('a.pcard'); return c && !c.contains(e.relatedTarget) ? c : null; };
document.addEventListener('pointerover', (e) => { const c = e.pointerType === 'mouse' && cardOf(e); if (c) start(c, e); });
document.addEventListener('pointerout', (e) => { const c = e.pointerType === 'mouse' && cardOf(e); if (c) stop(c, e); });
document.addEventListener('focusin', (e) => { const c = cardOf(e); if (c?.matches(':focus-visible')) start(c); });
document.addEventListener('focusout', (e) => { const c = cardOf(e); if (c) stop(c); });

// Pantallas táctiles (sin mouse): cuando la tarjeta queda en el centro de la pantalla se abre el color y pasan las piezas,
// igual que con el mouse; al alejarse se cierra. Espera un instante para no cargar las que solo pasan de largo.
const touch = matchMedia('(hover: none)');
const BAND = 0.22; // distancia máxima al centro, en altos de pantalla
let queued = false;
const center = () => {
  queued = false;
  if (!touch.matches) return;
  document.querySelectorAll('a.pcard').forEach((c) => {
    const m = c.querySelector('.pcard__media');
    if (!m) return;
    const r = m.getBoundingClientRect();
    const on = r.height > 0 && Math.abs(r.top + r.height / 2 - innerHeight / 2) < innerHeight * BAND
      && (!c.closest('.mrow') || Math.abs(r.left + r.width / 2 - innerWidth / 2) < r.width / 2); // en la fila de "Más trabajos", solo la del medio
    if (on === !!c._near) return;
    c._near = on; clearTimeout(c._nearT);
    if (on) c._nearT = setTimeout(() => { if (c.isConnected) start(c); }, 160); else stop(c);
  });
};
const queue = () => { if (!queued && touch.matches) { queued = true; requestAnimationFrame(center); } };
['scroll', 'resize', 'click'].forEach((k) => addEventListener(k, queue, { passive: true, capture: true }));
new MutationObserver(queue).observe(document.body, { childList: true, subtree: true }); // cambio de página o de filtro
