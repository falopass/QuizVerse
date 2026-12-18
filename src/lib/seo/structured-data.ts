import type { Locale } from '@/lib/i18n/dictionaries';
import type { Category, Quiz } from '@/types/quiz';
import { getLocalizedDifficultyLabel, getLocalizedTypeLabel } from '@/lib/i18n/catalog';
import {
  BRAND_LOGO,
  CONTACT_EMAIL,
  CREATOR_NAME,
  CREATOR_SAME_AS,
  ORGANIZATION_SAME_AS,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  safePath,
} from './site';

export type JsonLdNode = Record<string, unknown>;

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': JsonLdNode[];
}

/** Wraps nodes into a single valid graph. One block per page, by design. */
export function buildGraph(nodes: Array<JsonLdNode | null | undefined>): JsonLdGraph {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter((node): node is JsonLdNode => Boolean(node)),
  };
}

export function founderPersonNode(locale: Locale = 'en'): JsonLdNode {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: CREATOR_NAME,
    url: `${SITE_URL}/${locale}/about`,
    jobTitle:
      locale === 'es'
        ? 'Desarrollador y creador de QuizVerse'
        : 'Developer and creator of QuizVerse',
    worksFor: { '@id': `${SITE_URL}/#organization` },
    sameAs: [...CREATOR_SAME_AS],
  };
}

export function organizationNode(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'QuizVerse.org',
    url: SITE_URL,
    description:
      'Independent multilingual web platform for free trivia quizzes and personality tests in English and Spanish at quizverse.org, distinct from other products named QuizVerse.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: CONTACT_EMAIL,
      availableLanguage: ['en', 'es'],
    },
    knowsAbout: [
      'Online trivia quizzes',
      'Personality tests',
      'Pop culture quizzes',
      'Multilingual quiz games',
    ],
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: BRAND_LOGO,
      contentUrl: BRAND_LOGO,
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    image: { '@id': `${SITE_URL}/#logo` },
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: CREATOR_NAME,
      url: `${SITE_URL}/en/about`,
    },
    sameAs: [...ORGANIZATION_SAME_AS],
  };
}

export function websiteNode(locale: Locale): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: 'QuizVerse.org',
    description:
      'Independent multilingual web platform for free trivia quizzes and personality tests in English and Spanish at quizverse.org — distinct from other products named QuizVerse.',
    // Un solo @id para todo el sitio: declarar ambos idiomas evita que /en y
    // /es emitan el mismo nodo WebSite con `inLanguage` contradictorio.
    inLanguage: locale === 'es' ? ['es', 'en'] : ['en', 'es'],
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbNode(items: BreadcrumbItem[]): JsonLdNode | null {
  if (items.length < 2) return null;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function itemListNode(
  items: Array<{ name: string; path: string }>,
  locale: Locale,
  name?: string
): JsonLdNode | null {
  if (items.length === 0) return null;
  return {
    '@type': 'ItemList',
    name: name ?? (locale === 'es' ? 'Quizzes de QuizVerse' : 'QuizVerse quizzes'),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function categoryPath(locale: Locale, slug: string): string {
  return `/${locale}/category/${safePath(slug)}`;
}

export function quizPath(locale: Locale, slug: string): string {
  return `/${locale}/quiz/${safePath(slug)}`;
}

/** ISO-8601 duration, e.g. 4 minutes → `PT4M`. */
export function isoDuration(minutes: number): string {
  const safe = Math.max(1, Math.round(minutes || 1));
  return `PT${safe}M`;
}

export interface QuizSchemaOptions {
  quiz: Quiz;
  locale: Locale;
  category: Category | null;
  description: string;
  imageUrl: string;
}

export function quizNode({
  quiz,
  locale,
  category,
  description,
  imageUrl,
}: QuizSchemaOptions): JsonLdNode {
  const url = absoluteUrl(quizPath(locale, quiz.slug));

  return {
    '@type': 'Quiz',
    '@id': `${url}#quiz`,
    url,
    name: quiz.title,
    description,
    inLanguage: quiz.language === 'es' ? 'es' : 'en',
    isAccessibleForFree: true,
    numberOfQuestions: quiz.questions.length || undefined,
    timeRequired: isoDuration(quiz.estimated_minutes),
    educationalLevel: getLocalizedDifficultyLabel(quiz.difficulty, locale),
    learningResourceType: getLocalizedTypeLabel(quiz.quiz_type, locale),
    ...(category ? { about: { '@type': 'Thing', name: category.name } } : {}),
    ...(quiz.tags.length > 0 ? { keywords: quiz.tags.slice(0, 8).join(', ') } : {}),
    image: {
      '@type': 'ImageObject',
      url: imageUrl,
      width: 1200,
      height: 630,
    },
    ...(quiz.published_at ? { datePublished: quiz.published_at } : {}),
    ...((quiz.updated_at ?? quiz.published_at)
      ? { dateModified: quiz.updated_at ?? quiz.published_at }
      : {}),
    ...(quiz.plays_count > 0
      ? {
          interactionStatistic: {
            '@type': 'InteractionCounter',
            interactionType: 'https://schema.org/PlayAction',
            userInteractionCount: quiz.plays_count,
          },
        }
      : {}),
    author: quiz.creator?.username
      ? {
          '@type': 'Person',
          name: `@${quiz.creator.username}`,
          url: absoluteUrl(`/${locale}/profile/${encodeURIComponent(quiz.creator.username)}`),
        }
      : { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };
}

export function webPageNode(path: string, locale: Locale, name: string): JsonLdNode {
  return {
    '@type': 'WebPage',
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    inLanguage: locale === 'es' ? 'es' : 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };
}

export function faqNode(items: Array<{ question: string; answer: string }>): JsonLdNode | null {
  if (items.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
