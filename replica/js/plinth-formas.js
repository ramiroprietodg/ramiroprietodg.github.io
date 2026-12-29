// Formas de Plinth en movimiento, con los PNG de Ramiro (assets/projects/Plinth/web/formas/). Estilos: .bq y .oj en replica.css.
// Las hojas y el cuadrado van en partes (tres óvalos, seis barras) con las medidas y colores de sus PNG, para moverse como ondas.
const D = '/assets/projects/Plinth/web/formas';
const rec = (n, c = '') => `<img class="bq__f ${c}" src="${D}/Recurso%20${n}.png" alt="" draggable="false">`;
const parts = (n) => Array.from({ length: n }, (_, i) => `<i style="--k:${i}"></i>`).join('');
const FONDO = { 1: '#DE5420', 2: '#0D524A', 3: '#85B49A', 4: '#547AB4', 5: '#EFB728', 6: '#DD8D39' };
const DENTRO = { 1: () => rec(1), 2: () => parts(3), 3: () => parts(6), 4: () => rec(4), 5: () => rec(5), 6: () => rec(6) + rec(1, 'is-play') };

// Bloque n (1 a 6): 1 aprieta play · 2 y 3 ondas de sonido · 4 gira · 5 gira como una moneda · 6 late y da play
export const bloque = (n, cls = '', st = '') => `<span class="bq bq--${n} ${cls}" style="background:${FONDO[n]};${st}">${DENTRO[n]()}</span>`;

// Icono de cada ojo (caja de 878 × 534, la del PNG)
const im = (n, cx, cy, w, h, c) => `<image class="${c}" href="${D}/Recurso%20${n}.png" x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}"/>`;
const ICONO = {
  1: () => im(1, 498, 267, 223, 223, 'oj__a') + im(1, 498, 267, 223, 223, 'oj__b'),
  6: () => `${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45 + 22} 439 267)"><circle class="oj__p" cx="439" cy="92" r="15" fill="${['#DE5420', '#DD8D39', '#EFB728', '#547AB4'][i % 4]}"/></g>`).join('')}${im(6, 439, 267, 246, 221, 'oj__a')}`,
  3: () => '<rect class="oj__a" x="327.5" y="155.5" width="114" height="223" fill="#0D524A"/><rect class="oj__b" x="436.5" y="155.5" width="114" height="223" fill="#0D524A"/>',
  4: () => im(4, 439, 267, 223, 246, 'oj__a'),
  5: () => [0, 1].map((k) => `<circle class="oj__r" style="--k:${k}" cx="439" cy="267" r="111" fill="none" stroke="#547AB4" stroke-width="16"/>`).join('') + im(5, 439, 267, 223, 223, 'oj__a'),
  2: () => [-68.6, 0, 68.6].map((x, i) => `<ellipse class="oj__w" style="--k:${i}" cx="${439 + x}" cy="267" rx="35.5" ry="122" fill="#85B49A"/>`).join(''),
};
// Ojo: [n, nombre, fondo, texto]. La silueta es la de su PNG; el icono de adentro se anima al pasar el mouse.
const ojo = ([n, name, bg, on]) => `<div class="oj oj--${n}" style="background:${bg};color:${on}"><span class="oj__e"><i style="--ojo:url('${D}/Ojo%20${n}.png')"></i><svg viewBox="0 0 878 534" aria-hidden="true">${ICONO[n]()}</svg></span><b>${name}</b></div>`;

// Iconografía (branding.iconos): tira de bloques y, abajo, los ojos de las categorías (combos, opcional: un cuadro que alterna las combinaciones)
export const iconos = (I) => `<div class="fz" data-fz>
  <div class="fz__b" role="img" aria-label="Bloques de la marca" data-rise="mask">${[1, 2, 3, 4, 5, 6].map((n) => bloque(n)).join('')}</div>
  <div class="fz__o">${I.ojos.map((o) => `<div class="fz__c" data-rise="mask">${ojo(o)}</div>`).join('')}${(I.combos || []).length ? `<div class="fz__c fz__k" data-rise="mask" role="img" aria-label="Combinaciones de formas" data-frames="1600">${I.combos.map(([n, bg], i) => `<span class="${i ? '' : 'is-on'}" style="background:${bg}"><img src="${D}/Combinacion%20${n}.png" alt="" draggable="false"></span>`).join('')}</div>` : ''}</div>
</div>`;

// Sin mouse (celular), los ojos se animan solos de a uno; al tocar uno, se anima ese. Fuera de pantalla todo se frena.
export function mountIconos(box, seen) {
  const ojos = [...box.querySelectorAll('.oj')]; let id = 0, i = -1;
  const go = (k) => { i = k; ojos.forEach((o, n) => o.classList.toggle('is-play', n === k)); };
  const touch = matchMedia('(hover: none)').matches;
  seen(box, (on) => {
    box.classList.toggle('is-off', !on); clearInterval(id);
    if (on && touch) id = setInterval(() => { if (!box.isConnected) return clearInterval(id); go((i + 1) % ojos.length); }, 2200);
  }, 0);
  if (touch) ojos.forEach((o, k) => o.addEventListener('click', () => go(k)));
}