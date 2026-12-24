// Router SPA con History API. Rutas limpias (/about, /work/branding, /project/pasitos).
// Cada página es una función que devuelve { title, html, mount? }.
import { site } from '../data/site.js';
import { reveal, transition, scrollBehavior } from './motion.js';
import { home } from '../pages/home.js';
import { about } from '../pages/about.js';
import { work } from '../pages/work.js';
import { project } from '../pages/project.js';
import { notFound } from '../pages/not-found.js';

const routes = [
  [/^\/$/, home],
  [/^\/about\/?$/, about],
  [/^\/work\/?$/, () => work(null)],
  [/^\/work\/([\w-]+)\/?$/, work],
  [/^\/project\/([\w-]+)\/?$/, project],
];

const app = () => document.getElementById('main');
let currentPath = null;
const listeners = new Set();
export const onRoute = (fn) => listeners.add(fn);

function resolve(pathname) {
  for (const [re, page] of routes) {
    const m = pathname.match(re);
    if (m) return page(...m.slice(1)) || notFound();
  }
  return notFound();
}

export function scrollToHash(hash, smooth) {
  const id = hash && decodeURIComponent(hash.slice(1));
  const el = id && document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth ? scrollBehavior() : 'instant', block: 'start' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  return true;
}

export function render(href = location.href) {
  const url = new URL(href, location.origin);
  const view = resolve(url.pathname);
  currentPath = url.pathname;
  transition(() => {
    const main = app();
    main.innerHTML = view.html;
    document.title = view.title ? `${view.title} — ${site.name}` : `${site.title} — ${site.name}`;
    view.mount?.(main);
    if (!scrollToHash(url.hash, false)) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.focus({ preventScroll: true });
    }
    reveal(main);
    listeners.forEach((fn) => fn(url));
  });
}

export function navigate(href, { replace = false } = {}) {
  const url = new URL(href, location.href);
  history[replace ? 'replaceState' : 'pushState']({}, '', url.pathname + url.search + url.hash);
  if (url.pathname === currentPath) {
    if (!scrollToHash(url.hash, true)) window.scrollTo({ top: 0, behavior: scrollBehavior() });
    listeners.forEach((fn) => fn(url));
    return;
  }
  render(url.href);
}

export function startRouter() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.getAttribute('href').startsWith('#')) return;
    const url = new URL(a.href);
    if (url.origin !== location.origin || /\.\w+$/.test(url.pathname)) return;
    e.preventDefault();
    // Transición de tarjeta → portada del proyecto (morph con View Transitions).
    // El nombre debe ser único: se lo quitamos a la portada actual antes de asignarlo.
    const vt = a.closest('[data-vt]')?.querySelector('[data-vt-target]');
    if (vt) {
      document.querySelectorAll('.project-hero__media').forEach((el) => (el.style.viewTransitionName = 'none'));
      vt.style.viewTransitionName = 'project-hero';
    }
    navigate(url.href);
  });

  addEventListener('popstate', () => {
    if (location.pathname === currentPath) {
      if (!scrollToHash(location.hash, true)) window.scrollTo({ top: 0, behavior: scrollBehavior() });
      listeners.forEach((fn) => fn(new URL(location.href)));
    } else render();
  });

  render();
}
