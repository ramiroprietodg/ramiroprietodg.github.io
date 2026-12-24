// Plinth Film Fest — contenido del caso de estudio (página /work/plinth, mismo recorrido que Pasitos: ver replica/js/showcase.js).
// Imágenes optimizadas en assets/projects/Plinth/web/ (los originales quedan en la carpeta del proyecto).
// Formas de la marca: recreadas en SVG (web/formas/*.svg) a partir del sistema, los afiches y los mockups.
// Textos marcados como provisorios: corregir a gusto.
const W = '/assets/projects/Plinth/web';
const img = (path, alt, ratio, extra = {}) => ({ src: `${W}/${path}`, alt, ratio, ...extra });
const F = (n) => `${W}/formas/${n}.svg`;
// Afiches originales
const A = { lineup: img('afiche-line-up.jpg', 'Afiche line up', '1400/2000'), prog: img('afiche-programatico.jpg', 'Afiche programático', '1200/2400') };
import { posts as N, carousels, stories, icons, badge, posters as PO, reels, valla, mupi, leader, titleCard, banners as BN, wristbands } from './plinth-art.js'; // piezas nuevas en SVG

// Paleta del manual (Sistema.pdf)
const P = { verde: '#10534B', azul: '#567BB5', verdeClaro: '#85B49A', rojo: '#DE5521', naranja: '#EB983E', amarillo: '#EFB729', negro: '#000000', blanco: '#FFFFFF' };
// Colores por función en la página (mismas claves que Pasitos: azul = principal, celeste = acento claro, naranja = etiquetas,
// marron = texto, crema = fondo claro de las cards).
const C = { azul: P.verde, celeste: P.verdeClaro, naranja: P.rojo, marron: '#141414', crema: '#F8EBC8' };

