// Categorías del archivo. Agregar/quitar/reordenar aquí: Index, filtros y rutas /work/:slug se actualizan solos.
// tags: subcategorías que se muestran junto a la categoría en el Index (null = pendiente).
export const categories = [
  { slug: 'branding', label: 'Branding', tags: null },
  { slug: 'logofolio', label: 'Logofolio', tags: null },
  { slug: 'social-media', label: 'Social Media', tags: null },
  { slug: 'multimedia', label: 'Motion & Multimedia', tags: null },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
