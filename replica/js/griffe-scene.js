// Escena de Griffe (showcase.scene: 'griffe'). El logo queda SIEMPRE en el mismo lugar y con el scroll cambia el material,
// como en los posteos originales: se dibuja → se borda → se estampa → la cámara se aleja y es una remera → explota el
// estallido → todo se achica hasta ser la etiqueta colgante, que gira. Sección fijada (.gs) con un canvas y la etiqueta en HTML.
// u = momento de la escena (0 a FIN), sale del scroll; se puede ir y volver. t = segundos (balanceo).
const W = '/assets/projects/Griffe/web';
const NEGRO = '#11190C', PETRO = '#084D6E', FLUOR = '#E1FF00', PAPEL = '#fff';
const FIN = 6.6;
// Trazos vectoriales sacados de los originales: logo (836 × 327) y silueta de la remera (en px de tela-2.jpg).
const LOGO = 'M785.5,217.5 790.5,217.1 792,217.5 791.5,217.7 399.5,322.2 237.1,276.5 237.5,275.5 239.5,275.2ZM195,65.5 195.5,64.8 295.5,65.2 306.5,67.3 314.5,70.2 319.5,73 325.5,78.1 329.9,84.5 332.8,92.5 333.5,97.5 333.5,104.5 331.8,113.5 328,121.5 321.9,128.5 314.5,133.7 306,137.5 312.4,140.5 315.9,143.5 318.8,148.5 319.8,153.5 319.5,159.5 314.5,191.5 313.5,192 263.5,192 263,191.5 263.2,189.5 267.8,158.5 266.9,155.5 264.5,152.8 263.5,152.2 258.5,151.2 233.1,151.5 226.7,190.5 226.5,191.5 225.5,192 175.5,192 175,191.5ZM84.5,61.5 100.5,61.2 110.5,62.2 124.5,65.4 129.5,67.2 137.5,71.1 143.5,75.1 147.3,78.5 153.8,86.5 158,95.5 159.8,104.5 159.5,105.5 158.5,105.8 111.5,113 108.6,107.5 105.5,104.1 102.5,102.2 97.5,100.2 88.5,99.2 81.5,100.2 75.5,102.2 70.5,105.1 65.3,109.5 62.2,113.5 58.4,121.5 57.2,126.5 56.9,135.5 58.3,142.5 60.2,146.5 62.3,149.5 65.5,152.6 72.5,156.7 80.5,158.7 89.5,159 98.5,157.8 107.5,154.5 113.5,150.3 117.7,144.5 117.5,143.5 71.5,143.5 70.8,142.5 71.2,138.5 74.2,118.5 75.5,117.5 170.5,117.5 171.5,118.5 170.8,123.5 161.8,180.5 160,191.5 159.5,192 122.5,192 121.8,191.5 121.5,171.4 114.5,178.7 107.5,183.9 100.5,187.8 90.5,191.7 82.5,193.7 72.5,195 61.5,195 50.5,193.8 42.5,191.9 36.5,189.8 26.5,184.6 22.5,181.8 17.5,177.1 11.1,168.5 7.1,159.5 5.2,151.5 4.8,146.5 5.2,131.5 7.2,121.5 10.1,112.5 14.5,103.5 18.2,97.5 23,91.5 29.7,84.5 37.5,78.1 45.5,73.1 53.5,69.1 64.5,65.1 77.5,62.2ZM7,217.5 9.5,216.8 705.5,216.8 712.5,217.5 172.5,258.2 167.5,257.8ZM679,65.5 679.5,64.9 680.5,64.8 793.5,64.8 794,65.5 793.8,67.5 788.5,98.9 724.5,99.2 723.5,99.4 723.1,100.5 721.5,112.6 778.5,112.8 779.2,113.5 778.8,117.5 775,141.5 773.5,142 717.5,142 716.5,142.5 714.2,156.5 715.5,157.2 780.5,157.2 780.9,157.5 780.8,160.5 775.5,191.8 660.5,192 659,191.5ZM422.2,65.5 423.5,64.8 538.5,64.8 539,65.5 533.8,98.5 532.5,103.8 468.5,103.8 467.5,104.5 465.5,119.6 519.5,120.1 519.8,120.5 515.8,145.5 514.8,151.5 513.5,152.5 460.5,152.5 459.2,156.5 453.5,191.8 403.5,192 402.2,191.5ZM550.8,65.5 551.5,64.8 666.5,64.8 667.2,65.5 661.7,101.5 660.5,103.8 596.5,103.8 596,104.5 593.8,118.5 594.5,119.8 647.5,119.8 648.1,120.5 648,121.5 645.8,135.5 642.5,152.5 588.5,152.7 582.7,188.5 582.1,191.5 581.5,192 531.5,192 530.8,191.5ZM353.8,65.5 354.5,64.8 404.5,64.8 405,65.5 386.8,180.5 385,191.5 384.5,192 334.5,192 333.8,191.5ZM631.5,246.2 309.3,281.5 342.5,290.9 399.5,306 627.5,248.7 635.8,246.5ZM806.5,4.5 809.5,4.5 816.5,6 823.5,10.1 826.8,13.5 829.9,18.5 832,26.5 832,31.5 830.9,36.5 827,43.5 824.3,46.5 819.5,49.9 815.5,51.7 810.5,52.8 805.5,52.8 800.5,51.8 795.5,49.5 792.7,47.5 788.5,43.1 786.2,39.5 784.4,34.5 783.8,30.5 784,24.5 785.1,20.5 787.5,15.6 789.9,12.5 793.5,9.2 798.5,6.3ZM802.5,11.3 796.7,14.5 792.2,19.5 790,25.5 789.8,29.5 790.4,33.5 792.1,37.5 794.1,40.5 799.5,44.8 805.5,46.8 809.5,46.8 813.5,46 816.5,44.7 820.5,41.7 824.8,35.5 826,30.5 825.8,25.5 825,22.5 821.5,16.9 818.5,14 815.5,12.2 808.5,10.5ZM241.5,97.1 237.6,121.5 238.5,122 268.5,121.7 272.5,120.7 276.5,118.5 278.7,116.5 280.9,112.5 281.8,107.5 281,103.5 278.5,99.9 275.5,98 270.5,96.8ZM799.8,17.5 811.5,17.2 815.9,19.5 817.4,22.5 817.4,26.5 816.6,28.5 814.3,31.5 818,38.5 817.5,39.5 813.5,39.5 812.5,38.7 809.8,33.5 808.5,32 805.5,32 804.5,32.5 804.5,38.5 803.5,39.5 800.5,39.5 799.5,38.5ZM805.5,21 804.5,21.5 804.5,27.5 805.5,28.2 810.5,27.6 812,25.5 811.6,22.5 809.5,21.1Z';
const TEE = 'M557.2,92.5 666.5,110.9 714.5,114.4 759.5,110 806.5,97.1 830.3,92.5 851.5,104 866.5,106.8 908.5,125.9 932.5,131.6 949.5,130.6 959.5,132.3 1019.6,151.5 1037.5,160.6 1041.8,159.5 1047.5,162.4 1049.9,161.5 1052.8,163.5 1072.5,167.5 1082.1,170.5 1081.3,171.5 1083.5,172.5 1109.5,176.9 1111.5,179.4 1204,219.5 1268.5,249.8 1330.5,273.5 1382.5,300.2 1381.5,307.5 1369.5,337.5 1336.7,412.5 1286.9,511.5 1246.6,583.5 1242.5,585.8 1240.5,591.3 1220.5,588.7 1207.5,581.9 1197.5,582.9 1151.5,579.2 1110.5,579.5 1110.4,603.5 1115.6,653.5 1120,759.5 1118.3,812.5 1111.5,861.5 1120.9,880.5 1125.4,907.5 1122.8,964.5 1125,1031.5 1123.7,1062.5 1124.7,1105.5 1120.5,1170.5 1114,1220.5 1119.6,1306.5 1119.3,1316.5 1117.7,1317.5 1104.5,1319.6 1057.5,1318.8 999.5,1321.9 963.5,1320.4 845.5,1328 799.5,1334.3 767.5,1334.3 605.5,1342.1 576.5,1341.7 479.5,1331.2 447.5,1330.6 405.5,1327 296.5,1333.1 280.5,1333.3 277.2,1331.5 273.4,1309.5 273.9,1281.5 269.1,1244.5 270.8,1207.5 265.6,1144.5 270.5,1059.1 278.3,1006.5 279.3,968.5 282.5,943.5 280.3,832.5 282.6,808.5 276.2,739.5 269.5,700.5 268.9,672.5 266.4,652.5 267.5,617.4 270.5,606.5 277,594.5 277.1,575.5 279.9,567.5 279.5,561.9 278.5,559.4 273.5,558.2 248.5,559.7 232.5,553.3 172.5,568.3 149.5,580.6 144.5,579.7 140.5,576.3 123.5,555.4 106.7,527.5 48.2,403.5 25.5,346.7 15.5,313.2 10.5,283.5 32.2,274.5 49.5,270 68,260.5 103.5,251 188.5,223.2 220.5,209.4 276.5,190 280.7,186.5 285.5,186.4 303.5,177.4 333.5,168.5 337.5,169.8 342.1,166.5 350.5,165.7 350,164.5 355.3,165.5 354,163.5 391.5,149.4 394.5,151.1 396.4,149.5 394.5,148.5 396.5,147.5 401.5,148.4 402.4,147.5 400.2,146.5 411.5,142.3 412.5,144.5 422.5,138.5 452.5,133.7 451.2,132.5 453.5,131.6 479.5,126 482.5,128.8 485.5,125.5 487.5,127.1 520.4,104.5 521.5,107.1 528.5,102.5 536.5,103.3Z';

