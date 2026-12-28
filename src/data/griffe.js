// Griffe — contenido del caso de estudio (página /work/griffe, mismo recorrido que Pasitos: ver replica/js/showcase.js).
// Imágenes optimizadas en assets/projects/Griffe/web/ (los originales quedan en assets/projects/Griffe/).
// Logos recortados con fondo transparente desde "Logo 3.png" (blanco, negro, flúor, petróleo).
// Formas de la marca en SVG (web/formas/): rayos (estallido), sello, óvalo, chevron y flechas > <, en cada color.
// Textos de descripción y solución: provisorios, corregir a gusto.
const W = '/assets/projects/Griffe/web';
const img = (path, alt, ratio, extra = {}) => ({ src: `${W}/${path}`, alt, ratio, ...extra });
const F = (n, c) => `${W}/formas/${n}-${c}.svg`;
const LR = '836/327'; // proporción del logo recortado
import { P, posts as N, carousels, hangtag, vivas, cuenta } from './griffe-art.js'; // piezas nuevas en SVG
const telas = carousels.find((c) => c.title === 'Telas para cada deporte').slides;

// Colores por función en la página (mismas claves que Pasitos: azul = principal, celeste = acento claro, naranja = etiquetas,
// marron = texto, crema = fondo claro de las cards).
const C = { azul: P.petroleo, celeste: P.fluor, naranja: P.petroleo, marron: P.negro, crema: '#F1F1EF' };

