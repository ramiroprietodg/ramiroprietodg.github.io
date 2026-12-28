// Información personal, contacto, navegación y configuración global.
// Todo valor `null` es contenido PENDIENTE: se muestra como placeholder.

export const site = {
  title: 'Portfolio',
  titleParts: ['Port', 'folio'], // portada: [parte sans pesada, parte serif itálica]
  name: 'Ramiro Prieto',
  role: 'Diseñador gráfico',
  specialties: ['Branding', 'Social Media', 'Multimedia'],
  tagline: null, // frase breve de presentación (pendiente)

  // Manifiesto (Home, entre Hero e Index): las palabras se "entintan" al hacer scroll.
  // text: usar *asteriscos* para palabras en serif itálica. sub: [frase, remate en itálica].
  // stats: [{ value: 8, suffix: '+', label: 'Años de oficio' }] (cuentan al aparecer).
  manifesto: { text: null, sub: null, stats: null },

  // Reloj del header: { city: 'Buenos Aires', tz: 'America/Argentina/Buenos_Aires' }.
  clock: null,

  contact: {
    email: 'ramiroprieto.dg@gmail.com',
    phone: '(0376) 469-3586',
    location: 'Buenos Aires, Argentina',
  },

  // Redes: completar label + url. Sin url se muestran como pendientes.
  socials: [
    { label: 'Red social 1', url: null },
    { label: 'Red social 2', url: null },
    { label: 'Red social 3', url: null },
  ],

  cvUrl: '/assets/cv/ramiro-prieto-cv.pdf',

  // Selected Works: orden = orden en la grilla. Reemplazar slugs para cambiar destacados.
  featured: ['pasitos', 'alcaraz', 'plinth', 'alcaraz-almada', 'griffe'],

  // Carrusel del inicio: qué piezas pasan y en qué orden. Se recortan en cuadrado.
  // src: imagen (desde assets/projects/), o art: título de una pieza en vector del proyecto (el que se ve en el visor)
  // to: proyecto, o 'popurri#seccion' · what: qué es la pieza
  // pos (opcional): qué parte se ve al recortar, '50% 0%' = arriba, '50% 100%' = abajo
  // bg (opcional): para logos con fondo transparente; se muestran enteros y centrados sobre ese color
  strip: [
    { src: 'Pasitos/web/papeleria/taza-pasitos.webp', to: 'pasitos', what: 'Taza' },
    { src: 'Plinth/web/refugio.jpg', to: 'plinth', what: 'Vía pública' },
    { src: 'popurri/web/poster-pussine.jpg', to: 'popurri#posters', what: 'Póster' },
    { src: 'Alcaraz%20Nutricionista/web/plato-mockup.jpg', to: 'alcaraz', what: 'Plato nutricional' },
    { src: 'Griffe/web/logo-rayos.jpg', to: 'griffe', what: 'Logo' },
    { src: 'popurri/web/vinilo-4.jpg', to: 'popurri#lana', what: 'Vinilo' },
    { src: 'Almada%20Estudio%20Juridico/web/logo-blanco.png', to: 'alcaraz-almada', what: 'Logo', bg: '#3D3935' },
    { src: 'popurri/web/mare-post-kayak.jpg', to: 'popurri#mare', what: 'Posteo' },
    { src: 'Pasitos/web/carruseles/hallloween/01.jpg', to: 'pasitos', what: 'Carrusel' },
    { art: 'Bolsa de tela', to: 'alcaraz', what: 'Bolsa' },
    { src: 'Plinth/web/brazalete-1.jpg', to: 'plinth', what: 'Pulsera' },
    { src: 'popurri/web/yerba-3.jpg', to: 'popurri#posadena', what: 'Packaging' },
    { src: 'Griffe/web/post-remera.jpg', to: 'griffe', what: 'Estampado' },
    { src: 'popurri/web/press-play-portada.jpg', to: 'popurri', what: 'Animación' },
    { src: 'popurri/web/zaingo-post-2.jpg', to: 'popurri#zaingo', what: 'Posteo' },
    { src: 'popurri/web/poster-kira.jpg', to: 'popurri#posters', what: 'Póster' },
    { art: 'Premiere · Somewhere You Feel Free', to: 'plinth', what: 'Posteo' },
    { src: 'Almada%20Estudio%20Juridico/web/carpeta.jpg', to: 'alcaraz-almada', what: 'Carpeta' },
    { src: 'Pasitos/web/posteos/bingo-de-mitad-de-ano.jpg', to: 'pasitos', what: 'Posteo', pos: '50% 0%' },
    { src: 'popurri/web/unboxing/jacket-frente.jpg', to: 'popurri#lana', what: 'Tapa del vinilo' },
    { art: 'Etiqueta colgante · frente', to: 'griffe', what: 'Etiqueta' },
    { src: 'Alcaraz%20Nutricionista/web/sello.jpg', to: 'alcaraz', what: 'Sello' },
    { src: 'popurri/web/zaingo-cartel.jpg', to: 'popurri#zaingo', what: 'Vía pública' },
    { src: 'popurri/web/mare-post-naranja.jpg', to: 'popurri#mare', what: 'Posteo' },
    { src: 'Plinth/web/entrada-contenedor.jpg', to: 'plinth', what: 'Entrada' },
    { src: 'popurri/web/poster-naranjo.jpg', to: 'popurri#posters', what: 'Póster' },
    { src: 'popurri/web/yerba-1.jpg', to: 'popurri#posadena', what: 'Packaging' },
    { art: 'Mitos · portada', to: 'alcaraz', what: 'Carrusel' },
    { art: 'Del boceto a la cancha', to: 'griffe', what: 'Posteo' },
    { src: 'popurri/web/zaingo-calle.jpg', to: 'popurri#zaingo', what: 'Vía pública' },
    { art: 'Set de papelería', to: 'alcaraz-almada', what: 'Papelería' },
    { src: 'Pasitos/web/posteos/creencias.jpg', to: 'pasitos', what: 'Posteo' },
  ],

  nav: [    { label: 'Home', href: '/' },
    { label: 'Selected Works', href: '/#selected-works', quick: 'Work' }, // quick: aparece en la píldora del header
    { label: 'All Works', href: '/work' },
    { label: 'About / CV', href: '/about', quick: 'About' },
    { label: 'Services', href: '/about#services' },
    { label: 'Contact', href: '/#contact', quick: 'Contacto' },
  ],

  // Textos del footer (provisorios).
  footer: {
    cta: ['¿Tenés una idea?', 'Hagámosla marca.'],
    marquee: ['Disponible para nuevos proyectos', 'Branding', 'Social Media', 'Motion'],
    playful: ['Una flor más para el jardín.', 'Esto no suma puntos, pero se ve lindo.', 'El cliente pidió “más verde”.', 'Ok, ya podés escribirme.', 'Jardín certificado ✳'],
  },

  // demoContent: completa lo vacío con contenido INVENTADO (src/demo/). Poner false al cargar lo real.
  // devToolbar / showEmptyDefault: herramientas de wireframe (módulos vacíos visibles).
  prototype: { demoContent: true, devToolbar: false, showEmptyDefault: false },
};
