// Popurrí (/work/popurri): página propia (replica/js/mix.js), no usa el caso de estudio.
// Recorrido: hero (video en loop a todo el ancho, con botón de sonido; no se abre) → cinta de disciplinas → índice numerado
// → una sección por proyecto grande → categorías con lo suelto (Pósters, Animaciones) → cierre.
// Sección: { id, title, kicker?, year?, text?, dark?, blocks: [], extra?: [media] (solo en el visor) }. El texto va arriba.
// Bloques:
//   { t: 'row', items, ratio? } fila completa: todas las piezas con el mismo alto y el ancho según su proporción
//        (ratio fuerza la misma proporción para todas: mismo tamaño). Orden: primero lo grande (aplicaciones reales).
//   { t: 'unboxing' } caja del vinilo que se abre con el scroll (replica/js/unboxing/)
//   { t: 'versus', dir, before, after } antes y después en 3D, con el scroll
//   { t: 'label', text } rótulo chico entre filas · { t: 'phones', items, note? } slider de celulares (vlogs) · { t: 'wall', rows: [[…]] } pared urbana con pósters pegados.
// media: { src, alt, ratio } o { type: 'video', src, alt, ratio }. Todo se abre en el visor (salvo el hero) y recorre su sección.
// Imágenes optimizadas en assets/projects/popurri/web/ (originales intactos). Textos de las secciones: provisorios.
const W = '/assets/projects/popurri/web';
const img = (f, alt, ratio) => ({ src: `${W}/${f}.jpg`, alt, ratio });
// Video: "src" entero (visor), "prev" corto, liviano y sin sonido (en la página) y "poster" (portada mientras carga).
const vid = (f, alt, ratio) => ({ type: 'video', src: `${W}/video/${f}`, prev: `${W}/video/previa/${f}`, poster: `${W}/video/portada/${f.replace('.mp4', '')}.webp`, alt, ratio });
const afi = (m, f) => ({ ...m, src: `${W}/grande/${f}.jpg`, paste: `${W}/pared/afiche-${f}.webp` }); // original grande (visor) y el mismo arrugado (pared)

