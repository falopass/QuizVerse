import type { Metadata } from 'next';
import { buildCategoryHubMetadata, CategoryHubPage } from '@/components/category/category-hub-page';

// Igual que los hubs de fandom: sin searchParams ni cookies(), la página 1 de
// cada categoría entra a ISR (1 h) en vez de servir `no-store`; los cambios de
// quizzes la invalidan al instante vía revalidateQuizPages().
// Las peticiones con `?page=N` se reescriben en `src/proxy.ts` a `/page/[page]`.
export const revalidate = 3600;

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
  return CategoryHubPage({ locale, slug, page: 1 });
}
