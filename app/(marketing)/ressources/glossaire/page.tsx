import type { Metadata } from 'next';
import { ResourceTypePage } from '@/components/ressources/ResourceTypePage';
import { buildMetadata } from '@/lib/seo/metadata';
import { TYPE_LIST_PATHS, TYPE_LIST_SEO } from '@/lib/seo/resource-lists';

export const metadata: Metadata = buildMetadata({
  ...TYPE_LIST_SEO.glossaire,
  path: TYPE_LIST_PATHS.glossaire,
});

export default function GlossairePage() {
  return <ResourceTypePage type="glossaire" />;
}