export const popurri = {
  categories: ['social-media', 'multimedia'],
  sector: 'Piezas sueltas',
  cover: img('press-play-portada', 'Popurrí', '1/1'),
  card: img('press-play-portada', 'Press Play', '1/1'), // portada en Trabajos: cuadro fijo del video del hero (6 s), 1080×1080
  year: '2021 — 2025',
  services: ['Pósters', 'Motion', 'Edición de video', 'Redes'],
  hero: vid('intro-clip.mp4', 'Intro animada Press Play', '16/9'),
  skills: ['Pósters', 'Motion', 'Edición de video', 'Packaging', 'Stop motion', 'Collage', '3D', 'Campañas', 'Redes', 'Lyric videos'],
  cta: { title: ['¿Tenés una', 'idea *copada*?'], text: 'Si no entra en ninguna categoría, mejor. Escribime y lo armamos.' },
  sections: [
    {
      id: 'zaingo', title: 'Zaingó', kicker: 'Campaña · app de turismo en Misiones',
      text: 'Campaña de lanzamiento para una app que reúne los saltos y cascadas de Misiones: vía pública, señalética, redes, afiches y video.',
      blocks: [
        { t: 'row', items: [img('zaingo-valla', 'Valla — Exploremos juntos', '720/921'), img('zaingo-cartel', 'Cartel en vía pública', '1200/1023')] },
        { t: 'row', items: [img('zaingo-totem', 'Tótem', '3/4'), img('zaingo-mbocay', 'Cartel Salto Mbocay', '816/730'), img('zaingo-calle', 'Señalética en la calle', '1/1')] },
        { t: 'row', items: [img('zaingo-post-1', 'Posteo — Día del Turismo Provincial', '4/5'), img('zaingo-post-2', 'Posteo — Proteger', '4/5'), img('zaingo-post-3', 'Posteo — Salto Alegre', '4/5')] },
        { t: 'row', items: [img('zaingo-afiche-1', 'Afiche', '1131/1600'), vid('zaingo-promo.mp4', 'Video promocional', '16/9'), img('zaingo-afiche-2', 'Afiche', '1131/1600')] },
      ],
    },
    {
      id: 'lana', title: 'Diseño de vinilo', kicker: 'Edición especial en vinilo · Chemtrails over the Country Club', year: '2021', cls: 'is-box',
      text: 'Box de edición especial de Lana Del Rey, con dirección de arte y fotos propias. Abrilo y revisá cada pieza.',
      // items: solo para la previsualización de la tarjeta. Los mockups vinilo-1…8 siguen en la carpeta, sin usar.
      blocks: [{ t: 'unboxing', items: [img('vinilo-1', 'Box completo', '2/1')] }],
    },
    {
      id: 'tadeo', title: 'Tadeo Figueroa', kicker: 'Influencer · un viaje contado en vlogs', year: '2025', dark: true,
      text: 'Vlogs diarios para un creador de contenido durante su viaje por Dubái, Turquía y el Caribe: un video por día, con ritmo, subtítulos y música.',
      blocks: [
        // En el orden del viaje. Para sumar otro: archivo en web/video/ + una línea acá.
        { t: 'phones', note: 'Una selección de los vlogs del viaje', items: [
          vid('tadeo-comienzo.mp4', 'Comienzo del viaje', '9/16'),
          vid('tadeo-globo.mp4', 'Globo aerostático', '9/16'),
          vid('tadeo-cafe.mp4', 'Café de Dolmabahçe', '9/16'),
          vid('tadeo-safari.mp4', 'Safari en Dubái', '9/16'),
          vid('tadeo-burj.mp4', 'Burj Khalifa', '9/16'),
          vid('tadeo-frame.mp4', 'The Frame', '9/16'),
          vid('tadeo-pods.mp4', 'The Pods', '9/16'),
          vid('tadeo-saona.mp4', 'Isla Saona', '9/16'),
        ] },
      ],
    },
    {
      id: 'posadena', title: 'La Posadeña', kicker: 'Ejercicio de rediseño · packaging de yerba mate',
      text: 'Un clásico de Misiones llevado a una edición de cosecha limitada: nuevo paquete, sesión de fotos y afiche para vía pública. Proyecto personal, sin relación con la marca.',
      blocks: [
        // Los dos paquetes sobre el papel marrón de la sesión: el original se corre y entra girando la caja nueva, en 3D con sus caras reales (runVersus). Imágenes en web/yerba/.
        { t: 'versus', dir: `${W}/yerba`, before: 'Original', after: 'Rediseño' },
        { t: 'row', items: [img('yerba-6', 'Paquete, mate y bolsa de arpillera', '3/2'), img('yerba-7', 'Paquete y bolsa de arpillera', '2/3')] },
        { t: 'row', items: [img('yerba-3', 'Lateral con instrucciones', '3/2'), img('yerba-5', 'Paquete y mate', '3/2')] },
        { t: 'row', items: [img('yerba-afiche', 'Afiche en vía pública', '1245/1600'), img('yerba-1', 'Paquete con mate y yerba', '3/2')] },
      ],
      extra: [img('yerba-2', 'Frente', '3/2'), img('yerba-4', 'El secreto de un mate diferente', '3/2')],
    },
    {
      id: 'mare', title: 'Mare', kicker: 'Redes y tienda online · mallas', dark: true,
      text: 'Contenido para una marca de mallas: posteos, historias, reels en stop motion y banners para la tienda online.',
      blocks: [
        { t: 'row', items: [img('mare-post-kayak', 'Posteo — malla naranja', '4/5'), img('mare-post-celeste', 'Posteo — malla celeste', '4/5'), img('mare-post-fucsia', 'Posteo — malla fucsia', '4/5'), img('mare-post-rosa', 'Posteo — malla rosa', '4/5')] },
        { t: 'row', items: [vid('mare-stopmotion.mp4', 'Reel stop motion', '9/16'), img('mare-post-naranja', 'Posteo — malla naranja', '4/5'), img('mare-post-envios', 'Posteo — envíos gratis', '4/5'), img('mare-post-cuotas', 'Posteo — 3 cuotas', '4/5'), vid('mare-reel.mp4', 'Reel', '9/16')] },
        { t: 'label', text: 'Historias' },
        { t: 'row', items: [img('mare-st-promo', 'Historia — promo lanzamiento', '9/16'), img('mare-st-celeste', 'Historia — malla celeste', '9/16'), img('mare-st-fucsia', 'Historia — malla fucsia', '9/16'), img('mare-st-off', 'Historia — 20% off', '9/16'), img('mare-st-cuotas', 'Historia — cuotas sin interés', '9/16'), img('mare-st-envio', 'Historia — envío gratis', '9/16')] },
        { t: 'label', text: 'Banners para la tienda online' },
        { t: 'row', items: [img('mare-banner-off', 'Banner web — 20% off', '16/9'), img('mare-banner-envio', 'Banner web — envío gratis', '16/9')] },
      ],
    },
    {
      id: 'posters', title: 'Pósters', kicker: 'Recitales, marcas, calle e infografía', cls: 'is-wall',
      blocks: [
        // Para sumar uno: el original en web/grande/<nombre>.jpg y su versión con textura de papel en web/pared/afiche-<nombre>.webp
        { t: 'wall', items: [
          afi(img('', 'GUTS World Tour', '1838/2600'), 'guts'), afi(img('', 'Naranjo Supremacy', '2024/2600'), 'naranjo'), afi(img('', 'Sin miedo al éxito', '1932/2600'), 'pussine'), afi(img('', 'Oreo Choco Torta — Dolce', '1828/2600'), 'dolce'),
          afi(img('', 'Miley', '1748/2480'), 'miley'), afi(img('', 'Kira', '1838/2600'), 'kira'), afi(img('', 'Billie Eilish', '1838/2600'), 'billie'), afi(img('', 'Neptuno — infografía', '1818/2600'), 'neptuno'),
        ] },
      ],
    },
    {
      id: 'animaciones', title: 'Animaciones', kicker: 'Canvas para Spotify, lyric videos y visuales', dark: true,
      blocks: [
        { t: 'label', text: 'Canvas para Spotify · 2D, 3D, mixed media y video · 2021' },
        { t: 'row', ratio: '9/16', items: [vid('canvas-2d.mp4', 'Canvas para Spotify — 2D', '9/16'), vid('canvas-3d.mp4', 'Canvas para Spotify — 3D', '9/16'), vid('canvas-mixmedia.mp4', 'Canvas para Spotify — mixed media', '1038/1762'), vid('canvas-video.mp4', 'Canvas para Spotify — video', '9/16')] },
        { t: 'label', text: 'Visuales musicales' },
        { t: 'row', ratio: '5/7', items: [vid('billie-blink.mp4', 'Blink-182', '5/7'), vid('billie-lyrics.mp4', 'Lyric video — Billie Eilish', '1/1'), vid('billie-motomami.mp4', 'Motomami', '5/7')] },
      ],
    },
  ],
};
