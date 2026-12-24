// Griffe — contenido del caso de estudio (página /work/griffe, mismo recorrido que Pasitos: ver replica/js/showcase.js).
// Imágenes optimizadas en assets/projects/Griffe/web/ (los originales quedan en assets/projects/Griffe/).
// Logos recortados con fondo transparente desde "Logo 3.png" (blanco, negro, flúor, petróleo).
// Formas de la marca en SVG (web/formas/): rayos (estallido), sello, óvalo, chevron y flechas > <, en cada color.
// Textos de descripción y solución: provisorios, corregir a gusto.
const W = '/assets/projects/Griffe/web';
const img = (path, alt, ratio, extra = {}) => ({ src: `${W}/${path}`, alt, ratio, ...extra });
const F = (n, c) => `${W}/formas/${n}-${c}.svg`;
const LR = '836/327'; // proporción del logo recortado
import { P, posts as N, carousels, stories, reels, camisetas, camisetaFlip, hangtag, etiquetaCuello, bolsa, stickers } from './griffe-art.js'; // piezas nuevas en SVG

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
    handle: 'griffe.ar',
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
      // Fila extra del bento: el logo en sus aplicaciones (estallido, bordado y remera)
      extra: [
        img('logo-rayos.jpg', 'Logo sobre el estallido', '1/1', { c: 4, r: 6 }),
        img('post-bordado.jpg', 'Versión bordada', '4/5', { c: 4, r: 6 }),
        img('post-remera.jpg', 'Sobre remera negra', '4/5', { c: 4, r: 6 }),
      ],
    },
    // Redes (mismos módulos que Pasitos). Los posteos originales se mezclan con propuestas nuevas en SVG con el sistema de la marca.
    texts: {
      posts: 'Lanzamientos, frases, producto y comunidad: el estallido, el sello y la serif itálica arman cada pieza.',
      carousels: 'Proceso de trabajo, guía de telas y personalización del kit. Deslizá como en Instagram o elegí otro carrusel.',
      stories: 'Cuenta regresiva, encuesta, taller, producto, preguntas y cierre. Tocá los costados para avanzar; mantené apretado para pausar.',
    },
    posts: [
      img('post-somos.jpg', 'Somos Griffe', '4/5'), N.temporada, img('post-historia.jpg', 'Crea tu historia', '4/5'), N.equipo,
      img('post-remera.jpg', 'Logo sobre remera', '4/5'), N.camiseta, N.hecho, img('post-logo.jpg', 'Logo', '4/5'),
      N.boceto, N.running, img('post-bordado.jpg', 'Logo bordado', '4/5'), N.tecnicas, N.frase,
    ],
    carousels,
    stories,
    // Secciones propias del proyecto (después de Historias). Ver blockItem en replica/js/showcase.js.
    blocks: [
      {
        title: 'Reels', text: 'Piezas en movimiento: el estallido arma la marca, la camiseta se personaliza y el manifiesto en tres palabras.',
        items: reels.map((r) => ({ ...r, reel: true, c: 4, r: 9, cm: 2 })),
      },
      {
        title: 'Prendas', text: 'La camiseta de la línea Training en los cuatro colores de la marca, y el frente y la espalda personalizados.',
        items: [
          { variants: camisetas, alt: 'Camiseta', ratio: '6/5', c: 8, r: 8, hint: 'Elegí el color · mové el mouse' },
          { flip: [camisetaFlip.front, camisetaFlip.back], alt: 'Camiseta frente y espalda', ratio: '7/10', c: 4, r: 8, bg: P.negro, strap: 'width:3px;background-color:#11190C' },
          img('fotos/corredor-ruta.jpg', 'Running', '1600/735', { c: 12, r: 5 }),
        ],
      },
      {
        title: 'Etiquetas y packaging', text: 'La marca también en los detalles: etiqueta colgante, etiqueta de cuello, bolsa de envío y stickers.',
        items: [
          { flip: [hangtag.front, hangtag.back], alt: 'Etiqueta colgante', ratio: '7/10', c: 4, r: 8, bg: '#F1F1EF', strap: 'width:3px;background-color:#11190C' },
          { ...bolsa, c: 8, r: 8, fit: 'meet', bg: '#F1F1EF' },
          { ...etiquetaCuello, c: 6, r: 5, fit: 'meet', bg: '#11190C' },
          { ...stickers, c: 6, r: 5, fit: 'meet', bg: '#084D6E' },
        ],
      },
    ],
  },
};
