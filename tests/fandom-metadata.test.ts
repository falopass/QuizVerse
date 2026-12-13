import { describe, expect, it } from 'vitest';
import { buildFandomSeoDescription, buildFandomSeoTitle } from '@/lib/seo/fandom-metadata';

describe('fandom SEO metadata', () => {
  it('frontaliza entidad, quiz, conteo y acceso gratis en inglés y español', () => {
    expect(buildFandomSeoTitle({ name: 'Resident Evil', quizCount: 4, locale: 'en' })).toBe(
      'Resident Evil Quiz Hub: 4 Free Trivia & Tests'
    );
    expect(buildFandomSeoTitle({ name: 'Resident Evil', quizCount: 4, locale: 'es' })).toBe(
      'Quiz de Resident Evil: 4 juegos gratis'
    );

    for (const locale of ['en', 'es'] as const) {
      const title = buildFandomSeoTitle({ name: 'Resident Evil', quizCount: 4, locale });
      const renderedLength = title.length + (title.length <= 48 ? ' | QuizVerse'.length : 0);
      expect(renderedLength).toBeGreaterThanOrEqual(50);
      expect(renderedLength).toBeLessThanOrEqual(60);
    }
  });

  it('mantiene descriptions de CTR dentro del rango SERP con formato y CTA reales', () => {
    for (const locale of ['en', 'es'] as const) {
      const description = buildFandomSeoDescription({
        name: 'Resident Evil',
        quizCount: 4,
        typeLabel:
          locale === 'es'
            ? 'trivia y tests de personalidad'
            : 'factual trivia and playful personality tests',
        locale,
      });

      expect(description.length).toBeGreaterThanOrEqual(135);
      expect(description.length).toBeLessThanOrEqual(155);
      expect(description.toLowerCase()).toContain(locale === 'es' ? 'sin registro' : 'no signup');
    }
  });

  it('degrada nombres largos sin pasar de 60 caracteres cuando existe alternativa', () => {
    expect(
      buildFandomSeoTitle({
        name: 'The Extremely Long Franchise Universe',
        quizCount: 4,
        locale: 'en',
      })
    ).toBe('The Extremely Long Franchise Universe Quiz Hub: 4 Free Games');
    expect(
      buildFandomSeoTitle({
        name: 'The Extremely Long Franchise Universe',
        quizCount: 4,
        locale: 'es',
      })
    ).toBe('The Extremely Long Franchise Universe: 4 quizzes gratis');
  });

  it('usa el fallback editorial cuando ninguna variante calculada cabe en la SERP', () => {
    const name = 'Project Hail Mary and the Very Long Expedition';

    expect(buildFandomSeoTitle({ name, quizCount: 4, locale: 'en' })).toBe(`${name} quizzes`);
    expect(buildFandomSeoTitle({ name, quizCount: 4, locale: 'es' })).toBe(`Quizzes de ${name}`);
  });

  it('completa hubs de un solo formato para evitar descriptions pobres', () => {
    for (const locale of ['en', 'es'] as const) {
      const description = buildFandomSeoDescription({
        name: 'Resident Evil',
        quizCount: 4,
        typeLabel: locale === 'es' ? 'rondas de trivia factual' : 'factual trivia rounds',
        locale,
      });

      expect(description.length).toBeGreaterThanOrEqual(135);
      expect(description.length).toBeLessThanOrEqual(155);
      expect(description).toContain(locale === 'es' ? 'Juega ahora' : 'Start playing free now');
    }
  });
});
