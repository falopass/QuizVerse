import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ExploreCardQuiz } from '@/types/quiz';

const mocks = vi.hoisted(() => ({
  getExplorePayload: vi.fn(),
}));

vi.mock('@/lib/data/public', () => ({
  getExplorePayload: mocks.getExplorePayload,
}));

import {
  getCategoryFandomHubs,
  getQuizCategoryNeighbors,
  getSiblingFandomHubs,
} from '@/lib/data/internal-links';

function card(
  slug: string,
  title: string,
  categorySlug: string | null,
  quizType: 'trivia' | 'personality' = 'trivia'
): ExploreCardQuiz {
  return {
    id: `id-${slug}`,
    slug,
    title,
    description: null,
    cover_image_url: null,
    quiz_type: quizType,
    estimated_minutes: 3,
    plays_count: 10,
    likes_count: 0,
    is_featured: false,
    tags: [],
    category: categorySlug
      ? { id: `cat-${categorySlug}`, slug: categorySlug, name: categorySlug }
      : null,
  };
}

function fandomQuizzes(prefix: string, name: string, categorySlug: string): ExploreCardQuiz[] {
  return [
    card(`en-${prefix}-1`, `${name} Fan Trivia Challenge`, categorySlug, 'trivia'),
    card(`en-${prefix}-2`, `Which ${name} energy matches you best?`, categorySlug, 'personality'),
    card(`en-${prefix}-3`, `What role would you play inside ${name}?`, categorySlug, 'personality'),
    card(`en-${prefix}-4`, `How deep does your ${name} knowledge go?`, categorySlug, 'trivia'),
  ];
}

const CATALOG: ExploreCardQuiz[] = [
  ...fandomQuizzes('frieren', 'Frieren', 'anime-manga'),
  ...fandomQuizzes('naruto', 'Naruto', 'anime-manga'),
  ...fandomQuizzes('star-wars', 'Star Wars', 'movies-tv'),
  card('en-solo-science', 'Solo Science Quiz', 'science', 'trivia'),
];

beforeEach(() => {
  mocks.getExplorePayload.mockReset();
  mocks.getExplorePayload.mockResolvedValue({ quizzes: CATALOG, categories: [] });
});

describe('src/lib/data/internal-links', () => {
  it('devuelve vecinos deterministas excluyendo slugs ya visibles', async () => {
    const neighbors = await getQuizCategoryNeighbors(
      'en',
      'en-frieren-1',
      'anime-manga',
      ['en-frieren-1', 'en-frieren-2'],
      4
    );

    expect(neighbors).toHaveLength(4);
    expect(neighbors.map((item) => item.slug)).not.toContain('en-frieren-1');
    expect(neighbors.map((item) => item.slug)).not.toContain('en-frieren-2');
    const allAnime = neighbors.every(
      (item) => item.slug.startsWith('en-frieren-') || item.slug.startsWith('en-naruto-')
    );
    expect(allAnime).toBe(true);
  });

  it('usa el pool del idioma cuando la categoría es nula o tiene menos de 2 quizzes', async () => {
    const fromSmall = await getQuizCategoryNeighbors('en', 'en-solo-science', 'science', [], 3);
    expect(fromSmall).toHaveLength(3);

    const fromNull = await getQuizCategoryNeighbors('en', 'en-solo-science', null, [], 3);
    expect(fromNull).toHaveLength(3);
  });

  it('frontaliza quizzes en striking distance dentro de su propia categoría', async () => {
    mocks.getExplorePayload.mockResolvedValue({
      quizzes: [
        card('en-film-festivals-trivia', 'Film Festivals Trivia', 'movies-tv'),
        card('en-movies-a', 'Movies A', 'movies-tv'),
        card('en-movies-b', 'Movies B', 'movies-tv'),
        card('en-movies-c', 'Movies C', 'movies-tv'),
      ],
      categories: [],
    });

    const neighbors = await getQuizCategoryNeighbors('en', 'en-movies-a', 'movies-tv', [], 4);
    const one = await getQuizCategoryNeighbors('en', 'en-movies-a', 'movies-tv', [], 1);
    const zero = await getQuizCategoryNeighbors('en', 'en-movies-a', 'movies-tv', [], 0);

    expect(neighbors[0]?.slug).toBe('en-film-festivals-trivia');
    expect(neighbors[0]?.title).toBe('International Film Festival Facts Quiz: 8 Questions');
    expect(neighbors).toHaveLength(3);
    expect(one).toHaveLength(1);
    expect(zero).toEqual([]);
  });

  it('expone hubs de fandom indexables por categoría de tema y por hub de tipo', async () => {
    const animeHubs = await getCategoryFandomHubs('en', 'anime-manga', 10);
    expect(animeHubs.map((hub) => hub.slug)).toEqual(['frieren', 'naruto']);

    const triviaHubs = await getCategoryFandomHubs('en', 'trivia', 10);
    expect(triviaHubs.map((hub) => hub.slug)).toEqual(['frieren', 'naruto', 'star-wars']);
  });

  it('frontaliza hubs de fandom con demanda observada sin sacarlos de su categoría', async () => {
    mocks.getExplorePayload.mockResolvedValueOnce({
      quizzes: [
        ...fandomQuizzes('alpha', 'Alpha', 'gaming'),
        ...fandomQuizzes('beta', 'Beta', 'gaming'),
        ...fandomQuizzes('resident-evil', 'Resident Evil', 'gaming'),
      ],
      categories: [],
    });

    const hubs = await getCategoryFandomHubs('en', 'gaming', 3);

    expect(hubs[0]?.slug).toBe('resident-evil');
    expect(hubs).toHaveLength(3);
  });

  it('enlaza fandoms hermanos priorizando la misma categoría', async () => {
    const siblings = await getSiblingFandomHubs('en', 'frieren', 'anime-manga', 5);
    expect(siblings.map((hub) => hub.slug)).toEqual(['naruto', 'star-wars']);

    const withoutCat = await getSiblingFandomHubs('en', 'frieren', null, 5);
    expect(withoutCat.map((hub) => hub.slug)).not.toContain('frieren');
    expect(withoutCat).toHaveLength(2);
  });

  it('degrada a listas vacías cuando el catálogo falla o viene vacío', async () => {
    mocks.getExplorePayload.mockRejectedValueOnce(new Error('offline'));
    expect(await getQuizCategoryNeighbors('en', 'en-frieren-1', 'anime-manga')).toEqual([]);

    mocks.getExplorePayload.mockResolvedValueOnce({ quizzes: [], categories: [] });
    expect(await getCategoryFandomHubs('en', 'anime-manga')).toEqual([]);

    mocks.getExplorePayload.mockResolvedValueOnce({ quizzes: null, categories: [] });
    expect(await getSiblingFandomHubs('en', 'frieren', 'anime-manga')).toEqual([]);
  });
});
