// Pasitos — contenido REAL del caso de estudio (página /work/pasitos, ver replica/js/showcase.js).
// Imágenes optimizadas en assets/projects/Pasitos/web/ (los originales quedan en sus carpetas).
// Videos: versiones livianas en web/video/ (los originales pesados quedan en Reels/ e Historias/); los que ya eran livianos se usan tal cual.
const W = '/assets/projects/Pasitos/web';
const O = (p) => encodeURI(`/assets/projects/Pasitos/${p}`); // originales (nombres con espacios y tildes)
const img = (path, alt, ratio, extra = {}) => ({ src: `${W}/${path}`, alt, ratio, ...extra });
const vid = (path, alt, ratio = '9/16') => ({ type: 'video', src: O(path), alt, ratio, poster: O(`web/video/portada/${path.startsWith('web/') ? path.split('/').pop().replace('.mp4', '') : 'gif-comunicacion'}.webp`) });
const slides = (dir, n, title) => Array.from({ length: n }, (_, k) => img(`carruseles/${dir}/${String(k + 1).padStart(2, '0')}.jpg`, `${title} · ${k + 1}/${n}`, '4/5'));
// Carrusel: carpeta, cantidad de slides, título, texto (pie de la publicación) y números (inventados) de
// me gusta, comentarios, compartidos y enviados.
const car = (dir, n, title, text, stats) => ({ title, text, stats, slides: slides(dir, n, title) });

const C = { azul: '#7796BD', celeste: '#AAC3E4', naranja: '#E7641E', marron: '#332B1D', crema: '#EBEBDF', amarillo: '#FFD766', verde: '#A6C840', rosa: '#DF6A9E', violeta: '#79519C' };

