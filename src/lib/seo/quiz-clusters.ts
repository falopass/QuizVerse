/**
 * Clústeres temáticos guiados por Google Search Console (28 días al
 * 2026-12-13) para el enlazado interno «Quizzes relacionados» de las fichas.
 *
 * Puro, sin I/O: cada clúster declara solo slugs en inglés ya publicados; la
 * versión española se deriva del mapa versionado de pares en↔es, así los dos
 * idiomas enlazan siempre el mismo grupo y el hreflang no se desalinea. La
 * capa de datos filtra después por los slugs realmente publicados.
 */

import { getEquivalentQuizSlug } from '@/lib/data/quiz-locale-map';
import type { Locale } from '@/lib/i18n/dictionaries';

export interface QuizTopicCluster {
  id: string;
  label: Record<Locale, string>;
  /** Respuesta directa (*answer-first*) visible sobre los enlaces del clúster. */
  summary: Record<Locale, string>;
  /** Slugs en inglés; el orden es el de prioridad del enlazado. */
  en: readonly string[];
}

export const QUIZ_TOPIC_CLUSTERS: readonly QuizTopicCluster[] = [
  {
    // GSC: "2026 pop culture quiz" (22 imp, pos 9), "pop culture quiz 2026" (18 imp, pos 8).
    id: 'pop-culture-2026',
    label: { en: '2026 pop culture quizzes', es: 'Quizzes de cultura pop 2026' },
    summary: {
      en: 'Looking for a 2026 pop culture quiz? These free trivia quizzes cover the movies, streaming, gaming and viral moments of the year, with no signup and instant results.',
      es: '¿Buscas un quiz de cultura pop 2026? Estas trivias gratis repasan el cine, el streaming, los videojuegos y los momentos virales del año, sin registro y con resultado al instante.',
    },
    en: [
      'en-2026-pop-culture-timeline-trivia',
      'en-2026-movie-culture-trivia',
      'en-2026-streaming-culture-trivia',
      'en-2026-gaming-hype-trivia',
      'en-2000s-pop-culture-trivia',
    ],
  },
  {
    // GSC: Hunter x Hunter (pos 21), Tokyo Revengers (pos 7–36), "attack on titan ball knowledge".
    id: 'anime',
    label: { en: 'Anime quizzes', es: 'Quizzes de anime' },
    summary: {
      en: 'Which anime character are you, and how much do you really know? Free personality tests and trivia for Hunter x Hunter, Tokyo Revengers, Attack on Titan and Bleach.',
      es: '¿Qué personaje de anime eres y cuánto sabes de verdad? Tests de personalidad y trivias gratis de Hunter x Hunter, Tokyo Revengers, Attack on Titan y Bleach.',
    },
    en: [
      'en-which-hunter-x-hunter-character-are-you',
      'en-which-tokyo-revengers-character-are-you',
      'en-tokyo-revengers-trivia',
      'en-attack-on-titan-fan-trivia-challenge',
      'en-how-deep-does-your-attack-on-titan-knowledge-go',
      'en-what-role-would-you-play-inside-attack-on-titan',
      'en-bleach-anime-quiz',
    ],
  },
  {
    // GSC: Dune (pos 7,8), Invincible ES (pos 7,4–7,6), Hunger Games y Disney (pos 48–50).
    id: 'screen-fandoms',
    label: { en: 'Movie and TV fandom quizzes', es: 'Quizzes de fandoms de cine y series' },
    summary: {
      en: 'Find your character in Dune, The Hunger Games, Disney or Invincible, then test your fan knowledge with free trivia. No signup and instant results.',
      es: 'Descubre tu personaje en Dune, Los Juegos del Hambre, Disney o Invincible y pon a prueba lo que sabes con trivias gratis. Sin registro y con resultado al instante.',
    },
    en: [
      'en-what-role-would-you-play-inside-dune',
      'en-how-deep-does-your-dune-knowledge-go',
      'en-which-hunger-games-character-am-i-quiz',
      'en-what-disney-character-are-you-quiz',
      'en-how-deep-does-your-invincible-knowledge-go',
      'en-invincible-fan-trivia-challenge',
    ],
  },
  {
    // GSC: Pokémon (pos 3,6), Among Us (pos 5,3–9), Valorant ES (pos 7,4).
    id: 'gaming-fandoms',
    label: { en: 'Video game quizzes', es: 'Quizzes de videojuegos' },
    summary: {
      en: 'Which Among Us role are you, and how well do you know Pokémon or Valorant? Free gaming personality tests and trivia with instant results.',
      es: '¿Qué rol de Among Us eres y cuánto sabes de Pokémon o Valorant? Tests de personalidad y trivias gamer gratis, con resultado al instante.',
    },
    en: [
      'en-which-among-us-role-are-you',
      'en-among-us-trivia',
      'en-how-deep-does-your-pokemon-knowledge-go',
      'en-pokemon-fan-trivia-challenge',
      'en-valorant-trivia',
    ],
  },
  {
    // GSC: "are we compatible quiz" (12 imp, pos 63), "attachment project quiz" (pos 43).
    id: 'relationships',
    label: { en: 'Compatibility and attachment quizzes', es: 'Tests de pareja y apego' },
    summary: {
      en: 'Are you two compatible? Take a couple compatibility quiz, an attachment style test or a communication style quiz. Free, no signup and meant for fun, not diagnosis.',
      es: '¿Son compatibles? Haz el test de compatibilidad de pareja, el de estilo de apego o el de estilo de comunicación. Gratis, sin registro y para entretenerse, no para diagnosticar.',
    },
    en: ['en-are-you-compatible-quiz', 'en-attachment-style-test', 'en-communication-style-test'],
  },
  {
    // GSC: "money quiz questions" (4 imp, 100 % CTR, pos 25).
    id: 'money',
    label: { en: 'Money quizzes', es: 'Quizzes sobre dinero' },
    summary: {
      en: 'Money quiz questions on banknotes, coins, legal tender, the history of money and world currencies. Free trivia with the correct answers revealed as you play.',
      es: 'Preguntas sobre billetes, monedas, curso legal, la historia del dinero y las monedas del mundo. Trivias gratis que revelan la respuesta correcta mientras juegas.',
    },
    en: ['en-money-trivia', 'en-history-of-money-trivia', 'en-world-currencies-trivia'],
  },
];

/** Slugs del clúster en el idioma pedido (la versión `es` sale del mapa de pares). */
export function clusterSlugs(cluster: QuizTopicCluster, locale: Locale): string[] {
  if (locale === 'en') return [...cluster.en];
  return cluster.en
    .map((slug) => getEquivalentQuizSlug(slug, 'es'))
    .filter((slug): slug is string => Boolean(slug));
}

/** Clúster al que pertenece un quiz en su idioma, o `null`. */
export function findQuizCluster(slug: string, locale: Locale): QuizTopicCluster | null {
  const hit = QUIZ_TOPIC_CLUSTERS.find((cluster) => clusterSlugs(cluster, locale).includes(slug));
  return hit ?? null;
}

/**
 * Hermanos publicados del clúster en orden de prioridad, sin el quiz actual.
 * Un slug fuera de `publishedSlugs` nunca se enlaza: sería un 404 anunciado.
 */
export function selectClusterSlugs(
  cluster: QuizTopicCluster,
  locale: Locale,
  publishedSlugs: ReadonlySet<string>,
  currentSlug: string | null = null,
  limit = 6
): string[] {
  if (limit <= 0) return [];
  return clusterSlugs(cluster, locale)
    .filter((slug) => slug !== currentSlug && publishedSlugs.has(slug))
    .slice(0, limit);
}
