import { describe, expect, it } from 'vitest';
import {
  QUIZ_SEO_OVERRIDES,
  buildQuizSeoDescription,
  buildQuizSeoTitle,
} from '@/lib/seo/quiz-metadata';

describe('buildQuizSeoTitle', () => {
  it('aplica los overrides verificados en GSC para el test de energía Pokémon', () => {
    const enTitle = buildQuizSeoTitle(
      {
        slug: 'en-which-pokemon-energy-matches-you-best',
        title: 'Which Pokémon energy matches you best?',
        quiz_type: 'personality',
      },
      'en'
    );
    expect(enTitle).toBe(QUIZ_SEO_OVERRIDES['en-which-pokemon-energy-matches-you-best'].title);
    expect(enTitle.toLowerCase()).toContain('pokemon energy test');
    expect(enTitle.length).toBeLessThanOrEqual(60);

    const esTitle = buildQuizSeoTitle(
      {
        slug: 'es-que-energia-de-pokemon-combina-mejor-contigo',
        title: '¿Qué energía de Pokémon combina mejor contigo?',
        quiz_type: 'personality',
      },
      'es'
    );
    expect(esTitle).toBe(
      QUIZ_SEO_OVERRIDES['es-que-energia-de-pokemon-combina-mejor-contigo'].title
    );
    expect(esTitle.toLowerCase()).toContain('test de energía pokémon');
    expect(esTitle.length).toBeLessThanOrEqual(60);
  });

  it('reescribe plantillas sin client words a formatos que busca la gente (EN y ES)', () => {
    expect(
      buildQuizSeoTitle(
        {
          slug: 'en-stranger-things-energy',
          title: 'Which Stranger Things energy matches you best?',
          quiz_type: 'personality',
        },
        'en'
      )
    ).toBe('Stranger Things Energy Test: Personality Quiz');

    expect(
      buildQuizSeoTitle(
        {
          slug: 'en-boys-role',
          title: 'What role would you play inside The Boys?',
          quiz_type: 'personality',
        },
        'en'
      )
    ).toBe('The Boys Personality Test: What Role Are You?');

    expect(
      buildQuizSeoTitle(
        {
          slug: 'en-star-wars-deep',
          title: 'How deep does your Star Wars knowledge go?',
          quiz_type: 'trivia',
        },
        'en'
      )
    ).toBe('Star Wars Trivia Quiz: Test Your Knowledge');

    expect(
      buildQuizSeoTitle(
        {
          slug: 'es-frieren-energia',
          title: '¿Qué energía de Frieren combina mejor contigo?',
          quiz_type: 'personality',
        },
        'es'
      )
    ).toBe('Test de energía de Frieren: personalidad');

    expect(
      buildQuizSeoTitle(
        {
          slug: 'es-frieren-rol',
          title: '¿Qué rol jugarías dentro de Frieren?',
          quiz_type: 'personality',
        },
        'es'
      )
    ).toBe('Test de personalidad de Frieren: tu rol');

    expect(
      buildQuizSeoTitle(
        {
          slug: 'es-frieren-profundo',
          title: '¿Qué tan profundo llega tu conocimiento de Frieren?',
          quiz_type: 'trivia',
        },
        'es'
      )
    ).toBe('Trivia de Frieren: ¿cuánto sabes?');
  });

  it('no duplica sufijos cuando el título ya contiene client words', () => {
    expect(
      buildQuizSeoTitle({ slug: 'space-trivia', title: 'Space Trivia', quiz_type: 'trivia' }, 'en')
    ).toBe('Space Trivia');

    expect(
      buildQuizSeoTitle(
        {
          slug: 'es-test-hogwarts',
          title: 'Test de personalidad de Hogwarts',
          quiz_type: 'personality',
        },
        'es'
      )
    ).toBe('Test de personalidad de Hogwarts');
  });

  it('añade sufijo natural cuando falta client word y respeta el límite de 60 caracteres', () => {
    expect(
      buildQuizSeoTitle(
        {
          slug: 'en-coffee-vibe',
          title: 'Which Coffee Vibe Matches Your Morning?',
          quiz_type: 'personality',
        },
        'en'
      )
    ).toBe('Which Coffee Vibe Matches Your Morning? — Personality Test');

    expect(
      buildQuizSeoTitle(
        {
          slug: 'es-capitales',
          title: 'Capitales de América Latina',
          quiz_type: 'trivia',
        },
        'es'
      )
    ).toBe('Capitales de América Latina — Quiz de trivia');

    expect(
      buildQuizSeoTitle({ slug: 'en-pick-side', title: 'Cats or Dogs', quiz_type: 'poll' }, 'en')
    ).toBe('Cats or Dogs — Poll');

    const longTitle = 'A Very Long Editorial Title Without Format Words That Reaches Limit';
    expect(
      buildQuizSeoTitle({ slug: 'en-long', title: longTitle, quiz_type: 'trivia' }, 'en')
    ).toBe(longTitle);

    expect(buildQuizSeoTitle({ slug: 'empty', title: '   ', quiz_type: 'trivia' }, 'en')).toBe('');
  });

  it('recurre al candidato más corto cuando la franquicia es larga en plantilla', () => {
    const title = buildQuizSeoTitle(
      {
        slug: 'en-long-franchise',
        title: 'Which Avatar The Last Airbender Chronicles energy matches you best?',
        quiz_type: 'personality',
      },
      'en'
    );
    expect(title).toBe('Avatar The Last Airbender Chronicles Energy Test');
    expect(title.length).toBeLessThanOrEqual(60);
  });
});

