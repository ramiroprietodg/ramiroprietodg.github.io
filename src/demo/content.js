// CONTENIDO DE DEMO (textos y recursos INVENTADOS). Solo completa campos VACÍOS de src/data/*:
// todo lo que cargues en los datos reales tiene prioridad. Desactivar: site.prototype.demoContent = false.
import { site } from '../data/site.js';
import { about } from '../data/about.js';
import { categories } from '../data/categories.js';
import { projects } from '../data/projects.js';
import { isEmpty } from '../core/dom.js';
import * as A from './art.js';

const B = A.BRANDS;
const X = A.EXTRA;
const I = (svg, alt, extra = {}) => ({ svg, alt, ...extra });
const fill = (target, src) => Object.entries(src).forEach(([k, v]) => { if (isEmpty(target[k])) target[k] = v; });
const sans = (w) => `font-family:Archivo,sans-serif;font-weight:${w}`;
const serif = 'font-family:Instrument Serif,serif;font-style:italic';
const variants = (b, n = 4) => [
  I(A.logo(b, 'primary', 'h', 1200, 600), 'Versión horizontal'),
  I(A.logo(b, 'inverse', 'stack'), 'Versión negativa'),
  I(A.logo(b, 'accent', 'symbol'), 'Isotipo'),
  I(A.logo(b, 'mono', 'stack'), 'Versión monocromática'),
  I(A.logo(b, 'alt', 'word'), 'Logotipo tipográfico'),
].slice(0, n);
const base = (b) => ({ year: b.year, cover: I(A.cover(b), `Portada ${b.word}`), logo: I(A.logo(b, 'primary', 'stack', 800, 800), `Logotipo ${b.word}`) });

