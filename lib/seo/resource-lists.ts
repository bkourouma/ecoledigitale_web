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
