// Alcaraz Nutricionista — contenido del caso de estudio (página /work/alcaraz, mismo recorrido que Pasitos: ver replica/js/showcase.js).
// Imágenes optimizadas en assets/projects/Alcaraz Nutricionista/web/ (los originales quedan en la carpeta del proyecto).
// Logo: RECREADO en alta a partir del de la ficha (flor + "Alcaraz" en Abhaya Libre con la "l" que baja hasta "nutricionista");
// reemplazar por el original cuando esté. Flor del isotipo teñida desde 2_PNG.png (flor-*.png).
// Formas (web/formas/*.svg): pétalos redondos, cruz de pétalos y verduras a línea, como en la ficha.
// Año, ciudad, usuario de Instagram y textos: provisorios, corregir a gusto.
const W = '/assets/projects/Alcaraz%20Nutricionista/web';
const img = (path, alt, ratio, extra = {}) => ({ src: `${W}/${path}`, alt, ratio, ...extra });
const F = (n, c) => `${W}/formas/${n}-${c}.svg`;
const LR = '1018/655'; // proporción del logo recreado
import { P, posts as N, carousels, stories as ST, reels, tarjeta, recetario, bolsa } from './alcaraz-art.js'; // piezas nuevas en SVG

// Colores por función en la página (mismas claves que Pasitos: azul = principal, celeste = acento claro, naranja = etiquetas,
// marron = texto, crema = fondo claro de las cards).
const C = { azul: P.oliva, celeste: P.rosa, naranja: P.rosa, marron: P.oscuro, crema: P.crema };
const H = (n, alt) => img(`historia-${n}.jpg`, alt, '9/16');

