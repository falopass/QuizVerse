import { describe, expect, it } from 'vitest';
import { buildQuizQuickAnswers, type QuickAnswersInput } from '@/lib/seo/quiz-quick-answers';

const trivia: QuickAnswersInput = {
  title: 'Money Trivia: Banknotes, Coins and Everyday Concepts',
  quizType: 'trivia',
  questionCount: 8,
  estimatedMinutes: 4,
  resultTitles: [],
};

const personality: QuickAnswersInput = {
  title: 'Are You Two Compatible? The Honest Quiz',
  quizType: 'personality',
  questionCount: 8,
  estimatedMinutes: 3,
  resultTitles: ['Power Couple', 'Slow Burn', 'Opposites Attract'],
};

describe('buildQuizQuickAnswers', () => {
  it('responde primero con el número real de preguntas y minutos', () => {
    const [first] = buildQuizQuickAnswers(trivia, 'en');
    expect(first?.question).toBe(
      'How many questions are in “Money Trivia: Banknotes, Coins and Everyday Concepts”?'
    );
    expect(first?.answer).toContain('8 questions');
    expect(first?.answer).toContain('about 4 minutes');
    expect(first?.answer).toContain('no signup');
  });

  it('en trivia explica que se revela la respuesta correcta, sin filtrar opciones', () => {
    const items = buildQuizQuickAnswers(trivia, 'es');
    expect(items.map((item) => item.question)).toEqual([
      '¿Cuántas preguntas tiene «Money Trivia: Banknotes, Coins and Everyday Concepts»?',
      '¿Ves la respuesta correcta?',
    ]);
    expect(items[0]?.answer).toContain('8 preguntas');
  });

  it('en personalidad lista los resultados reales y avisa que es entretenimiento', () => {
    const items = buildQuizQuickAnswers(personality, 'en');
    const results = items.find((item) => item.question === 'What results can you get?');
    expect(results?.answer).toBe(
      'You can get one of 3 results: Power Couple, Slow Burn and Opposites Attract. It is a quiz for fun, not a diagnosis.'
    );
  });

  it('acota la lista de resultados y resume el resto', () => {
    const many = Array.from({ length: 8 }, (_, index) => `Result ${index + 1}`);
    const items = buildQuizQuickAnswers({ ...personality, resultTitles: many }, 'es');
    const results = items.find((item) => item.question === '¿Qué resultados puedes obtener?');
    expect(results?.answer).toContain('uno de 8 resultados');
    expect(results?.answer).toContain('Result 6 y 2 más');
    expect(results?.answer).not.toContain('Result 7');
  });

  it('solo menciona la versión traducida cuando existe publicada', () => {
    const without = buildQuizQuickAnswers(personality, 'en');
    expect(without.some((item) => item.question === 'Is it available in Spanish?')).toBe(false);

    const withTranslation = buildQuizQuickAnswers(
      { ...personality, translatedTitle: 'Test de compatibilidad de pareja: la versión honesta' },
      'en'
    );
    expect(withTranslation[withTranslation.length - 1]).toEqual({
      question: 'Is it available in Spanish?',
      answer:
        'Yes, the Spanish version is called “Test de compatibilidad de pareja: la versión honesta”.',
    });
  });

  it('no emite respuestas para un quiz vacío o sin título', () => {
    expect(buildQuizQuickAnswers({ ...trivia, questionCount: 0 }, 'en')).toEqual([]);
    expect(buildQuizQuickAnswers({ ...trivia, title: '   ' }, 'en')).toEqual([]);
  });

  it('usa el singular correcto', () => {
    const [first] = buildQuizQuickAnswers(
      { ...trivia, questionCount: 1, estimatedMinutes: 0 },
      'es'
    );
    expect(first?.answer).toContain('Tiene 1 pregunta y se completa en 1 minuto.');
  });
});
