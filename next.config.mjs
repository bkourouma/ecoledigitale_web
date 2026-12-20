import createMDX from '@next/mdx';

// Read only while building: Next serializes these headers into the production artifact.
const commitSha = process.env.APP_COMMIT_SHA;
const commitHeaders = commitSha?.length === 40 && /^[0-9a-f]{40}$/.test(commitSha)
  ? [{ key: "x-commit-sha", value: commitSha }]
  : [];

const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://analytics.allianceconsultants.net https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://analytics.allianceconsultants.net https://www.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  reactStrictMode: true,
  poweredByHeader: false,
  // Standalone output for Docker self-hosted deployment. Vercel ignores this.
  output: process.platform === 'win32' && !process.env.CI ? undefined : 'standalone',
  experimental: {
    mdxRs: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      ...(commitHeaders.length ? [{ source: "/(.*)", headers: commitHeaders }] : []),
      // CSP en mode rapport seul : elle signale les écarts sans rien bloquer. Les origines
      // listées sont celles réellement chargées par le site (Umami, Google Analytics, JSON-LD).
      { source: '/(.*)', headers: [{ key: 'Content-Security-Policy-Report-Only', value: CSP_REPORT_ONLY }] },
    ];
  },
  // Redirections permanentes en 301 (et non 308, valeur par défaut de `permanent: true`).
  async redirects() {
    return [
      // Listes par type : `/ressources?type=…` devient une page à URL propre.
      { source: '/ressources', has: [{ type: 'query', key: 'type', value: 'guides' }], destination: '/ressources/guides', statusCode: 301 },
      { source: '/ressources', has: [{ type: 'query', key: 'type', value: 'glossaire' }], destination: '/ressources/glossaire', statusCode: 301 },
      // Anciens modules, remplacés par le socle et les 4 packs.
      {
        source: '/modules/parcours-bts',
        destination: '/modules/ecoledigitale-higher',
        statusCode: 301,
      },
      {
        source: '/modules/parcours-superieur',
        destination: '/modules/ecoledigitale-higher',
        statusCode: 301,
      },
      {
        source: '/modules/proformation',
        destination: '/modules/ecoledigitale-virtual',
        statusCode: 301,
      },
      {
        source: '/modules/campus-live',
        destination: '/modules/ecoledigitale-virtual',
        statusCode: 301,
      },
      // Ancienne étude de cas fictive, supprimée : aucune étude de cas n'est publiée.
      {
        source: '/ressources/etudes-de-cas/exemple-institut-bts',
        destination: '/ressources',
        statusCode: 301,
      },
      // Articles d'actualité sans rapport avec l'offre, retirés (qualité du site aux yeux de Google).
      ...['actu-cndh-geneve-education-numerique', 'actu-cote-d-ivoire-consommation-innovation-education'].map((slug) => ({
        source: `/ressources/blog/${slug}`,
        destination: '/blog',
        statusCode: 301,
      })),
      // Définitions du cadre français (Qualiopi, RNCP, alternance), retirées du glossaire.
      ...['qualiopi', 'referentiel-rncp', 'alternance'].map((slug) => ({
        source: `/ressources/glossaire/${slug}`,
        destination: '/ressources/glossaire',
        statusCode: 301,
      })),
    ];
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

export default withMDX(nextConfig);
