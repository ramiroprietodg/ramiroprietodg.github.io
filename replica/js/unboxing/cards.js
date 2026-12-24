// Cuatro postales en mazo. Clic da vuelta la de arriba; arrastrarla la manda al fondo.
// En el dorso se puede escribir: el texto se dibuja en la postal y queda solo en la pantalla del visitante.
import { lerp, clamp, smooth } from './util.js';

const W = 143, H = 185, N = 4;
const NAMES = ['Sombrero', 'Piano', 'Botella', 'Patines'], WIDE = [0, 0, 0, 1];
const JIT = [[0, 0, 0], [7, -5, .055], [-8, -4, -.06], [5, 7, .1]];
// Cómo están desparramadas en el recuadro (x, y, giro): nacen así y se juntan en un mazo.
const TILE = [[46, -13, -.09], [-67, -17, .07], [101, 79, -.16], [-86, 90, .23]];
const FONT = '54px Caveat, "Segoe Print", cursive';

export default async function cardsPiece(v) {
  const { T, rot, look } = v;
  const maps = await Promise.all([1, 2, 3, 4].map((n) => v.tex('postal-' + n))), back = await v.tex('postal-dorso');
  if (!document.querySelector('link[data-caveat]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.caveat = ''; l.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500&display=swap'; document.head.append(l);
  }
  const root = new T.Group();
  const cards = maps.map((m, i) => {
    const box = v.sheet(W, H, .7, v.paper(m, .6), v.paper(back, .8)); v.shade(box);
    const uv = box.geometry.attributes.uv, p = box.geometry.attributes.position, s = WIDE[i] ? -1 : 1;
    for (let k = 16; k < 24; k++) {                         // 16–19 frente · 20–23 dorso
      const x = p.getX(k) / W, y = p.getY(k) / H;
      if (k > 19) uv.setXY(k, .5 + s * y, .5 + s * x); else if (WIDE[i]) uv.setXY(k, .5 + y, .5 - x);
    }
    const g = new T.Group(), roll = new T.Group(); g.add(roll); roll.add(box); root.add(g);
    return { i, g, roll, box, text: '', x: 0, y: 0, z: 0, r: 0, out: 0 };
  });
  let order = [0, 1, 2, 3], hold = null;
  const top = () => cards[order[0]];
  const facing = () => Math.cos(rot.ty) < 0;

  // ── Mensaje ──
  const ta = document.createElement('textarea');
  ta.className = 'ub__msg'; ta.maxLength = 220; ta.setAttribute('aria-label', 'Escribí un mensaje en la postal'); ta.tabIndex = -1;
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'ub__write'; btn.textContent = 'Escribir'; btn.hidden = true;
  btn.addEventListener('click', () => ta.focus({ preventScroll: true }));
  ta.addEventListener('input', () => { top().text = ta.value; paint(top()); });
  function paint(c) {
    const im = back.image, w = im.width, h = im.height;
    if (!c.cv) {
      c.cv = document.createElement('canvas'); c.cv.width = w; c.cv.height = h;
      c.tex = new T.CanvasTexture(c.cv); c.tex.colorSpace = T.SRGBColorSpace; c.tex.anisotropy = back.anisotropy;
      c.box.material[5].map = c.tex; c.box.material[5].needsUpdate = true;
    }
    const x = c.cv.getContext('2d'); x.drawImage(im, 0, 0);
    x.font = FONT; x.textBaseline = 'alphabetic'; x.fillStyle = c.text ? '#23306b' : 'rgba(35,48,107,.4)';
    const max = w * .6, lines = [];
    for (const par of (c.text || 'Escribí tu mensaje acá…').split('\n')) {
      let l = '';
      for (const word of par.split(' ')) { const t = l ? l + ' ' + word : word; if (x.measureText(t).width > max && l) { lines.push(l); l = word; } else l = t; }
      lines.push(l);
    }
    lines.slice(0, 11).forEach((l, i) => x.fillText(l, w * .042, h * (.272 + i * .0652)));
    c.tex.needsUpdate = true; v.dirty();
  }
  function turned() {
    const on = facing(); btn.hidden = !(on && v.touch());
    if (on) {
      const c = top(); ta.value = c.text; paint(c); document.fonts.load(FONT).then(() => paint(c)).catch(() => {});
      if (!v.touch()) setTimeout(() => { if (facing()) ta.focus({ preventScroll: true }); }, 0);
    } else if (document.activeElement === ta) v.cv.focus({ preventScroll: true });
    v.ui();
  }
  const front = () => { const c = top(); if (Math.abs(rot.y) > .01) { c.spin = Math.atan2(Math.sin(rot.y), Math.cos(rot.y)); } rot.y = rot.ty = rot.vy = rot.x = rot.vx = 0; };
  function send(dx, dy) {
    const c = top(), l = Math.hypot(dx, dy) || 1; front();
    c.out = .3; c.ox = dx / l * 185; c.oy = dy / l * 185; order.push(order.shift()); v.sfx('hoja'); turned();
  }

  return {
    root, N: 0, tile: '.ubt__art', tileMM: 420, yaw: .16, nav: NAMES, warm: [0], current: () => order[0],
    hint: (n, tap) => (facing() ? (v.touch() ? 'Tocá la postal para volver al frente' : 'Escribí tu mensaje · Clic para volver al frente') : `Arrastrá para pasar a la siguiente · ${tap} para darla vuelta`),
    targets: () => [top().g],
    reset() { v.el.append(ta, btn); btn.hidden = true; order = [0, 1, 2, 3]; hold = null; cards.forEach((c, i) => { c.out = c.spin = 0; [c.x, c.y, c.r] = TILE[i]; c.z = -i * 2.2; }); },
    closed() { ta.remove(); btn.remove(); },
    jump(i) { if (order[0] === i) return; front(); while (order[0] !== i) order.push(order.shift()); v.sfx('hoja'); turned(); v.dirty(); },
    click() { rot.ty += facing() ? -Math.PI : Math.PI; v.sfx('giro'); turned(); },
    back() { if (!facing()) return false; rot.ty = 0; turned(); return true; },
    turned,
    key(e) { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return false; send(e.key === 'ArrowRight' ? 1 : -1, .1); return true; },
    grab(h) { if (!h) return false; hold = { x: 0, y: 0 }; return true; },
    drag(e, dx, dy) { hold.x = dx * v.mm; hold.y = -dy * v.mm; },
    drop(vx, vy) { const h = hold; hold = null; const x = h.x + vx * v.mm * .12, y = h.y - vy * v.mm * .12; if (Math.hypot(x, y) > 55) send(x, y); else v.dirty(); },
    tick(dt) {
      let moving = !!hold;
      order.forEach((id, k) => {
        const c = cards[id], held = !k && hold, j = JIT[k];
        if (c.out > 0) c.out -= dt;
        const away = c.out > 0, tx = held ? hold.x : away ? c.ox : j[0], ty = held ? hold.y : away ? c.oy : j[1];
        const tz = held ? 26 : away ? 14 : -k * 2.2, tr = held ? -hold.x * .0016 : j[2], a = 1 - Math.exp(-dt * (held ? 26 : away ? 11 : 6.5));
        for (const [p, t] of [['x', tx], ['y', ty], ['z', tz], ['r', tr]]) { if (Math.abs(t - c[p]) > .003) moving = true; c[p] += (t - c[p]) * a; }
        if (c.spin) { c.spin *= Math.exp(-dt * 9); if (Math.abs(c.spin) < .003) c.spin = 0; moving = true; }
      });
      return moving;
    },
    pose() {
      let face = 0;
      order.forEach((id, k) => {
        const c = cards[id], yaw = (k ? 0 : rot.y) + (c.spin || 0), f = smooth((1 - Math.cos(yaw)) / 2);
        c.g.position.set(c.x, c.y, c.z + Math.abs(Math.sin(yaw)) * 95);
        c.g.rotation.set(k ? 0 : rot.x, yaw, 0, 'XYZ');
        c.roll.rotation.z = (WIDE[id] ? -Math.PI / 2 : f * Math.PI / 2) + c.r * Math.cos(yaw);
        if (!k) face = WIDE[id] ? 1 : f;
      });
      root.rotation.set(-.12 + look.y * .07, .16 + look.x * .12, 0, 'XYZ');
      return { w: lerp(W + 40, H + 40, clamp(face)), h: H + 25 };
    },
  };
}
