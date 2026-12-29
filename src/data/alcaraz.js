// Alcaraz Nutricionista — contenido del caso de estudio (página /work/alcaraz, mismo recorrido que Pasitos: ver replica/js/showcase.js).
// Imágenes optimizadas en assets/projects/Alcaraz Nutricionista/web/ (los originales quedan en la carpeta del proyecto).
// Logo (con y sin bajada), isotipo y recursos: originales de Ramiro pasados a vector, en varios colores: web/logo-*.svg,
// web/logo-nutricionista-*.svg, web/iso-*.svg y web/formas/<flor|flor-linea|cruz|cruz-linea|palta|morron|berenjena>-<color>.svg.
// Año, ciudad, usuario de Instagram y textos: provisorios, corregir a gusto.
const W = '/assets/projects/Alcaraz%20Nutricionista/web';
const img = (path, alt, ratio, extra = {}) => ({ src: `${W}/${path}`, alt, ratio, ...extra });
const F = (n, c) => `${W}/formas/${n}-${c}.svg`;
const LR = '796/402'; // proporción del logo
import { P, posts as N, animadas, tarjeta } from './alcaraz-art.js'; // piezas nuevas en SVG

// Colores por función en la página (mismas claves que Pasitos: azul = principal, celeste = acento claro, naranja = etiquetas,
// marron = texto, crema = fondo claro de las cards).
const C = { azul: P.oliva, celeste: P.rosa, naranja: P.rosa, marron: P.oscuro, crema: P.crema };
const H = (n, alt) => img(`historia-${n}.jpg`, alt, '9/16');

// Combinaciones de color (pedido de Ramiro, valen para todas las piezas): crema con arena, oliva con crema, terracota con rosa, crema
// con oliva y rosa con crema. Nunca rosa con negro o gris.
// Mosaico de recursos. Cada cuadro: [fondo, recurso, recurso chico encima]
const MOSAICO = [
  [P.oliva, F('flor', 'crema'), F('morron', 'oliva')], [P.rosa, F('palta', 'crema')], [P.crema, F('cruz', 'arena')],
  [P.crema, F('berenjena', 'oliva')], [P.terracota, F('morron', 'rosa')], [P.oliva, F('cruz-linea', 'crema')],
  [P.rosa, F('flor', 'crema'), F('berenjena', 'rosa')], [P.arena, F('palta', 'crema')], [P.terracota, F('flor-linea', 'rosa')],
];

