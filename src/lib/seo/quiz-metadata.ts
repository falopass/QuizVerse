/**
 * Optimización SEO de `<title>` y `meta description` para fichas de quiz.
 *
 * Alinea los títulos con las búsquedas reales de los usuarios (*client words*
 * como «Personality Test», «Energy Test», «Trivia Quiz», «Test de personalidad»
 * o «Quiz de trivia») sin tocar el título editorial almacenado en Supabase ni
 * duplicar sufijos cuando el título ya expresa el formato.
 */

import type { Locale } from '@/lib/i18n/dictionaries';
import type { QuizType } from '@/types/quiz';

/** Tope de título SERP: coincide con `SERP_TITLE_MAX` en `metadata.ts`. */
const SEO_TITLE_MAX = 60;
const SEO_DESCRIPTION_MIN = 75;
const SEO_DESCRIPTION_MAX = 158;

export interface QuizSeoOverride {
  title: string;
  description: string;
}

/**
 * Ajustes SEO verificados en Search Console (aplican directo en metadata al
 * desplegar, sin tocar Supabase ni desincronizar seeds).
 */
export const QUIZ_SEO_OVERRIDES: Readonly<Record<string, QuizSeoOverride>> = {
  'en-which-pokemon-energy-matches-you-best': {
    title: 'Pokemon Energy Test: Which Pokémon Energy Matches You?',
    description:
      'Take the free Pokemon Energy Test to discover which Pokémon energy matches your vibe best. Quick personality quiz with instant results and no signup.',
  },
  'es-que-energia-de-pokemon-combina-mejor-contigo': {
    title: 'Test de energía Pokémon: ¿qué tipo combina contigo?',
    description:
      'Haz el test de energía Pokémon gratis y descubre qué tipo de energía Pokémon combina mejor contigo. Test de personalidad rápido, sin registro y al instante.',
  },
};

export interface QuizSeoTitleInput {
  slug: string;
  title: string;
  quiz_type: QuizType;
}

export interface QuizSeoDescriptionInput extends QuizSeoTitleInput {
  description?: string | null;
  questions: readonly unknown[];
}

const CLIENT_WORD_RE: Record<Locale, Record<QuizType, RegExp>> = {
  en: {
    personality: /\b(quiz|quizzes|test|personality)\b/i,
    trivia: /\b(trivia|quiz|quizzes|test|challenge)\b/i,
    poll: /\b(poll|quiz|vote)\b/i,
  },
  es: {
    personality: /\b(quiz|quizzes|test|cuestionario|personalidad)\b/i,
    trivia: /\b(trivia|quiz|quizzes|test|cuestionario|reto)\b/i,
    poll: /\b(encuesta|quiz|votaci[oó]n|vota)\b/i,
  },
};

const TITLE_SUFFIXES: Record<Locale, Record<QuizType, readonly string[]>> = {
  en: {
    personality: [' — Personality Test', ' — Personality Quiz', ' (Quiz)'],
    trivia: [' — Trivia Quiz', ' (Trivia)', ' (Quiz)'],
    poll: [' — Poll', ' (Quiz)'],
  },
  es: {
    personality: [' — Test de personalidad', ' (Test)', ' (Quiz)'],
    trivia: [' — Quiz de trivia', ' (Trivia)', ' (Quiz)'],
    poll: [' — Encuesta', ' (Quiz)'],
  },
};

function cleanSubject(raw: string): string {
  const collapsed = raw.replace(/\s+/g, ' ');
  return collapsed.replace(/[?!.\s]+$/, '').trim();
}

function pickFittingCandidate(candidates: readonly string[], fallback: string): string {
  for (const candidate of candidates) {
    if (candidate.length <= SEO_TITLE_MAX) return candidate;
  }
  return fallback;
}

