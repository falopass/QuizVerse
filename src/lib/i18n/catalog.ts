import type { Category, Quiz } from '@/types/quiz';
import type { Locale } from '@/lib/i18n/dictionaries';

const CATEGORY_COPY = {
  personality: {
    en: {
      name: 'Personality',
      description: 'Identity reads, instincts and social chemistry.',
    },
    es: {
      name: 'Personalidad',
      description: 'Lecturas de identidad, instinto y química social.',
    },
  },
  trivia: {
    en: {
      name: 'Trivia',
      description: 'Sharp rounds with clean reveals and fast pacing.',
    },
    es: {
      name: 'Trivia',
      description: 'Rondas ágiles con respuestas claras y ritmo rápido.',
    },
  },
  culture: {
    en: {
      name: 'Culture',
      description: 'Series, cinema, internet, books and shared references.',
    },
    es: {
      name: 'Cultura',
      description: 'Series, cine, internet, libros y referencias compartidas.',
    },
  },
  lifestyle: {
    en: {
      name: 'Lifestyle',
      description: 'Taste, routines, rituals and everyday style.',
    },
    es: {
      name: 'Estilo de vida',
      description: 'Gusto, rutinas, rituales y estilo de todos los días.',
    },
  },
  'movies-tv': {
    en: {
      name: 'Movies & TV',
      description: 'Films, series, iconic scenes and the quotes everyone remembers.',
    },
    es: {
      name: 'Cine y televisión',
      description: 'Películas, series, escenas icónicas y frases que todos recuerdan.',
    },
  },
  'anime-manga': {
    en: {
      name: 'Anime & Manga',
      description: 'Shonen battles, beloved studios and characters fans never forget.',
    },
    es: {
      name: 'Anime y manga',
      description: 'Batallas shonen, estudios clásicos y personajes que nadie olvida.',
    },
  },
  gaming: {
    en: {
      name: 'Gaming',
      description: 'Consoles, sagas, final bosses and the lore behind every world.',
    },
    es: {
      name: 'Videojuegos',
      description: 'Consolas, sagas, jefes finales y el lore de cada mundo.',
    },
  },
  music: {
    en: {
      name: 'Music',
      description: 'Artists, anthems, genres and the stories behind the hits.',
    },
    es: {
      name: 'Música',
      description: 'Artistas, himnos, géneros y las historias detrás de los éxitos.',
    },
  },
  literature: {
    en: {
      name: 'Literature',
      description: 'Authors, classics, plot twists and lines worth underlining.',
    },
    es: {
      name: 'Literatura',
      description: 'Autores, clásicos, giros de trama y frases para subrayar.',
    },
  },
  'pop-culture': {
    en: {
      name: 'Pop Culture',
      description: 'Memes, trends, fandoms and the moments everyone talks about.',
    },
    es: {
      name: 'Cultura pop',
      description: 'Memes, tendencias, fandoms y momentos de los que todos hablan.',
    },
  },
  technology: {
    en: {
      name: 'Technology',
      description: 'Gadgets, apps, breakthroughs and the ideas reshaping daily life.',
    },
    es: {
      name: 'Tecnología',
      description: 'Gadgets, apps, avances y las ideas que cambian la vida diaria.',
    },
  },
  relationships: {
    en: {
      name: 'Relationships',
      description: 'Dating, friendship, red flags and how people really connect.',
    },
    es: {
      name: 'Relaciones',
      description: 'Parejas, amistad, banderas rojas y cómo conectamos de verdad.',
    },
  },
  'food-drink': {
    en: {
      name: 'Food & Drink',
      description: 'Dishes, drinks, cravings and flavors from every corner.',
    },
    es: {
      name: 'Comida y bebida',
      description: 'Platos, bebidas, antojos y sabores de cada rincón.',
    },
  },
  science: {
    en: {
      name: 'Science',
      description: 'Experiments, discoveries, odd facts and how the universe works.',
    },
    es: {
      name: 'Ciencia',
      description: 'Experimentos, descubrimientos, datos curiosos y cómo funciona el universo.',
    },
  },
  animals: {
    en: {
      name: 'Animals',
      description: 'Species, instincts, habitats and creatures stranger than fiction.',
    },
    es: {
      name: 'Animales',
      description: 'Especies, instintos, hábitats y criaturas más raras que la ficción.',
    },
  },
  sports: {
    en: {
      name: 'Sports',
      description: 'Teams, legends, records and plays that made history.',
    },
    es: {
      name: 'Deportes',
      description: 'Equipos, leyendas, récords y jugadas que hicieron historia.',
    },
  },
  geography: {
    en: {
      name: 'Geography',
      description: 'Countries, capitals, maps and the places worth knowing.',
    },
    es: {
      name: 'Geografía',
      description: 'Países, capitales, mapas y los lugares que vale conocer.',
    },
  },
  history: {
    en: {
      name: 'History',
      description: 'Empires, turning points, figures and events that shaped us.',
    },
    es: {
      name: 'Historia',
      description: 'Imperios, batallas, figuras y eventos que cambiaron el mundo.',
    },
  },
} as const;

