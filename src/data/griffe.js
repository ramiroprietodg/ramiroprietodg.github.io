// Griffe — contenido del caso de estudio (página /work/griffe, mismo recorrido que Pasitos: ver replica/js/showcase.js).
// Imágenes optimizadas en assets/projects/Griffe/web/ (los originales quedan en assets/projects/Griffe/).
// Logos recortados con fondo transparente desde "Logo 3.png" (blanco, negro, flúor, petróleo).
// Recursos de Ramiro en SVG (web/formas/, desde Recurso 25 a 32.png): trama, flor, triangulos, aspa y petalos con relleno; flor-linea, aspa-linea y triangulos-linea; en cada color.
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
      // Cuatro recursos grandes, uno por esquina y a la misma distancia del borde; en diagonal: relleno (tono sobre tono) y línea, todo en tono petróleo para no competir con el logo.
      edges: [
        ['petalos-tono', 0, 0], ['flor-linea-tono', 1, 0], ['triangulos-linea-tono', 0, 1], ['aspa-tono', 1, 1],
      ].map(([n, r, b]) => ({ src: `${W}/formas/${n}.svg`, w: '34vw', x: r ? 'calc(100% - 23.5vw)' : '-10.5vw', y: b ? 'calc(100% - 23.5vw)' : '-10.5vw', rot: 0,
        mobile: true, wm: '72vw', xm: r ? 'calc(100% - 50vw)' : '-22vw', ym: b ? 'calc(100% - 50vw)' : '-22vw' })),
      sector: 'Indumentaria deportiva · Clubes, equipos y empresas',
      about: 'Griffe diseña y confecciona líneas de indumentaria deportiva para clubes, equipos, empresas e instituciones que buscan calidad, coherencia y propósito en cada prenda. Desde Buenos Aires, convierte cada proyecto en identidad textil: camisetas, shorts, buzos y camperas con personalidad propia.',
      labels: { duration: 'Año' },
      years: '2025',
      duration: 'Diseño de marca y redes · Buenos Aires',
      // Recursos en los blancos de la ficha: tres en los márgenes (izquierda arriba, derecha arriba y abajo) y dos grandes debajo del año.
      icons: {
        side: [{ src: F('petalos', 'fluor'), y: '9%' }, { src: F('flor', 'petroleo'), y: '20%', right: true }, { src: F('trama', 'negro'), y: '66%', right: true }],
        row: [{ src: F('aspa-linea', 'petroleo') }, { src: F('triangulos-linea', 'petroleo') }],
      },
      solution: 'Diseñé una marca con actitud de camiseta de los 90: el nombre en una tipografía expandida e itálica, con un chevron que marca la velocidad, sobre un estallido de rayos flúor y petróleo. El sistema suma recursos geométricos, con relleno y a línea, y una serif itálica para las frases, y funciona igual estampado, bordado o en las redes.', // provisorio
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
      shapes: ['trama', 'flor', 'triangulos', 'aspa', 'petalos'].map((s) => ({ src: F(s, 'negro'), alt: 'Recurso de marca', ratio: '1/1' })),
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
      [img('post-remera.jpg', 'Logo estampado en una remera', '4/5'), cuenta.moverte],
      [vivas.checklist, img('post-somos.jpg', 'Somos Griffe', '4/5'), { frames: telas, alt: 'Telas para cada deporte', ratio: '4/5', ms: 1600 }],
      { big: { flip: [hangtag.front, hangtag.back], fr: 0.8, bg: P.negro, strap: true }, grid: [N.boceto, cuenta.atleta, N.running, img('post-bordado.jpg', 'Logo bordado', '4/5')] },
    ],
  },
};