import { REC } from '/src/data/griffe-recursos.js';
const FRASES = [ // [desde, hasta, texto, color]
  [-0.3, 1.12, 'Se dibuja.', PETRO], [1.3, 2.62, 'Se borda.', '#fff'], [2.85, 3.55, 'Se estampa.', '#fff'],
  [3.75, 4.34, 'Se viste.', NEGRO],
];

export const griffeScene = (tag, M) => `
<section class="gs" data-gs aria-label="El logo de Griffe: se dibuja, se borda, se estampa y termina en la etiqueta de la prenda">
  <div class="gs__pin"><canvas class="gs__cv" aria-hidden="true"></canvas>
    <div class="gs__tag"><button type="button" class="xb__card" aria-label="Dar vuelta la etiqueta"><span class="xb__f">${M(tag.front, 'meet')}</span><span class="xb__f xb__f--b">${M(tag.back, 'meet')}</span></button></div>
    <p class="gs__t" aria-hidden="true"></p></div>
</section>`;

const cl = (x) => Math.max(0, Math.min(1, x));
const lin = (u, a, b) => cl((u - a) / (b - a));
const ss = (u, a, b) => { const x = lin(u, a, b); return x * x * (3 - 2 * x); };
const back = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2);
const mix = (a, b, k) => a + (b - a) * k;



