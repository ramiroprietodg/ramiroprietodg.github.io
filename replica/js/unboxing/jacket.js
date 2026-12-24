// Jacket + sobre + vinilo. P: 0 tapa · 1 interior · 2 sobre · 3 vinilo. Medidas en mm, de los PDF de imprenta.
import { clamp, lerp, ph } from './util.js';

const W = 312, H = 313, SP = 6, SW = 305, SH = 306.5, R = 150;
const SPLIT = 0.6;                          // punto del paso en que la pieza ya salió y lo de atrás se desenfoca
const FIT = [[0, 312], [1, 640], [1.5, 780], [2, 312], [2.5, 640], [3, 306]];
const HINT = ['para abrir', 'para sacar el sobre', 'para sacar el vinilo', 'para darlo vuelta'];
const TRACKS = { a: [333, 271, 215, 200, 246], b: [235, 247, 304, 177, 243, 251] };   // duración de cada tema: separa los surcos
const NAMES = ['jacket-frente', 'jacket-dorso', 'jacket-lomo', 'interior-izq', 'interior-lomo', 'interior-der', 'sobre-frente', 'sobre-dorso', 'etiqueta-a', 'etiqueta-b', 'vinilo'];

export default async function jacketPiece(v) {
  const { T, paper, sheet, shade, rot, look } = v;
  const M = Object.fromEntries((await Promise.all(NAMES.map(v.tex))).map((t, i) => [NAMES[i], t]));

  // Jacket: un solo cartón continuo (dorso, lomo y tapa) que se dobla en dos pliegues redondeados.
  const jacket = new T.Group(), jIn = board(v, M); jacket.add(jIn);
  // Sobre interno: dos hojas, abierto por la derecha.
  const sleeve = new T.Group();
  const sF = sheet(SW, SH, .22, paper(M['sobre-frente'], .5), null); sF.position.z = .47;
  const sB = sheet(SW, SH, .22, null, paper(M['sobre-dorso'], .5)); sB.position.z = -.47;
  const sT = sheet(SW, .3, 1.1), sD = sT.clone(), sL = sheet(.3, SH, 1.1);
  sT.position.y = SH / 2 - .15; sD.position.y = -SH / 2 + .15; sL.position.x = -SW / 2 + .15;
  sleeve.add(sF, sB, sT, sD, sL);

  // Vinilo: surcos con reflejo circular (anisotropía) y separación real entre temas.
  const vinyl = new T.Group(), disc = new T.Group(); vinyl.add(disc);
  const dir = grooveDir(T);
  const face = side => {
    const g = grooves(T, TRACKS[side]);
    const m = new T.MeshPhysicalMaterial({
      map: M.vinilo, roughness: 1, roughnessMap: g.rough, metalness: .28, bumpMap: g.bump, bumpScale: .6,
      anisotropy: .85, anisotropyMap: dir, clearcoat: .35, clearcoatRoughness: .22,
    });
    const f = new T.Group();
    const ring = new T.Mesh(new T.RingGeometry(3.6, R, 160, 1), m);
    const lab = new T.Mesh(circleUV(new T.RingGeometry(3.6, 57, 96, 1), .488), paper(M['etiqueta-' + side], .8)); lab.position.z = .12;
    f.add(ring, lab); return f;
  };
  const A = face('a'), B = face('b'); A.position.z = .9; B.position.z = -.9; B.rotation.y = Math.PI;
  const rimM = new T.MeshPhysicalMaterial({ color: 0x9a6a24, roughness: .25, metalness: .3, clearcoat: 1 });
  const rim = new T.Mesh(new T.CylinderGeometry(R, R, 1.8, 160, 1, true), rimM); rim.rotation.x = Math.PI / 2;
  const hole = new T.Mesh(new T.CylinderGeometry(3.6, 3.6, 2, 40, 1, true), new T.MeshStandardMaterial({ color: 0x6b4a1c, side: T.BackSide })); hole.rotation.x = Math.PI / 2;
  disc.add(A, B, rim, hole);


  const root = new T.Group(); root.add(shade(jacket), shade(sleeve), shade(vinyl));

  const q = (yaw, pitch, out = new T.Quaternion()) => out.setFromEuler(new T.Euler(pitch, yaw, 0, 'XYZ'));
  const inside = (o, parent, x, z = 0) => { o.position.set(x, 0, z).applyQuaternion(parent.quaternion).add(parent.position); o.quaternion.copy(parent.quaternion); };
  const free = new T.Vector3(), freeQ = new T.Quaternion();
  const toFree = (o, f, x, y, z, yaw, pitch) => { o.position.lerp(free.set(x, y, z), f); o.quaternion.slerp(q(yaw, pitch, freeQ), f); };
  function fitWidth(p) {
    for (let i = 1; i < FIT.length; i++) if (p <= FIT[i][0]) {
      const [a, x] = FIT[i - 1], [b, y] = FIT[i], t = clamp((p - a) / (b - a));
      return lerp(x, y, t * t * (3 - 2 * t));
    }
    return FIT.at(-1)[1];
  }


  return {
    root, N: 3, tile: '[data-fly="jacket"]', yaw: .52, nav: ['Tapa', 'Interior', 'Sobre', 'Vinilo'], warm: [0, .4, 1.3, 1.8, 2.3, 2.8],
    dur: (a, b) => (Math.abs(b - a) <= 1 ? [1.7, 2.1, 2.1][Math.min(Math.round(a), b)] : .55 + Math.abs(b - a) * .8),
    hint: (n, tap) => `Arrastrá para girar · ${tap} ${HINT[n]}`,
    targets: () => [[jacket], [jacket], [sleeve], [vinyl]][v.step],
    sound: (n, fwd) => v.sfx([null, 'carton', 'papel', 'vinilo'][n], fwd),
    pose(P) {
    const open = ph(P, 0, 1);
    const jr = P < 1.5 ? 1 : 0, sr = P >= 1.5 && P < 2.5 ? 1 : 0, vr = P >= 2.5 ? 1 : 0;
    const lx = look.x * .1, ly = look.y * .07;

    // 0 → 1 · abrir
    jIn.fold(ph(P, .06, 1), ph(P, 0, .9));     // la tapa arranca y el lomo la sigue
    const out = ph(P, 1, 1.6), rec = ph(P, 1.5, 2);        // salida del sobre · retroceso del jacket
    const jx = 159 * open - 215 * out;
    jIn.position.x = jx;
    jacket.position.set(-60 * rec, 10 * rec, -300 * rec);
    q(lerp(.52, 0, open) + rot.y * jr + lx + .22 * rec, lerp(-.07, -.13, open) + rot.x * jr + ly, jacket.quaternion);

    // 1 → 2 · sobre
    const peek = 9 * ph(P, .82, 1), sOut = Math.max(peek, 326 * out), sf = ph(P, 1.48, 2);
    inside(sleeve, jacket, jx + sOut);
    const vOut = ph(P, 2, 2.6), vRec = ph(P, 2.5, 3);
    toFree(sleeve, sf, -165 * vOut - 60 * vRec, 10 * vRec, 60 - 330 * vRec,
      lerp(-.3, 0, vOut) + .25 * vRec + rot.y * sr + lx, -.08 + rot.x * sr + ly);

    // 2 → 3 · vinilo
    const vPeek = 13 * ph(P, 1.8, 2), vx = Math.max(vPeek, 318 * vOut), vf = ph(P, 2.48, 3);
    inside(vinyl, sleeve, vx);
    toFree(vinyl, vf, 0, 0, 60, -.32 + rot.y * vr + lx, -.12 + rot.x * vr + ly);
    disc.rotation.z = lerp(.95, 0, ph(P, 1.9, 3));
    disc.scale.z = lerp(.32, 1, vOut);

      return { w: fitWidth(P), h: 313, extra: 330 * Math.sin(Math.PI * open) };
    },
    /** Lo que ya quedó atrás se dibuja aparte y se desenfoca. */
    layers(P) {
      let bg = 0, vis = [1, 1, 1], b = 0, op = 0;
      if (P >= 1 + SPLIT && P < 2 + SPLIT) { bg = 1; vis = [0, 1, 1]; b = P < 2 ? ph(P, 1 + SPLIT, 2) : 1; op = P < 2 ? 1 - .4 * b : .6 * (1 - ph(P, 2, 2.4)); }
      else if (P >= 2 + SPLIT) { bg = 2; vis = [0, 0, 1]; b = ph(P, 2 + SPLIT, 3); op = 1 - .4 * b; }
      const show = a => { [jacket.visible, sleeve.visible, vinyl.visible] = a; };
      return {
        blur: b * 11, op: bg ? op : 0,
        back: () => show([bg === 1, bg === 2, false]),
        front: () => { show(vis.map(Boolean)); if (P < .02) sleeve.visible = vinyl.visible = false; },
      };
    },
  };
}

