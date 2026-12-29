// Gafete colgando de su cinta, con argolla y mosquetón (proporciones de la referencia que pasó Ramiro). El herraje es SVG.
// Se balancea como un péndulo cuando el mouse lo empuja y se da vuelta con un clic. Estilos: .gf en replica.css.
const letras = (y) => `<text transform="translate(199 ${y}) rotate(-90)" font-family="Anton, Impact, sans-serif" font-size="56" letter-spacing="2" fill="#000">PRENSA</text>`;
const cinta = `<svg class="gf__h" viewBox="0 -700 342 1200" aria-hidden="true">
  <defs>
    <linearGradient id="gfT" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".12" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
    <linearGradient id="gfM" x1="0" x2="1"><stop offset="0" stop-color="#0b0b0b"/><stop offset=".3" stop-color="#5b5b5b"/><stop offset=".5" stop-color="#1b1b1b"/><stop offset="1" stop-color="#050505"/></linearGradient>
    <pattern id="gfP" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4L4 0" stroke="#000" stroke-opacity=".13" stroke-width="1"/><path d="M0 0h4" stroke="#fff" stroke-opacity=".1" stroke-width="1"/></pattern>
  </defs>
  <path d="M196 -700H230L214 318H150Z" fill="#B9791F"/><path d="M196 -700H230L214 318H150Z" fill="url(#gfP)"/>
  <path d="M118 311H226Q239 311 233 322L207 351Q202 357 194 357H150Q142 357 137 351L111 322Q105 311 118 311Z" fill="none" stroke="#0c0c0c" stroke-width="8.5"/>
  <path d="M121 309H223M114 322L139 349" fill="none" stroke="#6a6a6a" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M136 -700H218V320H136Z" fill="#EFB729"/>${[-640, -430, -220, -10, 200].map((y) => letras(y + 68)).join('')}
  <path d="M136 -700H218V320H136Z" fill="url(#gfP)"/><path d="M136 -700H218V320H136Z" fill="url(#gfT)"/><path d="M136 316h82v4h-82z" fill="#000" opacity=".22"/>
  <circle cx="177" cy="292" r="7.5" fill="#8f8f8f"/><circle cx="175.5" cy="290" r="5.5" fill="#e9e9e9"/>
  <rect x="158" y="346" width="28" height="17" rx="7" fill="url(#gfM)"/><rect x="163" y="361" width="18" height="10" fill="#111"/>
  <path d="M160 369H185Q192 398 193 430L186 440H157L150 430Q151 398 160 369Z" fill="url(#gfM)"/><path d="M167 378Q163 402 163 428" stroke="#8a8a8a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M178 376L181 432" stroke="#000" stroke-width="1.5"/>
</svg>`;
// El gancho pasa por delante de la tarjeta
const gancho = `<svg class="gf__g" viewBox="0 0 342 120" aria-hidden="true"><path d="M187 30C197 58 192 83 173 84C158 84 151 71 156 60" fill="none" stroke="#0a0a0a" stroke-width="11" stroke-linecap="round"/><path d="M190 42C193 60 187 77 174 79" fill="none" stroke="#6d6d6d" stroke-width="1.8" stroke-linecap="round"/></svg>`;
export const gafete = ([a, b], m) => `<div class="gf__s">${cinta}
  <button type="button" class="gf__c" aria-label="Dar vuelta: ${m.alt || 'credencial'}"><span class="gf__f">${a}<i></i></span><span class="gf__f gf__f--b">${b}<i></i></span></button>${gancho}</div>
  <p class="cs-board__hint">${matchMedia('(hover: hover)').matches ? 'Clic para darla vuelta' : 'Tocala para darla vuelta'}</p>`;

export function mountGafete(box, seen) {
  const s = box.querySelector('.gf__s'), c = box.querySelector('.gf__c');
  let a = 1.2, v = 0, last = 0, raf = 0, on = false, px = null; // a: ángulo del péndulo en grados
  const paso = (t) => {
    if (!box.isConnected) return;
    const dt = Math.min(0.033, (t - last) / 1000 || 0.016); last = t;
    v += (-26 * a - 2.4 * v + Math.sin(t / 1600) * 4) * dt; a = Math.max(-4, Math.min(4, a + v * dt)); // el seno es una brisa suave
    s.style.transform = `rotate(${a.toFixed(3)}deg)`; c.style.setProperty('--sk', `${(-v * 0.12).toFixed(2)}deg`);
    raf = on ? requestAnimationFrame(paso) : 0;
  };
  seen(box, (x) => { on = x; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(paso); } }, 0);
  box.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && px !== null) v -= Math.max(-40, Math.min(40, e.clientX - px)) * 0.11; px = e.clientX; });
  box.addEventListener('pointerleave', () => { px = null; });
  c.addEventListener('click', () => { c.classList.toggle('is-flipped'); v += 5; });
}