// Afiche de dos caras, 18 × 24 pulgadas, doblado en cuatro. P: 0 doblado · 1 un pliegue · 2 abierto; ahí el clic lo da vuelta.
// El dorso ("Wild at Heart") es apaisado: el afiche rota solo para que se lea derecho.
import { lerp, ph, smooth } from './util.js';

const W = 457, H = 610, NX = 24, NY = 32, GAP = 1.1;

export default async function posterPiece(v) {
  const { T, rot, look } = v;
  const [mf, mb] = await Promise.all([v.tex('afiche-frente'), v.tex('afiche-dorso')]);
  const g = new T.PlaneGeometry(W, H, NX, NY), pg = g.attributes.position, ug = g.attributes.uv;
  // Los pliegues necesitan puntos bien cerca para que el doblez sea filoso.
  for (let i = 0; i < pg.count; i++) {
    if (Math.abs(Math.abs(pg.getX(i)) - W / NX) < 1) pg.setX(i, Math.sign(pg.getX(i)) * 1.6);
    if (Math.abs(Math.abs(pg.getY(i)) - H / NY) < 1) pg.setY(i, Math.sign(pg.getY(i)) * 1.6);
    ug.setXY(i, pg.getX(i) / W + .5, pg.getY(i) / H + .5);
  }
  const b = g.clone(), rest = g.attributes.position.array.slice();
  b.setAttribute('position', g.attributes.position); b.setAttribute('normal', g.attributes.normal);
  const uv = b.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, rest[i * 3 + 1] / H + .5, rest[i * 3] / W + .5);
  const front = new T.Mesh(g, v.paper(mf, .75, { shadowSide: T.DoubleSide })), rear = new T.Mesh(b, v.paper(mb, .75, { side: T.BackSide }));
  front.castShadow = front.receiveShadow = rear.receiveShadow = true; front.frustumCulled = rear.frustumCulled = false;
  const root = new T.Group(), roll = new T.Group(), sheet = new T.Group(); root.add(roll); roll.add(sheet); sheet.add(front, rear);

  let last = '';
  /** a: pliegue horizontal (la mitad de abajo sube) · b: pliegue vertical (la derecha va sobre la izquierda). */
  function fold(a, c) {
    const key = a.toFixed(4) + c.toFixed(4); if (key === last) return; last = key;
    const p = g.attributes.position, ha = GAP / 2, hb = GAP * 1.6, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(c), sb = Math.sin(c);
    // el papel no es rígido: se abomba apenas mientras se abre
    const ka = 16 * Math.sin(a), kb = 14 * Math.sin(c);
    for (let i = 0; i < p.count; i++) {
      let x = rest[i * 3], y = rest[i * 3 + 1], z = 0;
      if (y < -.01) { const r = -y, q = ka * Math.sin(Math.PI * r / (H / 2)) - ha; y = q * sa - r * ca; z = ha + r * sa + q * ca; }
      if (x > .01) { const r = x, q = z - hb + kb * Math.sin(Math.PI * r / (W / 2)); x = r * cb - q * sb; z = hb + r * sb + q * cb; }
      p.setXYZ(i, x, y, z);
    }
    p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  }

  return {
    root, N: 2, yaw: .34, nav: ['Doblado', 'Medio', 'Abierto'], warm: [0, .5, 1.5, 2],
    dur: (a, b) => 1.55 * Math.max(.6, Math.abs(b - a)),
    hint: (n, tap) => `Arrastrá para girar · ${tap} ${['para abrir el primer pliegue', 'para abrirlo del todo', 'para ver el otro lado'][n]}`,
    targets: () => [sheet],
    sound: () => v.sfx('pliegue'),
    pose(P) {
      const o1 = ph(P, 0, 1), o2 = ph(P, 1, 2);
      fold(lerp(Math.PI, .05, o2), lerp(Math.PI, .05, o1));
      sheet.position.set(W / 4 * (1 - o1), -H / 4 * (1 - o2), 0);
      const face = smooth((1 - Math.cos(rot.y)) / 2) * smooth(P - 1);     // 0 de frente · 1 de dorso
      roll.rotation.z = lerp(-Math.PI / 2, 0, o1) + face * Math.PI / 2;
      root.rotation.set(-.08 + rot.x + look.y * .07, lerp(.34, .14, o2) + rot.y + look.x * .1, 0, 'XYZ');
      const w = lerp(lerp(310, 470, o1), W, o2), h = lerp(lerp(235, 320, o1), H, o2);
      return { w: lerp(w, H, face), h: lerp(h, W, face), extra: 260 * Math.sin(Math.PI * o1) + 320 * Math.sin(Math.PI * o2) };
    },
  };
}