const CATEGORY_ES_NAMES: Record<string, string> = {
  'movies & tv': 'Cine y televisión',
  music: 'Música',
  gaming: 'Videojuegos',
  science: 'Ciencia',
  history: 'Historia',
  sports: 'Deportes',
  geography: 'Geografía',
  'anime & manga': 'Anime y manga',
  'food & drink': 'Comida y bebida',
  literature: 'Literatura',
  technology: 'Tecnología',
  'pop culture': 'Cultura pop',
  animals: 'Animales',
  relationships: 'Relaciones',
};

export const CATEGORY_SLUG_NAMES: Record<string, string> = {
  'movies-tv': 'Movies & TV',
  'anime-manga': 'Anime & Manga',
  gaming: 'Gaming',
  music: 'Music',
  lifestyle: 'Lifestyle',
  culture: 'Culture',
  literature: 'Literature',
  'pop-culture': 'Pop Culture',
  technology: 'Technology',
  relationships: 'Relationships',
  'food-drink': 'Food & Drink',
  science: 'Science',
  animals: 'Animals',
  sports: 'Sports',
  geography: 'Geography',
  history: 'History',
};

const TYPE_COPY = {
  personality: { en: 'Personality', es: 'Personalidad' },
  trivia: { en: 'Trivia', es: 'Trivia' },
  poll: { en: 'Poll', es: 'Encuesta' },
} as const;

const DIFFICULTY_COPY = {
  easy: { en: 'Easy', es: 'Suave' },
  medium: { en: 'Medium', es: 'Media' },
  hard: { en: 'Hard', es: 'Alta' },
} as const;

/**
 * Acepta tanto la `Category` completa como la fila ligera del explorador
 * (`id`, `slug`, `name`): solo esos campos hacen falta para traducir.
 */
export function localizeCategory<C extends Pick<Category, 'id' | 'slug' | 'name'>>(
  category: C | null | undefined,
  locale: Locale
): C | null {
  if (!category) return null;

  const localized = CATEGORY_COPY[category.slug as keyof typeof CATEGORY_COPY];
  if (!localized) {
    return locale === 'es'
      ? ({
          ...category,
          name: CATEGORY_ES_NAMES[category.name.toLowerCase()] ?? category.name,
        } as C)
      : category;
  }

  return {
    ...category,
    name: localized[locale].name,
    description: localized[locale].description,
  } as C;
}

export function localizeQuizCategory(quiz: Quiz, locale: Locale): Quiz {
  return {
    ...quiz,
    category: localizeCategory(quiz.category, locale),
  };
}

export function localizeQuizList(quizzes: Quiz[], locale: Locale): Quiz[] {
  return quizzes.map((quiz) => localizeQuizCategory(quiz, locale));
}

export function getLocalizedCategoryLabel(
  slug: keyof typeof CATEGORY_COPY | string,
  locale: Locale
) {
  const localized = CATEGORY_COPY[slug as keyof typeof CATEGORY_COPY];
  return localized
    ? localized[locale].name
    : locale === 'es'
      ? (CATEGORY_ES_NAMES[slug.toLowerCase()] ?? slug)
      : slug;
}

export function getCategoryLabelBySlug(slug: string, locale: Locale): string {
  const name = CATEGORY_SLUG_NAMES[slug];
  if (!name) return slug;

  const localized = CATEGORY_COPY[slug as keyof typeof CATEGORY_COPY];
  if (localized) return localized[locale].name;

  return locale === 'es' ? (CATEGORY_ES_NAMES[name.toLowerCase()] ?? name) : name;
}

export function categoryHubHeading(slug: string, name: string, locale: Locale): string {
  if (slug === 'trivia') {
    return locale === 'es' ? 'Quizzes de trivia para jugar' : 'Trivia quizzes to play';
  }
  if (slug === 'personality') {
    return locale === 'es' ? 'Tests de personalidad' : 'Personality quizzes & tests';
  }
  return locale === 'es' ? `Quizzes de ${name}` : `${name} quizzes`;
}

export function getLocalizedTypeLabel(type: Quiz['quiz_type'], locale: Locale) {
  return TYPE_COPY[type][locale];
}

export function getLocalizedDifficultyLabel(difficulty: Quiz['difficulty'], locale: Locale) {
  return DIFFICULTY_COPY[difficulty][locale];
}

export function getLocalizedLanguageLabel(language: string, locale: Locale) {
  if (language === 'es') {
    return locale === 'es' ? 'Español' : 'Spanish';
  }

  if (language === 'en') {
    return locale === 'es' ? 'Inglés' : 'English';
  }

  return language.toUpperCase();
}