describe('buildQuizSeoDescription', () => {
  it('usa el override verificado en GSC cuando existe', () => {
    const desc = buildQuizSeoDescription(
      {
        slug: 'en-which-pokemon-energy-matches-you-best',
        title: 'Which Pokémon energy matches you best?',
        description: null,
        quiz_type: 'personality',
        questions: [{}, {}, {}],
      },
      'en'
    );
    expect(desc).toBe(QUIZ_SEO_OVERRIDES['en-which-pokemon-energy-matches-you-best'].description);
    expect(desc.length).toBeGreaterThanOrEqual(70);
    expect(desc.length).toBeLessThanOrEqual(158);
  });

  it('enriquece descripciones cortas con conteo y señales gratis/sin registro', () => {
    const enShort = buildQuizSeoDescription(
      {
        slug: 'space-trivia',
        title: 'Space Trivia',
        description: 'A trivia quiz about space.',
        quiz_type: 'trivia',
        questions: [{}],
      },
      'en'
    );
    expect(enShort).toContain('1 question');
    expect(enShort).toContain('no signup');
    expect(enShort.length).toBeGreaterThanOrEqual(70);
    expect(enShort.length).toBeLessThanOrEqual(158);

    const esShort = buildQuizSeoDescription(
      {
        slug: 'cine',
        title: 'Cine',
        description: 'Preguntas rápidas de cine',
        quiz_type: 'trivia',
        questions: [{}, {}],
      },
      'es'
    );
    expect(esShort).toContain('2 preguntas');
    expect(esShort).toContain('sin registro');
  });

  it('conserva descripciones editoriales largas sin duplicar texto', () => {
    const longDesc =
      'Test your memory of classic sci-fi films, directors and soundtracks across eight curated trivia questions with instant explanations.';
    expect(
      buildQuizSeoDescription(
        {
          slug: 'scifi',
          title: 'Sci-Fi Trivia',
          description: longDesc,
          quiz_type: 'trivia',
          questions: [{}],
        },
        'en'
      )
    ).toBe(longDesc);
  });

  it('genera fallback con client words para cada tipo y locale cuando no hay descripción', () => {
    expect(
      buildQuizSeoDescription(
        {
          slug: 'es-pers',
          title: 'Tu casa ideal',
          description: null,
          quiz_type: 'personality',
          questions: [{}],
        },
        'es'
      )
    ).toContain('1 pregunta en este test de personalidad');

    expect(
      buildQuizSeoDescription(
        {
          slug: 'es-poll',
          title: 'Café o té',
          description: '',
          quiz_type: 'poll',
          questions: [{}, {}],
        },
        'es'
      )
    ).toContain('2 preguntas en esta encuesta');

    expect(
      buildQuizSeoDescription(
        {
          slug: 'en-pers',
          title: 'Your Element',
          description: null,
          quiz_type: 'personality',
          questions: [{}, {}, {}],
        },
        'en'
      )
    ).toContain('3 questions in this free personality test');

    expect(
      buildQuizSeoDescription(
        {
          slug: 'en-poll',
          title: 'Cats or Dogs',
          description: null,
          quiz_type: 'poll',
          questions: [{}],
        },
        'en'
      )
    ).toContain('1 question in this free poll');
  });
});

describe('QUIZ_SEO_OVERRIDES', () => {
  it('mantiene cada título y description medido dentro del rango SERP objetivo', () => {
    for (const [slug, override] of Object.entries(QUIZ_SEO_OVERRIDES)) {
      const serpTitleLength =
        override.title.length + (override.title.length <= 48 ? ' | QuizVerse'.length : 0);

      expect(serpTitleLength, slug).toBeGreaterThanOrEqual(50);
      expect(serpTitleLength, slug).toBeLessThanOrEqual(60);
      expect(override.description.length, slug).toBeGreaterThanOrEqual(135);
      expect(override.description.length, slug).toBeLessThanOrEqual(155);
    }
  });

  it('frontaliza keywords reales de GSC/Bing en las oportunidades de mayor impresión', () => {
    expect(QUIZ_SEO_OVERRIDES['en-film-festivals-trivia'].title).toContain(
      'International Film Festival Facts Quiz'
    );
    expect(QUIZ_SEO_OVERRIDES['es-trivia-comida-callejera'].title).toContain(
      'Quiz sobre comida callejera'
    );
    expect(QUIZ_SEO_OVERRIDES['en-apex-predators-trivia'].title).toContain(
      'Hunters at the Top of the Food Chain'
    );
    expect(QUIZ_SEO_OVERRIDES['es-trivia-matrix'].title).toContain('Quiz sobre la saga de Matrix');
  });
});