// Contornos del logo: cada uno con su Path2D y su largo (para dibujarlo de a poco).
const CONT = LOGO.split('Z').filter(Boolean).map((d) => {
  const pts = d.slice(1).split(' ').map((q) => q.split(',').map(Number));
  let len = 0; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; len += Math.hypot(b[0] - a[0], b[1] - a[1]); });
  return { pts, len, d: `${d}Z`, top: Math.min(...pts.map((q) => q[1])), left: Math.min(...pts.map((q) => q[0])) };
});

// Puntadas: líneas inclinadas dentro de cada forma, cortadas en tramos cortos como el bordado original.
function hatch(conts, ang, step, max) {
  const c = Math.cos(ang), s = Math.sin(ang), out = [];
  const rot = conts.map((k) => k.pts.map(([x, y]) => [x * c + y * s, -x * s + y * c]));
  const ys = rot.flat().map((q) => q[1]), y1 = Math.max(...ys); let row = 0;
  for (let y = Math.min(...ys) + step / 2; y < y1; y += step, row++) {
    const xs = [];
    rot.forEach((p) => p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if ((a[1] > y) !== (b[1] > y)) xs.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }));
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      let a = xs[i] + 2.4; const b = xs[i + 1] - 2.4; if (b - a < 0.5) continue;
      let cut = a + max * (row % 2 ? 0.55 : 1);
      while (a < b) { let e = Math.min(cut, b); if (b - e < 7) e = b; out.push([a * c - y * s, a * s + y * c, e * c - y * s, e * s + y * c]); a = e + 0.01; cut = a + max; }
    }
  }
  return out;
}
let STI = null;
const stitches = () => {
  if (STI) return STI;
  const reg = CONT.filter((k) => k.left > 770 && k.top < 60), low = CONT.filter((k) => k.top > 203), word = CONT.filter((k) => !reg.includes(k) && !low.includes(k));
  const by = (f) => (a, b) => f(a) - f(b), rad = Math.PI / 180;
  STI = [
    ...hatch(word, 58 * rad, 6.6, 26).sort(by((q) => (q[0] + q[2]) / 2 + 0.27 * ((q[1] + q[3]) / 2))),
    ...hatch(low, 80 * rad, 6.6, 26).sort(by((q) => (q[0] + q[2]) / 2)),
    ...hatch(reg, 80 * rad, 5, 26).sort(by((q) => (q[0] + q[2]) / 2)),
  ];
  return STI;
};

