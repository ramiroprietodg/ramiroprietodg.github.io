// Helpers de render. Sin dependencias.
import { site } from '../data/site.js';

const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => MAP[c]);
export const list = (arr, fn) => (arr || []).map(fn).join('');
export const isEmpty = (v) => v == null || v === '' || (Array.isArray(v) && v.length === 0);

// Modo wireframe: mostrar u ocultar contenido vacío (solo prototipo, persiste en localStorage).
const KEY = 'rp-show-empty';
export const showEmpty = () => {
  const v = site.prototype.devToolbar ? localStorage.getItem(KEY) : null;
  return v == null ? site.prototype.showEmptyDefault : v === '1';
};
export const setShowEmpty = (on) => localStorage.setItem(KEY, on ? '1' : '0');

// Placeholder visual identificado.
export const ph = (label, { ratio = '16/9', tag = 'PLACEHOLDER', cls = '' } = {}) =>
  `<div class="ph ${cls}" style="--ratio:${ratio}" role="img" aria-label="${esc(`${tag}: ${label}`)}">
    <span class="ph__tag">${esc(tag)}</span><span class="ph__label">${esc(label)}</span></div>`;

// Texto pendiente en línea.
export const pending = (label) => `<span class="pending">[${esc(label)} — pendiente]</span>`;

// Imagen o video; si no hay src, placeholder con la proporción indicada.
export const media = (m = {}, label = 'Imagen') => {
  const ratio = m.ratio || '4/3';
  // Arte SVG inline (demo). Si es "video", se reproduce como animación con el botón play.
  if (m.svg) {
    return m.type === 'video'
      ? `<div class="media media--svg media--video" style="--ratio:${ratio}" role="group" aria-label="${esc(m.alt || label)}">${m.svg}
          <button class="play" type="button" aria-pressed="false" aria-label="Reproducir"><span aria-hidden="true"></span></button></div>`
      : `<div class="media media--svg" style="--ratio:${ratio}" role="img" aria-label="${esc(m.alt || label)}">${m.svg}</div>`;
  }
  if (!m.src) return ph(m.type === 'video' ? 'Video' : label, { ratio });
  if (m.type === 'video') {
    return `<video class="media" style="--ratio:${ratio}" src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ''}
      controls playsinline preload="none"></video>`;
  }
  return `<img class="media" style="--ratio:${ratio}" src="${esc(m.src)}" alt="${esc(m.alt || '')}" loading="lazy" decoding="async">`;
};

// Grilla de medios que se adapta a la cantidad y a tamaños individuales.
export const mediaGrid = (items, label) => {
  const cols = Math.min(items.length, 3);
  return `<div class="media-grid" style="--cols:${cols}">${list(items, (m, i) =>
    `<figure class="media-grid__item size-${m.size || 'auto'}" data-reveal>${media(m, `${label} ${i + 1}`)}
      ${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}</figure>`)}</div>`;
};

// Bento grid para módulos de imágenes. Composición automática según cantidad (grupos de hasta 6,
// alternando lado de la pieza grande). Override por pieza con m.tile: 'xl' | 'lg' | 'md' | 'sm' | 'wide' | 'tall' | 'full'.
const BENTO = {
  1: ['full'],
  2: ['lg', 'md-tall'],
  3: ['xl', 'md', 'md'],
  4: ['xl', 'md', 'md', 'wide'],
  5: ['xl', 'md', 'md', 'half', 'half'],
  6: ['xl', 'md', 'md', 'sm', 'sm', 'sm'],
};
export const bento = (items, label) => {
  const tiles = [];
  for (let i = 0, g = 0; i < items.length; i += 6, g++) {
    const n = Math.min(6, items.length - i);
    const pattern = BENTO[n].map((t) => (g % 2 ? `${t} flip` : t));
    tiles.push(...pattern);
  }
  return `<div class="bento">${list(items, (m, i) =>
    `<figure class="bento__tile t-${m.tile || tiles[i]} ${m.fit === 'contain' ? 'is-contain' : ''}" data-reveal="mask" style="--i:${i % 6}">
      ${media(m, `${label} ${i + 1}`)}
      <button class="bento__zoom" type="button" data-cursor="ampliar" aria-label="Ampliar: ${esc(m.alt || `${label} ${i + 1}`)}"></button>
      ${m.caption || m.alt ? `<figcaption>${esc(m.caption || m.alt)}</figcaption>` : ''}</figure>`)}</div>`;
};

// Link de contacto/red: si falta url, se muestra como pendiente (no se inventan enlaces).
export const socialLink = (s) =>
  s.url
    ? `<a class="chip" href="${esc(s.url)}" ${s.url === '#' ? '' : 'target="_blank" rel="noopener"'}>${esc(s.label)}</a>`
    : `<span class="chip is-pending" title="Enlace pendiente">${esc(s.label)} · pendiente</span>`;

export const contactLinks = (c) => [
  c.email ? `<a class="chip" href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : `<span class="chip is-pending">Email · pendiente</span>`,
  c.phone ? `<a class="chip" href="tel:${esc(c.phone.replace(/\s/g, ''))}">${esc(c.phone)}</a>` : `<span class="chip is-pending">Teléfono · pendiente</span>`,
].join('');
