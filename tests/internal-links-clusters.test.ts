import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ExploreCardQuiz } from '@/types/quiz';

const mocks = vi.hoisted(() => ({
  getExplorePayload: vi.fn(),
}));

vi.mock('@/lib/data/public', () => ({
  getExplorePayload: mocks.getExplorePayload,
}));

import { getPublishedQuizCounterpart, getQuizClusterBlock } from '@/lib/data/internal-links';

function card(slug: string, title: string): ExploreCardQuiz {
  return {
    id: `id-${slug}`,
    slug,
    title,
    description: null,
    cover_image_url: null,
    quiz_type: 'personality',
    estimated_minutes: 3,
    plays_count: 10,
    likes_count: 0,
    is_featured: false,
    tags: [],
    category: { id: 'cat-relationships', slug: 'relationships', name: 'Relationships' },
  };
}

function payload(byLocale: Record<string, ExploreCardQuiz[]>) {
  mocks.getExplorePayload.mockImplementation(async (locale: string) => ({
    quizzes: byLocale[locale] ?? [],
    categories: [],
  }));
}

beforeEach(() => {
  mocks.getExplorePayload.mockReset();
});

describe('getQuizClusterBlock', () => {
  it('devuelve el clúster localizado con títulos SEO de los hermanos publicados', async () => {
    payload({
      es: [
        card('es-test-de-compatibilidad-de-pareja', 'Test de compatibilidad de pareja'),
        card('es-test-estilo-de-apego', 'Test de Estilo de Apego'),
      ],
    });

    const block = await getQuizClusterBlock('es', 'es-test-de-compatibilidad-de-pareja');

    expect(block?.id).toBe('relationships');
    expect(block?.label).toBe('Tests de pareja y apego');
    expect(block?.summary).toContain('¿Son compatibles?');
    expect(block?.links).toEqual([
      {
        slug: 'es-test-estilo-de-apego',
        title: 'Test de Estilo de Apego',
        quiz_type: 'personality',
      },
    ]);
  });

  it('aplica el override SEO al título del enlace', async () => {
    payload({
      en: [
        card('en-attachment-style-test', 'Attachment Style Test: How Do You Bond?'),
        card('en-are-you-compatible-quiz', 'Are You Two Compatible? The Honest Quiz'),
      ],
    });

    const block = await getQuizClusterBlock('en', 'en-attachment-style-test');
    expect(block?.links.map((link) => link.title)).toEqual([
      'Are We Compatible Quiz: 8 Honest Questions',
    ]);
  });

  it('devuelve null sin clúster, sin catálogo o sin hermanos publicados', async () => {
    payload({ en: [card('en-are-you-compatible-quiz', 'Compatible')] });

    expect(await getQuizClusterBlock('en', 'en-solo-quiz')).toBeNull();
    expect(await getQuizClusterBlock('en', 'en-are-you-compatible-quiz')).toBeNull();

    payload({});
    expect(await getQuizClusterBlock('en', 'en-money-trivia')).toBeNull();
  });
});

describe('getPublishedQuizCounterpart', () => {
  it('solo devuelve el par traducido si está publicado en el otro idioma', async () => {
    payload({ es: [card('es-test-estilo-de-apego', 'Test de Estilo de Apego')] });

    expect(await getPublishedQuizCounterpart('en', 'en-attachment-style-test')).toEqual({
      slug: 'es-test-estilo-de-apego',
      title: 'Test de Estilo de Apego',
      quiz_type: 'personality',
    });
    expect(await getPublishedQuizCounterpart('en', 'en-are-you-compatible-quiz')).toBeNull();
    expect(await getPublishedQuizCounterpart('en', 'en-sin-par')).toBeNull();
  });
});