export const alcaraz = {
  categories: ['branding', 'social-media'],
  sector: 'Nutricionista',
  description: [
    'Sol Alcaraz es licenciada en Nutrición y acompaña a sus pacientes a comer mejor sin dietas extremas: consultas presenciales y online, planes a medida y educación alimentaria.',
    'Diseñé su marca y su comunicación: un isotipo que repite la "s" de Sol hasta formar un sol, una paleta cálida, papelería para el consultorio y piezas para Instagram.',
  ],
  services: ['Identidad visual', 'Social Media', 'Papelería'],
  palette: [
    { name: 'Terracota', value: P.terracota }, { name: 'Rosa', value: P.rosa }, { name: 'Oliva', value: P.oliva }, { name: 'Crema', value: P.crema }, { name: 'Arena', value: P.arena }, { name: 'Gris', value: P.gris },
  ],
  // Tipografías de la marca. css: cómo se muestra cada una; sample: texto de ejemplo; size: titulo | destacado | texto
  typography: [
    { family: 'Playfair Display', role: 'Títulos', size: 'titulo', css: "font-family:'Playfair Display',Georgia,serif;font-weight:900", sample: 'Comer bien' },
    { family: 'Playfair Display Italic', role: 'Para destacar palabras', size: 'destacado', css: "font-family:'Playfair Display',Georgia,serif;font-style:italic;font-weight:600", sample: 'es simple.' },
    { family: 'Lora Regular', role: 'Textos extensos', size: 'texto', css: "font-family:'Alc Lora',Lora,Georgia,serif;font-weight:400", sample: 'Una alimentación consciente y posible, sin dietas extremas ni culpa: consultas presenciales y online, planes a medida y educación alimentaria.' },
  ],
  // Tarjeta del proyecto (Home / Trabajos)
  logo: img('iso-rosa.svg', 'Isotipo Alcaraz', '1/1', { fit: 'contain' }),
  cover: img('iso-oliva.jpg', 'Isotipo sobre oliva', '1/1'),
  card: img('plato-mockup.jpg', 'Plato con el isotipo', '4/3'), // portada en Trabajos
  mockups: [img('ficha-mockup.jpg', 'Historia clínica en portapapeles', '4/3')],

  showcase: {
    year: '', // completar
    handle: 'nutri.alcaraz', // provisorio
    place: 'Corrientes', // provisorio
    colors: C,
    font: { family: 'Playfair Display', weight: 900 },
    shapeColors: [P.rosa, P.oliva, P.arena, P.crema],
    // Hero: primera vista rosa con el logo blanco y las formas de la marca asomando por los bordes.
    hero: {
      logo: `${W}/logo.png`,
      bg: P.rosa,
      logoWidth: 'min(46vw, 80svh)', logoWidthMobile: '74vw',
      // Cuatro recursos grandes en tono, uno por esquina
      edges: [
        ['flor', 0, 0], ['cruz-linea', 1, 0], ['palta', 0, 1], ['flor-linea', 1, 1],
      ].map(([n, r, b]) => ({ src: F(n, 'tono'), w: '34vw', x: r ? 'calc(100% - 23.5vw)' : '-10.5vw', y: b ? 'calc(100% - 23.5vw)' : '-10.5vw', rot: 0,
        mobile: true, wm: '72vw', xm: r ? 'calc(100% - 50vw)' : '-22vw', ym: b ? 'calc(100% - 50vw)' : '-22vw' })),
      sector: 'Salud y bienestar · Nutricionista',
      about: 'Sol Alcaraz es licenciada en Nutrición. Propone una alimentación consciente y posible, sin dietas extremas ni culpa: consultas presenciales y online, planes a medida y educación alimentaria para todas las edades.',
      labels: { duration: 'Servicios' },
      years: '',
      duration: 'Diseño de marca, papelería y redes',
      // Recursos en los blancos de la ficha: tres en los márgenes y dos grandes debajo de los servicios.
      icons: {
        side: [{ src: F('flor', 'rosa'), y: '9%' }, { src: F('cruz', 'rosa'), y: '20%', right: true }, { src: F('flor-linea', 'oliva'), y: '66%', right: true }],
        row: [{ src: F('morron', 'oliva') }, { src: F('palta', 'rosa') }],
      },
      solution: 'Diseñé una marca cálida y cercana: el isotipo repite la "s" itálica de la tipografía, la inicial de Sol, hasta formar un sol que también parece una flor. La paleta rosa, oliva y crema, las flores de pétalos redondos y las verduras dibujadas a mano se llevan a la historia clínica, el sello, el plato y las redes.', // provisorio
      tags: ['Branding', 'Identidad visual', 'Diseño de logotipo', 'Papelería', 'Diseño para redes sociales', 'Salud'],
    },
    intro: { logo: img('logo.png', 'Alcaraz', LR), image: img('iso-rosa.jpg', 'Isotipo sobre rosa', '1/1'), tagline: 'Comer bien es simple' },
    branding: {
      versions: [
        img('logo.png', 'Principal', LR, { bg: P.rosa }),
      ],
      symbol: img('iso-blanco.svg', 'Isotipo', '1/1', { bg: P.rosa, mask: '1 / 1' }),
    },
    // Mural: lo que se hizo de verdad (ficha, plato, sello, post, historias) y pocas piezas propuestas (tarjeta, tres posteos y dos
    // historias animadas). Sin escena: Ramiro la hizo quitar. Lo que quedó afuera sigue en alcaraz-art.js hasta la limpieza final.
    // Logo sobre la flor, pintado con el color de la paleta que está abierto al lado (mismo orden que palette): [fondo, flor, logo]
    marca: { logo: `${W}/logo.png`, ratio: '796 / 402', shape: F('flor', 'blanco'), combos: [
      [P.terracota, P.rosa, P.crema], [P.rosa, P.terracota, P.crema], [P.oliva, '#74722F', P.crema],
      [P.crema, '#F5F2E1', P.oliva], [P.arena, '#C8BFA7', P.crema], [P.gris, '#5A5850', P.crema],
    ] },
    mural: [
      ['marca', 'paleta'],
      ['tipografia', { mosaic: MOSAICO, alt: 'Recursos de la marca', fr: 1 }],
      { big: img('ficha-portapapeles.webp', 'Historia clínica nutricional', '4/5', { fit: 'meet', bg: P.arena, fr: 0.8 }), grid: [img('post-hola.jpg', '¡Hola! Soy Sol Alcaraz', '4/5'), N.simple, N.mito, N.receta] },
      [H('hola', '¡Hola!'), animadas[0], H('servicios', 'Nuestros servicios'), animadas[1], H('beneficios', 'Beneficios de una buena alimentación')],
      [img('sello-escena.jpg', 'Sello', '1/1', { pos: '58% 50%' }), img('plato-mockup.jpg', 'Plato nutricional', '1/1'), { turn: [tarjeta.front, tarjeta.back], hover: true, alt: 'Tarjeta personal', fr: 1, bg: P.terracota }],
    ],
  },
};
