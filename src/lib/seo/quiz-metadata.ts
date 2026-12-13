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
 * Ajustes SEO verificados en Search Console y Bing Webmaster Tools (aplican
 * directo en metadata al desplegar, sin tocar Supabase ni desincronizar seeds).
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
      'Haz el test de energía Pokémon gratis y descubre qué tipo de energía Pokémon combina mejor contigo. Test rápido, sin registro y al instante.',
  },
  'en-film-festivals-trivia': {
    title: 'International Film Festival Facts Quiz: 8 Questions',
    description:
      'Answer 8 international film festival quiz questions about Cannes, Venice, Berlin and San Sebastián. Free trivia, no signup, instant results.',
  },
  'en-2026-gaming-hype-trivia': {
    title: '2026 Gaming Trivia: 8 Questions Free Online',
    description:
      'Answer 8 questions about the most anticipated games, rumors and trends shaping gaming in 2026. Free trivia, no signup, instant results.',
  },
  'es-trivia-comida-callejera': {
    title: 'Quiz sobre comida callejera: 8 preguntas gratis',
    description:
      'Responde 8 preguntas sobre tacos, falafel, takoyaki y currywurst en la comida callejera del mundo. Quiz gratis en español, sin registro y al instante.',
  },
  'en-which-hunter-x-hunter-character-are-you': {
    title: 'Which Hunter x Hunter Character Are You? Free Quiz',
    description:
      'Answer 7 questions and discover which Hunter x Hunter character matches you: Gon, Killua, Kurapika or another fan favorite. Free, no signup.',
  },
  'es-trivia-matrix': {
    title: 'Quiz sobre la saga de Matrix: 8 preguntas gratis',
    description:
      'Responde 8 preguntas sobre Neo, la pastilla roja, los agentes y el Oráculo en este quiz de Matrix gratis. Sin registro y con resultado al instante.',
  },
  'es-trivia-fan-de-beyonce': {
    title: 'Quiz de Beyoncé: 8 preguntas para el Beyhive',
    description:
      'Demuestra cuánto sabes de Beyoncé con 8 preguntas sobre Destiny’s Child, sus discos y su alter ego. Quiz gratis en español, sin registro.',
  },
  'es-que-tan-profundo-llega-tu-conocimiento-de-minecraft': {
    title: 'Trivia de Minecraft: 8 preguntas gratis sin registro',
    description:
      'Pon a prueba cuánto sabes de Minecraft con 8 preguntas sobre bloques, mobs, crafteos y secretos del mundo cúbico. Gratis y sin registro.',
  },
  'en-which-hollow-knight-character-are-you': {
    title: 'Which Hollow Knight Character Are You? Quiz',
    description:
      'Take this free 7-question Hollow Knight personality quiz and discover which character matches your choices. No signup, instant result online.',
  },
  'en-which-animal-crossing-villager-are-you': {
    title: 'Which Animal Crossing Villager Are You? Quiz',
    description:
      'Answer 7 island-life questions and discover which Animal Crossing villager type matches your personality. Free quiz, no signup, instant result.',
  },
  'en-chopin-trivia': {
    title: 'Chopin Trivia Quiz: 8 Questions on His Life & Music',
    description:
      'Test your Chopin knowledge with 8 questions about Paris, nocturnes, Polish dances and the composer’s life. Free trivia, no signup, instant results.',
  },
  'es-trivia-dinosaurios': {
    title: 'Trivia de dinosaurios: 8 preguntas gratis',
    description:
      'Responde 8 preguntas sobre dinosaurios, especies, eras y la extinción del Mesozoico. Trivia gratis en español, sin registro y resultado al instante.',
  },
  'es-que-personaje-de-los-juegos-del-hambre-soy': {
    title: 'Test de Los Juegos del Hambre: qué personaje eres tú',
    description:
      'Responde 7 preguntas y descubre qué personaje de Los Juegos del Hambre se parece a ti: Katniss, Peeta, Haymitch u otro tributo. Gratis, sin registro.',
  },
  'en-apex-predators-trivia': {
    title: 'Hunters at the Top of the Food Chain Quiz',
    description:
      'Test what you know about apex predators with 8 questions on orcas, wolves, crocodiles, sharks and painted dogs. Free trivia, no signup.',
  },
  'en-communication-style-test': {
    title: 'Communication Style Quiz: How Do You Talk?',
    description:
      'Take this free 8-question communication style quiz and find out whether you send short texts, detailed voice notes or something in between.',
  },
  'en-elvis-presley-trivia': {
    title: 'Elvis Presley Trivia Quiz: 8 Questions Free',
    description:
      'Test what you know about Elvis Presley, from Tupelo and Graceland to Las Vegas and the King of Rock and Roll. 8 free questions, no signup.',
  },
  'es-trivia-cafe': {
    title: 'Trivia de café: 8 preguntas gratis sobre granos',
    description:
      'Del grano arábica al cold brew: responde 8 preguntas sobre café, métodos y cultura cafetera. Trivia gratis en español, sin registro y al instante.',
  },
  'en-among-us-trivia': {
    title: 'Among Us Trivia Quiz: 8 Questions Free',
    description:
      'Answer 8 Among Us trivia questions about tasks, vents, emergency meetings and Impostors. Free online trivia, no signup, instant results.',
  },
  'en-avatar-fan-trivia-challenge': {
    title: 'Avatar Quiz: 8 Fan Trivia Questions Free',
    description:
      'Test what you know about Avatar, Pandora, Jake Sully and the Na’vi in 8 fan trivia questions. Free to play online with instant results and no signup.',
  },
  'en-what-gift-giving-style-do-you-have': {
    title: 'Gift Quiz: What Gift-Giving Style Do You Have?',
    description:
      'Answer 8 questions and discover your gift-giving style, from sentimental soul to practical planner. Free personality quiz, no signup required.',
  },
  'en-resident-evil-fan-trivia-challenge': {
    title: 'Resident Evil Quiz: 8 Survival Trivia Questions',
    description:
      'Test what you know about Resident Evil, Raccoon City, the Spencer Mansion, zombies and the Merchant in 8 trivia questions. Free online, no signup.',
  },
  // GSC: "2026 pop culture quiz" (22 imp, pos 9) y "pop culture quiz 2026" (18 imp, pos 8).
  'en-2026-pop-culture-timeline-trivia': {
    title: '2026 Pop Culture Quiz: Timeline Trivia Questions',
    description:
      'Answer 2026 pop culture quiz questions on the music, movies, streaming, viral trends and celebrity news of the year. Free trivia with instant results.',
  },
  // GSC: "money quiz questions" (100 % CTR, pos 25).
  'en-money-trivia': {
    title: 'Money Quiz Questions: Banknotes, Coins and Currency',
    description:
      'Answer 8 money quiz questions on fiat money, legal tender, numismatics, mints and the first polymer banknotes. Free trivia, no signup, instant results.',
  },
  // GSC: "are we compatible quiz" (12 imp, pos 63).
  'en-are-you-compatible-quiz': {
    title: 'Are We Compatible Quiz: 8 Honest Questions',
    description:
      'Are you two compatible? Answer 8 honest questions about how you actually work together as a couple. Free compatibility quiz for fun, no signup needed.',
  },
  // GSC: "attachment project quiz" / "attachments quiz" (pos 38–43).
  'en-attachment-style-test': {
    title: 'Attachment Style Quiz: How Do You Bond?',
    description:
      'Take this free 8-question attachment style quiz and see how you bond with the people you love, from holding on tight to keeping a door open. No signup.',
  },
  // GSC: "attack on titan ball knowledge" (6 imp, pos 47) y "attack on titan quiz" (pos 33).
  'en-attack-on-titan-fan-trivia-challenge': {
    title: 'Attack on Titan Quiz: Test Your Ball Knowledge',
    description:
      'Prove your Attack on Titan ball knowledge with 8 trivia questions on the Walls, Paradis, Captain Levi and the Titans. Free online quiz, no signup.',
  },
  // GSC: "which tokyo revengers character are you" (pos 7,3; la ficha media 14,6).
  'en-which-tokyo-revengers-character-are-you': {
    title: 'Which Tokyo Revengers Character Are You? Free Quiz',
    description:
      'Answer 7 questions and discover which Tokyo Revengers character matches you: Takemichi, Mikey, Draken or another Toman member. Free quiz, no signup.',
  },
  // GSC: "que personaje de tokyo revengers eres" (pos 35,7).
  'es-que-personaje-de-tokyo-revengers-eres': {
    title: '¿Qué personaje de Tokyo Revengers eres? Test gratis',
    description:
      'Responde 7 preguntas y descubre qué personaje de Tokyo Revengers eres: Takemichi, Mikey, Draken u otro miembro de la Toman. Test gratis y sin registro.',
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
