import { describe, expect, it } from 'vitest';
import type { FandomHub } from '@/lib/content/franchise';
import {
  buildPaginationWindow,
  selectCategoryNeighbors,
  selectRelatedFandoms,
} from '@/lib/seo/internal-links';

interface MiniQuiz {
  slug: string;
  quiz_type: 'trivia' | 'personality';
  category: { slug: string; name: string } | null;
}

function makeHub(slug: string, categorySlug: string, count = 4, mixed = true): FandomHub<MiniQuiz> {
  return {
    slug,
    name: slug.toUpperCase(),
    quizzes: Array.from({ length: count }, (_, index) => ({
      slug: `${slug}-${index}`,
      quiz_type: mixed && index % 2 === 1 ? 'personality' : 'trivia',
      category: { slug: categorySlug, name: categorySlug },
    })),
  };
}

describe('selectCategoryNeighbors', () => {
  const pool = Array.from({ length: 30 }, (_, index) => ({
    slug: `quiz-${String(index).padStart(2, '0')}`,
  }));

  it('devuelve vacío con entrada vacía o limit <= 0', () => {
    expect(selectCategoryNeighbors([], 'quiz-00')).toEqual([]);
    expect(selectCategoryNeighbors(pool, 'quiz-00', { limit: 0 })).toEqual([]);
  });

  it('elige vecinos deterministas sin incluir el slug actual ni duplicados', () => {
    const first = selectCategoryNeighbors(pool, 'quiz-10', { limit: 6 });
    const reversed = selectCategoryNeighbors([...pool].reverse(), 'quiz-10', { limit: 6 });

    expect(first).toHaveLength(6);
    expect(first.map((item) => item.slug)).toEqual(reversed.map((item) => item.slug));
    expect(first.map((item) => item.slug)).not.toContain('quiz-10');
    expect(new Set(first.map((item) => item.slug)).size).toBe(6);
  });

  it('crea un anillo conectado donde cada quiz recibe enlaces entrantes', () => {
    const inbound = new Map<string, number>();
    for (const item of pool) inbound.set(item.slug, 0);

    for (const item of pool) {
      for (const target of selectCategoryNeighbors(pool, item.slug, { limit: 6 })) {
        inbound.set(target.slug, (inbound.get(target.slug) ?? 0) + 1);
      }
    }

    for (const [slug, count] of inbound) {
      expect(count, `${slug} debe tener enlaces entrantes`).toBeGreaterThanOrEqual(4);
    }
  });

  it('respeta excludeSlugs, deduplica entrada y completa linealmente en pools pequeños', () => {
    const small = [
      { slug: 'a' },
      { slug: 'a' },
      { slug: 'b' },
      { slug: 'c' },
      { slug: 'd' },
      { slug: 'e' },
    ];
    const picked = selectCategoryNeighbors(small, 'b', {
      excludeSlugs: new Set(['c', 'a']),
      limit: 4,
    });

    expect(picked.map((item) => item.slug)).toEqual(['d', 'e']);
  });

  it('funciona cuando currentSlug no está en el pool', () => {
    const picked = selectCategoryNeighbors(pool.slice(0, 5), 'missing-slug', { limit: 3 });
    expect(picked).toHaveLength(3);
  });
});

describe('buildPaginationWindow', () => {
  it('devuelve vacío para 0 o 1 páginas', () => {
    expect(buildPaginationWindow(1, 0)).toEqual([]);
    expect(buildPaginationWindow(1, 1)).toEqual([]);
  });

  it('lista todas las páginas cuando son 9 o menos', () => {
    expect(buildPaginationWindow(1, 3)).toEqual([1, 2, 3]);
    expect(buildPaginationWindow(5, 9)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('incluye extremos, entorno y cuartiles en hubs profundos sin huecos de una página', () => {
    const windowFirst = buildPaginationWindow(1, 14);
    expect(windowFirst[0]).toBe(1);
    expect(windowFirst[windowFirst.length - 1]).toBe(14);
    expect(windowFirst).toContain(2);
    expect(windowFirst).toContain(7);
    expect(windowFirst).toContain('ellipsis');

    // Nunca deja "1, ellipsis, 3" cuando el hueco es exactamente 1 página.
    const windowMiddle = buildPaginationWindow(5, 12);
    expect(windowMiddle).toContain(4);
    expect(windowMiddle).toContain(5);
    expect(windowMiddle).toContain(6);
    for (let i = 1; i < windowMiddle.length - 1; i += 1) {
      if (windowMiddle[i] === 'ellipsis') {
        const prev = windowMiddle[i - 1] as number;
        const next = windowMiddle[i + 1] as number;
        expect(next - prev).toBeGreaterThan(2);
      }
    }
  });
});

describe('selectRelatedFandoms', () => {
  const hubs: FandomHub<MiniQuiz>[] = [
    makeHub('frieren', 'anime-manga', 6, true),
    makeHub('naruto', 'anime-manga', 5, true),
    makeHub('one-piece', 'anime-manga', 4, true),
    makeHub('star-wars', 'movies-tv', 7, true),
    makeHub('pokemon', 'gaming', 5, true),
    // No indexables: solo 3 quizzes o un único formato.
    makeHub('thin-count', 'anime-manga', 3, true),
    makeHub('single-format', 'anime-manga', 5, false),
  ];

  it('filtra hubs no indexables y devuelve vacío si limit <= 0 o sin candidatos', () => {
    expect(selectRelatedFandoms(hubs, { limit: 0 })).toEqual([]);
    expect(selectRelatedFandoms([hubs[5], hubs[6]])).toEqual([]);
  });

  it('ordena los hubs globales por volumen descendente y excluye hubs finos', () => {
    const result = selectRelatedFandoms(hubs, { limit: 10 });
    expect(result.map((hub) => hub.slug)).toEqual([
      'star-wars',
      'frieren',
      'naruto',
      'pokemon',
      'one-piece',
    ]);
  });

  it('filtra por categoría estricta cuando categoryOnly es true', () => {
    const result = selectRelatedFandoms(hubs, {
      categorySlug: 'anime-manga',
      categoryOnly: true,
      limit: 10,
    });
    expect(result.map((hub) => hub.slug)).toEqual(['frieren', 'naruto', 'one-piece']);
  });

  it('prioriza misma categoría y completa con vecinos cíclicos', () => {
    const result = selectRelatedFandoms(hubs, {
      excludeSlug: 'frieren',
      categorySlug: 'anime-manga',
      categoryOnly: false,
      limit: 4,
    });
    expect(result).toHaveLength(4);
    expect(result.slice(0, 2).map((hub) => hub.slug)).toEqual(['naruto', 'one-piece']);
    expect(result.map((hub) => hub.slug)).not.toContain('frieren');
  });

  it('soporta filtrado por quizType y excludeSlug sin categoría', () => {
    const byType = selectRelatedFandoms(hubs, { quizType: 'personality', limit: 3 });
    expect(byType.map((hub) => hub.slug)).toEqual(['star-wars', 'frieren', 'naruto']);

    const byExclude = selectRelatedFandoms(hubs, { excludeSlug: 'pokemon', limit: 3 });
    expect(byExclude).toHaveLength(3);
    expect(byExclude.map((hub) => hub.slug)).not.toContain('pokemon');
  });
});
