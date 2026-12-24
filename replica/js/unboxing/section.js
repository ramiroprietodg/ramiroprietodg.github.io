// Sección del vinilo en Popurrí: caja cerrada → el scroll la abre → las piezas vuelan a su recuadro → caja abierta al pie.
// Se abre una sola vez: cuando todas las piezas llegaron a su recuadro, quedan ahí aunque se vuelva a subir.
// La caja y el vuelo son 3D sobre un lienzo fijo; los recuadros son HTML común y al tocarlos abren el visor (viewer.js).
// Sin WebGL, la sección se ve igual pero sin la caja.
import { DIR, clamp, lerp, ph, loadThree, makeStage } from './util.js';
import { openUnboxing, prepareUnboxing } from './viewer.js';

const im = (f, cls = '', alt = '') => `<img class="${cls}" src="${DIR}${f}" alt="${alt}" loading="lazy" decoding="async">`;
// data-fly="pieza,alto en mm,rotación": dónde aterriza cada pieza 3D
const fly = (id, cls, r, html) => `<span class="ubt__f ${cls}" data-fly="${id}" style="--r:${r}deg">${html}</span>`;
const tile = (kind, name, note, cls, html) => `<button class="ubt ubt--${kind} ${cls}" type="button" data-ub="${kind}" data-cur="Abrir" aria-label="${name}: ${note}. Abrir en grande">
  <span class="ubt__art">${html}</span><span class="ubt__cap"><b>${name}</b>${note}</span></button>`;

export const vinylHTML = () => `<div class="vb">
  <div class="vb__stage"><div class="vb__pin"><p class="vb__go">Seguí bajando para abrir la caja</p></div></div>
  <div class="vb__grid">
    ${tile('jacket', 'Tapa y vinilo', 'Se abre, sale el sobre y después el disco', 'is-wide',
      `<span class="ubt__set">${fly('disc', 'ubt__disc', 0, im('vinilo.jpg') + im('etiqueta-a.jpg'))}<span class="ubt__f ubt__under">${im('interior-der.jpg')}</span>${fly('jacket', 'ubt__cover', 0, im('jacket-frente.jpg'))}</span>`)}
    ${tile('booklet', 'Booklet', '26 páginas con fotos y letras', '', `<span class="ubt__f ubt__page">${im('booklet-03.jpg')}</span>${fly('booklet', 'ubt__book', 0, im('booklet-01.jpg'))}`)}
    ${tile('afiche', 'Afiche', 'Doble faz, doblado en cuatro', '', fly('afiche', 'ubt__poster', 0, im('afiche-frente.jpg')))}
    ${tile('postales', 'Postales', 'Cuatro, para dar vuelta y escribir', '', ['4', '3', '2', '1'].map((n, i) => fly('postal-' + n, 'ubt__card c' + i, [-13, 9, -4, 5][i], im(`postal-${n}.jpg`))).join(''))}
    ${tile('stickers', 'Stickers', 'Para despegar y pegar', '', fly('sticker-lana', 'ubt__st s0', -7, im('sticker-lana.png')) + fly('sticker-rojo', 'ubt__st s1', 5, im('sticker-rojo.png')) + fly('sticker-negro', 'ubt__st s2', -3, im('sticker-negro.png')))}
  </div>
  <div class="vb__end"><img class="vb__box" alt="La caja abierta, vacía"></div>
</div>`;

export function mountVinyl(vb) {
  vb.querySelectorAll('[data-ub]').forEach((t) => {
    t.addEventListener('pointerenter', () => prepareUnboxing(t.dataset.ub).catch(() => {}), { once: true });
    t.addEventListener('click', () => openUnboxing(t.dataset.ub, t));
  });
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); box(vb).catch((err) => { console.error(err); vb.classList.add('is-plain'); vb.classList.remove('is-live'); }); } }, { rootMargin: '120% 0px' });
  io.observe(vb);
}

const SIDE = 334, IN = 324, DEEP = 52, LID = 40, TH = 3;

