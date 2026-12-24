// Booklet de 26 páginas (13 hojas). P: 0 cerrado de frente · 1…12 dobles páginas · 13 cerrado de dorso.
// Clic en la página derecha o izquierda pasa la hoja; arrastrando desde el borde se la lleva con el mouse.
import { clamp, lerp, ph } from './util.js';

const W = 304.8, LEAVES = 13, SEG = 28, THICK = .5;
const SONGS = ['Créditos', 'White Dress', 'Chemtrails Over the Country Club', 'Tulsa Jesus Freak', 'Let Me Love You Like a Woman', 'Wild at Heart',
  'Dark but Just a Game', 'Not All Who Wander Are Lost', 'Yosemite', 'Breaking Up Slowly', 'Dancing Till We Die', 'For Free'];
const file = (n) => `booklet-${String(n).padStart(2, '0')}`;

export default async function bookletPiece(v) {
  const { T, rot, look } = v;
  const root = new T.Group(), book = new T.Group(); root.add(book);

  const leaves = Array.from({ length: LEAVES }, (_, i) => {
    const g = new T.PlaneGeometry(W, W, SEG, 1), b = g.clone();
    b.setAttribute('position', g.attributes.position); b.setAttribute('normal', g.attributes.normal);
    const uv = b.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, 1 - uv.getX(k));
    const mat = (side) => v.paper(null, .8, { color: 0xf1e3c6, side, shadowSide: T.DoubleSide });
    const front = new T.Mesh(g, mat(T.FrontSide)), rear = new T.Mesh(b, mat(T.BackSide));
    front.castShadow = true; front.receiveShadow = rear.receiveShadow = true;
    front.frustumCulled = rear.frustumCulled = false;
    book.add(front, rear);
    return { front, rear, g, key: '' };
  });

  // Las páginas se bajan de a poco: solo las cercanas a la que se está viendo.
  const pages = {};
  function need(n) {
    if (n < 1 || n > LEAVES * 2 || pages[n]) return;
    pages[n] = 'x';
    v.tex(file(n)).then((t) => {
      const l = leaves[(n - 1) >> 1], m = (n % 2 ? l.front : l.rear).material;
      pages[n] = t; m.map = t; m.color.set(0xffffff); m.needsUpdate = true; v.dirty();
    }).catch(() => { delete pages[n]; });
  }
  function near(P) {
    const c = Math.round(P) * 2;
    for (let k = -3; k <= 5; k++) need(c + k);
    for (const n in pages) if (Math.abs(n - c) > 12 && n > 2 && n < 26 && pages[n].dispose) {
      const l = leaves[(n - 1) >> 1], m = (n % 2 ? l.front : l.rear).material;
      m.map = null; m.color.set(0xf1e3c6); m.needsUpdate = true; pages[n].dispose(); delete pages[n];
    }
  }
  [1, 2, 3, 26].forEach(need);

  /** Curva la hoja: el borde se adelanta a mitad de camino y, abierta, cae suave desde el lomo. */
  function bend(l, i, t, o) {
    const key = `${t.toFixed(4)}|${o.toFixed(3)}`; if (key === l.key) return; l.key = key;
    const p = l.g.attributes.position, ds = W / SEG, z0 = lerp((LEAVES - 1 - i) * THICK, i * THICK, t);
    let x = 0, z = z0;
    for (let c = 0; c <= SEG; c++) {
      if (c) {
        const s = (c - .5) * ds, a = Math.PI * t + 1.05 * Math.sin(Math.PI * t) * (s / W - .55) + .4 * Math.exp(-s / 17) * (1 - 2 * t) * o;
        x += Math.cos(a) * ds; z += Math.sin(a) * ds;
      }
      p.setXYZ(c, x, W / 2, z); p.setXYZ(c + SEG + 1, x, -W / 2, z);
    }
    p.needsUpdate = true; l.g.computeVertexNormals(); l.g.computeBoundingSphere();
  }

  let turn = null;
  const flat = () => Math.abs(rot.y) < .3;
  return {
    root, N: LEAVES, spring: true, closeAll: true, yaw: .42, warm: [0, .5, 1],
    nav: ['Tapa', ...SONGS.map((_, i) => i + 1), 'Dorso'], titles: ['Tapa', ...SONGS, 'Contratapa'],
    hint: (n, tap) => (n === 0 ? `Arrastrá para girar · ${tap} para abrir` : n === LEAVES ? `Contratapa · ${tap} para volver a abrir`
      : `${SONGS[n - 1]} · ${tap} en una página para pasarla`),
    targets: () => [book],
    sound: () => v.sfx('hoja'),
    pose(P) {
      near(P);
      const o0 = ph(P, 0, 1), o1 = ph(P, LEAVES - 1, LEAVES), o = o0 * (1 - o1);
      leaves.forEach((l, i) => bend(l, i, clamp(P - i), o));
      book.position.x = W / 2 * (o1 - (1 - o0));
      book.position.z = -LEAVES * THICK / 2;
      root.rotation.set(lerp(-.07, -.2, o) + rot.x + look.y * .07, lerp(.42, 0, o0) - .42 * o1 + rot.y + look.x * .1, 0, 'XYZ');
      return { w: lerp(W, W * 2 + 10, o), h: W, extra: 90 * Math.sin(Math.PI * (P % 1)) };
    },
    click(h, { go }) {
      if (v.step === 0) return go(1);
      if (v.step === LEAVES) return go(LEAVES - 1);
      const x = h ? book.worldToLocal(h.point.clone()).x : 1;
      go(v.step + (x > 0 ? 1 : -1));
    },
    key(e) {
      if (!v.step || !/^Arrow(Left|Right)$/.test(e.key)) return false;
      v.go(v.step + (e.key === 'ArrowRight' ? 1 : -1)); return true;
    },
    // Tomar la hoja del borde
    grab(h) {
      if (!h || v.step < 1 || v.step >= LEAVES || !flat()) return false;
      const x = book.worldToLocal(h.point.clone()).x; if (Math.abs(x) < W * .68) return false;
      turn = { n: v.step, dir: Math.sign(x), k: 0, p: v.P, t: performance.now(), vel: 0 }; return true;
    },
    drag(e, dx) { turn.k = clamp(-dx * turn.dir * v.mm / (W * 1.7)); 
      const p = lerp(v.P, turn.n + turn.dir * turn.k, .6), now = performance.now();
      turn.vel = lerp(turn.vel, (p - turn.p) / Math.max(.008, (now - turn.t) / 1000), .4); turn.p = p; turn.t = now; v.scrub(p, turn.vel);
    },
    drop(vx) {
      const t = turn; turn = null; const speed = -vx * t.dir;
      if (speed > 350 || (t.k > .42 && speed > -350)) v.go(t.n + t.dir, { force: true }); else v.go(t.n, { force: true });
    },
  };
}