export const pasitos = {
  sector: 'Espacio especializado en tartamudez',
  description: [
    'Pasitos es un espacio interdisciplinario especializado en tartamudez: fonoaudiología, psicoterapia y psicopedagogía para niñas, niños, adolescentes y adultos.',
    'Durante un año desarrollé su identidad y su comunicación en redes: un sistema cálido y lúdico —formas blandas, garabatos y un isotipo que sonríe— para hablar de tartamudez sin miedo y sin corregir.',
  ],
  services: ['Identidad visual', 'Social Media', 'Contenido para redes', 'Papelería y aplicaciones', 'Stickers'],
  palette: [
    { name: 'Azul', value: C.azul }, { name: 'Celeste', value: C.celeste }, { name: 'Verde', value: C.verde }, { name: 'Amarillo', value: C.amarillo },
    { name: 'Naranja', value: C.naranja }, { name: 'Rosa', value: C.rosa }, { name: 'Violeta', value: C.violeta },
  ],
  typography: [{ family: 'Neulis Cursive Bold', role: 'Titulares y detalles' }, { family: 'Poppins', role: 'Textos' }],
  // Tarjeta del proyecto (Home / Trabajos) y tiras de imágenes.
  logo: img('marca/pasitos-isotipo-azul.png', 'Isotipo Pasitos', '705/1070', { fit: 'contain' }),
  mockups: [img('papeleria/03-poster-pasitos-001.jpg', 'Afiche "Amar sin corregir"', '1300/1838')],
  social: [img('posteos/no-tenes-que-tener-todo-resuelto-hoy.jpg', 'Post', '4/5'), img('posteos/hablar-no-es-lineal-monopoly.jpg', 'Post', '4/5'), img('posteos/bingo-de-mitad-de-ano.jpg', 'Post', '4/5')],
  applications: [img('papeleria/02-poster-pasitos-001.jpg', 'Afiche', '1300/1838'), img('papeleria/carpeta-informe-a3-001.jpg', 'Carpeta de informes', '2000/1414')],

  showcase: {
    year: '', // completar si querés mostrarlo junto al rubro
    handle: 'tartamudez.pasitos',
    place: 'Argentina',
    colors: C,
    // Hero: primera vista azul con textura de papel y trazos celestes de fondo + imagotipo blanco.
    // Debajo, la ficha (rubro, descripción, duración, solución, etiquetas) va sobre el fondo común.
    // Si existe, reemplaza a `intro` en la cabecera.
    hero: {
      logo: `${W}/marca/imagotipo-blanco-hero.png`,
      paper: `${W}/marca/papel-gris.jpg`,
      sector: 'Salud y bienestar · Espacio especializado en tartamudez',
      about: 'Pasitos es un espacio interdisciplinario especializado en tartamudez que acompaña a niñas, niños, adolescentes y adultos desde la fonoaudiología, la psicoterapia y la psicopedagogía. Su propósito es que cada persona pueda comunicarse con confianza: hablar sin miedo, sin corregirse y a su propio ritmo, rodeada de una comunidad que entiende la tartamudez.',
      years: '2025 — 2026',
      duration: 'Enero de 2025 – diciembre de 2026',
      // Formas de la marca a los costados de la ficha (x: distancia al borde, y: altura, speed: parallax; mobile: se ven en celular)
      shapes: [
        { src: `${W}/marca/formas/estrella.png`, x: '-2%', y: '1%', w: 'clamp(96px, 14.5vw, 240px)', rot: -14, speed: 0.5, mobile: true },
        { src: `${W}/marca/formas/ondas.png`, x: '-1%', y: '64%', w: 'clamp(84px, 11vw, 180px)', rot: 8, speed: 0.25 },
        { src: `${W}/marca/formas/nube.png`, x: '-1.5%', y: '10%', w: 'clamp(104px, 15.5vw, 250px)', rot: 6, speed: 0.35, right: true, mobile: true },
        { src: `${W}/marca/formas/flor.png`, x: '1%', y: '44%', w: 'clamp(84px, 11.5vw, 190px)', rot: -10, speed: 0.6, right: true },
        { src: `${W}/marca/formas/pino.png`, x: '-1%', y: '78%', w: 'clamp(84px, 12vw, 204px)', rot: 12, speed: 0.3, right: true, mobile: true },
      ],
      solution: 'Desarrollé una identidad cálida y lúdica que se aleja del tono clínico: un imagotipo con un isotipo que sonríe, una paleta de azules suaves con acentos naranjas, formas blandas y garabatos hechos a mano. A partir de ese núcleo armé un sistema visual flexible que se aplica en redes sociales, papelería y stickers, para que la marca hable de tartamudez con cercanía y siempre con la misma voz.',
      tags: ['Branding', 'Identidad visual', 'Diseño de marca', 'Dirección de arte', 'Diseño para redes sociales', 'Comunicación visual', 'Sistema gráfico', 'Papelería'],
    },
    intro: {
      logo: img('marca/imagotipo-azul.png', 'Pasitos', '1058/298'),
      // Collage de cabecera: pieza principal + historia detrás + sticker.
      collage: [
        img('papeleria/03-poster-pasitos-001.jpg', 'Afiche "Amar sin corregir"', '1300/1838'),
        img('historias/atencion-integral.jpg', 'Historia · Atención integral', '9/16'),
        img('stickers/recurso-15.png', 'Sticker "Vos podés"', '868/1036'),
      ],
      tagline: 'Hablar sin miedo',
    },
    branding: {
      // Con `board`, Identidad es una escena de cinco cards (logo, paleta, formas, tipografía, isotipo) que la O del logo va
      // llenando a saltos (identityBoard en showcase.js). Los colores salen de `palette`.
      board: {
        dir: `${W}/marca`,
        shapes: [['recurso-1.png', 'amarillo'], ['recurso-2.png', 'verde'], ['recurso-3.png', 'naranja'], ['recurso-4.png', 'rosa'], ['recurso-5.png', 'celeste']],
        type: [
          { name: 'Neulis Cursive Bold', role: 'Titulares y detalles', masks: ['neulis-aa.svg'] }, // en contornos: es de Adobe Fonts y el archivo no se puede publicar
          { name: 'Poppins', role: 'Textos' },
        ],
      },
      versions: [
        img('marca/imagotipo-azul.png', 'Imagotipo', '1058/298', { bg: C.crema }),
        img('marca/imagotipo-blanco.png', 'Sobre azul', '1058/298', { bg: C.azul }),
        img('marca/logotipo-blanco.png', 'Logotipo sobre naranja', '1058/298', { bg: C.naranja }),
        img('marca/imagotipo-negro.png', 'Sobre celeste', '1058/298', { bg: C.celeste }),
      ],
      symbol: img('marca/pasitos-isotipo-blanco.png', 'Isotipo', '705/1069', { bg: C.azul }),
      type: img('marca/tipografias.png', 'Tipografías', '525/205'),
      pattern: { src: `${W}/marca/imagotipo-azul.png`, alt: 'Patrón de marca', bg: '#fff' },
      shapes: ['recurso-1', 'recurso-2', 'recurso-3', 'recurso-4', 'recurso-5'].map((s) => img(`marca/${s}.png`, 'Forma de marca', '1/1')),
    },
    // Orden mezclado a propósito: que no queden juntos dos posteos parecidos (hojas de cuaderno, rosas, azules, estrella).
    posts: [
      img('posteos/no-tenes-que-tener-todo-resuelto-hoy.jpg', 'No tenés que tener todo resuelto hoy', '4/5'),
      vid('posteos/GIF comunicación efectiva-Recuperado.mp4', 'Comunicación efectiva (GIF)', '4/5'),
      img('posteos/bingo-de-mitad-de-ano.jpg', 'Bingo de mitad de año', '4/5'),
      img('posteos/infografia-v2.jpg', 'Infografía', '4/5'),
      img('posteos/creencias.jpg', 'Creencias', '4/5'),
      img('posteos/pronostico-interno-2-01.jpg', 'Pronóstico interno', '4/5'),
      img('posteos/logros-de-pacientes-02.jpg', 'Logros de pacientes', '4/5'),
      img('posteos/hablar-no-es-lineal-monopoly.jpg', 'Hablar no es lineal', '4/5'),
      img('posteos/como-seguir.jpg', '¿Cómo seguir?', '4/5'),
      img('posteos/creencias-3.jpg', '"Ya se le va a pasar"', '4/5'),
      img('posteos/emociones-que-pueden-co-existir.jpg', 'Emociones que pueden coexistir', '4/5'),
      img('posteos/sopa-de-letras.jpg', 'Sopa de letras', '4/5'),
    ],
    // Textos provisorios (pie de cada publicación): corregir a gusto.
    carousels: [
      car('con-que-lentes-estas-viendo-la-tartamudez', 6, '¿Con qué lentes estás viendo la tartamudez?', 'Octubre, mes de la concientización: correr el foco de la "fluidez perfecta".', [128, 14, 9, 21]),
      car('quedarte-callado-para-no-lidiar-con-las-palabras', 6, 'Callarse para no lidiar con las palabras', 'Señales cotidianas para identificar cuándo es momento de consultar.', [96, 11, 6, 17]),
      car('miedo-ppor-empezar-terapia', 6, '¿Te da miedo empezar terapia?', 'Cómo trabaja cada área del espacio, contado con calma.', [74, 8, 3, 12]),
      car('guia-padres-y-docentes', 6, 'Guía para padres y docentes', 'Recomendaciones para acompañar en casa y en el aula.', [152, 19, 24, 38]),
      car('que-no-ayuda-cuando', 5, 'Qué NO ayuda cuando alguien tartamudea', 'Frases que, aunque bien intencionadas, no ayudan.', [143, 22, 18, 30]),
      car('no-siempre-es-tartamudez', 5, 'No siempre es tartamudez', 'Diferencias entre disfluencias típicas y tartamudez.', [88, 9, 7, 15]),
      car('hablar-con-un-fono', 5, 'Hablar con un fono', 'Lo que pasa en una primera consulta fonoaudiológica.', [61, 5, 2, 9]),
      car('hablar-fluido-para-mi', 7, '¿Qué es hablar fluido para mí?', 'Testimonios de pacientes sobre lo que significa la fluidez.', [117, 16, 8, 19]),
      car('representaciones-ttz-en-medios', 6, 'La tartamudez en los medios', 'Cómo aparece la tartamudez en películas y series.', [102, 13, 11, 16]),
      car('verdaderos-superpoderes-01', 6, 'Verdaderos superpoderes', 'Lo que se gana en el camino de la terapia.', [94, 10, 5, 13]),
      car('la-comunidad-es-la-mejor-herramienta', 7, 'La comunidad es la mejor herramienta', 'Encontrarse con otros que viven lo mismo.', [81, 7, 4, 10]),
      car('pensamientos', 6, 'Pensamientos y sentimientos', 'Lo que aparece antes, durante y después de hablar.', [69, 6, 3, 8]),
      car('diccionario', 5, 'Diccionario Pasitos', 'Palabras clave para hablar de tartamudez.', [58, 4, 6, 11]),
      car('ejercicio-mental-01', 4, 'Ejercicio mental', 'Un carrusel interactivo que invita a responder.', [47, 12, 1, 5]),
      car('hallloween', 6, 'Halloween en Pasitos', 'Los miedos que dan más miedo… y cómo enfrentarlos.', [53, 6, 2, 7]),
    ],
    stories: [
      img('historias/atencion-integral.jpg', 'Atención integral', '9/16'),
      vid('web/video/antes-de-hablar.mp4', 'Antes de hablar ya te imaginaste lo peor'),
      img('historias/como-te-sentis-hoy.jpg', '¿Cómo te sentís hoy?', '9/16'),
      img('historias/historia-sims.jpg', 'Historia Sims', '9/16'),
      vid('web/video/testimonios.mp4', 'Testimonios'),
      img('historias/por-que-no-terminar-sus-frases.jpg', '¿Por qué no terminar sus frases?', '9/16'),
      img('historias/guia-rapida-buen-oyente.jpg', 'Guía rápida del buen oyente', '9/16'),
      vid('web/video/que-logro.mp4', '¿Qué logro te gustaría desbloquear?'),
      img('historias/mes-de-la-concientizacion-1.jpg', 'Mes de la concientización', '9/16'),
      img('historias/preguntas-frecuentes.jpg', 'Preguntas frecuentes', '9/16'),
      img('historias/03-preguntas-frecuentes.jpg', 'Preguntas frecuentes · 3', '9/16'),
      vid('web/video/repasar-conversaciones.mp4', 'Repasar conversaciones'),
      img('historias/4-spoiler-pensamientos-sobre-tartamudez.jpg', 'Spoiler: pensamientos sobre tartamudez', '9/16'),
      img('historias/queremos-compartir-vivencias-realesmesa-de-trabajo-1.jpg', 'Vivencias reales', '9/16'),
      img('historias/vuelta-al-cole.jpg', 'Vuelta al cole', '9/16'),
    ],
    team: ['agustina', 'cynthia', 'eliana', 'emanuel', 'florencia', 'jimena', 'juan', 'luz', 'silvia', 'xiara']
      .map((n) => img(`historias/presentacion-destacadas-${n}.jpg`, `Equipo · ${n[0].toUpperCase()}${n.slice(1)}`, '9/16')),
    // El primero va grande; los demás son el selector (4 × 2).
    reels: [
      vid('web/video/publicidad.mp4', 'Publicidad'),
      vid('web/video/hacerlo-con-miedo.mp4', 'Hacerlo con miedo'),
      vid('web/video/reaccion.mp4', 'Reacción al tartamudeo'),
      vid('web/video/se-pone-nervioso.mp4', 'Se pone nervioso'),
      vid('web/video/hablar-en-publico.mp4', '¿Te pone nervioso hablar en público?'),
      vid('web/video/creencias.mp4', 'Creencias sobre la tartamudez'),
      vid('web/video/arte-de-comunicar.mp4', 'El arte de comunicar'),
      vid('web/video/hablar-fluido.mp4', 'Hablar fluido'),
      vid('web/video/tartamudez-explicada.mp4', 'La tartamudez explicada por Pasitos'),
    ],
    print: {
      posters: [1, 2, 3].map((n) => img(`papeleria/0${n}-poster-pasitos-001.jpg`, `Afiche ${n}`, '1300/1838')),
      folder: img('papeleria/carpeta-informe-a3-001.jpg', 'Carpeta de informes A3', '2000/1414'),
      mug: img('papeleria/taza-pasitos.webp', 'Taza', '1400/1209'),
      // Tarjeta personal: datos de ejemplo (solo el Instagram es real).
      card: {
        logo: `${W}/marca/imagotipo-blanco.png`, mark: `${W}/marca/pasitos-isotipo-azul.png`, shape: `${W}/marca/recurso-1.png`,
        name: 'Lic. Sofía Martínez', role: 'Fonoaudióloga',
        lines: ['+54 9 376 400-1234', 'hola@pasitos.com.ar', '@tartamudez.pasitos', 'Posadas, Misiones'],
      },
    },
    stickers: ['recurso-12', 'recurso-13', 'recurso-14', 'recurso-15', 'recurso-16', 'recurso-17', 'recurso-18', 'recurso-1-borde', 'recurso-2-borde', 'recurso-3-borde', 'recurso-4-borde', 'recurso-5-borde']
      .map((s) => img(`stickers/${s}.png`, 'Sticker', '1/1')),
  },
};