async function box(vb) {
  const T = await loadThree(), cv = document.createElement('canvas'); cv.className = 'vb__cv'; cv.setAttribute('aria-hidden', 'true');
  const S = makeStage(T, cv, 1024), { gl, scene, cam, sheet, paper, shade } = S;
  const stage = vb.querySelector('.vb__stage'), pin = vb.querySelector('.vb__pin'), go = vb.querySelector('.vb__go');
  const N = ['caja-tapa', 'caja-frente', 'caja-carton', 'jacket-frente', 'booklet-01', 'afiche-frente', 'postal-1', 'postal-2', 'postal-3', 'postal-4', 'vinilo', 'etiqueta-a', 'sticker-lana.png', 'sticker-rojo.png', 'sticker-negro.png'];
  const M = Object.fromEntries((await Promise.all(N.map(S.tex))).map((t, i) => [N[i], t]));

  // ── Caja ──
  const tone = { color: 0xdedcd8 };      // baja apenas el blanco para que no se queme
  const card = paper(M['caja-carton'], .9, tone), top = paper(M['caja-tapa'], .85, tone), front = paper(M['caja-frente'], .9, tone);
  const slab = (w, h, d, x, y, z, mats) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mats || card); m.position.set(x, y, z); return m; };
  /** Cuatro paredes alrededor de un cuadrado; la de abajo puede llevar imagen. */
  const walls = (s, h, z, face) => [
    slab(s, TH, h, 0, s / 2 - TH / 2, z), slab(s, TH, h, 0, -s / 2 + TH / 2, z, face && [card, card, card, face, card, card]),
    slab(TH, s - TH * 2, h, -s / 2 + TH / 2, 0, z), slab(TH, s - TH * 2, h, s / 2 - TH / 2, 0, z)];
  const rig = new T.Group(), lid = new T.Group();
  rig.add(shade(new T.Group().add(slab(IN, IN, TH, 0, 0, TH / 2), ...walls(IN + 4, DEEP, DEEP / 2))));
  lid.add(...walls(SIDE, LID, -LID / 2, front), slab(SIDE, SIDE, TH, 0, 0, TH / 2 - .5, [card, card, card, card, top, card])); shade(lid); rig.add(lid);
  const g = document.createElement('canvas'); g.width = g.height = 128; const x = g.getContext('2d'), gr = x.createRadialGradient(64, 64, 18, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(.55, 'rgba(0,0,0,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const floor = new T.Mesh(new T.PlaneGeometry(540, 540), new T.MeshBasicMaterial({ map: new T.CanvasTexture(g), transparent: true, depthWrite: false })); floor.position.set(14, -26, -2); rig.add(floor);
  scene.add(rig);

  // ── Piezas que vuelan ──
  const flat = (map, w, h, more) => new T.Mesh(new T.PlaneGeometry(w, h), paper(map, .7, { side: T.DoubleSide, ...more }));
  const disc = new T.Group(), ring = new T.Mesh(new T.CircleGeometry(150, 96), new T.MeshPhysicalMaterial({ map: M.vinilo, roughness: .4, metalness: .2, side: T.DoubleSide }));
  const lab = new T.Mesh(new T.CircleGeometry(54, 64), paper(M['etiqueta-a'], .8)); lab.position.z = .6; disc.add(ring, lab);
  const st = (n, w) => { const i = M[n + '.png'].image; return [flat(M[n + '.png'], w, w * i.height / i.width, { transparent: true, alphaTest: .05 }), w * i.height / i.width]; };
  const [s0, h0] = st('sticker-lana', 62), [s1, h1] = st('sticker-rojo', 124), [s2, h2] = st('sticker-negro', 164);
  // [malla, alto mm, x, y, z dentro de la caja, momento en que sale, escala guardada]
  const DEF = {
    disc: [disc, 300, 0, 0, 7, 1.12], jacket: [flat(M['jacket-frente'], 312, 313), 313, 0, 0, 9, 1.12],
    booklet: [flat(M['booklet-01'], 304, 304), 304, 0, 0, 14, 1.0], afiche: [flat(M['afiche-frente'], 457, 610), 610, 0, 0, 20, .9, .5],
    'postal-4': [flat(M['postal-4'], 185, 143), 143, -58, 50, 25, .8], 'postal-3': [flat(M['postal-3'], 143, 185), 185, 62, 40, 27, .77],
    'postal-2': [flat(M['postal-2'], 143, 185), 185, -60, -40, 29, .74], 'postal-1': [flat(M['postal-1'], 143, 185), 185, 20, 10, 31, .71],
    'sticker-lana': [s0, h0, -60, 95, 36, .66], 'sticker-rojo': [s1, h1, 30, -40, 36, .63], 'sticker-negro': [s2, h2, -20, -110, 36, .6],
  };
  const items = Object.entries(DEF).map(([id, [mesh, h, px, py, pz, t0, s = 1]]) => {
    shade(mesh); scene.add(mesh); const el = vb.querySelector(`[data-fly="${id}"]`);
    return { id, mesh, h, home: new T.Vector3(px, py, pz), t0, s, el, r: -(parseFloat(el.style.getPropertyValue('--r')) || 0) * Math.PI / 180, done: null };
  });

  // ── Cuadro a cuadro ──
  let vw = 0, vh = 0, unit = 1, us = 0, visible = false, raf = 0, key = '', opened = false;
  function size(w = innerWidth, h = innerHeight) {
    vw = w; vh = h; gl.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); gl.setSize(w, h, false);
    const a = w / h, H = Math.max(720, 500 / a); cam.aspect = a; const D = H / 2 / Math.tan(cam.fov * Math.PI / 360);
    cam.position.set(0, 0, D); cam.far = D + 3000; cam.updateProjectionMatrix(); unit = H / h; key = '';
  }
  const X = (px) => (px - vw / 2) * unit, Y = (py) => (vh / 2 - py) * unit;
  const p0 = new T.Vector3(), p1 = new T.Vector3(), n = new T.Vector3(), q1 = new T.Quaternion(), Z = new T.Vector3(0, 0, 1);
  function pose(u, cx, cy, scale = 1) {
    const lift = ph(u, .12, .5), side = ph(u, .36, .8);
    rig.position.set(cx, cy, -60); rig.scale.setScalar(scale);
    rig.rotation.set(lerp(-.62, -.86, ph(u, 0, .6)), 0, lerp(.2, .1, ph(u, 0, .7)), 'XYZ');
    // Tapa: sube, se corre y queda apoyada en el borde, como en el mockup.
    lid.position.set(lerp(0, -236, side), lerp(0, -34, side), DEEP + 1 + 150 * lift - 122 * side);
    lid.rotation.set(.14 * Math.sin(Math.PI * lift), lerp(0, -.36, side) - .1 * Math.sin(Math.PI * lift), lerp(0, .16, side));
    rig.updateMatrixWorld();
  }
  function place(u) {
    if (opened) return;
    n.copy(Z).applyQuaternion(rig.quaternion);
    for (const it of items) {
      const r = it.el.getBoundingClientRect(), cy = r.top + r.height / 2;
      const land = clamp(u + (cy - vh * .74) / vh, it.t0 + .5, it.t0 + .95), up = ph(u, it.t0, it.t0 + .32), f = ph(u, it.t0 + .12, land);
      p0.copy(it.home); rig.localToWorld(p0); p0.addScaledVector(n, 215 * up);
      p1.set(X(r.left + r.width / 2), Y(cy), it.id === 'disc' ? -2 : 0);
      it.mesh.position.lerpVectors(p0, p1, f); it.mesh.position.z += 250 * Math.sin(Math.PI * f);
      it.mesh.quaternion.copy(rig.quaternion).slerp(q1.setFromAxisAngle(Z, it.r), f);
      const full = (it.el.offsetHeight || r.height) * unit / it.h; it.mesh.scale.setScalar(lerp(it.s, full, f));
      const done = f >= .999; if (done !== it.done) { it.done = done; it.el.classList.toggle('is-in', done); }
      it.mesh.visible = !done && u > .1;
    }
    if (items.every((it) => it.done)) { opened = true; addEventListener('scroll', later, { passive: true }); later(); }
  }
  // Ya abierta, el tramo de scroll que la abría sobra: se quita con la página quieta y la caja fuera de vista.
  let rest = 0;
  const later = () => { clearTimeout(rest); rest = setTimeout(shrink, 220); };
  function shrink() {
    if (!vb.isConnected) return removeEventListener('scroll', later);
    if (pin.getBoundingClientRect().bottom > 0 || document.documentElement.classList.contains('ub-open')) return;
    removeEventListener('scroll', later);
    const grid = vb.querySelector('.vb__grid'), y = grid.getBoundingClientRect().top; vb.classList.add('is-open');
    scrollBy({ top: grid.getBoundingClientRect().top - y, behavior: 'instant' }); key = '';
  }
  function frame() {
    if (!vb.isConnected) return end();
    raf = visible ? requestAnimationFrame(frame) : 0;
    if (document.documentElement.classList.contains('ub-open')) return;
    const s = stage.getBoundingClientRect(), b = pin.getBoundingClientRect(), u = -s.top / vh;
    if (opened) us = 3; else us += (u - us) * (Math.abs(u - us) > 3 ? 1 : .2); if (!opened && Math.abs(u - us) < .0006) us = u;
    const k = `${us.toFixed(4)}|${b.top.toFixed(1)}|${b.left}|${s.top.toFixed(1)}`; if (k === key) return; key = k;
    pose(us, X(b.left + b.width / 2), Y(b.top + b.height * .53), 1.12); place(us);
    go.style.opacity = 1 - clamp(us * 5);
    rig.visible = b.bottom > -vh * .3;
    gl.render(scene, cam);
  }
  function end() { cancelAnimationFrame(raf); removeEventListener('resize', onSize); removeEventListener('scroll', later); io.disconnect(); gl.dispose(); gl.forceContextLoss(); }
  const onSize = () => size();

  // Foto de la caja abierta para el pie de la sección (imagen común: no tiembla al scrollear).
  const shot = vb.querySelector('.vb__box');
  size(1100, 760); items.forEach((i) => { i.mesh.visible = false; }); gl.setPixelRatio(1.5); gl.setSize(1100, 760, false);
  pose(1.4, 92, 0, 1.22); gl.render(scene, cam);
  await new Promise((ok) => cv.toBlob((bl) => { shot.src = URL.createObjectURL(bl); ok(); }));

  size(); addEventListener('resize', onSize);
  vb.append(cv); vb.classList.add('is-live');
  us = -stage.getBoundingClientRect().top / vh;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cv.style.visibility = visible ? 'visible' : 'hidden'; key = ''; if (visible && !raf) raf = requestAnimationFrame(frame); }, { rootMargin: '30% 0px' });
  io.observe(vb);
}