const PROJECTS = {
  pasitos: {
    ...base(B.pasitos),
    services: ['Identidad visual', 'Sistema gráfico', 'Señalética', 'Social Media'],
    description: [
      'Pasitos es un centro fonoaudiológico que acompaña a niñas y niños en el desarrollo del lenguaje. Buscaba una identidad cálida, que transmitiera confianza a las familias sin perder el rigor profesional.',
      'El sistema combina formas redondeadas, una paleta suave y un símbolo que narra el avance: pasos que crecen hasta convertirse en palabra.',
    ],
    objectives: ['Transmitir cercanía y profesionalismo en partes iguales.', 'Crear un sistema flexible para consultorio, papelería y redes.', 'Diferenciarse de la estética clínica tradicional.'],
    concept: 'Cada pequeño paso cuenta. El isotipo traduce el progreso terapéutico en un recorrido visual: dos huellas que avanzan hacia un globo de diálogo.',
    palette: [{ name: 'Azul pizarra', value: '#23395B' }, { name: 'Coral', value: '#F2795B' }, { name: 'Menta', value: '#A9DCCB' }, { name: 'Crema', value: '#FFF1E4' }],
    typography: [{ family: 'Archivo ExtraBold', role: 'Logotipo y titulares', css: sans(800) }, { family: 'Archivo Regular', role: 'Textos y señalética', css: sans(400) }],
    logoVariants: variants(B.pasitos, 4),
    graphics: [I(A.pattern(B.pasitos), 'Patrón de marca'), I(A.poster(B.pasitos, 'Hablemos', 'Talleres para familias'), 'Afiche')],
    applications: [I(A.cards(B.pasitos), 'Tarjetas personales'), I(A.sign(B.pasitos), 'Fachada del consultorio'), I(A.letter(B.pasitos), 'Papelería'), I(A.bag(B.pasitos), 'Bolsa')],
    mockups: [I(A.phone(B.pasitos), 'Perfil de Instagram')],
    social: [I(A.social(B.pasitos, 0, ['Cada palabra', 'es un logro.']), 'Post'), I(A.social(B.pasitos, 1), 'Post'), I(A.social(B.pasitos, 2, ['Señales de', 'alerta en el', 'habla']), 'Post')],
  },
  alcaraz: {
    ...base(B.alcaraz),
    services: ['Identidad visual', 'Social Media', 'Papelería'],
    description: ['Alcaraz es una nutricionista que propone una alimentación consciente, sin dietas extremas. La marca debía sentirse natural, editorial y cercana.'],
    objectives: ['Construir una presencia profesional en redes.', 'Unificar consultorio, recetarios y contenido digital.'],
    concept: 'Una semilla dentro de un plato: lo esencial, lo que crece. La serif itálica aporta calidez y el verde oliva conecta con lo orgánico.',
    palette: [{ name: 'Oliva', value: '#3F4A2A' }, { name: 'Terracota', value: '#C8643B' }, { name: 'Salvia', value: '#B9C29A' }, { name: 'Arena', value: '#EFE6D2' }],
    typography: [{ family: 'Instrument Serif Italic', role: 'Logotipo y títulos', css: serif }, { family: 'Archivo', role: 'Textos', css: sans(400) }],
    logoVariants: variants(B.alcaraz, 3),
    applications: [I(A.cards(B.alcaraz), 'Tarjetas'), I(A.letter(B.alcaraz), 'Recetario'), I(A.bag(B.alcaraz), 'Bolsa de compras')],
    mockups: [I(A.phone(B.alcaraz), 'Perfil de Instagram')],
    social: [0, 1, 2, 3, 4, 5].map((i) => I(A.social(B.alcaraz, i, [['Comer bien', 'es simple.'], [], ['Mitos sobre', 'el pan'], ['Desayunos', 'reales.'], [], ['Hidratación', 'en verano']][i]), 'Post')),
  },
  plinth: {
    ...base(B.plinth),
    services: ['Identidad visual', 'Campaña gráfica', 'Motion', 'Social Media'],
    description: [
      'Plinth es un festival de cine independiente que reúne óperas primas y cortometrajes. Cada edición necesita una campaña potente que funcione en vía pública, pantallas y redes.',
      'La identidad parte de una tipografía pesada y un rojo de alto impacto, con un símbolo que resignifica el pedestal: las películas como protagonistas.',
    ],
    objectives: ['Generar una imagen reconocible edición tras edición.', 'Diseñar un sistema adaptable a afiches, títulos y piezas animadas.', 'Comunicar con la energía del cine independiente.'],
    concept: 'El pedestal como escenario. El bloque rojo es la obra; las bases, la comunidad que la sostiene.',
    palette: [{ name: 'Negro proyección', value: '#111111' }, { name: 'Rojo sala', value: '#E2321B' }, { name: 'Pantalla', value: '#F2EEE6' }, { name: 'Butaca', value: '#D8D2C6' }],
    typography: [{ family: 'Archivo Black', role: 'Logotipo y titulares', css: sans(900) }, { family: 'Instrument Serif Italic', role: 'Títulos de películas', css: serif }],
    logoVariants: variants(B.plinth, 4),
    graphics: [I(A.poster(B.plinth, 'Ópera prima', 'Competencia oficial'), 'Afiche'), I(A.poster(B.plinth, 'Cortos', '12 al 18 de mayo'), 'Afiche'), I(A.pattern(B.plinth), 'Patrón'), I(A.poster(B.plinth, 'Noche de cierre', 'Sala principal'), 'Afiche')],
    applications: [I(A.sign(B.plinth), 'Marquesina'), I(A.bag(B.plinth), 'Merch')],
    social: [I(A.social(B.plinth, 0, ['La sala', 'te espera.']), 'Post'), I(A.social(B.plinth, 1), 'Post'), I(A.social(B.plinth, 2, ['Películas', 'en competencia']), 'Post')],
    videos: [I(A.video(B.plinth), 'Teaser animado', { type: 'video' })],
  },
  'alcaraz-almada': {
    ...base(B['alcaraz-almada']),
    services: ['Identidad visual', 'Papelería institucional'],
    description: ['Estudio jurídico con más de dos décadas de trayectoria que buscaba renovar su imagen sin perder solidez. La propuesta equilibra tradición y contemporaneidad.'],
    objectives: ['Modernizar la imagen manteniendo la seriedad.', 'Crear un monograma versátil para documentos oficiales.'],
    concept: 'Dos apellidos, un mismo marco. El doble filete encierra el monograma como un sello de garantía.',
    palette: [{ name: 'Verde inglés', value: '#1F3A34' }, { name: 'Latón', value: '#B08D57' }, { name: 'Papel', value: '#F1ECE2' }],
    typography: [{ family: 'Instrument Serif', role: 'Monograma y títulos', css: serif }, { family: 'Archivo Medium', role: 'Textos legales', css: sans(500) }],
    logoVariants: variants(B['alcaraz-almada'], 3),
    applications: [I(A.letter(B['alcaraz-almada']), 'Papelería'), I(A.cards(B['alcaraz-almada']), 'Tarjetas'), I(A.sign(B['alcaraz-almada']), 'Placa de acceso')],
  },
  griffe: {
    ...base(B.griffe),
    services: ['Identidad visual', 'Campaña de lanzamiento', 'Social Media', 'Motion'],
    description: ['Griffe es una marca de indumentaria deportiva urbana. Su nombre —garra, en francés— define la actitud: intensa, veloz y sin concesiones.'],
    objectives: ['Lanzar la marca con una campaña de alto impacto.', 'Construir un lenguaje gráfico dinámico para producto y redes.'],
    concept: 'Tres zarpazos en diagonal: velocidad y fuerza. El azul eléctrico y el lima aportan la energía del deporte nocturno.',
    palette: [{ name: 'Negro', value: '#101010' }, { name: 'Azul eléctrico', value: '#1E40FF' }, { name: 'Lima', value: '#D7FF3A' }, { name: 'Gris tiza', value: '#ECECEA' }],
    typography: [{ family: 'Archivo Black Italic', role: 'Logotipo y campaña', css: `${sans(900)};font-style:italic` }, { family: 'Archivo', role: 'Etiquetas y textos', css: sans(400) }],
    logoVariants: variants(B.griffe, 3),
    graphics: [I(A.pattern(B.griffe), 'Patrón')],
    applications: [I(A.bag(B.griffe), 'Bolsa'), I(A.poster(B.griffe, 'Sin pausa', 'Colección 01'), 'Campaña')],
    social: [0, 1, 2, 3, 4, 5].map((i) => I(A.social(B.griffe, i, [['Corré', 'de noche.'], [], ['Drop', '01'], ['Hecho para', 'moverse.'], [], ['Nueva', 'colección']][i]), 'Post')),
    videos: [I(A.video(B.griffe), 'Animación de logo', { type: 'video' })],
  },
  nam: {
    ...base(B.nam),
    services: ['Identidad visual', 'Packaging'],
    description: ['Pastelería de barrio con recetas caseras. Una identidad simple y simpática, pensada para cajas, bolsas y vidriera.'],
    concept: 'El primer mordisco: un círculo incompleto y una sonrisa que dibuja la virgulilla de la ñ.',
    palette: [{ name: 'Chocolate', value: '#4A2C2A' }, { name: 'Frutilla', value: '#F28AA6' }, { name: 'Manteca', value: '#FFE3A0' }, { name: 'Merengue', value: '#FCE3E8' }],
    logoVariants: variants(B.nam, 2),
    applications: [I(A.bag(B.nam), 'Bolsa'), I(A.cards(B.nam), 'Tarjetas'), I(A.sign(B.nam), 'Vidriera')],
  },
};