function rewriteTemplateTitle(title: string, quizType: QuizType, locale: Locale): string | null {
  if (locale === 'en') {
    if (quizType === 'personality') {
      const energy = /^which\s+(.+?)\s+energy\s+matches\s+you\s+best\??$/i.exec(title);
      if (energy?.[1]) {
        const subject = cleanSubject(energy[1]);
        return pickFittingCandidate(
          [`${subject} Energy Test: Personality Quiz`, `${subject} Energy Test`],
          title
        );
      }
      const role = /^what\s+role\s+would\s+you\s+play\s+inside\s+(.+?)\??$/i.exec(title);
      if (role?.[1]) {
        const subject = cleanSubject(role[1]);
        return pickFittingCandidate(
          [`${subject} Personality Test: What Role Are You?`, `${subject} Personality Test`],
          title
        );
      }
    }
    if (quizType === 'trivia') {
      const knowledge = /^how\s+deep\s+does\s+your\s+(.+?)\s+knowledge\s+go\??$/i.exec(title);
      if (knowledge?.[1]) {
        const subject = cleanSubject(knowledge[1]);
        return pickFittingCandidate(
          [`${subject} Trivia Quiz: Test Your Knowledge`, `${subject} Trivia Quiz`],
          title
        );
      }
    }
    return null;
  }

  if (quizType === 'personality') {
    const energy = /^¿?qué\s+energía\s+de\s+(.+?)\s+combina\s+mejor\s+contigo\??$/i.exec(title);
    if (energy?.[1]) {
      const subject = cleanSubject(energy[1]);
      return pickFittingCandidate(
        [`Test de energía de ${subject}: personalidad`, `Test de energía de ${subject}`],
        title
      );
    }
    const role = /^¿?qué\s+rol\s+jugarías\s+(?:en|dentro\s+de(?:l)?)\s+(.+?)\??$/i.exec(title);
    if (role?.[1]) {
      const subject = cleanSubject(role[1]);
      return pickFittingCandidate(
        [`Test de personalidad de ${subject}: tu rol`, `Test de personalidad de ${subject}`],
        title
      );
    }
  }
  if (quizType === 'trivia') {
    const knowledge = /^¿?qué\s+tan\s+profundo\s+llega\s+tu\s+conocimiento\s+de\s+(.+?)\??$/i.exec(
      title
    );
    if (knowledge?.[1]) {
      const subject = cleanSubject(knowledge[1]);
      return pickFittingCandidate(
        [`Trivia de ${subject}: ¿cuánto sabes?`, `Trivia de ${subject}`],
        title
      );
    }
  }
  return null;
}

/**
 * Construye el `<title>` SEO del quiz alineado a *client words* sin duplicar
 * sufijos ni exceder el presupuesto SERP (60 caracteres).
 */
export function buildQuizSeoTitle(quiz: QuizSeoTitleInput, locale: Locale): string {
  const override = QUIZ_SEO_OVERRIDES[quiz.slug];
  if (override) return override.title;

  const trimmed = quiz.title.replace(/\s+/g, ' ').trim();
  if (!trimmed) return trimmed;

  const rewritten = rewriteTemplateTitle(trimmed, quiz.quiz_type, locale);
  if (rewritten) return rewritten;

  if (CLIENT_WORD_RE[locale][quiz.quiz_type].test(trimmed)) {
    return trimmed;
  }

  for (const suffix of TITLE_SUFFIXES[locale][quiz.quiz_type]) {
    const candidate = `${trimmed}${suffix}`;
    if (candidate.length <= SEO_TITLE_MAX) return candidate;
  }

  return trimmed;
}

function questionCountLabel(count: number, locale: Locale): string {
  if (locale === 'es') return count === 1 ? '1 pregunta' : `${count} preguntas`;
  return count === 1 ? '1 question' : `${count} questions`;
}

function formatPhrase(quizType: QuizType, locale: Locale): string {
  if (locale === 'es') {
    if (quizType === 'personality') return 'este test de personalidad';
    if (quizType === 'poll') return 'esta encuesta';
    return 'este quiz de trivia';
  }
  if (quizType === 'personality') return 'personality test';
  if (quizType === 'poll') return 'poll';
  return 'trivia quiz';
}

/**
 * Construye una `meta description` honesta con *client words* naturales,
 * conteo de preguntas y señal de acceso gratuito sin registro.
 */
export function buildQuizSeoDescription(quiz: QuizSeoDescriptionInput, locale: Locale): string {
  const override = QUIZ_SEO_OVERRIDES[quiz.slug];
  if (override) return override.description;

  const count = quiz.questions.length;
  const countText = questionCountLabel(count, locale);
  const format = formatPhrase(quiz.quiz_type, locale);
  const existing = quiz.description?.replace(/\s+/g, ' ').trim() ?? '';

  if (existing) {
    if (existing.length >= SEO_DESCRIPTION_MIN) return existing;
    const ended = /[.!?]$/.test(existing) ? existing : `${existing}.`;
    const tail =
      locale === 'es'
        ? ` ${countText} gratis, sin registro y resultado al instante en QuizVerse.`
        : ` ${countText}, free, no signup, instant results on QuizVerse.`;
    const enriched = `${ended}${tail}`;
    return enriched.length <= SEO_DESCRIPTION_MAX ? enriched : existing;
  }

  return locale === 'es'
    ? `${countText} en ${format}: ${quiz.title}. Gratis, sin registro y con resultado al instante en QuizVerse.`
    : `${countText} in this free ${format}: ${quiz.title}. No signup required and instant results on QuizVerse.`;
}
