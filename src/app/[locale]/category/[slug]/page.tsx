import type { Metadata } from 'next';
import { buildCategoryHubMetadata, CategoryHubPage } from '@/components/category/category-hub-page';

// Igual que los hubs de fandom: sin searchParams ni cookies(), la página 1 de
// cada categoría entra a ISR bajo demanda (300 s) en vez de servir `no-store`.
// Las peticiones con `?page=N` se reescriben en `src/proxy.ts` a `/page/[page]`.
export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

type CategoryProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: CategoryProps): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildCategoryHubMetadata(locale, slug, 1);
}

export default async function LocalizedCategoryPage({ params }: CategoryProps) {
  const { locale, slug } = await params;
  return <CategoryHubPage locale={locale} slug={slug} page={1} />;
}
