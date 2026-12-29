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
  // video (opcional): versión en movimiento, cuadrada y muda (carpeta web/video/carrusel); se reproduce mientras pasa y src queda de respaldo
  // bg (opcional): para logos con fondo transparente; se muestran enteros y centrados sobre ese color
  strip: [
    { src: 'popurri/web/unboxing/jacket-frente.jpg', to: 'popurri#lana', what: 'Tapa del vinilo' },
    { src: 'Pasitos/web/carruseles/guia-padres-y-docentes/01.jpg', to: 'pasitos', what: 'Carrusel' },
    { src: 'popurri/web/zaingo-post-1.jpg', to: 'popurri#zaingo', what: 'Posteo' },
    { src: 'Pasitos/web/carruseles/hablar-con-un-fono/01.jpg', to: 'pasitos', what: 'Carrusel' },
    { src: 'popurri/web/vinilo-4.jpg', to: 'popurri#lana', what: 'Vinilo' },
    { src: 'Alcaraz%20Nutricionista/web/sello-escena.jpg', to: 'alcaraz', what: 'Sello' },
    { src: 'popurri/web/yerba-afiche.jpg', to: 'popurri#posadena', what: 'Vía pública' },
    { src: 'Plinth/web/brazalete-1.jpg', to: 'plinth', what: 'Pulsera' },
    { src: 'popurri/web/yerba-6.jpg', to: 'popurri#posadena', what: 'Packaging' },
    { src: 'Griffe/web/post-remera.jpg', to: 'griffe', what: 'Estampado' },
    { src: 'popurri/web/video/portada/mare-reel.webp', to: 'popurri#mare', what: 'Reel', video: 'popurri/web/video/carrusel/mare-reel.mp4' },
    { src: 'Pasitos/web/video/portada/gif-comunicacion.webp', to: 'pasitos', what: 'Posteo animado', video: 'Pasitos/web/video/carrusel/gif-comunicacion.mp4' },
    { src: 'popurri/web/video/portada/mare-stopmotion.webp', to: 'popurri#mare', what: 'Reel', video: 'popurri/web/video/carrusel/mare-stopmotion.mp4' },
    { src: 'Alcaraz%20Nutricionista/web/ficha-portapapeles.webp', to: 'alcaraz', what: 'Ficha clínica' },
    { src: 'popurri/web/poster-guts.jpg', to: 'popurri#posters', what: 'Póster' },
    { src: 'Plinth/web/refugio.jpg', to: 'plinth', what: 'Vía pública' },
    { src: 'Griffe/web/post-bordado.jpg', to: 'griffe', what: 'Posteo' },
    { src: 'popurri/web/poster-dolce.jpg', to: 'popurri#posters', what: 'Póster' },
    { src: 'Pasitos/web/posteos/emociones-que-pueden-co-existir.jpg', to: 'pasitos', what: 'Posteo' },
    { src: 'Alcaraz%20Nutricionista/web/plato-mockup.jpg', to: 'alcaraz', what: 'Plato nutricional' },
    { src: 'Plinth/web/instagram-01.jpg', to: 'plinth', what: 'Posteo' },
    { art: 'Crea tu historia', to: 'griffe', what: 'Posteo' },
    { src: 'Almada%20Estudio%20Juridico/web/logo-blanco.png', to: 'alcaraz-almada', what: 'Logo', bg: '#3D3935' },
    { src: 'popurri/web/press-play-portada.jpg', to: 'popurri', what: 'Animación', video: 'popurri/web/video/carrusel/press-play.mp4' },
    { src: 'Pasitos/web/posteos/hablar-no-es-lineal-monopoly.jpg', to: 'pasitos', what: 'Posteo' },
    { src: 'Alcaraz%20Nutricionista/web/post-hola.jpg', to: 'alcaraz', what: 'Posteo' },
    { art: 'Sobre de bienvenida', to: 'plinth', what: 'Sobre' },
    { art: 'Kits para running clubs', to: 'griffe', what: 'Posteo' },
    { art: 'Set de papelería', to: 'alcaraz-almada', what: 'Papelería' },
    { src: 'popurri/web/zaingo-afiche-1.jpg', to: 'popurri#zaingo', what: 'Afiche' },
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
