// Motor de los trazos a mano (birome y resaltador). Se ve siempre el dibujo original de Ramiro (un PNG); "lines" es el
// recorrido de la punta en píxeles de ese PNG: a cada píxel de tinta le toca el momento en que la punta pasa por ahí, y
// recién ahí aparece (en los cruces no se adelanta nada). Si cambia el PNG, hay que volver a sacar el recorrido.
//   nib = radio de la punta · reach = hasta dónde busca tinta a los costados
function plan(ink, W, H, lines, nib, R) {
  const when = new Float32Array(W * H).fill(Infinity), near = new Float32Array(W * H).fill(Infinity), core = nib ** 2;
  let s = 0;
  const stamp = (x, y) => {
    const x0 = Math.max(0, Math.ceil(x - R)), x1 = Math.min(W - 1, x + R), y1 = Math.min(H - 1, y + R);
    for (let j = Math.max(0, Math.ceil(y - R)); j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const k = j * W + i;
      if (!ink[k * 4 + 3] || near[k] <= core) continue;   // sin tinta, o ya pintado por la punta: gana la primera pasada
      const d = (i - x) ** 2 + (j - y) ** 2;
      if (d < near[k]) { near[k] = d; when[k] = s; }
    }
  };
  for (const d of lines) {
    const p = d.slice(1).split('L').map((q) => q.split(' ').map(Number));
    stamp(...p[0]);
    for (let n = 1; n < p.length; n++) {
      const [ax, ay] = p[n - 1], [bx, by] = p[n], L = Math.hypot(bx - ax, by - ay), st = Math.max(1, Math.ceil(L / 1.5));
      for (let q = 1; q <= st; q++) { s += L / st; stamp(ax + (bx - ax) * q / st, ay + (by - ay) * q / st); }
    }
  }
  const px = [];
  for (let k = 0; k < when.length; k++) if (ink[k * 4 + 3]) { if (when[k] === Infinity) when[k] = s; px.push(k); }
  px.sort((a, b) => when[a] - when[b]);
  return { px: Uint32Array.from(px), at: Float32Array.from(px, (k) => when[k]), total: s };
}

// Devuelve una función: to(p) deja dibujado hasta la parte p del recorrido (0 a 1). Solo avanza, no borra.
export function tracer(cv, im, lines, nib = 7, reach = 22) {
  const W = cv.width = im.naturalWidth, H = cv.height = im.naturalHeight, g = cv.getContext('2d');
  const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H;
  const tg = tmp.getContext('2d', { willReadFrequently: true });
  tg.drawImage(im, 0, 0);
  const ink = tg.getImageData(0, 0, W, H).data, { px, at, total } = plan(ink, W, H, lines, nib, reach);
  const out = g.createImageData(W, H), o32 = new Uint32Array(out.data.buffer), i32 = new Uint32Array(ink.buffer);
  let n = 0;
  return (p) => {
    const s = total * p;
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (; n < px.length && at[n] <= s; n++) {
      const k = px[n], x = k % W, y = (k / W) | 0;
      o32[k] = i32[k];
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    if (x1 >= 0) g.putImageData(out, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);
  };
}