/**
 * Respuestas rápidas (*answer-first*) de una ficha de quiz.
 *
 * Puro, sin I/O: cada respuesta se deriva de datos reales del quiz (número de
 * preguntas, minutos, resultados posibles y versión traducida publicada), así
 * que el bloque visible y el `FAQPage` del JSON-LD dicen exactamente lo mismo
 * y nada se inventa. Nunca usa el texto de las opciones ni `is_correct`.
 */

import type { Locale } from '@/lib/i18n/dictionaries';
import type { QuizType } from '@/types/quiz';

export interface QuickAnswer {
  question: string;
  answer: string;
}

export interface QuickAnswersInput {
  title: string;
  quizType: QuizType;
  questionCount: number;
  estimatedMinutes: number;
  resultTitles: readonly string[];
  /** Título del par traducido, solo si está publicado en el otro idioma. */
  translatedTitle?: string | null;
}

const MAX_RESULTS_LISTED = 6;

function plainTitle(title: string): string {
  return title.replace(/\s+/g, ' ').trim();
}

function joinList(items: readonly string[], locale: Locale): string {
  if (items.length <= 1) return items.join('');
  const head = items.slice(0, -1).join(', ');
  return `${head} ${locale === 'es' ? 'y' : 'and'} ${items[items.length - 1]}`;
}

function questionsLabel(count: number, locale: Locale): string {
  if (locale === 'es') return count === 1 ? '1 pregunta' : `${count} preguntas`;
  return count === 1 ? '1 question' : `${count} questions`;
}

function minutesLabel(minutes: number, locale: Locale): string {
  const safe = Math.max(1, Math.round(minutes || 1));
  if (locale === 'es') return safe === 1 ? '1 minuto' : `unos ${safe} minutos`;
  return safe === 1 ? '1 minute' : `${safe} minutes`;
}

export function buildQuizQuickAnswers(input: QuickAnswersInput, locale: Locale): QuickAnswer[] {
  const title = plainTitle(input.title);
  if (!title || input.questionCount <= 0) return [];

  const es = locale === 'es';
  const questions = questionsLabel(input.questionCount, locale);
  const minutes = minutesLabel(input.estimatedMinutes, locale);
  const items: QuickAnswer[] = [
    {
      question: es
        ? `¿Cuántas preguntas tiene «${title}»?`
        : `How many questions are in “${title}”?`,
      answer: es
        ? `Tiene ${questions} y se completa en ${minutes}. Es gratis, no pide registro y muestra el resultado al instante.`
        : `It has ${questions} and takes about ${minutes}. It is free, needs no signup and shows your result instantly.`,
    },
  ];

  const results = input.resultTitles.map(plainTitle).filter(Boolean);
  if (input.quizType === 'personality' && results.length >= 2) {
    const listed = results.slice(0, MAX_RESULTS_LISTED);
    const rest = results.length - listed.length;
    const more = es ? `${rest} más` : `${rest} more`;
    const names = rest > 0 ? joinList([...listed, more], locale) : joinList(listed, locale);
    items.push({
      question: es ? '¿Qué resultados puedes obtener?' : 'What results can you get?',
      answer: es
        ? `Puedes obtener uno de ${results.length} resultados: ${names}. Es un test para entretenerse, no un diagnóstico.`
        : `You can get one of ${results.length} results: ${names}. It is a quiz for fun, not a diagnosis.`,
    });
  }

  if (input.quizType === 'trivia') {
    items.push({
      question: es ? '¿Ves la respuesta correcta?' : 'Do you see the correct answers?',
      answer: es
        ? 'Sí. Al responder cada pregunta ves si acertaste y al final recibes tu puntaje total.'
        : 'Yes. After each question you see whether you got it right, and you get your total score at the end.',
    });
  }

  const translated = input.translatedTitle ? plainTitle(input.translatedTitle) : '';
  if (translated) {
    items.push({
      question: es ? '¿Está disponible en inglés?' : 'Is it available in Spanish?',
      answer: es
        ? `Sí, la versión en inglés se llama «${translated}».`
        : `Yes, the Spanish version is called “${translated}”.`,
    });
  }

  return items;
}
