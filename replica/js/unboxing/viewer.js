// Visor del unboxing: una pieza a pantalla completa, sobre cemento.
// Reglas iguales para todas: mantener y arrastrar gira · clic avanza · clic afuera o Esc retrocede · X cierra en el acto, sin animación de vuelta.
// Cada pieza vive en su archivo y devuelve:
//   root (grupo 3D) · N (último paso) · nav [nombres] · hint(paso, 'Clic'|'Tocá') · pose(P) → { w, h, extra } en mm
//   targets() (dónde cuenta el clic) y, si las necesita: click(hit), grab/drag/drop, tick(dt), layers(P), key(e), jump(i), current(), reset(), spring (P persigue la meta y se puede interrumpir),
//   tile (selector del que nace en el recuadro), tileMM (cuánto mide ese elemento), yaw (giro de reposo, para nacer plana)
// P es la posición en el recorrido (0…N): como todo depende de P, cualquier paso se puede deshacer.
import { clamp, lerp, smooth, loadThree, makeStage } from './util.js';

const PIECES = {
  jacket: () => import('./jacket.js'), booklet: () => import('./booklet.js'), afiche: () => import('./poster.js'),
  postales: () => import('./cards.js'), stickers: () => import('./stickers.js'),
};
const LABEL = { jacket: 'Tapa y vinilo', booklet: 'Booklet', afiche: 'Afiche', postales: 'Postales', stickers: 'Stickers' };

let view = null;
/** Exportado para poder revisar poses desde la consola. */
export const getView = () => (view ||= create().catch((e) => { view = null; throw e; }));
/** Baja todo por adelantado (al acercar el mouse al recuadro). */
export const prepareUnboxing = (kind) => getView().then((v) => v.load(kind));
/** Abre una pieza; sale del recuadro `node`. */
export async function openUnboxing(kind, node) {
  node?.classList.add('is-loading');
  try { await (await getView()).open(kind, node); }
  catch (e) { console.error(e); alert('No se pudo abrir la vista 3D en este navegador.'); }
  node?.classList.remove('is-loading');
}