// Trabajos extra del archivo (inventados).
const EXTRA_WORKS = [
  { slug: 'logofolio-2024', title: 'Logofolio 2024', sector: 'Selección de marcas', kind: 'gallery', categories: ['logofolio'],
    gallery: Object.values(X).filter((b) => b !== X.tinta).map((b) => I(A.logo(b, 'primary', 'stack', 800, 800), b.word)) },
  { slug: 'faro-invierno', title: 'Faro — Campaña de invierno', sector: 'Café de especialidad', kind: 'compact', categories: ['social-media'],
    description: 'Serie de piezas para redes que acompañó el lanzamiento de la carta de invierno.',
    gallery: [0, 1, 2, 3, 4, 5].map((i) => I(A.social(X.faro, i, [['Algo caliente', 'te espera.'], [], ['Nuevo', 'blend'], ['Tardes de', 'lluvia.'], [], ['Carta de', 'invierno']][i]), 'Post')) },
  { slug: 'tinta-kinetic', title: 'Tinta — Tipografía en movimiento', sector: 'Proyecto personal', kind: 'compact', personal: true, categories: ['multimedia'],
    description: 'Exploración de animación tipográfica y formas orgánicas.', videos: [I(A.video(X.tinta), 'Animación', { type: 'video' })] },
  { slug: 'brote-identidad', title: 'Brote', sector: 'Vivero', kind: 'compact', categories: ['branding', 'logofolio'],
    gallery: [I(A.logo(X.brote, 'primary', 'stack', 800, 800), 'Logo'), I(A.bag(X.brote), 'Bolsa'), I(A.pattern(X.brote), 'Patrón')] },
];