export const alcaraz = {
  categories: ['branding', 'social-media'],
  sector: 'Nutricionista',
  description: [
    'Sol Alcaraz es licenciada en Nutrición y acompaña a sus pacientes a comer mejor sin dietas extremas: consultas presenciales y online, planes a medida y educación alimentaria.',
    'Diseñé su marca y su comunicación: un isotipo floral que también es un plato, una paleta rosa, oliva y crema, papelería para el consultorio y piezas para Instagram.',
  ],
  services: ['Identidad visual', 'Social Media', 'Papelería'],
  palette: [
    { name: 'Rosa', value: P.rosa }, { name: 'Oliva', value: P.oliva }, { name: 'Crema', value: P.crema }, { name: 'Arena', value: P.arena },
  ],
  typography: [{ family: 'Abhaya Libre', role: 'Logotipo · ExtraBold' }, { family: 'Lora', role: 'Títulos · Bold e Italic' }, { family: 'Poppins', role: 'Textos · Regular y SemiBold' }],
  // Tarjeta del proyecto (Home / Trabajos)
  logo: img('flor-rosa.png', 'Isotipo Alcaraz', '1/1', { fit: 'contain' }),
  cover: img('iso-oliva.jpg', 'Isotipo sobre oliva', '1/1'),
  card: img('plato-mockup.jpg', 'Plato con el isotipo', '4/3'), // portada en Trabajos
  mockups: [img('ficha-mockup.jpg', 'Historia clínica en portapapeles', '4/3')],

  showcase: {
    year: '', // completar
    handle: 'nutri.alcaraz', // provisorio
    place: 'Corrientes', // provisorio
    colors: C,
    font: { family: 'Alc Lora', weight: 700 }, // tipografía de la card "Probá la tipografía"
    shapeColors: [P.rosa, P.oliva, P.arena, P.crema],
    // Hero: primera vista rosa con el logo blanco y las formas de la marca asomando por los bordes.
    hero: {
      logo: `${W}/logo-blanco.png`,
      bg: P.rosa,
      logoWidth: 'min(46vw, 80svh)', logoWidthMobile: '74vw',
      edges: [
        { src: F('petalos', 'crema'), x: '-8%', y: '-18%', w: '28vw', rot: 0, mobile: true, xm: '-24%', ym: '-6%', wm: '58vw' },
        { src: `${W}/flor-oliva.png`, x: '84%', y: '4%', w: '14vw', rot: 12, mobile: true, xm: '72%', ym: '5%', wm: '32vw' },
        { src: F('palta', 'blanco'), x: '6%', y: '58%', w: '9vw', rot: -12 },
        { src: F('cruz', 'oliva'), x: '-6%', y: '72%', w: '22vw', rot: 0, mobile: true, xm: '-18%', ym: '80%', wm: '48vw' },
        { src: F('petalos', 'blanco'), x: '82%', y: '64%', w: '22vw', rot: 0, mobile: true, xm: '62%', ym: '82%', wm: '48vw' },
        { src: F('morron', 'oliva'), x: '66%', y: '76%', w: '9vw', rot: 10 },
      ],
      sector: 'Salud y bienestar · Nutricionista',
      about: 'Sol Alcaraz es licenciada en Nutrición. Propone una alimentación consciente y posible, sin dietas extremas ni culpa: consultas presenciales y online, planes a medida y educación alimentaria para todas las edades.',
      labels: { duration: 'Servicios' },
      years: '',
      duration: 'Diseño de marca, papelería y redes',
      shapes: [
        { src: F('petalos', 'rosa'), x: '-3%', y: '2%', w: 'clamp(96px, 13vw, 210px)', rot: 0, speed: 0.5, mobile: true },
        { src: F('berenjena', 'oliva'), x: '-1%', y: '62%', w: 'clamp(70px, 8vw, 130px)', rot: -10, speed: 0.25 },
        { src: `${W}/flor-oliva.png`, x: '-1.5%', y: '8%', w: 'clamp(90px, 11vw, 190px)', rot: 0, speed: 0.35, right: true, mobile: true },
        { src: F('cruz', 'rosa'), x: '1%', y: '44%', w: 'clamp(90px, 12vw, 200px)', rot: 0, speed: 0.6, right: true },
        { src: F('palta', 'oliva'), x: '-1%', y: '78%', w: 'clamp(70px, 8vw, 130px)', rot: 12, speed: 0.3, right: true, mobile: true },
      ],
      solution: 'Diseñé una marca cálida y cercana: una flor de seis pétalos que, vista desde arriba, también es un plato compartido, junto a un logotipo serif con una "l" que baja para sostener "nutricionista". La paleta rosa, oliva y crema, las flores de pétalos redondos y las verduras dibujadas a línea se llevan a la historia clínica, el sello, el plato y las redes.', // provisorio
      tags: ['Branding', 'Identidad visual', 'Diseño de logotipo', 'Papelería', 'Diseño para redes sociales', 'Salud'],
    },
    intro: { logo: img('logo-oliva.png', 'Alcaraz', LR), image: img('iso-rosa.jpg', 'Isotipo sobre rosa', '1/1'), tagline: 'Comer bien es simple' },
    branding: {
      versions: [
        img('logo-oliva.png', 'Principal', LR, { bg: P.crema }),
        img('logo-blanco.png', 'Sobre rosa', LR, { bg: P.rosa }),
        img('logo-crema.png', 'Sobre oliva', LR, { bg: P.oliva }),
        img('logo-rosa.png', 'Sobre blanco', LR, { bg: P.blanco }),
        img('logo-oliva.png', 'Sobre arena', LR, { bg: P.arena }),
      ],
      symbol: img('flor-blanco.png', 'Isotipo', '1/1', { bg: P.rosa }),
      shapes: [F('petalos', 'oliva'), F('cruz', 'oliva'), F('palta', 'oliva'), F('morron', 'oliva'), F('berenjena', 'oliva')].map((src) => ({ src, alt: 'Recurso de marca', ratio: '1/1' })),
      // Fila extra del bento: el isotipo en sus tres versiones originales
      extra: [
        img('iso-rosa.jpg', 'Isotipo sobre rosa', '1/1', { c: 4, r: 6 }),
        img('iso-oliva.jpg', 'Isotipo sobre oliva', '1/1', { c: 4, r: 6 }),
        img('iso-crema.jpg', 'Isotipo sobre crema', '1/1', { c: 4, r: 6 }),
      ],
    },
    texts: {
      posts: 'Recetas, mitos, tips y frases: la flor, los pétalos y las verduras a línea arman cada pieza.',
      carousels: 'Mitos sobre la nutrición y el método del plato, explicados paso a paso. Deslizá como en Instagram o elegí otro carrusel.',
      stories: 'Presentación, servicios, beneficios, mitos y contactos, más encuesta, receta y turnos. Tocá los costados para avanzar; mantené apretado para pausar.',
    },
    posts: [
      img('post-hola.jpg', '¡Hola! Soy Sol Alcaraz', '4/5'), N.simple, N.avena, N.mito,
      N.plato, N.frase, N.agua, N.consulta, N.colaciones,
    ],
    carousels,
    stories: [
      H('hola', '¡Hola!'), H('servicios', 'Nuestros servicios'), H('beneficios', 'Beneficios de una buena alimentación'),
      ST[0], H('mitos', 'Mitos y realidades'), ST[1], ST[2], H('contactos', 'Contactos'),
    ],
    blocks: [
      {
        title: 'Consultorio', text: 'La historia clínica nutricional, el sello y el plato: la marca acompaña cada consulta.',
        items: [
          img('ficha-mockup.jpg', 'Historia clínica en portapapeles', '4/3', { c: 8, r: 8 }),
          img('ficha.jpg', 'Historia clínica nutricional', '597/843', { c: 4, r: 8, fit: 'meet', bg: P.crema }),
          img('sello.jpg', 'Sello', '25/18', { c: 6, r: 6 }),
          img('plato-mockup.jpg', 'Plato', '4/3', { c: 6, r: 6 }),
        ],
      },
      {
        title: 'Aplicaciones', text: 'Tarjeta personal, recetario para los planes, el reel de presentación y la bolsa de tela.',
        items: [
          { ...tarjeta.front, c: 6, r: 5, fit: 'meet', bg: P.rosa },
          { ...tarjeta.back, c: 6, r: 5, fit: 'meet', bg: P.crema },
          { ...recetario, c: 4, r: 9, fit: 'meet', bg: '#F3EFE6' },
          ...reels.map((r) => ({ ...r, reel: true, c: 4, r: 9, cm: 2 })),
          { ...bolsa, c: 4, r: 9, fit: 'meet', bg: P.crema },
        ],
      },
    ],
  },
};
