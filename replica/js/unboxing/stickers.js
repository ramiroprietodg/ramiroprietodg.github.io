// Tres stickers: se despegan enrollándose desde la punta que se arrastra y se pegan donde se suelten.
import { clamp, lerp, DIR } from './util.js';

const K = 1.35;                                                  // un poco más grandes que en la realidad, para que se vean
const DEF = [['sticker-lana', 45, 31.8], ['sticker-rojo', 90, 38], ['sticker-negro', 120, 27.8]];
const COVER = 312, ROLL = 6.5;

export default async function stickersPiece(v) {
  const { T, rot, look } = v;
  const cover = await v.tex('jacket-frente');
  const root = new T.Group(), board = new T.Group(); root.add(board);
  const lid = v.shade(v.sheet(COVER, COVER + 1, 6, v.paper(cover), null)); lid.position.z = -3; board.add(lid);
  const linerM = new T.MeshPhysicalMaterial({ color: 0xf6f3ec, roughness: .35, clearcoat: .3 });
  const liner = v.shade(new T.Mesh(new T.BoxGeometry(1, 1, .5), linerM)); liner.position.z = -.25; board.add(liner);

  const img = (n) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = DIR + n + '.png'; });
  const items = await Promise.all(DEF.map(async ([n, w0, h0], i) => {
    const im = await img(n), w = w0 * K, h = w * im.height / im.width;
    const mk = (white) => {
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      if (white) { x.globalCompositeOperation = 'source-in'; x.fillStyle = '#efece4'; x.fillRect(0, 0, c.width, c.height); }
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
    };
    const g = new T.PlaneGeometry(w, h, 56, 20), rest = g.attributes.position.array.slice();
    const base = { transparent: true, alphaTest: .04, shadowSide: T.DoubleSide };
    const f = new T.Mesh(g, new T.MeshPhysicalMaterial({ map: mk(), roughness: .4, clearcoat: .55, clearcoatRoughness: .2, specularIntensity: .5, ...base }));
    const b = new T.Mesh(g, new T.MeshPhysicalMaterial({ map: mk(true), roughness: .8, side: T.BackSide, ...base }));
    f.castShadow = f.receiveShadow = b.receiveShadow = true; f.frustumCulled = b.frustumCulled = false;
    const grp = new T.Group(); grp.add(b, f); board.add(grp);
    return { i, w, h, g, rest, grp, f, b, x: 0, y: 0, a: 0, ta: 0, lift: 0, peel: 0, dir: [1, 0], z: i, used: false, tx: 0, ty: 0, key: '' };
  }));
  let held = null, stack = 3, wide = null;

  function layout(force) {
    const w = v.vw > v.vh; if (w === wide && !force) return; wide = w;
    if (w) { lid.position.x = -98; lid.position.y = 0; liner.scale.set(178, COVER, 1); liner.position.x = 165; liner.position.y = 0; }
    else { lid.position.x = 0; lid.position.y = 88; liner.scale.set(COVER, 130, 1); liner.position.x = 0; liner.position.y = -152; }
    const spot = w ? [[165, 96], [165, 12], [165, -78]] : [[-100, -128], [62, -128], [0, -186]];
    items.forEach((s) => { if (!s.used) { s.home = spot[s.i]; [s.x, s.y] = [s.tx, s.ty] = spot[s.i]; s.a = s.ta = 0; } });
  }

  function shape(s) {
    const key = [s.peel, s.lift, s.dir[0], s.dir[1]].map((n) => n.toFixed(3)).join(); if (key === s.key) return; s.key = key;
    const p = s.g.attributes.position, [dx, dy] = s.dir, L = Math.abs(dx) * s.w / 2 + Math.abs(dy) * s.h / 2, f = L - s.peel;
    for (let i = 0; i < p.count; i++) {
      const x = s.rest[i * 3], y = s.rest[i * 3 + 1], q = x * dx + y * dy; let u = q, z = 0;
      if (q > f) { const t = (q - f) / ROLL; if (t < Math.PI) { u = f + ROLL * Math.sin(t); z = ROLL * (1 - Math.cos(t)); } else { u = f - (q - f - ROLL * Math.PI); z = ROLL * 2; } }
      const free = 30 - 11 * (q / L) ** 2 + 4 * Math.sin(q / L * 2.4);          // en el aire queda apenas curvado
      p.setXYZ(i, x + (u - q) * dx * (1 - s.lift), y + (u - q) * dy * (1 - s.lift), lerp(z, free, s.lift));
    }
    p.needsUpdate = true; s.g.computeVertexNormals(); s.g.computeBoundingSphere();
  }

  layout(true);
  return {
    root, N: 0, tile: '.ubt__art', noFlip: true, nav: ['Volver a empezar'], current: () => -1, warm: [0],
    hint: () => 'Agarrá un sticker, despegalo y pegalo donde quieras',
    targets: () => [board],
    click() {}, back: () => false,
    jump() { items.forEach((s) => { s.used = false; [s.tx, s.ty] = s.home; s.ta = 0; }); layout(true); v.sfx('hoja'); v.dirty(); },
    grab(h, e) {
      const s = h && items.find((o) => o.f === h.object || o.b === h.object); if (!s) return false;
      const p = v.onPlane(e, board); held = { s, x0: p.x, y0: p.y, ox: p.x - s.x, oy: p.y - s.y, off: false };
      s.z = stack++; s.used = true; v.sfx('despegar'); return true;
    },
    drag(e) {
      const { s } = held, p = v.onPlane(e, board, held.off ? 26 : 0), dx = p.x - held.x0, dy = p.y - held.y0, D = Math.hypot(dx, dy);
      if (!held.off) {
        const c = Math.cos(-s.a), n = Math.sin(-s.a), l = D || 1; s.dir = [-(dx * c - dy * n) / l, -(dx * n + dy * c) / l];
        const L = Math.abs(s.dir[0]) * s.w / 2 + Math.abs(s.dir[1]) * s.h / 2; s.peel = Math.min(D * .75, L * 1.5);
        if (s.peel >= L * 1.35) held.off = true;
      }
      if (held.off) { s.tx = p.x - held.ox; s.ty = p.y - held.oy; s.ta = clamp(-dx * .0006, -.16, .16); }
    },
    drop() { if (held.off) { held.s.ta += (Math.random() - .5) * .1; v.sfx('pegar'); } held = null; v.dirty(); },
    tick(dt) {
      let moving = !!held;
      for (const s of items) {
        const up = held?.s === s && held.off;
        const to = (k, t, r) => { if (Math.abs(t - s[k]) > .002) moving = true; else { s[k] = t; return; } s[k] += (t - s[k]) * (1 - Math.exp(-dt * r)); };
        to('lift', up ? 1 : 0, up ? 13 : 16); if (up || held?.s !== s) to('peel', 0, up ? 9 : 14);
        to('x', s.tx, 20); to('y', s.ty, 20); to('a', s.ta, 9);
      }
      return moving;
    },
    pose() {
      layout();
      for (const s of items) { shape(s); s.grp.position.set(s.x, s.y, .35 + (s.z % 40) * .16); s.grp.rotation.z = s.a; s.f.renderOrder = s.b.renderOrder = s.z; }
      root.rotation.set(-.1 + rot.x * .5 + look.y * .04, clamp(rot.y, -.9, .9) + look.x * .06, 0, 'XYZ');
      return wide ? { w: 520, h: 320 } : { w: 318, h: 480 };
    },
  };
}