export const plinth = {
  sector: 'Festival de cine',
  year: '2021',
  card: img('refugio.jpg', 'Afiche de Plinth en un refugio de colectivo', '1/1'), // portada en Trabajos
  description: [
    'Plinth Film Fest es un festival de cine independiente que reúne largometrajes, cortos, documentales y conferencias durante tres días al aire libre en Austin, con pantallas gigantes en un gran predio.',
    'Diseñé su identidad completa: un logotipo que convierte el nombre en un edificio-rollo de película, un sistema de formas geométricas en una paleta vibrante y su aplicación en afiches, vía pública, redes y acreditaciones.',
  ],
  services: ['Identidad visual', 'Afiches', 'Vía pública', 'Social Media', 'Acreditaciones'],
  palette: [
    { name: 'Amarillo', value: P.amarillo }, { name: 'Negro', value: P.negro }, { name: 'Verde', value: P.verde }, { name: 'Azul', value: P.azul },
    { name: 'Verde claro', value: P.verdeClaro }, { name: 'Rojo', value: P.rojo }, { name: 'Naranja', value: P.naranja }, { name: 'Blanco', value: P.blanco },
  ],
  typography: [{ family: 'Anton', role: 'Marcaria' }, { family: 'Roboto', role: 'Institucional' }],
  // Tarjeta del proyecto (Home / Trabajos) y tiras de imágenes.
  logo: img('logo-negro.png', 'Logo Plinth Film Fest', '731/927', { fit: 'contain' }),
  mockups: [img('valla.jpg', 'Valla publicitaria', '4/3')],
  social: [img('instagram-03.jpg', 'Post apertura', '1/1'), img('instagram-01.jpg', 'Post line up', '1/1'), img('instagram-02.jpg', 'Post Demi Lovato', '1/1')],
  applications: [img('refugio.jpg', 'Refugio de colectivo', '1/1'), img('brazalete-1.jpg', 'Brazalete', '1600/1088')],

  showcase: {
    year: '2021',
    handle: 'plinthfilmfest',
    place: 'Austin, TX',
    colors: C,
    font: { family: 'Anton', weight: 400 }, // tipografía de la card "Probá la tipografía"
    // Colores con los que se pintan las formas al tocarlas
    shapeColors: [P.amarillo, P.verde, P.rojo, P.azul, P.naranja, P.verdeClaro, P.negro],
    // Hero: primera vista negra (como el afiche de apertura) con el logo blanco y las formas de la marca asomando por los bordes.
    hero: {
      logo: `${W}/logo-blanco.png`,
      bg: P.negro,
      logoWidth: 'min(62vw, 40svh)', logoWidthMobile: '56vw',
      // Formas en los bordes del panel: x/y = esquina superior izquierda (en % del panel), w = ancho, rot = giro.
      // mobile: se ven en celular (con xm/ym/wm propios).
      edges: [
        { src: F('triangulo'), x: '-4%', y: '-9%', w: '20vw', rot: 200, mobile: true, xm: '-14%', ym: '-4%', wm: '40vw' },
        { src: F('flor'), x: '87%', y: '11%', w: '16vw', rot: 12, mobile: true, xm: '74%', ym: '9%', wm: '38vw' },
        { src: F('circulo'), x: '-6%', y: '30%', w: '13vw', rot: 0 },
        { src: F('corazon'), x: '92%', y: '48%', w: '12vw', rot: -90, mobile: true, xm: '78%', ym: '40%', wm: '30vw' },
        { src: F('hojas'), x: '-3.5%', y: '70%', w: '11vw', rot: 0, mobile: true, xm: '-10%', ym: '64%', wm: '28vw' },
        { src: F('rombo'), x: '86%', y: '74%', w: '19vw', rot: 0, mobile: true, xm: '66%', ym: '84%', wm: '44vw' },
        { src: F('ojo'), x: '20%', y: '76%', w: '8vw', rot: -8 },
      ],
      sector: 'Cultura y entretenimiento · Festival de cine independiente',
      about: 'Plinth Film Fest es un festival de cine independiente que durante tres días reúne largometrajes, cortometrajes, documentales y conferencias al aire libre: pantallas gigantes y proyectores en un predio de Austin, con espíritu de festival de música. Busca acercar el cine de autor a un público joven, con premieres, charlas y una programación diversa.',
      labels: { duration: 'Edición' },
      years: '2021',
      duration: '20, 21 y 22 de agosto · Austin, Texas',
      // Formas a los costados de la ficha (igual que en Pasitos)
      shapes: [
        { src: F('flor'), x: '-2%', y: '2%', w: 'clamp(90px, 12vw, 200px)', rot: -14, speed: 0.5, mobile: true },
        { src: F('hojas'), x: '-1%', y: '62%', w: 'clamp(76px, 9vw, 150px)', rot: 8, speed: 0.25 },
        { src: F('circulo'), x: '-1.5%', y: '8%', w: 'clamp(90px, 11vw, 190px)', rot: 0, speed: 0.35, right: true, mobile: true },
        { src: F('corazon'), x: '1%', y: '44%', w: 'clamp(76px, 10vw, 166px)', rot: 10, speed: 0.6, right: true },
        { src: F('triangulo'), x: '-1%', y: '78%', w: 'clamp(80px, 10.5vw, 176px)', rot: -12, speed: 0.3, right: true, mobile: true },
      ],
      solution: 'Creé una identidad con energía de cartelera: un logotipo que apila el nombre en forma de edificio y lo atraviesa con un rollo de película, acompañado por un sistema de formas simples (flor, corazón, triángulo, círculo y hojas) en una paleta saturada sobre negro. Ese kit se combina libremente en afiches, vía pública, redes y acreditaciones, para que cada pieza sea distinta pero siempre reconocible.', // provisorio
      tags: ['Branding', 'Identidad visual', 'Diseño de logotipo', 'Sistema gráfico', 'Afiches', 'Vía pública', 'Diseño para redes sociales', 'Acreditaciones'],
    },
    intro: { logo: img('logo-negro.png', 'Plinth Film Fest', '731/927'), image: img('valla.jpg', 'Valla publicitaria', '4/3') },
    branding: {
      versions: [
        img('logo-negro.png', 'Principal', '731/927', { bg: P.blanco }),
        img('logo-blanco.png', 'Sobre negro', '731/927', { bg: P.negro }),
        img('logo-blanco.png', 'Sobre verde', '731/927', { bg: P.verde }),
        img('logo-blanco.png', 'Sobre azul', '731/927', { bg: P.azul }),
        img('logo-blanco.png', 'Sobre rojo', '731/927', { bg: P.rojo }),
        img('logo-negro.png', 'Sobre amarillo', '731/927', { bg: P.amarillo }),
      ],
      symbol: img('logo-blanco.png', 'Logo', '731/927', { bg: P.verde }),
      shapes: ['flor', 'corazon', 'triangulo', 'circulo', 'hojas'].map((s) => ({ src: F(s), alt: 'Forma de marca', ratio: '1/1' })),
      // Fila extra del bento: íconos de las categorías (los ojos del afiche programático)
      extra: [{ ...icons, c: 12, r: 4, fit: 'meet', bg: P.negro }],
    },
    // Redes (mismos módulos que Pasitos). Las piezas en SVG son propuestas nuevas con el sistema de la marca.
    texts: {
      posts: 'Anuncios de fecha, line up, premieres y categorías: cada pieza combina las formas de otra manera.',
      carousels: 'Kit para la noche de cine, detrás de la pantalla y mapa del predio. Deslizá como en Instagram o elegí otro carrusel.',
    },
    posts: [
      img('instagram-03.jpg', 'Apertura · agosto 2021', '1/1'), N.entradas, img('instagram-01.jpg', 'Line up 2021', '1/1'), N.alone,
      img('instagram-02.jpg', 'Dancing with the Devil', '1/1'), N.somewhere, N.docs, N.conf,
    ],
    carousels,
    stories,
    // Secciones propias del proyecto (después de Historias, numeradas en orden). Ver blockItem en replica/js/showcase.js.
    // paste: pared de pegatina (tall = ocupa 2 filas, peel = esquina despegada, dup = repetido sin visor, pan = se recorre en el visor)
    // items: grilla (c columnas de 12 × r filas; cm = columnas en celular, de 2) con fotos, screens/over (pantallas y pendones
    // montados sobre la foto: quad = esquinas en % de la foto), variants (versiones con botones) o flip (credencial).
    blocks: [
      {
        title: 'Reels', text: 'Piezas en movimiento para Instagram: las formas arman la marca, cuenta regresiva de película y el line up que sube.',
        items: reels.map((r) => ({ ...r, reel: true, c: 4, r: 9, cm: 2 })),
      },
      {
        title: 'Afiches', text: 'Pegatina callejera: line up, programación y un afiche por cada premiere, repetidos en mosaico como en la calle. Tocá uno para verlo entero.',
        paste: [
          A.lineup, PO.alone, { ...A.prog, tall: true, pan: true }, PO.dancing, { ...PO.somewhere, peel: true },
          { ...PO.alone, dup: true }, { ...A.lineup, dup: true, peel: true }, { ...PO.dancing, dup: true }, { ...PO.somewhere, dup: true },
          { ...A.prog, tall: true, dup: true }, { ...PO.alone, dup: true }, { ...A.lineup, dup: true }, { ...PO.dancing, dup: true, peel: true }, { ...PO.somewhere, dup: true }, { ...PO.alone, dup: true }, { ...A.lineup, dup: true },
        ],
      },
      {
        title: 'Vía pública', text: 'Pantallas digitales que cambian solas, la proyección del predio y pendones que se mueven con el viento.',
        items: [
          img('valla.jpg', 'Valla digital', '1800/1350', { c: 7, r: 7, screens: [{ ...valla, quad: [12.9, 22, 84.3, 29.4, 87.1, 75.9, 12.3, 75.1] }] }),
          img('refugio.jpg', 'MUPI digital', '1400/1400', { c: 5, r: 7, screens: [{ ...mupi, quad: [38.7, 17.8, 79.4, 16.9, 79.4, 81.1, 38.7, 83.1] }] }),
          img('fotos/pantalla-noche-pasto.jpg', 'Pantalla principal · apertura', '1600/1202', { c: 12, r: 9, screens: [{ ...leader, quad: [49.1, 25.9, 81.2, 23.9, 81.2, 53.3, 49.1, 57.9] }] }),
          img('fotos/poste-farol.jpg', 'Pendones', '1600/2412', { c: 3, r: 9, cm: 1, over: [{ svg: BN.logo, x: 33, y: 44, w: 15, d: 0 }, { svg: BN.aire, x: 52, y: 44, w: 15, d: 1.3 }].map((o) => ({ ...o, sway: true })) }),
          img('fotos/pantalla-guirnaldas.jpg', 'Pantalla jardín · premiere', '1600/1067', { c: 6, r: 9, pos: 0, screens: [{ ...titleCard, quad: [17.6, 12.2, 48.9, 17.3, 48.7, 48.3, 17.6, 49.1] }] }),
          img('fotos/poste-moderno.jpg', 'Pendones', '1600/2133', { c: 3, r: 9, cm: 1, over: [{ svg: BN.plinth, x: 34.5, y: 46, w: 19, d: 0.6, sway: true }] }),
        ],
      },
      {
        title: 'Acreditaciones', text: 'La pulsera es la entrada: una por día y una general, de tela estampada con las formas. Y la credencial de prensa (datos inventados).',
        items: [
          { variants: wristbands, alt: 'Pulseras', ratio: '880/480', c: 8, r: 8, hint: 'Elegí el día · mové el mouse' },
          { flip: [badge.front, badge.back], alt: 'Credencial de prensa', ratio: '3/4', c: 4, r: 8, bg: P.verdeClaro },
          img('brazalete-1.jpg', 'Pulsera', '1600/1088', { c: 6, r: 6 }), img('brazalete-2.jpg', 'Pulsera · detalle', '1600/1088', { c: 6, r: 6 }),
          img('entrada-contenedor.jpg', 'Sobre y tarjeta', '1800/1217', { c: 8, r: 7 }),
          img('fotos/manos-pulseras.jpg', 'Pulseras en el predio', '1600/1067', { c: 4, r: 7 }),
        ],
      },
    ],
  },
};

