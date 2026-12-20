/**
 * Pages de liste par type (`?type=guides`, `?type=glossaire`) : de vraies pages distinctes, avec
 * leur propre titre, description et canonique (elles ne pointent plus vers `/ressources`).
 * Le blog a sa page dédiée `/blog` : `?type=blog` y est redirigé (voir `app/(marketing)/ressources/page.tsx`).
 */
export const TYPE_LIST_SEO = {
  guides: {
    title: 'Guides pratiques de gestion scolaire',
    description:
      'Guides pour choisir, déployer et utiliser un logiciel de gestion scolaire en Côte d’Ivoire : bulletins, frais de scolarité, établissements privés.',
  },
  glossaire: {
    title: 'Glossaire scolaire ivoirien',
    description:
      'Les termes de la vie scolaire en Côte d’Ivoire expliqués simplement : CEPE, BEPC, BAC, BTS, MGA, conseil de classe et LMS.',
  },
} as const;

/** Chemins canoniques des listes par type (remplacent `/ressources?type=…`, redirigé en 301). */
export const TYPE_LIST_PATHS = {
  guides: '/ressources/guides',
  glossaire: '/ressources/glossaire',
} as const;

/**
 * Guides publiés sur le blog (type `blog`) mis en avant sur la page `/ressources/guides` :
 * liens internes vers les pages à faible LinkRank relevées à l'audit technique.
 */
export const FEATURED_BLOG_GUIDE_SLUGS = [
  'guide-logiciel-de-gestion-college-lycee',
  'guide-logiciel-de-gestion-d-ecole-privee',
  'guide-logiciel-de-gestion-scolaire-cote-d-ivoire',
  'guide-portail-parents-d-eleves',
] as const;
