// Alcaraz & Almada Estudio Jurídico — contenido del caso de estudio (página /work/alcaraz-almada, mismo recorrido que Pasitos:
// ver replica/js/showcase.js). Material original: 4 PDF de papelería (anotador, carpeta, sobre y tarjeta personal), pasados a imagen
// con el lector de PDF de Windows. Logo y monograma sacados en alta del PDF de la tarjeta (fondo blanco → transparente; versiones
// en blanco, grafito y arena). Formas en web/formas: "&" en cinta (PNG, Great Vibes) e íconos a línea (balanza, columna, libro).
// Año, ciudad, áreas de práctica y textos: provisorios, corregir a gusto.
const W = '/assets/projects/Almada%20Estudio%20Juridico/web';
const img = (path, alt, ratio, extra = {}) => ({ src: `${W}/${path}`, alt, ratio, ...extra });
const F = (n, c) => `${W}/formas/${n}-${c}${n === 'amp' ? '.png' : '.svg'}`;
const LR = '1294/1400'; // proporción del logo
const MR = '1400/836'; // proporción del monograma
import { P, papeleria, mkCarpeta, mkHoja, mkSobre } from './almada-art.js'; // piezas nuevas en SVG

const C = { azul: P.grafito, celeste: P.arena, naranja: P.taupe, marron: P.grafito, crema: P.marfil };

export const almada = {
  categories: ['branding'], // solo branding y papelería (sin redes)
  sector: 'Estudio jurídico',
  description: [
    'Alcaraz & Almada es un estudio jurídico de dos abogadas y procuradoras que acompaña a personas y familias en temas de familia, trabajo y sucesiones.',
    'Diseñé su identidad y su papelería: un monograma A&A con un "&" en cinta, una paleta sobria de topo, arena y marfil y una papelería institucional donde el "&" se vuelve cinta.',
  ],
  services: ['Identidad visual', 'Papelería institucional'],
  palette: [
    { name: 'Topo', value: P.taupe }, { name: 'Arena', value: P.arena }, { name: 'Marfil', value: P.marfil }, { name: 'Grafito', value: P.grafito },
  ],
  typography: [{ family: 'Serif romana', role: 'Estudio Jurídico · Bold en mayúsculas' }, { family: 'Cursiva caligráfica', role: 'Alcaraz & Almada' }],
  logo: img('monograma.png', 'Monograma A&A', MR, { fit: 'contain' }),
  cover: img('tarjeta-1.jpg', 'Tarjeta personal', '16/9'),
  card: img('carpeta.jpg', 'Carpeta con el logo', '1131/1600'), // portada en Trabajos
  mockups: [img('carpeta.jpg', 'Carpeta', '1131/1600')],

  showcase: {
    year: '', // completar
    handle: 'alcarazalmada.abogadas', // provisorio
    place: 'Argentina', // provisorio
    colors: C,
    font: { family: 'Alm Script', weight: 400 },
    shapeColors: [P.taupe, P.arena, P.grafito, P.marfil],
    hero: {
      logo: `${W}/logo-gris.png`,
      bg: `url(${W}/fondo-marmol.webp) center / cover, #f6f6f4`, // mármol claro

      logoWidth: 'min(34vw, 66svh)', logoWidthMobile: '66vw',
      light: true, // portada clara: la barra de navegación usa el vidrio claro
      entrance: 'soft', // entrada sobria (sin rebote)
      edges: [ // "&" en cinta muy grandes y recortados por los bordes: solo asoma un trazo de cada lado
        { src: F('amp', 'cinta'), x: '-38%', y: '-16%', w: '64vw', rot: 18, mobile: true, xm: '-58%', ym: '-12%', wm: '140vw' },
        { src: F('amp', 'cinta'), x: '74%', y: '-6%', w: '64vw', rot: 196, mobile: true, xm: '42%', ym: '54%', wm: '140vw' },
      ],
      sector: 'Servicios legales · Estudio jurídico',
      about: 'Alcaraz & Almada es un estudio jurídico integrado por dos abogadas y procuradoras. Brindan asesoramiento cercano y con respaldo profesional en derecho de familia, laboral, sucesiones y civil.',
      labels: { duration: 'Servicios' },
      years: '',
      duration: 'Identidad y papelería',
      shapes: [ // sin íconos: dos "&" en cinta enormes, tenues y recortados por los bordes (solo asoman trazos)
        { src: F('amp', 'cinta'), x: '-26%', y: '-8%', w: 'clamp(420px, 44vw, 820px)', rot: 14, speed: 0.2, mobile: true },
        { src: F('amp', 'cinta'), x: '-24%', y: '36%', w: 'clamp(420px, 44vw, 820px)', rot: 200, speed: 0.3, right: true, mobile: true },
      ],
      solution: 'Diseñé una identidad sobria y cálida a la vez: dos "A" que se apoyan como columnas y un "&" caligráfico que las une, como la sociedad entre las dos abogadas. El "&" crece y se vuelve cinta en la papelería; la serif romana aporta formalidad y la cursiva, cercanía. Topo, arena y marfil sobre una textura de mármol completan el sistema.', // provisorio
      tags: ['Branding', 'Identidad visual', 'Monograma', 'Papelería institucional', 'Servicios legales'],
    },
    intro: { logo: img('logo.png', 'Alcaraz & Almada', LR), image: img('carpeta.jpg', 'Carpeta', '1131/1600'), tagline: 'Estudio jurídico' },
    branding: {
      versions: [
        img('logo.png', 'Principal', LR, { bg: P.marfil }),
        img('logo-blanco.png', 'Sobre grafito', LR, { bg: P.grafito }),
        img('logo-blanco.png', 'Sobre topo', LR, { bg: P.taupe }),
        img('logo-grafito.png', 'Sobre arena', LR, { bg: P.arena }),
        img('logo-arena.png', 'Sobre grafito (arena)', LR, { bg: P.grafito }),
      ],
      symbol: img('monograma-blanco.png', 'Monograma', MR, { bg: P.taupe }),
      shapes: [F('amp', 'grafito'), F('balanza', 'grafito'), F('columna', 'grafito'), F('libro', 'grafito')].map((src) => ({ src, alt: 'Recurso de marca', ratio: '1/1' })),
      extra: [
        { turn: [img('tarjeta-1.jpg', 'Tarjeta · frente', '16/9'), img('tarjeta-2.jpg', 'Tarjeta · dorso', '16/9')], alt: 'Tarjeta personal', c: 12, r: 6, bg: P.piedra }, // un lado; al tocarla gira

      ],
    },
    // Sin posteos, carruseles ni historias: el caso muestra solo branding y papelería.
    blocks: [
      {
        title: 'Papelería', text: 'La carpeta para entregar escritos y documentación, la hoja membretada para notas y presupuestos, el sobre para la correspondencia y la tarjeta personal: el "&" en cinta atraviesa cada pieza.',
        items: [
          { ...papeleria, c: 12, r: 9, fit: 'meet', bg: P.piedra },
          { ...mkCarpeta, c: 4, r: 7 },
          { ...mkHoja, c: 4, r: 7 },
          { ...mkSobre, c: 4, r: 7 },
        ],
      },
    ],
  },
};
