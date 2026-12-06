import type { Metadata } from 'next';
import { buildCategoryHubMetadata, CategoryHubPage } from '@/components/category/category-hub-page';
import { parsePageParam } from '@/lib/data/quiz-pagination';

type PaginatedCategoryProps = {
  params: Promise<{ locale: string; slug: string; page: string }>;
};

function parseRoutePage(raw: string): number | null {
  try {
    return parsePageParam(decodeURIComponent(raw));
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PaginatedCategoryProps): Promise<Metadata> {
  const { locale, slug, page } = await params;
  return buildCategoryHubMetadata(locale, slug, parseRoutePage(page));
}

export default async function LocalizedCategoryPaginatedPage({ params }: PaginatedCategoryProps) {
  const { locale, slug, page } = await params;
  return <CategoryHubPage locale={locale} slug={slug} page={parseRoutePage(page)} />;
}
