// Previsualización de las tarjetas de proyecto (al pasar el mouse): 5 piezas por proyecto, en orden. Cada una pasa sola.
// La tarjeta es vertical, 1080 × 1350 (4:5): usar piezas de esa medida, que la llenan enteras.
// src: imagen (desde assets/projects/) · art: título de una pieza en vector del proyecto · svg: pieza en vector suelta
// pos (opcional): qué parte se ve si la imagen no es 4:5
// La primera no debería ser el logo: viene justo después del logo a color y parece que la animación se trabó.
// bg (solo piezas en vector cuadradas): su propio color de fondo, que sigue hacia arriba y abajo
// llena: true (piezas en vector apaisadas): cubre la tarjeta; pierde fondo a los costados
import { mkTarjeta } from './almada-art.js';

const alc = '/assets/projects/Alcaraz%20Nutricionista/web';
const ficha = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350"><rect width="1080" height="1350" fill="#EDE9D0"/><image href="${alc}/ficha-portapapeles.webp" x="30" y="283" width="1020" height="784"/></svg>`;

export const previews = {
  pasitos: [
    { src: 'Pasitos/web/posteos/no-tenes-que-tener-todo-resuelto-hoy.jpg' },
    { src: 'Pasitos/web/carruseles/con-que-lentes-estas-viendo-la-tartamudez/01.jpg' },
    { src: 'Pasitos/web/posteos/hablar-no-es-lineal-monopoly.jpg' },
    { src: 'Pasitos/web/carruseles/hallloween/01.jpg' },
    { src: 'Pasitos/web/posteos/bingo-de-mitad-de-ano.jpg' },
  ],
  alcaraz: [
    { art: 'Comer bien es simple' },
    { src: 'Alcaraz%20Nutricionista/web/post-hola.jpg' },
    { svg: ficha },
    { art: 'Mito · el pan engorda' },
    { art: 'Receta · milanesas de berenjena' },
  ],
  plinth: [
    { art: 'Kit · portada' },
    { art: 'Entradas a la venta', bg: '#000000' },
    { src: 'Plinth/web/refugio.jpg' },
    { art: 'Premiere · Somewhere You Feel Free', bg: '#DE5521' },
    { art: 'Categoría · Conferencias', bg: '#EFB729' },
  ],
  'alcaraz-almada': [
    { art: 'Sobre · envío de cartas y documentación' },
    { svg: mkTarjeta.svg },
    { art: 'Hoja membretada · escritos, notas y presupuestos' },
    { art: 'Carpeta · para entregar escritos y documentación al cliente' },
    { src: 'Almada%20Estudio%20Juridico/web/carpeta.jpg' },
  ],
  griffe: [
    { art: 'Del boceto a la cancha' },
    { art: 'Temporada 2025' },
    { src: 'Griffe/web/post-remera.jpg' },
    { art: 'Kits para running clubs' },
    { art: 'Telas · portada' },
  ],
  popurri: [
    { src: 'popurri/web/poster-pussine.jpg' },
    { src: 'popurri/web/yerba-3.jpg' },
    { src: 'popurri/web/zaingo-post-2.jpg' },
    { src: 'popurri/web/vinilo-1.jpg', pos: '28% 50%' },
    { src: 'popurri/web/mare-post-kayak.jpg' },
  ],
};