/** Cartón del jacket. Se dibuja su perfil (visto desde arriba) y se estira a lo alto: así no hay uniones que se pisen al girar.
    El bolsillo del disco es parte del dorso y se aplasta contra el lomo. */
function board({ T, paper, shade }, M) {
  const TH = .6, C = 3.8, POCKET = 1.9, END = W * 2 + SP;       // medio espesor · ancho de cada pliegue · fondo del bolsillo · largo total
  const S = [0], add = (to, n) => { const a = S.at(-1); for (let i = 1; i <= n; i++) S.push(a + (to - a) * i / n); return S.length - 1; };
  add(W - 16, 6); const iW = add(W, 32), iS = add(W + SP, 16); add(W + SP + 8, 16); const iE = add(END, 28);
  const line = () => S.map(() => [0, 0, 0, 0]), O = line(), I = line(), B = line(), U = line();     // x, z, normal x, normal z
  const g = new T.Group(), parts = [], edge = new T.MeshStandardMaterial({ color: 0x51473c, roughness: .95 });
  const quads = (n) => { const a = []; for (let i = 0; i < n - 1; i++) a.push(i, i + n, i + 1, i + 1, i + n, i + n + 1); return a; };
  function part(n, mat, fill, u) {
    const geo = new T.BufferGeometry(), pos = new T.BufferAttribute(new Float32Array(n * 6), 3), nor = new T.BufferAttribute(new Float32Array(n * 6), 3), uv = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { uv[i * 2] = uv[(i + n) * 2] = u ? u(i) : 0; uv[i * 2 + 1] = 1; }
    geo.setAttribute('position', pos); geo.setAttribute('normal', nor); geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setIndex(quads(n));
    const m = new T.Mesh(geo, mat); m.frustumCulled = false; g.add(m); parts.push({ geo, pos, nor, n, fill, turned: false });
  }
  /** Pared: un tramo de perfil estirado de abajo a arriba. */
  const wall = (pts, mat, u) => part(pts.length, mat, (i, k, a, b) => { const p = pts[i]; a.setXYZ(k, p[0], k < pts.length ? H / 2 : -H / 2, p[1]); b.setXYZ(k, p[2], 0, p[3]); }, u);
  /** Canto de arriba o de abajo, entre el perfil de afuera y el de adentro. */
  const cap = (s) => part(S.length, edge, (i, k, a, b) => { const p = (k < S.length ? O : I)[i]; a.setXYZ(k, p[0], s * H / 2, p[1]); b.setXYZ(k, 0, s, 0); });
  const cut = (L, a, b) => L.slice(a, b + 1), on = (a, len, flip) => (i) => { const k = (S[a + i] - S[a]) / len; return flip ? 1 - k : k; };
  wall(cut(O, 0, iW), paper(M['jacket-dorso']), on(0, W)); wall(cut(O, iW, iS), paper(M['jacket-lomo']), on(iW, SP)); wall(cut(O, iS, iE), paper(M['jacket-frente']), on(iS, W));
  wall(cut(I, 0, iW), paper(M['interior-der'], .7), on(0, W, 1)); wall(cut(I, iW, iS), paper(M['interior-lomo'], .7), on(iW, SP, 1)); wall(cut(I, iS, iE), paper(M['interior-izq'], .7), on(iS, W, 1));
  wall(cut(B, 0, iW), edge); wall(cut(U, 0, iW), edge); cap(1); cap(-1);
  // cantos verticales: boca del bolsillo y borde de la tapa
  const rim = (A, Z, i, nx) => { const e = [[0, 0, 0, 0], [0, 0, 0, 0]]; wall(e, edge); return () => { [A[i], Z[i]].forEach((p, k) => { e[k][0] = p[0]; e[k][1] = p[1]; e[k][2] = nx(p); e[k][3] = nx === ONE ? 0 : p[2]; }); }; };
  const ONE = () => 1, rims = [rim(O, B, 0, ONE), rim(U, I, 0, ONE), rim(O, I, iE, (p) => -p[3])];

  let key = '';
  /** a: lomo · b: tapa. 0 cerrado, 1 abierto. */
  g.fold = (a, b) => {
    const kk = a.toFixed(4) + b.toFixed(4); if (kk === key) return; key = kk;
    const t1 = Math.PI / 2 * (1 - a), t2 = (Math.PI / 2 + .011) * (1 - b), flex = .1 * Math.sin(Math.PI * b);
    const turn = (s) => { const k = clamp((s - W - SP) / W); return t1 * clamp((s - W + C / 2) / C) + t2 * clamp((s - W - SP + C / 2) / C) - flex * Math.cos(Math.PI * k) * clamp(k * 20); };
    let x = W / 2, z = -1.3;
    for (let i = 0; i < S.length; i++) {
      if (i) { const f = turn((S[i] + S[i - 1]) / 2), d = S[i] - S[i - 1]; x -= Math.cos(f) * d; z += Math.sin(f) * d; }
      const f = turn(S[i]), nx = Math.sin(f), nz = Math.cos(f), k = clamp((W - 3 - S[i]) / 7), up = TH + POCKET * k * k * (3 - 2 * k);
      O[i][0] = x - nx * TH; O[i][1] = z - nz * TH; I[i][0] = x + nx * up; I[i][1] = z + nz * up;
      B[i][0] = x + nx * TH; B[i][1] = z + nz * TH; U[i][0] = x + nx * Math.max(TH, up - .3); U[i][1] = z + nz * Math.max(TH, up - .3);
    }
    for (const [L, s] of [[O, -1], [I, 1], [B, 1], [U, -1]]) L.forEach((p, i) => {
      const m = L[Math.max(0, i - 1)], n = L[Math.min(L.length - 1, i + 1)], dx = n[0] - m[0], dz = n[1] - m[1], l = Math.hypot(dx, dz) || 1; p[2] = s * dz / l; p[3] = -s * dx / l;
    });
    rims.forEach((f) => f());
    for (const q of parts) {
      for (let k = 0; k < q.n * 2; k++) q.fill(k % q.n, k, q.pos, q.nor);
      if (!q.turned) {                       // una sola vez: que cada cara mire hacia su normal
        q.turned = true; const P3 = (k) => new T.Vector3().fromBufferAttribute(q.pos, k), o = P3(0), n = P3(q.n).sub(o).cross(P3(1).sub(o));
        if (n.dot(new T.Vector3().fromBufferAttribute(q.nor, 0)) < 0) { const ix = q.geo.index.array; for (let k = 0; k < ix.length; k += 3) { const w = ix[k + 1]; ix[k + 1] = ix[k + 2]; ix[k + 2] = w; } q.geo.index.needsUpdate = true; }
      }
      q.pos.needsUpdate = q.nor.needsUpdate = true; q.geo.computeBoundingSphere(); q.geo.boundingBox = null;
    }
  };
  g.fold(0, 0); return shade(g);
}

