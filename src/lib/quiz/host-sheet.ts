/**
 * Agrupación pura para la hoja de presentador (imprimir o leer en voz alta).
 *
 * No realiza I/O ni lee campos privados de puntuación (`is_correct`,
 * `explanation`): solo reparte las preguntas públicas del quiz en rondas, en su
 * orden original y sin atribuirles una dificultad que nadie ha medido.
 */

import type { Locale } from '@/lib/i18n/dictionaries';
import type { Question } from '@/types/quiz';

export interface HostSheetQuestion {
  number: number;
  id: string;
  question: string;
  options: Array<{ letter: string; text: string }>;
}

export interface HostSheetRound {
  roundNumber: number;
  label: string;
  questions: HostSheetQuestion[];
}

const ROUND_TITLES: Record<Locale, readonly [string, string, string]> = {
  en: ['Warm-up round', 'Main round', 'Final round'],
  es: ['Ronda de calentamiento', 'Ronda central', 'Ronda final'],
};

function splitSizes(total: number, roundCount: number): number[] {
  const base = Math.floor(total / roundCount);
  const extra = total % roundCount;
  return Array.from({ length: roundCount }, (_, index) => base + (index < extra ? 1 : 0));
}

export function buildHostRounds(questions: readonly Question[], locale: Locale): HostSheetRound[] {
  const total = questions.length;
  if (total === 0) return [];

  const roundCount = total >= 6 ? 3 : total >= 4 ? 2 : 1;
  const sizes = splitSizes(total, roundCount);
  const titles = ROUND_TITLES[locale];

  const rounds: HostSheetRound[] = [];
  let cursor = 0;

  for (let i = 0; i < roundCount; i += 1) {
    const slice = questions.slice(cursor, cursor + sizes[i]);
    const label =
      roundCount === 1
        ? locale === 'es'
          ? 'Ronda única'
          : 'Single round'
        : roundCount === 2
          ? i === 0
            ? titles[0]
            : titles[2]
          : titles[i];

    rounds.push({
      roundNumber: i + 1,
      label,
      questions: slice.map((item, offset) => ({
        number: cursor + offset + 1,
        id: item.id ?? `q-${cursor + offset + 1}`,
        question: item.question,
        options: item.options.slice(0, 4).map((opt, optIndex) => ({
          letter: String.fromCharCode(65 + optIndex),
          text: opt.text,
        })),
      })),
    });

    cursor += sizes[i];
  }

  return rounds;
}
