import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { ResourceCard } from '@/components/ressources/ResourceCard';
import { getAllResources } from '@/lib/content/resources';
import { buildBreadcrumbList } from '@/lib/seo/jsonld';
import {
  FEATURED_BLOG_GUIDE_SLUGS,
  TYPE_LIST_PATHS,
  TYPE_LIST_SEO,
} from '@/lib/seo/resource-lists';

interface ResourceTypePageProps {
  type: keyof typeof TYPE_LIST_PATHS;
}

/**
 * Page de liste d'un type de ressource (guides, glossaire) à URL propre.
 * Remplace `/ressources?type=…` : la canonique et le fil d'Ariane pointent ici.
 */
export function ResourceTypePage({ type }: ResourceTypePageProps) {
  const seo = TYPE_LIST_SEO[type];
  const path = TYPE_LIST_PATHS[type];
  const published = getAllResources();
  const items = published.filter((b) => b.frontmatter.type === type);
  const featured =
    type === 'guides'
      ? published.filter(
          (b) =>
            b.frontmatter.type === 'blog' &&
            (FEATURED_BLOG_GUIDE_SLUGS as readonly string[]).includes(b.frontmatter.slug),
        )
      : [];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: 'Accueil', url: '/' },
          { name: 'Ressources', url: '/ressources' },
          { name: seo.title, url: path },
        ])}
      />

      <section className="relative">
        <div className="container-content py-16 md:py-20">
          <nav aria-label="Fil d'Ariane" className="text-ink-muted text-sm">
            <Link href="/ressources" className="hover:underline">
              Ressources
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{seo.title}</span>
          </nav>
          <h1 className="font-display text-display-md text-primary-800 mt-3 font-bold">
            {seo.title}
          </h1>
          <p className="text-ink-muted mt-5 max-w-prose text-lg leading-relaxed">
            {seo.description}
          </p>
          <p className="text-ink-muted mt-4 max-w-prose text-lg leading-relaxed">
            Toutes les ressources sont regroupées sur{' '}
            <Link
              href="/ressources"
              className="text-primary-700 hover:bg-marker-soft font-bold underline decoration-2 underline-offset-4"
            >
              la page Ressources
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="container-content space-y-14 py-12">
        {items.length === 0 ? (
          <p className="text-ink-muted">Aucune ressource publiée pour le moment.</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((bundle) => (
              <ResourceCard
                key={`${bundle.frontmatter.type}/${bundle.frontmatter.slug}`}
                bundle={bundle}
              />
            ))}
          </ul>
        )}

        {featured.length > 0 && (
          <div>
            <h2 className="font-display text-primary-800 text-3xl font-bold">
              Guides de référence du blog
            </h2>
            <p className="text-ink-muted mt-3 max-w-prose text-lg leading-relaxed">
              Des articles de fond pour choisir un logiciel de gestion scolaire, publiés sur le blog
              d&apos;EcoleDigitale.
            </p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((bundle) => (
                <ResourceCard
                  key={`${bundle.frontmatter.type}/${bundle.frontmatter.slug}`}
                  bundle={bundle}
                />
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
