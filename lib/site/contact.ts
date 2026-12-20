/**
 * Coordonnées publiques d'EcoleDigitale : source unique pour le pied de page,
 * le formulaire de démonstration, la page « merci » et le JSON-LD.
 *
 * Valeurs écrites dans le code (et non lues dans des variables d'environnement) pour que le
 * numéro WhatsApp, le téléphone et l'e-mail ne puissent plus diverger d'un environnement à l'autre.
 */

/** Numéro unique : téléphone et WhatsApp. */
export const CONTACT_PHONE_DISPLAY = '+225 01 01 51 01 36';
/** Format E.164 (JSON-LD, lien `tel:`). */
export const CONTACT_PHONE_E164 = '+2250101510136';
/** Format `wa.me` : chiffres seuls, sans « + ». */
export const CONTACT_WHATSAPP_NUMBER = '2250101510136';
export const CONTACT_EMAIL = 'ecoledigitale@allianceconsultants.net';

export const PUBLISHER = {
  /** Nom d'usage. */
  name: 'Alliance Consultants',
  /** Raison sociale, telle que publiée dans les mentions légales d'allianceconsultants.net. */
  legalName: 'Alliance Computer Consultants',
  /** Année de création de la société. */
  foundingYear: '2003',
  url: 'https://allianceconsultants.net',
  /** Identifiant d'entité, tel que le site allianceconsultants.net l'émet dans ses données structurées. */
  entityId: 'https://allianceconsultants.net#organization',
  /** Profils officiels de l'éditeur (ceux déclarés par allianceconsultants.net). */
  sameAs: [
    'https://www.linkedin.com/company/alliance-consultants-rci/',
    'https://www.facebook.com/ACC225',
    'https://www.youtube.com/@Envol_IA',
    'https://x.com/acc_225',
  ],
  city: 'Abidjan',
  country: "Côte d'Ivoire",
  /** Code pays ISO 3166-1 alpha-2 (JSON-LD). */
  countryCode: 'CI',
  /** Adresse postale publique (boîte postale, sans code postal). */
  postalAddress: {
    streetAddress: '23 BP 880 Abidjan 23',
    postOfficeBoxNumber: '23 BP 880',
    addressLocality: 'Abidjan',
    addressCountry: 'CI',
  },
} as const;

/** Adresse postale affichée dans le pied de page et la page « À propos ». */
export const PUBLIC_ADDRESS_LINE = "23 BP 880 Abidjan 23, Côte d'Ivoire";

/** Mention d'éditeur affichée dans le pied de page et la page « À propos ». */
export const PUBLISHER_NOTICE = `Édité par ${PUBLISHER.name}, ${PUBLISHER.city}, ${PUBLISHER.country}`;

/** Présentation de l'éditeur avec sa raison sociale, pour les pages « À propos » et « Confidentialité ». */
export const PUBLISHER_IDENTITY = `${PUBLISHER.name} (raison sociale : ${PUBLISHER.legalName}), éditeur de logiciels à ${PUBLISHER.city} depuis ${PUBLISHER.foundingYear}`;
