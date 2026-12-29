// Textos de la réplica (editables). Datos de contacto en /src/data/site.js; trabajos en /src/data/projects.js.
// Titulares: cada string del array = una línea (Times italic). La única combinación tipográfica es la del hero.
// Pills: { t: texto, at: [línea, posición %], r: grados }.

export const copy = {
  brand: 'Ramiro Prieto',
  cta: 'Contactame',
  cv: 'Descargar CV',

  home: {
    // Hero: el título es una imagen (replica/assets/titulo-portfolio.png); big + it es su texto para lectores de pantalla. Debajo, la bajada.
    hero: { big: 'PORT', it: 'folio', lead: 'Diseño Gráfico |', sub: 'Branding, Redes Sociales y Multimedia' },
    marquee: [['branding', 3711], ['redes-sociales', 5659], ['multimedia', 5285], ['motion', 2701]], // palabras dibujadas en Biro Script Plus (assets/biro/*.svg) y su ancho
    worksEyebrow: 'Selección',
    worksTitle: ['Proyectos destacados'],
    moreBtn: 'Ver todos los proyectos',
    servicesEyebrow: 'Áreas',
    servicesTitle: ['Lo que', 'sé hacer'],
    services: [
      { title: 'Branding e identidad', detail: 'Logotipos, sistemas visuales, papelería y aplicaciones de marca.' },
      { title: 'Redes sociales', detail: 'Planes de contenido, posts, carruseles, historias y portadas.' },
      { title: 'Motion graphics', detail: 'Animación de marca, reels y piezas para campañas digitales.' },
      { title: 'Edición audiovisual', detail: 'Videos para Instagram y TikTok, adaptados a tendencias y formatos.' },
    ],
  },

  // Ficha "Sobre mí" (debajo del hero). Datos del CV.
  profile: {
    id: 'sobre-mi',
    photo: '/replica/assets/ramiro-prieto.jpg',
    photoAlt: 'Retrato de Ramiro Prieto',
    badge: 'Disponible para trabajar',
    aboutTitle: ['Sobre mí'],
    about: [
      'Soy Ramiro, diseñador gráfico y multimedia. Desde 2018 ayudo a marcas a verse claras, coherentes y con personalidad: de la identidad visual al contenido que se publica todos los días.',
      'Trabajé de forma freelance y en agencias, junto a equipos de marketing y comunicación. Me muevo entre el branding, las redes y el motion, y disfruto los proyectos donde diseño, estrategia y producción van de la mano.',
      'Busco sumarme a un equipo donde aportar criterio visual, orden y ganas de seguir aprendiendo.',
    ],
    // Frases marcadas a mano en el texto de arriba (trazos-sobre.js). Tienen que estar escritas igual que en el texto.
    aboutMarks: [['resaltado-1', 'diseñador gráfico y multimedia. Desde 2018'], ['ovalo', 'personalidad:'], ['resaltado-2', 'criterio visual, orden y ganas de seguir aprendiendo.']],
    skills: ['Branding', 'Identidad visual', 'Redes sociales', 'Contenido multimedia', 'Motion graphics', 'Edición audiovisual'],
    dataTitle: ['Mis datos'],
    data: [
      ['Nombre', 'Ramiro Prieto'],
      ['Rol', 'Diseñador Gráfico y Multimedia'],
      ['Idiomas', 'Español (nativo) · Inglés (avanzado)'],
    ],
    eduTitle: ['Formación'],
    edu: [{ t: 'Licenciatura en Diseño Gráfico y Multimedia', where: 'Universidad de la Cuenca del Plata', when: '2020 – 2023' }],
    soft: ['Pensamiento creativo', 'Organización', 'Adaptabilidad', 'Trabajo en equipo', 'Atención al detalle', 'Resolución de problemas'],
    areasTitle: ['Áreas'],
    softTitle: ['Habilidades'],
    toolsTitle: ['Herramientas'],
    tools: [['Ps', 'Photoshop'], ['Ai', 'Illustrator'], ['Pr', 'Premiere Pro'], ['Ae', 'After Effects'], ['Fi', 'Figma'], ['Cc', 'CapCut'], ['Au', 'Audition'], ['Cl', 'Claude'], ['Id', 'InDesign'], ['Xd', 'Adobe XD'], ['Ca', 'Canva']],
    expTitle: ['Experiencia'],
    exp: [
      { role: 'Diseñador Gráfico', org: 'Freelance', when: '2018 – Actualidad', where: 'Remoto', points: [
        'Identidad visual, diseño de marca y contenido multimedia para pymes y emprendimientos, de la idea a la producción final.',
        'Branding: Pasitos, Alcaraz Nutrición, Estudio Jurídico, Ñam Pastelería, Mare y Acrylic Nails.',
        'Redes y contenido: Pasitos, Tadeo Figueroa (edición diaria de video), Mare, Dulcinea, Nativo Mates y Dolce Posadas.',
      ] },
      { role: 'Diseñador Gráfico y Multimedia', org: 'Señaletik', when: 'Sep – Nov 2023', where: 'Remoto', points: [
        'Identidades visuales, logotipos y piezas institucionales para clientes de distintos rubros.',
        'Estrategias visuales y campañas integradas junto al equipo de marketing.',
        'Contenido para redes, sistemas de señalética y apoyo en producción multimedia y web.',
      ] },
      { role: 'Diseñador Gráfico y Multimedia', org: 'Lunes Agencia', when: '2022', where: 'Remoto', points: [
        'Contenido visual para redes y campañas digitales, con criterio de coherencia y storytelling.',
        'Animaciones, videos y reels orientados a posicionamiento de marca.',
        'Adaptación de piezas a feed, stories, banners y video, de la idea a la publicación.',
      ] },
    ],
  },

  work: {
    title: { top: ['Algunos', 'proyectos'], bottom: ['para', 'mostrar'] },
    pills: ['Solo algunos', 'Con orgullo'],
    intro: 'Identidades, redes y piezas animadas para marcas de salud, cultura, deporte y más. Cada proyecto, contado de punta a punta.',
  },

  project: {
    back: 'Volver a trabajos',
    context: 'El contexto',
    solution: 'La solución',
    yearLabel: 'Año del proyecto',

    moreTitle: ['Más trabajos'],
  },

  contact: {
    title: ['¿Buscás', 'un diseñador', 'para tu equipo?'],
    sub: 'Escribime y lo charlamos',
    rows: [{ label: 'Email', key: 'email' }, { label: 'Teléfono', key: 'phone' }],
    close: 'Cerrar',
  },

  footer: {
    title: ['Trabajamos', 'juntos?'],
    emailLabel: 'Escribime',
    menu: 'Menú',
    copyright: `© ${new Date().getFullYear()} Ramiro Prieto`,
  },
};