export const griffe = {
  sector: 'Indumentaria deportiva',
  year: '2025',
  description: [
    'Griffe crea líneas de indumentaria deportiva para clubes, equipos, empresas e instituciones de Buenos Aires: camisetas, shorts, buzos y camperas con identidad propia.',
    'Diseñé su marca y su comunicación en redes: un logotipo con la energía de una camiseta de los 90, un estallido de rayos como recurso, una paleta flúor y petróleo, y piezas para Instagram.',
  ],
  services: ['Diseño de marca', 'Social Media'],
  palette: [
    { name: 'Negro', value: P.negro }, { name: 'Petróleo', value: P.petroleo }, { name: 'Flúor', value: P.fluor }, { name: 'Blanco', value: P.blanco },
  ],
  typography: [{ family: 'PP Agrandir', role: 'Marcaria · Wide Black Italic y Narrow' }, { family: 'Inter', role: 'Institucional · Bold' }],
  // Tarjeta del proyecto (Home / Trabajos) y tiras de imágenes.
  logo: img('logo-negro.png', 'Logo Griffe', LR, { fit: 'contain' }),
  cover: img('logo-rayos.jpg', 'Griffe sobre el estallido', '1/1'),
  card: img('logo-rayos.jpg', 'Griffe sobre el estallido', '1/1'), // portada en Trabajos
  mockups: [img('post-remera.jpg', 'Logo sobre remera negra', '4/5')],
  social: [img('post-somos.jpg', 'Somos Griffe', '4/5'), img('post-historia.jpg', 'Crea tu historia', '4/5'), img('post-logo.jpg', 'Logo', '4/5')],
  applications: [img('post-bordado.jpg', 'Logo bordado', '4/5')],

  showcase: {
    year: '2025',
    handle: 'griffe_ind',
    place: 'Buenos Aires',
    colors: C,
    font: { family: 'Archivo', weight: 900 }, // tipografía de la card "Probá la tipografía" (en lugar de PP Agrandir)
    // Colores con los que se pintan las formas al tocarlas
    shapeColors: [P.fluor, P.petroleo, P.negro, P.blanco],
    // Hero: primera vista petróleo con el logo flúor y los recursos de la marca asomando por los bordes.
    hero: {
      logo: `${W}/logo-fluor.png`,
      bg: P.petroleo,
      logoWidth: 'min(66vw, 96svh)', logoWidthMobile: '78vw',
      // Formas en los bordes del panel: x/y = esquina superior izquierda (en % del panel), w = ancho, rot = giro.
      edges: [
        { src: F('rayos', 'fluor'), x: '-9%', y: '-22%', w: '30vw', rot: 0, mobile: true, xm: '-26%', ym: '-8%', wm: '62vw' },
        { src: F('sello', 'blanco'), x: '84%', y: '6%', w: '15vw', rot: 0, mobile: true, xm: '72%', ym: '6%', wm: '34vw' },
        { src: F('flechas', 'fluor'), x: '5%', y: '60%', w: '10vw', rot: 0 },
        { src: F('ovalo', 'negro'), x: '-6%', y: '72%', w: '24vw', rot: 0, mobile: true, xm: '-18%', ym: '80%', wm: '50vw' },
        { src: F('rayos', 'negro'), x: '82%', y: '66%', w: '24vw', rot: 12, mobile: true, xm: '62%', ym: '82%', wm: '50vw' },
        { src: F('chevron', 'blanco'), x: '62%', y: '78%', w: '16vw', rot: -6 },
      ],
      sector: 'Indumentaria deportiva · Clubes, equipos y empresas',
      about: 'Griffe diseña y confecciona líneas de indumentaria deportiva para clubes, equipos, empresas e instituciones que buscan calidad, coherencia y propósito en cada prenda. Desde Buenos Aires, convierte cada proyecto en identidad textil: camisetas, shorts, buzos y camperas con personalidad propia.',
      labels: { duration: 'Año' },
      years: '2025',
      duration: 'Diseño de marca y redes · Buenos Aires',
      // Formas a los costados de la ficha (igual que en Pasitos)
      shapes: [
        { src: F('rayos', 'fluor'), x: '-3%', y: '2%', w: 'clamp(96px, 13vw, 210px)', rot: -10, speed: 0.5, mobile: true },
        { src: F('flechas', 'petroleo'), x: '-1%', y: '62%', w: 'clamp(76px, 9vw, 150px)', rot: 0, speed: 0.25 },
        { src: F('sello', 'petroleo'), x: '-1.5%', y: '8%', w: 'clamp(90px, 11vw, 190px)', rot: 0, speed: 0.35, right: true, mobile: true },
        { src: F('ovalo', 'fluor'), x: '1%', y: '44%', w: 'clamp(90px, 12vw, 200px)', rot: 10, speed: 0.6, right: true },
        { src: F('chevron', 'negro'), x: '-1%', y: '78%', w: 'clamp(100px, 13vw, 220px)', rot: -8, speed: 0.3, right: true, mobile: true },
      ],
      solution: 'Diseñé una marca con actitud de camiseta de los 90: el nombre en una tipografía expandida e itálica, con un chevron que marca la velocidad, sobre un estallido de rayos flúor y petróleo. El sistema suma un sello ondulado, el óvalo, las flechas > < y una serif itálica para las frases, y funciona igual estampado, bordado o en las redes.', // provisorio
      tags: ['Branding', 'Identidad visual', 'Diseño de logotipo', 'Sistema gráfico', 'Diseño para redes sociales', 'Indumentaria', 'Bordado'],
    },
    intro: { logo: img('logo-negro.png', 'Griffe', LR), image: img('post-remera.jpg', 'Logo sobre remera negra', '4/5'), tagline: 'Identidad textil' },
    branding: {
      versions: [
        img('logo-negro.png', 'Principal', LR, { bg: P.blanco }),
        img('logo-fluor.png', 'Sobre petróleo', LR, { bg: P.petroleo }),
        img('logo-negro.png', 'Sobre flúor', LR, { bg: P.fluor }),
        img('logo-fluor.png', 'Sobre negro', LR, { bg: P.negro }),
        img('logo-blanco.png', 'Sobre petróleo (blanco)', LR, { bg: P.petroleo }),
      ],
      symbol: img('logo-blanco.png', 'Logo', LR, { bg: P.petroleo }),
      shapes: ['rayos', 'sello', 'ovalo', 'flechas', 'chevron'].map((s) => ({ src: F(s, 'negro'), alt: 'Recurso de marca', ratio: '1/1' })),
    },
    // Experiencia: una escena con scroll (replica/js/griffe-scene.js) donde el logo se dibuja, se borda, se estampa y termina en
    // la etiqueta; después, un mural de cuadros vivos con las piezas que eligió Ramiro (28/12/2026).
    // Lo que quedó afuera (historias, reels, prendas, bolsa, etc.) sigue en griffe-art.js hasta la limpieza final.
    scene: hangtag,
    // Planteo de marca: logo sobre el estallido, pintado con el color de la paleta que está abierto al lado (mismo orden que palette).
    marca: { logo: `${W}/logo-blanco.png`, combos: [ // [fondo, rayos, logo]
      [P.negro, P.petroleo, P.fluor], [P.petroleo, P.fluor, P.negro], [P.fluor, P.negro, P.fluor], [P.blanco, P.petroleo, P.blanco],
    ] },
    // Orden pensado para que no se toquen (al lado ni arriba/abajo) dos piezas del mismo tipo: foto petróleo, fondo flúor, serif sobre gris, logo solo.
    mural: [
      ['marca', 'paleta'],
      [vivas.temporada, vivas.historia, cuenta.comodo],
      [{ frames: ['post-remera', 'post-bordado'].map((n) => img(`${n}.jpg`, 'Logo', '4/5')), alt: 'El logo estampado y bordado', ratio: '4/5', ms: 1800 }, cuenta.moverte],
      [vivas.checklist, img('post-somos.jpg', 'Somos Griffe', '4/5'), { frames: telas, alt: 'Telas para cada deporte', ratio: '4/5', ms: 1600 }],
      [N.boceto, cuenta.atleta, { flip: [hangtag.front, hangtag.back], fr: 0.8, bg: P.negro, strap: true }, N.running],
    ],
  },
};