async function create() {
  const T = await loadThree();
  const el = document.createElement('div');
  el.className = 'ub'; el.hidden = true;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = `
    <canvas class="ub__shadow" aria-hidden="true"></canvas>
    <canvas class="ub__back" aria-hidden="true"></canvas>
    <canvas class="ub__gl" tabindex="0" aria-label="Pieza en 3D. Flechas para girar, Enter para avanzar, Escape para volver."></canvas>
    <ol class="ub__steps" role="list"></ol>
    <div class="ub__tools">
      <button type="button" class="ub__snd" aria-pressed="false">Sonido: no</button>
      <button type="button" class="ub__x" aria-label="Cerrar">×</button>
    </div>
    <p class="ub__hint" aria-live="polite"></p>`;
  document.body.append(el);
  const cv = el.querySelector('.ub__gl'), back = el.querySelector('.ub__back'), bctx = back.getContext('2d');
  const shd = el.querySelector('.ub__shadow'), sctx = shd.getContext('2d');
  const hint = el.querySelector('.ub__hint'), sndBtn = el.querySelector('.ub__snd'), nav = el.querySelector('.ub__steps');

  const S = makeStage(T, cv), { gl, scene, cam } = S;
  const stage = new T.Group(); scene.add(stage);

  // ── Estado ──
  let P = 0, PV = 0, goal = 0, step = 0, tween = null, queued = false, bye = 0, E = 0, eTween = null, from = null, live = false, raf = 0, last = 0, dirty = true;
  let piece = null, opener = null, vw = 1, vh = 1, dist = 1000;
  const rot = { y: 0, x: 0, vy: 0, vx: 0, ty: 0, drag: false };
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  let d = null;                              // arrastre en curso
  const ray = new T.Raycaster(), pt = new T.Vector2();
  const aim = (x, y) => { pt.set(x / vw * 2 - 1, 1 - y / vh * 2); ray.setFromCamera(pt, cam); };
  const touch = () => matchMedia('(hover: none)').matches;

  const v = {
    T, el, cv, rot, look, touch, ...S,
    get P() { return P; }, get step() { return step; }, get vw() { return vw; }, get vh() { return vh; }, get busy() { return !!(tween || eTween); },
    get mm() { return 2 * dist * Math.tan(cam.fov * Math.PI / 360) / vh; },   // milímetros por píxel
    dirty: () => { dirty = true; }, ui: () => ui(), go: (n, o) => go(n, o), sfx: (k, fwd) => sfx(k, fwd),
    scrub(p, vel = 0) { tween = null; P = goal = p; PV = vel; dirty = true; },
    /** Punto del mouse sobre el plano z de un objeto, en sus coordenadas. */
    onPlane(e, obj, z = 0) {
      aim(e.clientX, e.clientY); obj.updateWorldMatrix(true, false);
      const r = ray.ray.clone().applyMatrix4(obj.matrixWorld.clone().invert()), k = (z - r.origin.z) / r.direction.z;
      return r.at(k, new T.Vector3());
    },
  };

  const cache = {};
  const load = (kind) => (cache[kind] ||= PIECES[kind]().then((m) => m.default(v)).then((p) => {
    // Primer dibujo a escondidas: compila todo antes de abrir.
    if (!live) { const keep = piece; piece = p; stage.clear(); stage.add(p.root); size(); E = 1; for (const x of p.warm || [0, p.N]) { P = x; draw(); } P = E = 0; stage.clear(); piece = keep; if (keep) stage.add(keep.root); }
    return p;
  }).catch((e) => { delete cache[kind]; throw e; }));

  function pose() {
    const f = piece.pose(P);
    const t = Math.tan(cam.fov * Math.PI / 360), small = vw < 700;
    dist = Math.max(f.h * (small ? 1.2 : 1.36) / 2 / t, f.w * (small ? 1.12 : 1.25) / 2 / t / cam.aspect) + 40 + (f.extra || 0);
    // Al girar, un costado se viene hacia la cámara: se aleja lo justo para que no lo corte el borde de la pantalla.
    const near = f.w / 2 * Math.abs(Math.sin(rot.y)) + f.h / 2 * Math.abs(Math.sin(rot.x)) + f.h * 1.24 / 2 / t;
    dist = (dist + near + Math.hypot(dist - near, 90)) / 2;
    cam.position.set(0, 0, dist); cam.updateMatrixWorld();
    // entrada: nace del recuadro
    const e = 1 - (1 - E) ** 3, unit = 2 * dist * t / vh;
    if (from) {
      const s = clamp(from.height * unit / (piece.tileMM || f.h), .08, 1.4);
      stage.position.set((from.left + from.width / 2 - vw / 2) * unit * (1 - e), -(from.top + from.height / 2 - vh / 2) * unit * (1 - e), 0);
      stage.scale.setScalar(lerp(s, 1, e));
    } else { stage.position.set(0, 0, 0); stage.scale.setScalar(lerp(.8, 1, e)); }
    stage.rotation.set(.07 * (1 - e), -(piece.yaw || 0) * (1 - e), 0);      // nace plana, como en el recuadro
    el.style.setProperty('--in', clamp(E * 2));
  }

  // El desenfoque se hace en un lienzo chico: a pantalla completa por CSS frena las placas integradas.
  const canBlur = 'filter' in bctx;
  function soft(ctx, c, px) {
    const k = c.width / vw; ctx.clearRect(0, 0, c.width, c.height);
    if (canBlur) ctx.filter = px > .2 ? `blur(${(px * k).toFixed(2)}px)` : 'none'; else c.style.filter = `blur(${px.toFixed(1)}px)` + (c === shd ? ' brightness(0)' : '');
    ctx.drawImage(cv, 0, 0, c.width, c.height);
  }
  function draw() {
    pose();
    const L = piece.layers?.(P);
    if (L && L.op > .01) {
      L.back(); gl.render(scene, cam); soft(bctx, back, L.blur);
      back.style.opacity = L.op; back.style.visibility = 'visible';
    } else back.style.visibility = 'hidden';
    L?.front(); gl.render(scene, cam);
    soft(sctx, shd, 26);                     // sombra en la pared: la silueta, corrida y desenfocada
  }

  function tick(now) {
    if (!live) return;
    raf = requestAnimationFrame(tick);
    const dt = Math.min(.04, (now - last) / 1000 || .016); last = now;
    if (tween) {
      tween.t = Math.min(1, tween.t + dt / tween.d); P = lerp(tween.a, tween.b, tween.ease ? smooth(tween.t) : tween.t); dirty = true;
      if (tween.t >= 1) { tween = null; P = goal; if (queued) { queued = false; if (step < piece.N) go(step + 1); } }
    } else if (piece.spring && (P !== goal || PV)) {      // resorte sin rebote: acepta otra orden en el medio
      PV += ((goal - P) * 34 - PV * 11.7) * dt; P = clamp(P + PV * dt, 0, piece.N); dirty = true;
      if (Math.abs(goal - P) < .0008 && Math.abs(PV) < .01) { P = goal; PV = 0; }
    }
    if (eTween) {
      eTween.t = Math.min(1, eTween.t + dt / eTween.d); E = lerp(eTween.a, eTween.b, eTween.t); dirty = true;
      if (eTween.t >= 1) { eTween = null; if (queued) { queued = false; act(null); } }
    }
    if (!rot.drag) {                        // al soltar: inercia y se acomoda sola en la cara más cercana
      const k = 42, c = 10.5;
      rot.vy += ((rot.ty - rot.y) * k - rot.vy * c) * dt; rot.vx += (-rot.x * k - rot.vx * c) * dt;
      rot.y += rot.vy * dt; rot.x += rot.vx * dt;
      if (Math.abs(rot.ty - rot.y) + Math.abs(rot.x) + Math.abs(rot.vy) + Math.abs(rot.vx) > .0008) dirty = true;
    }
    const k = 1 - Math.exp(-dt * 5);
    look.x += (look.tx - look.x) * k; look.y += (look.ty - look.y) * k;
    if (Math.abs(look.tx - look.x) + Math.abs(look.ty - look.y) > .002) dirty = true;
    if (piece.tick?.(dt)) dirty = true;
    if (dirty) { dirty = false; draw(); }
  }

  // ── Acciones ──
  const PI2 = Math.PI * 2;
  const settle = () => { const n = Math.round(rot.y / PI2) * PI2; rot.y -= n; rot.ty = 0; };
  const clearRot = () => Object.assign(rot, { y: 0, x: 0, vy: 0, vx: 0, ty: 0, drag: false });
  function go(n, { fast, force } = {}) {
    n = clamp(n, 0, piece.N); if (n === step && !fast && !force) return;
    settle();
    const d = fast ? .5 + Math.abs(n - P) * (piece.N > 5 ? .05 : .35) : piece.dur?.(P, n) ?? 1.2;
    if (n !== step) piece.sound?.(n > step ? n : step, n > step);
    goal = n; step = n; if (piece.spring) { ui(); return; }
    tween = { a: P, b: n, t: 0, d, ease: piece.ease }; ui();
  }
  const flip = () => { rot.ty += Math.PI; sfx('giro'); };
  function act(h) {
    if (v.busy) { queued = true; return; }                  // un clic de más se guarda para el paso siguiente
    if (piece.click) return piece.click(h, { go, flip });
    if (step < piece.N) go(step + 1); else flip();
  }
  function goBack() {
    if (eTween) return;
    if (piece.back?.()) return;
    if (!step) return close();
    go(piece.closeAll ? 0 : step - 1);
  }
  let shown = null;
  function ui() {
    if (shown !== piece) {
      shown = piece;
      nav.innerHTML = piece.nav.map((n, i) => `<li><button type="button" data-step="${i}"${piece.titles ? ` aria-label="${piece.titles[i]}" title="${piece.titles[i]}"` : ''}>${n}</button></li>`).join('');
      nav.classList.toggle('is-many', piece.nav.length > 6);
      el.setAttribute('aria-label', piece.label);
    }
    const cur = piece.current ? piece.current() : step;
    nav.querySelectorAll('button').forEach((b, i) => { b.classList.toggle('is-on', i === cur); b.setAttribute('aria-current', i === cur ? 'step' : 'false'); });
    hint.textContent = piece.hint(step, touch() ? 'Tocá' : 'Clic');
  }
  function size() {
    vw = innerWidth; vh = innerHeight; const pr = Math.min(devicePixelRatio || 1, vw < 700 ? 1.75 : 2);
    gl.setPixelRatio(pr); gl.setSize(vw, vh, false); cam.aspect = vw / vh; cam.updateProjectionMatrix();
    back.width = vw >> 1; back.height = vh >> 1; shd.width = vw >> 3; shd.height = vh >> 3; dirty = true;
  }
  const rectOf = (n) => (n.querySelector(piece.tile || '[data-fly]') || n).getBoundingClientRect();
  async function open(kind, node) {
    if (live) return;
    const p = await load(kind); if (live) return;
    piece = p; p.label = LABEL[kind]; stage.clear(); stage.add(p.root); p.reset?.();
    opener = node || null; from = node ? rectOf(node) : null;
    clearTimeout(bye); el.classList.remove('is-bye'); node?.classList.add('is-out');
    el.hidden = false; document.documentElement.classList.add('ub-open'); size();
    P = PV = goal = step = 0; tween = null; queued = false; d = null; clearRot(); look.x = look.y = look.tx = look.ty = 0;
    E = 0; eTween = { a: 0, b: 1, t: 0, d: 1.05 }; live = true; dirty = true; ui(); draw();
    last = performance.now(); raf = requestAnimationFrame(tick); cv.focus({ preventScroll: true });
  }
  /** Cierra ya, en cualquier momento del recorrido: la vista se va como está. */
  function close() {
    if (!live) return;
    live = false; cancelAnimationFrame(raf); piece.closed?.(); document.documentElement.classList.remove('ub-open');
    opener?.classList.remove('is-out'); opener?.focus?.({ preventScroll: true });
    el.classList.add('is-bye'); bye = setTimeout(() => { el.hidden = true; }, 180);
  }

  // ── Mouse, táctil y teclado ──
  const hit = (e) => { aim(e.clientX, e.clientY); return ray.intersectObjects(piece.targets(), true)[0] || null; };
  cv.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button) return;
    d = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), hit: hit(e), e, moved: false, own: false };
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') { look.tx = e.clientX / vw * 2 - 1; look.ty = e.clientY / vh * 2 - 1; }
    if (!d) { if (!tween) cv.style.cursor = hit(e) ? 'grab' : 'default'; return; }
    if (!d.moved) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
      if (v.busy) { d = null; return; }
      d.moved = true; cv.style.cursor = 'grabbing';
      if (piece.grab?.(d.hit, d.e)) d.own = true; else { rot.drag = true; rot.vy = rot.vx = 0; }
    }
    const now = performance.now(), dt = Math.max(.008, (now - d.t) / 1000);
    d.vx = lerp(d.vx || 0, (e.clientX - d.lx) / dt, .4); d.vy = lerp(d.vy || 0, (e.clientY - d.ly) / dt, .4);
    if (d.own) piece.drag(e, e.clientX - d.x, e.clientY - d.y);
    else {
      const s = Math.PI * 1.15 / Math.min(vw, 900), ay = (e.clientX - d.lx) * s, ax = (e.clientY - d.ly) * s;
      rot.y += ay; rot.x = clamp(rot.x + ax, -1.15, 1.15);
      rot.vy = lerp(rot.vy, ay / dt, .35); rot.vx = lerp(rot.vx, ax / dt, .35);
    }
    d.lx = e.clientX; d.ly = e.clientY; d.t = now; dirty = true;
  });
  const up = (e) => {
    if (!d) return; const was = d; d = null; cv.style.cursor = 'grab'; dirty = true;
    const still = performance.now() - was.t > 90;
    if (was.own) return piece.drop(still ? 0 : was.vx || 0, still ? 0 : was.vy || 0);
    if (was.moved) {
      if (still) rot.vy = rot.vx = 0;
      rot.drag = false; rot.vy = clamp(rot.vy, -9, 9); rot.vx = clamp(rot.vx, -5, 5);
      rot.ty = piece.noFlip ? 0 : Math.round((rot.y + rot.vy * .16) / Math.PI) * Math.PI;
      piece.turned?.();
    } else if (e.type === 'pointerup') { if (was.hit) act(was.hit); else if (!v.busy) goBack(); }
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', () => { look.tx = look.ty = 0; });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return goBack(); }
    if (e.key === 'Tab') {
      const f = [cv, ...el.querySelectorAll('button')].filter((b) => b.offsetParent !== null || b === cv), i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); return;
    }
    if (document.activeElement !== cv || v.busy) return;
    if (piece.key?.(e)) return e.preventDefault();
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(null); }
    if (!piece.noFlip && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); rot.ty += e.key === 'ArrowRight' ? Math.PI : -Math.PI; piece.turned?.(); }
  });
  nav.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || v.busy) return; const i = +b.dataset.step; piece.jump ? piece.jump(i) : go(i); });
  el.querySelector('.ub__x').addEventListener('click', close);
  addEventListener('resize', () => { if (live) size(); });

  // ── Sonido: papel y cartón sintetizados, apagado de entrada ──
  let ac = null, on = false;
  sndBtn.addEventListener('click', () => {
    on = !on; if (on) { ac ||= new AudioContext(); ac.resume(); }
    sndBtn.setAttribute('aria-pressed', on); sndBtn.textContent = `Sonido: ${on ? 'sí' : 'no'}`; if (on) sfx('papel', true);
  });
  function hiss(at, len, f0, f1, vol, q0 = .7) {
    const n = Math.ceil(ac.sampleRate * len), buf = ac.createBuffer(1, n, ac.sampleRate), a = buf.getChannelData(0);
    let g = 1; for (let i = 0; i < n; i++) { if (i % 420 === 0) g = .45 + Math.random() * .55; a[i] = (Math.random() * 2 - 1) * g; }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), w = ac.createGain(), t = ac.currentTime + at;
    s.buffer = buf; f.type = 'bandpass'; f.Q.value = q0; f.frequency.setValueAtTime(f0, t); f.frequency.linearRampToValueAtTime(f1, t + len);
    w.gain.setValueAtTime(0, t); w.gain.linearRampToValueAtTime(vol, t + len * .3); w.gain.linearRampToValueAtTime(0, t + len);
    s.connect(f).connect(w).connect(ac.destination); s.start(t);
  }
  const SFX = {
    carton: (fwd) => { hiss(.25, .7, 500, 900, .1); hiss(fwd ? 1.15 : 1.05, .12, 170, 110, .5, 1.2); },
    papel: () => hiss(.1, 1, 1500, 2600, .07),
    vinilo: () => hiss(.1, 1, 2600, 4200, .06),
    hoja: () => hiss(.05, .45, 1800, 3400, .08),
    pliegue: () => { hiss(.1, .5, 900, 2200, .1); hiss(.7, .15, 2600, 1800, .08); },
    giro: () => hiss(0, .35, 700, 1300, .05),
    despegar: () => hiss(0, .3, 3000, 5200, .1, 1.5),
    pegar: () => hiss(0, .09, 260, 160, .4, 1.1),
  };
  function sfx(k, fwd) { if (on && ac && k) SFX[k]?.(fwd); }

  return {
    load, open, close, go, act, back: goBack, v,
    set(p) { tween = null; P = goal = p; step = Math.round(p); ui(); draw(); },
    get state() { return { P, step, live, rot: { ...rot } }; },
  };
}
