// Plinth Film Fest — contenido del caso de estudio (página /work/plinth, mismo recorrido que Pasitos: ver replica/js/showcase.js).
// Imágenes optimizadas en assets/projects/Plinth/web/ (los originales quedan en la carpeta del proyecto).
// Formas, bloques, ojos, combinaciones y logos en color: los PNG de Ramiro (web/formas/), sin redibujar.
// Textos marcados como provisorios: corregir a gusto.
const W = '/assets/projects/Plinth/web';
const img = (path, alt, ratio, extra = {}) => ({ src: `${W}/${path}`, alt, ratio, ...extra });
const F = (n) => `${W}/formas/${encodeURIComponent(n)}.png`; // "Bloque 1", "Recurso 1", "Logo 1", "Ojo 1", "Combinacion 1"
// Afiches originales
const A = { lineup: img('afiche-line-up.jpg', 'Afiche line up', '1400/2000'), prog: img('afiche-programatico.jpg', 'Afiche programático', '1200/2400') };
import { posts as N, carousels, stories, badge, sobre, posters as PO, reels, valla, mupi, leader, lateral, titleCard, banners as BN } from './plinth-art.js'; // piezas nuevas en SVG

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
  // Los seis colores y, al final, negro y blanco (códigos del manual). Mismo orden que showcase.marca.logos
  palette: [
    { name: 'Rojo', value: P.rojo }, { name: 'Naranja', value: P.naranja }, { name: 'Amarillo', value: P.amarillo }, { name: 'Verde claro', value: P.verdeClaro },
    { name: 'Verde', value: P.verde }, { name: 'Azul', value: P.azul }, { name: 'Negro', value: P.negro }, { name: 'Blanco', value: P.blanco },
  ],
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
      // Bloques 1 a 6: tres apilados a cada lado, de borde a borde (en celular, tres arriba y tres abajo)
      blocks: [[4, 1, 2], [6, 3, 5]], // animados: replica/js/plinth-formas.js
      sector: 'Cultura y entretenimiento · Festival de cine independiente',
      about: 'Plinth Film Fest es un festival de cine independiente que durante tres días reúne largometrajes, cortometrajes, documentales y conferencias al aire libre: pantallas gigantes y proyectores en un predio de Austin, con espíritu de festival de música. Busca acercar el cine de autor a un público joven, con premieres, charlas y una programación diversa.',
      labels: { duration: 'Edición' },
      years: '2021',
      duration: '20, 21 y 22 de agosto · Austin, Texas',
      // Recursos 1 a 6 flotando a los costados de la ficha: tres por lado, a alturas alternadas
      shapes: [[4, 6, -12], [6, 17, 10, true], [1, 38, -8], [5, 49, 0, true], [2, 70, 8], [3, 80, -10, true]].map(([n, y, rot, right], i) => (
        { src: F(`Recurso ${n}`), x: '2.2%', y: `${y}%`, w: 'clamp(64px, 7.4vw, 124px)', rot, speed: [0.3, 0.45, 0.2][i % 3], right })),
      shapesRow: true, // en celular no hay margen: van los seis juntos debajo de las etiquetas
      solution: 'Creé una identidad con energía de cartelera: un logotipo que apila el nombre en forma de edificio y lo atraviesa con un rollo de película, acompañado por un sistema de formas simples (flor, corazón, triángulo, círculo y hojas) en una paleta saturada sobre negro. Ese kit se combina libremente en afiches, vía pública, redes y acreditaciones, para que cada pieza sea distinta pero siempre reconocible.', // provisorio
      tags: ['Branding', 'Identidad visual', 'Diseño de logotipo', 'Sistema gráfico', 'Afiches', 'Vía pública', 'Diseño para redes sociales', 'Acreditaciones'],
    },
    intro: { logo: img('logo-negro.png', 'Plinth Film Fest', '731/927'), image: img('valla.jpg', 'Valla publicitaria', '4/3') },
    branding: {
      // Iconografía: los seis bloques animados y los ojos de las categorías [n, nombre, fondo, texto], que se animan al pasar el mouse
      iconos: {
        ojos: [[1, 'Largometrajes', '#DE5420', P.blanco], [6, 'Premieres', '#DD8D39', P.negro], [3, 'Documentales', '#85B49A', P.negro], [4, 'Cortometrajes', '#547AB4', P.blanco], [2, 'Conferencias', '#0D524A', P.blanco], [5, 'Live', '#EFB728', P.negro]],
      },
    },
    // Logo 1 a 6 con su color de fondo, más negro y blanco: [archivo, fondo del archivo]. Cambia al pasar por la paleta o solo, cada 2 s
    marca: { ms: 2000, logos: [
      [F('Logo 2'), '#DE5420'], [F('Logo 4'), '#DD8D39'], [F('Logo 6'), '#EFB728'], [F('Logo 5'), '#85B49A'], [F('Logo 1'), '#0D524A'], [F('Logo 3'), '#547AB4'],
      [`${W}/logo-blanco.png`, P.negro, true], [`${W}/logo-negro.png`, P.blanco, true],
    ] },
    // Redes (mismos módulos que Pasitos). Las piezas en SVG son propuestas nuevas con el sistema de la marca.
    texts: {
      posts: 'Anuncios de fecha, line up, premieres y categorías: cada pieza combina las formas de otra manera.',
    },
    posts: [
      img('instagram-03.jpg', 'Apertura · agosto 2021', '1/1'), N.entradas, img('instagram-01.jpg', 'Line up 2021', '1/1'), N.alone,
      img('instagram-02.jpg', 'Dancing with the Devil', '1/1'), N.somewhere, N.docs, N.conf,
    ],
    carousels,
    stories,
    redes: { reels }, // carruseles, historias y reels juntos en una grilla, debajo de la cinta de posteos
    // Secciones propias del proyecto (después de Redes, numeradas en orden). Ver blockItem en replica/js/showcase.js.
    // muro: los afiches pegados en una pared, sobre la foto que pasó Ramiro (solo se usan el cielo y el pasto)
    // items: grilla (c columnas de 12 × r filas; cm = columnas en celular, de 2) con fotos, screens/over (pantallas y pendones
    // montados sobre la foto: quad = esquinas en % de la foto), swap (dos fotos que cambian con el mouse) o flip (credencial).
    blocks: [
      {
        title: 'Afiches', text: 'Los afiches pegados en la pared del predio: el line up y uno por cada premiere. Tocá uno para verlo entero.',
        muro: { cielo: `${W}/fotos/muro-cielo.jpg`, pasto: `${W}/fotos/muro-pasto.jpg`, afiches: [A.lineup, PO.alone, PO.dancing, PO.somewhere] },
      },
      {
        title: 'Vía pública', text: 'Pantallas digitales que cambian solas, la proyección del predio y pendones que se mueven con el viento.',
        items: [
          img('valla.jpg', 'Valla digital', '1800/1350', { c: 7, r: 7, screens: [{ ...valla, quad: [12.9, 22, 84.3, 29.4, 87.1, 75.9, 12.3, 75.1] }] }),
          img('refugio.jpg', 'MUPI digital', '1400/1400', { c: 5, r: 7, screens: [{ ...mupi, marco: true, quad: [36.3, 14.4, 81.75, 17.45, 81.45, 83.8, 35.8, 86.4] }] }),
          // Fotos que pasó Ramiro, con las marcas originales borradas. over = butacas por delante del video
          img('fotos/escenario-principal.jpg', 'Pantalla principal · apertura', '1800/945', { c: 7, r: 5, pos: 38, screens: [{ ...leader, luz: true, quad: [30.71, 48.17, 67.67, 48.41, 67.62, 88.73, 30.54, 88.41] }, { ...lateral, quad: [11, 59.68, 28.25, 59.52, 28.25, 76.67, 11, 76.83] }, { ...lateral, quad: [70.08, 60.48, 85.92, 60.63, 85.92, 76.98, 70.08, 76.83] }] }),
          img('fotos/sala-premiere.jpg', 'Pantalla de premieres', '2000/1334', { c: 5, r: 5, pos: 50, screens: [{ ...titleCard, luz: true, quad: [20.95, 21.89, 80.28, 21.85, 80.62, 72.34, 20.65, 72.3] }], over: [{ x: 34.5, y: 65.37, w: 32.8, svg: `<img src="${W}/fotos/sala-butacas.png" alt="" style="display:block;width:100%">` }] }),
          // Las seis telas sobre la foto de los postes (primero las de atrás)
          img('fotos/pendones-cielo.jpg', 'Pendones', '1920/1080', { c: 12, r: 8, screens: [
            [BN.pilaA, [27.62, 15.97, 39.14, 19.17, 38.98, 82.36, 27.62, 80.83]], [BN.pilaB, [55.74, 15.83, 67.19, 19.17, 67.11, 82.36, 55.74, 80.83]], [BN.pilaC, [80.82, 15.69, 91.95, 19.03, 92.03, 82.36, 80.74, 80.69]],
            [BN.amarillo, [8.05, 9.65, 20.12, 12.64, 19.96, 79.58, 7.93, 77.5]], [BN.rojo, [36.25, 9.86, 48.32, 12.78, 48.32, 79.58, 36.05, 77.5]], [BN.azul, [61.21, 9.58, 73.4, 12.64, 73.24, 79.58, 61.13, 77.5]],
          ].map(([svg, quad]) => ({ svg, quad, w: 300, h: 940, tela: true })) }),
        ],
      },
      {
        title: 'Acreditaciones', text: 'La pulsera es la entrada al predio, de tela estampada con las formas. Llega por correo en un sobre, con la tarjeta de bienvenida. Y la credencial de prensa.',
        items: [
          { swap: [img('brazalete-1.jpg', 'Pulsera de bloques'), img('brazalete-2.jpg', 'Pulsera negra')], alt: 'Pulseras', ratio: '1600/1088', c: 8, r: 7 },
          { gafete: [badge.front, badge.back], alt: 'Credencial de prensa', ratio: '3/4', c: 4, r: 7, bg: P.verdeClaro },
          { ...sobre, c: 12, r: 9 },
        ],
      },
    ],
  },
};