/** Recorta la imagen cuadrada de la etiqueta en un círculo de radio `r` (0–.5). */
function circleUV(geo, r) {
  const p = geo.attributes.position, u = geo.attributes.uv; let max = 0;
  for (let i = 0; i < p.count; i++) max = Math.max(max, Math.hypot(p.getX(i), p.getY(i)));
  for (let i = 0; i < p.count; i++) u.setXY(i, .5 + p.getX(i) / max * r, .5 + p.getY(i) / max * r);
  return geo;
}
function canvasTex(T, n, fn) {
  const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), im = x.createImageData(n, n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const X = (i + .5) / n * 2 - 1, Y = 1 - (j + .5) / n * 2, v = fn(X, Y, Math.hypot(X, Y)), k = (j * n + i) * 4;
    im.data[k] = v[0]; im.data[k + 1] = v[1]; im.data[k + 2] = v[2]; im.data[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); const t = new T.CanvasTexture(c); t.anisotropy = 8; return t;
}
/** Dirección de los surcos: siempre tangente al círculo. */
const grooveDir = T => canvasTex(T, 512, (x, y, r) => { r ||= 1; return [(-y / r * .5 + .5) * 255, (x / r * .5 + .5) * 255, 255]; });
/** Zona grabada más mate, con la franja lisa entre tema y tema. */
function grooves(T, tracks) {
  const total = tracks.reduce((a, b) => a + b), r0 = 146 / R, r1 = 64 / R; let acc = 0;
  const gaps = [r0, ...tracks.map(t => { acc += t; return r0 - (r0 - r1) * acc / total; })];
  const gap = r => { let g = 0; for (const x of gaps) g = Math.max(g, 1 - Math.min(1, Math.abs(r - x) / .006)); return r > r0 || r < r1 ? 1 : g; };
  const n = 1024;
  return {
    rough: canvasTex(T, n, (x, y, r) => [0, lerp(112 + 10 * Math.sin(r * 900), 58, gap(r)), 0]),
    bump: canvasTex(T, n, (x, y, r) => { const v = lerp(128 + 44 * Math.sin(r * 640), 96, gap(r)); return [v, v, v]; }),
  };
}
