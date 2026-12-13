/**
 * Puente cacheado de enlazado interno entre quizzes, categorías y fandoms.
 *
 * Reutiliza `getExplorePayload(locale)` (ya cacheado 3600 s por idioma y
 * compartido con el explorador y `getQuizFandom`), así que no añade consultas
 * extra a Supabase ni rompe páginas en tests con mocks parciales.
 */

import 'server-only';

import { cache } from 'react';
import { buildFandomHubs } from '@/lib/content/franchise';
import * as publicData from '@/lib/data/public';
import type { Locale } from '@/lib/i18n/dictionaries';
import { selectCategoryNeighbors, selectRelatedFandoms } from '@/lib/seo/internal-links';
import type { ExploreCardQuiz, QuizType } from '@/types/quiz';

export interface InternalQuizLink {
  slug: string;
  title: string;
  quiz_type: QuizType;
}

export interface InternalFandomLink {
  slug: string;
  name: string;
  count: number;
}

const getCachedExploreQuizzes = cache(async (locale: Locale): Promise<ExploreCardQuiz[]> => {
  try {
    const getExplorePayload = publicData.getExplorePayload;
    if (typeof getExplorePayload !== 'function') return [];
    const payload = await getExplorePayload(locale);
    return Array.isArray(payload?.quizzes) ? payload.quizzes : [];
  } catch {
    return [];
  }
});

/**
 * Vecinos deterministas en la misma categoría (o en el idioma si el quiz no
 * tiene categoría suficiente) para aplanar la profundidad de rastreo en las
 * fichas de quiz sin repetir tarjetas ya visibles en relacionados o fandom.
 */
export async function getQuizCategoryNeighbors(
  locale: Locale,
  currentSlug: string,
  categorySlug: string | null | undefined,
  excludeSlugs: readonly string[] = [],
  limit = 6
): Promise<InternalQuizLink[]> {
  const quizzes = await getCachedExploreQuizzes(locale);
  if (quizzes.length === 0) return [];

  const inCategory = categorySlug
    ? quizzes.filter((quiz) => quiz.category?.slug === categorySlug)
    : [];
  const pool = inCategory.length >= 2 ? inCategory : quizzes;
  const exclude = new Set(excludeSlugs);

  return selectCategoryNeighbors(pool, currentSlug, { excludeSlugs: exclude, limit }).map(
    (quiz) => ({
      slug: quiz.slug,
      title: quiz.title,
      quiz_type: quiz.quiz_type,
    })
  );
}

/**
 * Hubs de fandom indexables relevantes para una categoría de tema o tipo
 * (`trivia` / `personality`), para exponer los sub-hubs desde `/category/[slug]`.
 */
export async function getCategoryFandomHubs(
  locale: Locale,
  categorySlug: string,
  limit = 12
): Promise<InternalFandomLink[]> {
  const quizzes = await getCachedExploreQuizzes(locale);
  if (quizzes.length === 0) return [];

  const hubs = buildFandomHubs(quizzes, locale);
  const selected =
    categorySlug === 'trivia' || categorySlug === 'personality'
      ? selectRelatedFandoms(hubs.values(), { quizType: categorySlug, limit })
      : selectRelatedFandoms(hubs.values(), {
          categorySlug,
          categoryOnly: true,
          limit,
        });

  return selected.map((hub) => ({
    slug: hub.slug,
    name: hub.name,
    count: hub.quizzes.length,
  }));
}

/**
 * Hubs de fandom hermanos para conectar `/[locale]/fandom/[slug]` entre sí
 * (priorizando la misma categoría dominante y cerrando con vecinos cíclicos).
 */
export async function getSiblingFandomHubs(
  locale: Locale,
  currentSlug: string,
  dominantCategorySlug: string | null | undefined,
  limit = 8
): Promise<InternalFandomLink[]> {
  const quizzes = await getCachedExploreQuizzes(locale);
  if (quizzes.length === 0) return [];

  const hubs = buildFandomHubs(quizzes, locale);
  const selected = selectRelatedFandoms(hubs.values(), {
    excludeSlug: currentSlug,
    categorySlug: dominantCategorySlug ?? null,
    categoryOnly: false,
    limit,
  });

  return selected.map((hub) => ({
    slug: hub.slug,
    name: hub.name,
    count: hub.quizzes.length,
  }));
}
