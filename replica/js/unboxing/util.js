// Ayudas compartidas del unboxing (visor, piezas y caja).
export const DIR = '/assets/projects/popurri/web/unboxing/';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const io = (t) => t * t * t * (t * (6 * t - 15) + 10);   // arranque y frenado suaves, sin tirón en el medio
/** Tramo a→b de un recorrido, suavizado, de 0 a 1. */
export const ph = (p, a, b) => io(clamp((p - a) / (b - a)));
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };

let three;
/** Three.js se baja una sola vez y recién cuando hace falta. */
export const loadThree = () => (three ||= import('../../vendor/three/three.module.min.js'));

/** Estudio de fotos: paneles de luz que se reflejan en el disco y el papel. */
export function studio(T, gl) {
  const s = new T.Scene(); s.background = new T.Color(.5, .5, .5);
  const box = (w, h, x, y, z, v) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(v, v * .97, v * .92), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(5, 5, -5, 6, 5, 6); box(2, 8, 8, 1, 3, 4); box(8, 1.2, 0, -6, 5, 1.5); box(3, 3, 2, 5, -6, 2);
  const g = new T.PMREMGenerator(gl), t = g.fromScene(s, .03).texture; g.dispose(); return t;
}
/** Render + luces iguales para el visor y la caja. */
export function makeStage(T, canvas, shadow = 2048) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.NoToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 60, 6000);
  scene.environment = studio(T, gl); scene.environmentIntensity = .62;
  const sun = new T.DirectionalLight(0xfff8f0, 2.1);
  sun.position.set(-420, 620, 900); sun.castShadow = true;
  sun.shadow.mapSize.set(shadow, shadow); sun.shadow.normalBias = 2.6; sun.shadow.bias = -.0012; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -620, right: 620, top: 520, bottom: -520, near: 200, far: 2400 });
  scene.add(sun, sun.target);
  const loader = new T.TextureLoader(), aniso = gl.capabilities.getMaxAnisotropy();
  const tex = async (n) => {
    const t = await loader.loadAsync(DIR + (n.includes('.') ? n : n + '.jpg'));
    t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; gl.initTexture(t); return t;
  };
  const paper = (map, rough = .62, more) => new T.MeshPhysicalMaterial({ map, roughness: rough, specularIntensity: .35, ...more });
  const raw = new T.MeshStandardMaterial({ color: 0xd8d1c4, roughness: .95 });
  const shade = (m) => { m.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); return m; };
  /** Plancha fina: cara +z y cara −z con su imagen, cantos de cartón. */
  const sheet = (w, h, d, zFront, zBack, seg = 1) => new T.Mesh(new T.BoxGeometry(w, h, d, seg, 1, 1), [raw, raw, raw, raw, zFront || raw, zBack || raw]);
  return { gl, scene, cam, sun, tex, paper, raw, shade, sheet };
}
