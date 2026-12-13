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
import { getEquivalentQuizSlug } from '@/lib/data/quiz-locale-map';
import type { Locale } from '@/lib/i18n/dictionaries';
import { selectCategoryNeighbors, selectRelatedFandoms } from '@/lib/seo/internal-links';
import { findQuizCluster, selectClusterSlugs } from '@/lib/seo/quiz-clusters';
import { QUIZ_SEO_OVERRIDES } from '@/lib/seo/quiz-metadata';
import {
  STRIKING_DISTANCE_FANDOM_SLUGS,
  STRIKING_DISTANCE_QUIZ_SLUGS,
} from '@/lib/seo/search-demand';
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

export interface QuizClusterBlock {
  id: string;
  label: string;
  summary: string;
  links: InternalQuizLink[];
}

const FANDOM_DEMAND_RANK: ReadonlyMap<string, number> = new Map(
  STRIKING_DISTANCE_FANDOM_SLUGS.map((slug, index) => [slug, index] as const)
);

function prioritizeFandomDemand<T extends { slug: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    const aRank = FANDOM_DEMAND_RANK.get(a.slug) ?? FANDOM_DEMAND_RANK.size;
    const bRank = FANDOM_DEMAND_RANK.get(b.slug) ?? FANDOM_DEMAND_RANK.size;
    return aRank - bRank;
  });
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
  if (quizzes.length === 0 || limit <= 0) return [];

  const inCategory = categorySlug
    ? quizzes.filter((quiz) => quiz.category?.slug === categorySlug)
    : [];
  const pool = inCategory.length >= 2 ? inCategory : quizzes;
  const exclude = new Set(excludeSlugs);
  const bySlug = new Map(pool.map((quiz) => [quiz.slug, quiz] as const));
  const priority: ExploreCardQuiz[] = [];
  const prioritySlots = Math.min(2, limit);

  // Las páginas con demanda observada reciben los dos primeros enlaces del
  // bloque cuando pertenecen al mismo pool temático; el anillo cíclico completa
  // el resto para no convertir la ficha en un listado estático de campañas.
  for (const slug of STRIKING_DISTANCE_QUIZ_SLUGS) {
    if (priority.length >= prioritySlots) break;
    if (slug === currentSlug || exclude.has(slug)) continue;
    const quiz = bySlug.get(slug);
    if (!quiz) continue;
    priority.push(quiz);
    exclude.add(slug);
  }

  const neighbors = selectCategoryNeighbors(pool, currentSlug, {
    excludeSlugs: exclude,
    limit: Math.max(0, limit - priority.length),
  });

  return [...priority, ...neighbors].map((quiz) => ({
    slug: quiz.slug,
    title: QUIZ_SEO_OVERRIDES[quiz.slug]?.title ?? quiz.title,
    quiz_type: quiz.quiz_type,
  }));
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
  const candidateLimit = Math.max(limit, hubs.size);
  const selected =
    categorySlug === 'trivia' || categorySlug === 'personality'
      ? selectRelatedFandoms(hubs.values(), { quizType: categorySlug, limit: candidateLimit })
      : selectRelatedFandoms(hubs.values(), {
          categorySlug,
          categoryOnly: true,
          limit: candidateLimit,
        });
  const prioritized = prioritizeFandomDemand(selected);
  const visible = prioritized.slice(0, limit);

  return visible.map((hub) => ({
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

function toInternalLink(quiz: ExploreCardQuiz): InternalQuizLink {
  return {
    slug: quiz.slug,
    title: QUIZ_SEO_OVERRIDES[quiz.slug]?.title ?? quiz.title,
    quiz_type: quiz.quiz_type,
  };
}

/**
 * Bloque «Quizzes relacionados» del clúster temático GSC de la ficha: solo
 * hermanos publicados en el mismo idioma, en el orden de prioridad del clúster.
 * Sin clúster o sin hermanos publicados devuelve `null` y la ficha no cambia.
 */
export async function getQuizClusterBlock(
  locale: Locale,
  currentSlug: string,
  limit = 6
): Promise<QuizClusterBlock | null> {
  const cluster = findQuizCluster(currentSlug, locale);
  if (!cluster) return null;

  const quizzes = await getCachedExploreQuizzes(locale);
  if (quizzes.length === 0) return null;

  const bySlug = new Map(quizzes.map((quiz) => [quiz.slug, quiz] as const));
  const slugs = selectClusterSlugs(cluster, locale, new Set(bySlug.keys()), currentSlug, limit);
  const links = slugs.flatMap((slug) => {
    const quiz = bySlug.get(slug);
    return quiz ? [toInternalLink(quiz)] : [];
  });
  if (links.length === 0) return null;

  return {
    id: cluster.id,
    label: cluster.label[locale],
    summary: cluster.summary[locale],
    links,
  };
}

/**
 * Par traducido de un quiz solo si está publicado en el otro idioma (misma
 * doble comprobación que el hreflang de la ficha y del sitemap).
 */
export async function getPublishedQuizCounterpart(
  locale: Locale,
  slug: string
): Promise<InternalQuizLink | null> {
  const other: Locale = locale === 'es' ? 'en' : 'es';
  const counterpartSlug = getEquivalentQuizSlug(slug, other);
  if (!counterpartSlug) return null;

  const quizzes = await getCachedExploreQuizzes(other);
  const quiz = quizzes.find((item) => item.slug === counterpartSlug);
  return quiz ? { slug: quiz.slug, title: quiz.title, quiz_type: quiz.quiz_type } : null;
}