const load = (src) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

export function mountGriffe(sec) {
  const pin = sec.querySelector('.gs__pin'), cv = sec.querySelector('canvas'), x = cv.getContext('2d');
  const tag = sec.querySelector('.gs__tag'), card = sec.querySelector('.xb__card'), cap = sec.querySelector('.gs__t');
  const petalos = new Path2D(REC.petalos), logo = new Path2D(LOGO), tee = new Path2D(TEE), conts = CONT.map((c) => new Path2D(c.d)), ST = stitches();
  let vw = 0, vh = 0, dpr = 1, cloth = null, white = null, black = null, u = -1, run = false, raf = 0, flip = false, frase = -1;
  let Lw, k, lx, ly, cx, cy, T; // medidas: logo (ancho, escala, esquina), centro y etiqueta

  const size = () => {
    vw = pin.clientWidth; vh = pin.clientHeight; dpr = Math.min(devicePixelRatio || 1, vw < 760 ? 2 : 1.5);
    cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
    Lw = (vw < 760 ? 0.84 : 0.58) * vw; k = Lw / 836; cx = vw / 2; cy = vh * 0.47; lx = cx - Lw / 2; ly = cy - (Lw * 0.391) / 2;
    const th = Math.min(vh * 0.6, (vw * 0.64) / 0.7), tw = th * 0.7; T = { w: tw, h: th, x: cx - tw / 2, y: vh * 0.53 - th / 2 };
    tag.style.cssText = `width:${tw}px;height:${th}px;left:${T.x}px;top:${T.y}px;transform-origin:50% ${-T.y}px`;
    makeCloth();
  };
  // Tela petróleo: color + pliegues de la remera blanca original + trama. Se arma una vez por tamaño.
  const makeCloth = () => {
    cloth = document.createElement('canvas'); cloth.width = cv.width; cloth.height = cv.height;
    const c = cloth.getContext('2d'); c.fillStyle = PETRO; c.fillRect(0, 0, cloth.width, cloth.height);
    if (white) {
      const s = Math.max(cloth.width / 740, cloth.height / 880);
      c.globalCompositeOperation = 'multiply'; c.drawImage(white, cloth.width / 2 - 700 * s, cloth.height / 2 - 760 * s, white.width * s, white.height * s);
      c.globalCompositeOperation = 'source-over';
    }
    const p = document.createElement('canvas'); p.width = p.height = 4; const q = p.getContext('2d');
    q.fillStyle = 'rgba(255,255,255,.07)'; q.fillRect(0, 0, 1, 1); q.fillRect(1, 1, 1, 1); q.fillRect(2, 2, 1, 1); q.fillRect(3, 3, 1, 1);
    c.fillStyle = c.createPattern(p, 'repeat'); c.fillRect(0, 0, cloth.width, cloth.height);
  };

  const inLogo = (fn) => { x.save(); x.translate(lx, ly); x.scale(k, k); fn(); x.restore(); };
  const outline = (f, color, dash) => inLogo(() => {
    x.strokeStyle = color; x.lineWidth = 2.2 / Math.max(0.6, k); x.lineJoin = 'round';
    conts.forEach((p, i) => { if (dash) x.setLineDash([9, 7]); else x.setLineDash([CONT[i].len * f, CONT[i].len]); if (f > 0) x.stroke(p); });
    x.setLineDash([]);
  });
  const star = (sx, sy, R, r, rot, color) => {
    x.beginPath();
    for (let i = 0; i < 36; i++) { const a = rot + (i * Math.PI) / 18, d = i % 2 ? r : R; x.lineTo(sx + d * Math.cos(a), sy + d * Math.sin(a)); }
    x.closePath(); x.fillStyle = color; x.fill();
  };

  function boceto() {
    x.fillStyle = PAPEL; x.fillRect(0, 0, vw, vh);
    const a = ss(u, -0.7, 0.1), g = 42.4 * k; x.strokeStyle = PETRO; x.lineWidth = 1;
    x.globalAlpha = 0.1 * a; x.beginPath();
    for (let gx = lx % g; gx < vw; gx += g) { x.moveTo(gx, 0); x.lineTo(gx, vh); }
    for (let gy = (ly + 64.8 * k) % g; gy < vh; gy += g) { x.moveTo(0, gy); x.lineTo(vw, gy); }
    x.stroke();
    // Guías sobre las rectas reales del logo (medidas en su contorno, en unidades de 836 de ancho): alto y base de las letras,
    // borde y punta del chevron; los lados inclinados de cada letra; y las diagonales del chevron, prolongadas en las dos puntas
    x.globalAlpha = 0.45; x.beginPath(); const w = (vw / 2) * ss(u, -0.5, 0.35), h = vh * 0.34 * ss(u, -0.3, 0.6);
    [64.8, 192, 217, 322.2].forEach((y) => { x.moveTo(cx - w, ly + y * k); x.lineTo(cx + w, ly + y * k); });
    [170.1, 185.1, 343.9, 395.1, 412.3, 540.9, 669.1, 784.2].forEach((q) => { const X = lx + q * k, Y = ly + 128 * k; x.moveTo(X - h * 0.1585, Y + h); x.lineTo(X + h * 0.1585, Y - h); });
    const e = 0.45 * ss(u, -0.3, 0.6);
    [[7, 217.5, 167.5, 257.8], [237.1, 276.5, 399.5, 322.2], [399.5, 322.2, 785.5, 217.5], [239.5, 275.2, 785.5, 217.5]].forEach(([a1, b1, a2, b2]) => {
      const mx = (a1 + a2) / 2, my = (b1 + b2) / 2, L = Math.hypot(a2 - a1, b2 - b1), q = (e * (L + 330)) / L;
      x.moveTo(lx + (mx - (a2 - a1) * q) * k, ly + (my - (b2 - b1) * q) * k); x.lineTo(lx + (mx + (a2 - a1) * q) * k, ly + (my + (b2 - b1) * q) * k);
    });
    x.stroke(); x.globalAlpha = 1;
    outline(ss(u, -0.35, 0.8), PETRO);
  }
  function bordado(t) {
    const d = ss(u, 1, 1.36); if (d <= 0) return;
    const e = d * (vh + 90) - 30, am = 34 * (1 - d) + 4;
    x.save(); x.beginPath(); x.moveTo(0, 0); x.lineTo(vw, 0); x.lineTo(vw, e);
    for (let i = 24; i >= 0; i--) x.lineTo((vw * i) / 24, e + Math.sin(i * 0.9 + d * 9) * am);
    x.closePath(); if (d < 1) { x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 40 * dpr; x.fillStyle = PETRO; x.fill(); x.shadowColor = 'transparent'; }
    x.clip(); x.drawImage(cloth, 0, 0, vw, vh);
    const p = lin(u, 1.42, 2.5), n = Math.floor(p * ST.length);
    x.globalAlpha = 0.75 * (1 - lin(p, 0.9, 1)); outline(1, '#fff', true); x.globalAlpha = 1;
    if (n > 0) inLogo(() => {
      const path = new Path2D(); for (let i = 0; i < n; i++) { const q = ST[i]; path.moveTo(q[0], q[1]); path.lineTo(q[2] + 0.01, q[3]); }
      x.lineCap = 'round';
      x.save(); x.translate(1.6, 3.4); x.strokeStyle = 'rgba(2,24,36,.6)'; x.lineWidth = 8; x.stroke(path); x.restore();
      x.strokeStyle = '#8fa600'; x.lineWidth = 7; x.stroke(path);
      x.save(); x.translate(-0.5, -0.7); x.strokeStyle = '#d3ee00'; x.lineWidth = 5; x.stroke(path);
      x.translate(-0.6, -0.8); x.strokeStyle = '#f0ff62'; x.lineWidth = 1.7; x.stroke(path); x.restore();
      if (n < ST.length) aguja(ST[n], p * ST.length, t);
    });
    x.restore();
  }
  function aguja(q, f, t) {
    const up = 26 * Math.abs(Math.sin(f * Math.PI * 0.5)), px = q[0], py = q[1] - up, L = 150;
    x.save();
    x.strokeStyle = 'rgba(2,24,36,.35)'; x.lineWidth = 7; x.beginPath(); x.moveTo(px + 6, q[1] + 6); x.lineTo(px + 6 + L * 0.7, q[1] + 6 - L * 0.42 + up); x.stroke();
    // Hilo: del ojo de la aguja hacia afuera de la pantalla
    const ex = px + L * 0.56, ey = py - L * 0.8; x.strokeStyle = '#d3ee00'; x.lineWidth = 3.4; x.beginPath(); x.moveTo(q[0], q[1]); x.quadraticCurveTo(px + 20, py + 10, ex, ey);
    x.bezierCurveTo(ex + 90, ey - 20 + 14 * Math.sin(t * 3), ex + 120, ey - 240, ex + 420 / Math.max(0.5, k), ey - 700 / Math.max(0.5, k)); x.stroke();
    x.translate(px, py); x.rotate(0.61); const gr = x.createLinearGradient(-5, 0, 6, 0); gr.addColorStop(0, '#8d979c'); gr.addColorStop(0.45, '#ffffff'); gr.addColorStop(1, '#7c868b');
    x.fillStyle = gr; x.beginPath(); x.moveTo(0, 0); x.lineTo(4.6, -34); x.lineTo(5, -L); x.quadraticCurveTo(0, -L - 9, -5, -L); x.lineTo(-4.6, -34); x.closePath(); x.fill();
    x.fillStyle = PETRO; x.beginPath(); x.ellipse(0, -L + 12, 1.8, 8, 0, 0, 7); x.fill(); x.restore();
  }
  function remera() {
    const r = ss(u, 2.62, 2.95); if (r <= 0) return;
    const z = ss(u, 3.52, 4.08), f = lin(u, 4.36, 4.76); if (f >= 1) return;
    const s1 = Math.min((vh * 0.74) / 1240, (vw * 0.94) / 1374), s = Math.exp(mix(Math.log(Lw / 400), Math.log(s1), z));
    x.save(); x.translate(mix(cx, vw / 2, z), mix(cy, vh * 0.455, z) + (1 - r) * vh * 1.25 + f * f * vh * 1.3); x.rotate(f * f * 0.35); x.scale(s, s); x.translate(-mix(700, 697, z), -mix(560, 712, z));
    if (z > 0 || r < 1) { x.save(); x.translate(18, 26); x.fillStyle = `rgba(4,20,30,${0.28})`; x.fill(tee); x.restore(); }
    x.save(); x.clip(tee); x.fillStyle = '#1c1c1d'; x.fillRect(0, 60, 1400, 1300); if (black) x.drawImage(black, 0, 0); x.restore();
    // Estampa: la tinta aparece detrás del rasero
    const q = mix(-60, 900, lin(u, 3.02, 3.42)), ls = 400 / 836;
    x.translate(500, 560 - 163 * ls); x.scale(ls, ls);
    if (q > -50) { x.save(); x.beginPath(); x.rect(-20, -20, q + 20, 400); x.clip(); x.globalAlpha = 0.95; x.fillStyle = FLUOR; x.fill(logo, 'evenodd'); x.restore(); }
    const inn = ss(u, 2.88, 3.02), out = ss(u, 3.42, 3.56);
    if (inn > 0 && out < 1) {
      x.translate(q, -900 * (1 - inn) + 1100 * out); x.rotate(0.05);
      x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(-26, -40, 74, 430);
      x.fillStyle = FLUOR; x.beginPath(); x.roundRect ? x.roundRect(6, -34, 20, 398, 10) : x.rect(6, -34, 20, 398); x.fill();
      x.fillStyle = '#3a3f3a'; x.fillRect(-6, -48, 16, 424);
      const g = x.createLinearGradient(-52, 0, -4, 0); g.addColorStop(0, '#9aa3a5'); g.addColorStop(0.35, '#f4f6f5'); g.addColorStop(1, '#a9b1b2'); x.fillStyle = g; x.fillRect(-52, -62, 48, 452);
    }
    x.restore();
  }
  function estallido(dentro) {
    const D = Math.hypot(vw, vh) / 2, b = dentro ? 1 : back(lin(u, 3.78, 4.3)), g = ss(u, 5.02, 5.55);
    if (b <= 0) return;
    const sy = mix(vh * 0.48, T.y + T.h * 0.54, g);
    // Al achicarse, los rayos se abren hasta taparlo todo (sin mezclar petróleo con flúor) y después aparecen los pétalos de la etiqueta
    const R = mix(D * 1.3, T.w * 0.89, g) * b, ab = lin(g, 0.05, 0.6);
    star(cx, sy, R * (1 + ab), mix(D * 0.56, R * 2, ab) * b, -Math.PI / 2, FLUOR);
    if (g > 0.6) { x.globalAlpha = lin(g, 0.6, 1); const q = (T.w * 1100) / 700; x.save(); x.translate(cx - q / 2, T.y + (T.h * 540) / 1000 - q / 2); x.scale(q / 418, q / 418); x.fillStyle = '#d4f000'; x.fill(petalos); x.restore(); }
  }
  function logoNegro() {
    const pop = back(lin(u, 4.66, 4.92)); if (pop <= 0) return;
    const g = ss(u, 5.02, 5.55), w = mix(Lw, (T.w * 500) / 700, g) * pop, y = mix(cy, T.y + T.h * 0.518, g);
    x.save(); x.translate(cx - w / 2, y - (w * 0.391) / 2); x.scale(w / 836, w / 836); x.fillStyle = NEGRO; x.fill(logo, 'evenodd'); x.restore();
  }
  function etiqueta(t) {
    const g = ss(u, 5.02, 5.55);
    x.fillStyle = PAPEL; x.fillRect(0, 0, vw, vh);
    if (g >= 1) return;
    const X = mix(0, T.x, g), Y = mix(0, T.y, g), w = mix(vw, T.w, g), h = mix(vh, T.h, g), r = T.w * 0.05 * g;
    const box = () => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); };
    x.strokeStyle = NEGRO; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, Y + h * 0.08); x.stroke();
    x.save(); x.shadowColor = 'rgba(17,25,12,.35)'; x.shadowBlur = 40 * g * dpr; x.shadowOffsetY = 24 * g * dpr; x.fillStyle = FLUOR; box(); x.fill(); x.restore();
    x.save(); box(); x.clip(); x.fillStyle = g > 0.6 ? FLUOR : PETRO; x.fillRect(X, Y, w, h); estallido(true); logoNegro();
    x.globalAlpha = lin(g, 0.6, 1) * 0.85; x.fillStyle = NEGRO; x.beginPath(); x.arc(cx, Y + h * 0.08, T.w * 0.037, 0, 7); x.fill(); x.restore();
  }

  function draw(t) {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalAlpha = 1;
    if (u >= 5.02) etiqueta(t);
    else {
      if (u < 1.4) boceto();
      if (u < 2.98) bordado(t);
      else { x.drawImage(cloth, 0, 0, vw, vh); }
      if (u > 3.78) estallido();
      remera(); logoNegro();
    }
    // Etiqueta real (HTML): reemplaza a la dibujada cuando terminó de achicarse
    const on = u >= 5.55; tag.classList.toggle('is-on', on);
    if (on) tag.style.transform = `rotate(${(Math.sin(t * 1.5) * 3.2 * ss(u, 5.55, 5.9)).toFixed(3)}deg)`;
    const fl = u > 6.05; if (fl !== flip) { flip = fl; card.classList.toggle('is-flipped', fl); }
    const i = FRASES.findIndex((q) => u >= q[0] && u < q[1]);
    if (i !== frase) { frase = i; cap.classList.toggle('is-on', i >= 0); cap.classList.toggle('is-mid', i === 3); if (i >= 0) { cap.textContent = FRASES[i][2]; cap.style.color = FRASES[i][3]; } }
  }
  const goal = () => { const r = sec.getBoundingClientRect(); return Math.max(-1, Math.min(FIN, (-r.top / Math.max(1, r.height - vh)) * FIN)); };
  const loop = (now) => {
    if (!sec.isConnected) { run = false; ro.disconnect(); io.disconnect(); return; }
    if (!run) return;
    const g = goal(); u = Math.abs(g - u) > 1.6 ? g : u + (g - u) * 0.16; if (Math.abs(g - u) < 0.0008) u = g;
    draw(now / 1000); raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([e]) => { const on = e.isIntersecting; if (on && !run) { run = true; u = goal(); raf = requestAnimationFrame(loop); } else if (!on) { run = false; cancelAnimationFrame(raf); } });
  // Solo se rearma si cambia el ancho, o el alto de verdad (la barra del navegador del celular no cuenta: usa svh)
  const ro = new ResizeObserver(() => { if (pin.clientWidth !== vw || pin.clientHeight !== vh) { size(); draw(performance.now() / 1000); } });
  size(); ro.observe(pin); io.observe(sec);
  Promise.all([load(`${W}/tela-1.jpg`), load(`${W}/tela-2.jpg`)]).then(([a, b]) => { white = a; black = b; makeCloth(); });
}
