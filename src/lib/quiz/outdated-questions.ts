/**
 * Trivias cuyas preguntas guardadas en la base están inventadas o hablan de
 * rumores ya resueltos. La revisión del 28-12-2026 las contrastó con fuentes
 * públicas; mientras no se reemplacen, la ficha lo dice con claridad.
 *
 * La detección usa un fragmento de una de esas preguntas: cuando el lote de la
 * base se corrige, el fragmento deja de aparecer y el aviso se retira solo.
 */

import type { Question } from '@/types/quiz';

export type OutdatedQuestionsKind = 'invented' | 'outdated';

const OUTDATED_QUESTION_MARKERS: Readonly<
  Record<string, { kind: OutdatedQuestionsKind; marker: string }>
> = {
  'en-2026-pop-culture-timeline-trivia': { kind: 'invented', marker: 'Neon Horizon' },
  'es-trivia-de-la-linea-de-tiempo-de-la-cultura-pop-2026': {
    kind: 'invented',
    marker: 'rompiendo récords de taquilla en su primer fin de semana',
  },
  'en-2026-gaming-hype-trivia': { kind: 'invented', marker: 'time-travel mechanics' },
  'es-trivia-del-hype-gamer-2026': { kind: 'invented', marker: 'Eternal Eclipse' },
  'en-2026-movie-culture-trivia': { kind: 'invented', marker: 'viral dance trend on TikTok' },
  'es-trivia-de-cultura-de-cine-2026': { kind: 'invented', marker: 'anunció su retiro en 2025' },
  'en-2026-streaming-culture-trivia': { kind: 'invented', marker: 'Instant Replay' },
  'es-trivia-de-cultura-de-streaming-2026': { kind: 'invented', marker: 'Código Maya' },
  'en-spring-2026-anime-fan-trivia': { kind: 'invented', marker: 'Steel Dawn' },
  'es-trivia-fan-del-anime-primavera-2026': { kind: 'invented', marker: 'Yoshiyuki Tomino' },
  'en-viral-internet-moments-trivia-2024-2026': {
    kind: 'invented',
    marker: 'accidentally revealing a major spoiler',
  },
  'es-trivia-de-momentos-virales-de-internet-2024-2026': {
    kind: 'invented',
    marker: 'un político dijo una frase en vivo',
  },
  'en-nintendo-switch-2-fan-trivia-challenge': {
    kind: 'outdated',
    marker: 'rumored release window',
  },
  'en-how-deep-does-your-nintendo-switch-2-knowledge-go': {
    kind: 'outdated',
    marker: 'rumored release window',
  },
  'es-trivia-fan-de-nintendo-switch-2': { kind: 'outdated', marker: 'se rumorea con más fuerza' },
  'es-que-tan-profundo-llega-tu-conocimiento-de-nintendo-switch-2': {
    kind: 'outdated',
    marker: 'más rumoreada para la Switch 2',
  },
  'en-grand-theft-auto-vi-fan-trivia-challenge': {
    kind: 'outdated',
    marker: 'expected release window for GTA VI',
  },
  'en-how-deep-does-your-grand-theft-auto-vi-knowledge-go': {
    kind: 'outdated',
    marker: 'NOT expected to appear',
  },
  'es-trivia-fan-de-grand-theft-auto-vi': {
    kind: 'outdated',
    marker: 'lanzamiento previsto para GTA VI',
  },
  'es-que-tan-profundo-llega-tu-conocimiento-de-grand-theft-auto-vi': {
    kind: 'outdated',
    marker: 'se rumora como fecha de lanzamiento',
  },
};

export function getOutdatedQuestionsKind(
  slug: string,
  questions: readonly Pick<Question, 'question'>[]
): OutdatedQuestionsKind | null {
  if (!Object.hasOwn(OUTDATED_QUESTION_MARKERS, slug)) return null;
  const { kind, marker } = OUTDATED_QUESTION_MARKERS[slug];
  return questions.some((item) => item.question.includes(marker)) ? kind : null;
}