export function applyDemo() {
  fill(site, { tagline: 'Diseño marcas con carácter, contenido que conecta y piezas que se mueven.' });
  fill(site.manifesto, {
    text: 'Creo que una marca se gana en los detalles: una idea clara, un *sistema* que la sostiene y piezas que la hacen *moverse*. Diseño para que te recuerden.',
    sub: ['Branding, redes y motion, de la estrategia a la última pieza.', 'Hecho a mano, pensado para crecer.'],
    stats: [
      { value: 8, suffix: '+', label: 'Años de oficio' },
      { value: 60, suffix: '+', label: 'Marcas acompañadas' },
      { value: 3, label: 'Disciplinas, un mismo criterio' },
    ],
  });
  fill(site, { clock: { city: 'Buenos Aires', tz: 'America/Argentina/Buenos_Aires' } });
  fill(site.contact, { email: 'hola@ramiroprieto.com', phone: '+54 9 11 0000 0000', location: 'Argentina — trabajo remoto' });
  if (site.socials.every((s) => !s.url)) site.socials = [{ label: 'Instagram', url: '#' }, { label: 'Behance', url: '#' }, { label: 'LinkedIn', url: '#' }];

  fill(about, {
    intro: 'Hola, soy Ramiro. Diseño identidades que se sienten cercanas y se recuerdan.',
    portrait: I(A.portrait(), 'Retrato de Ramiro Prieto'),
    description: [
      'Soy diseñador gráfico especializado en branding, social media y multimedia. Trabajo con marcas pequeñas y medianas que quieren comunicar con personalidad.',
      'Me interesa el diseño que combina estrategia y oficio: sistemas claros, detalles cuidados y piezas que funcionan tanto en papel como en pantalla.',
    ],
    education: [
      { title: 'Licenciatura en Diseño Gráfico', institution: 'Facultad de Diseño', years: '2016 — 2021' },
      { title: 'Motion Graphics', institution: 'Curso de especialización', years: '2022' },
      { title: 'Branding estratégico', institution: 'Workshop intensivo', years: '2023' },
    ],
    experience: [
      { role: 'Diseñador gráfico freelance', company: 'Independiente', years: '2021 — Actualidad', detail: 'Identidades visuales y contenido para marcas de salud, gastronomía e indumentaria.' },
      { role: 'Diseñador de Social Media', company: 'Estudio creativo', years: '2019 — 2021', detail: 'Campañas y piezas mensuales para más de diez cuentas.' },
      { role: 'Asistente de diseño', company: 'Imprenta', years: '2018 — 2019' },
    ],
    skills: ['Identidad visual', 'Dirección de arte', 'Diseño editorial', 'Contenido para redes', 'Animación 2D', 'Tipografía'],
    tools: ['Illustrator', 'Photoshop', 'InDesign', 'After Effects', 'Figma', 'Premiere Pro'],
    services: [
      { title: 'Identidad de marca', detail: 'Logotipo, sistema visual y manual de uso.' },
      { title: 'Social Media', detail: 'Estrategia visual, plantillas y piezas mensuales.' },
      { title: 'Motion & Multimedia', detail: 'Animación de marca, reels y presentaciones.' },
      { title: 'Diseño editorial', detail: 'Papelería, catálogos y piezas impresas.' },
    ],
  });

  const TAGS = {
    branding: ['Identidad visual', 'Sistemas de marca', 'Manuales'],
    logofolio: ['Logotipos', 'Isotipos', 'Monogramas'],
    'social-media': ['Contenido', 'Campañas', 'Plantillas'],
    multimedia: ['Motion graphics', 'Animación de logo', 'Video'],
  };
  categories.forEach((c) => fill(c, { tags: TAGS[c.slug] }));
  // Los casos con página real (showcase o secciones) no reciben datos inventados.
  projects.forEach((p) => !p.showcase && !p.sections && PROJECTS[p.slug] && fill(p, PROJECTS[p.slug]));
  // Trabajos extra inventados: desactivados (Trabajos muestra solo proyectos reales).
  // EXTRA_WORKS.forEach((w) => { if (!projects.some((p) => p.slug === w.slug)) projects.push(w); });
}
