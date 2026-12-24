// Fuente única de todos los trabajos (destacados y archivo).
//
// kind:  'full'    → tiene página propia en /project/:slug
//        'compact' → ficha breve dentro del archivo, sin página
//        'gallery' → grupo de piezas sueltas dentro del archivo, sin página
//
// Campos de contenido (todos opcionales; vacío = módulo oculto):
//   cover, logo: media | year, services[] | description, objectives[], concept
//   logoVariants[], applications[], mockups[], gallery[], social[], videos[]: media[]
//   palette[]: { name, value } | typography[]: { family, role }
//   graphics[]: media[]
//   modules[]: orden personalizado de módulos (ver src/modules/project-modules.js)
//
// media = { src, alt, ratio: '4/3', size: 'full' | 'half' | 'auto', type: 'image' | 'video', poster }

import { pasitos } from './pasitos.js';
import { plinth } from './plinth.js';
import { griffe } from './griffe.js';
import { popurri } from './popurri.js';
import { alcaraz } from './alcaraz.js';
import { almada } from './almada.js';

const featuredBase = (slug, title, sector) => ({
  slug, title, client: title, sector, kind: 'full', categories: ['branding'],
});

export const projects = [
  { ...featuredBase('pasitos', 'Pasitos', ''), ...pasitos }, // contenido real: src/data/pasitos.js
  { ...featuredBase('alcaraz', 'Alcaraz', 'Nutricionista'), ...alcaraz }, // contenido real: src/data/alcaraz.js
  { ...featuredBase('plinth', 'Plinth', 'Festival de cine'), ...plinth }, // contenido real: src/data/plinth.js
  { ...featuredBase('alcaraz-almada', 'Alcaraz & Almada', 'Estudio jurídico'), ...almada }, // contenido real: src/data/almada.js
  { ...featuredBase('griffe', 'Griffe', 'Indumentaria deportiva'), ...griffe }, // contenido real: src/data/griffe.js
  { ...featuredBase('popurri', 'Popurrí', 'Piezas sueltas'), ...popurri }, // muro mezclado: src/data/popurri.js + replica/js/mix.js
  // Trabajos reales adicionales: agregarlos aquí. (Los de demo viven en src/demo/content.js.)
  // Proyecto personal: personal: true.
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const byCategory = (slug) => (slug ? projects.filter((p) => p.categories?.includes(slug)) : projects);
export const pageProjects = (order) => {
  // Orden de navegación anterior/siguiente: destacados primero, luego el resto con página.
  const full = projects.filter((p) => p.kind === 'full');
  return [...order.map(getProject).filter(Boolean), ...full.filter((p) => !order.includes(p.slug))];
};
