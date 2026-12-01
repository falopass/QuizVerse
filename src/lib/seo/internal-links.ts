/**
 * Helpers puros de enlazado interno para aplanar la profundidad de rastreo.
 *
 * Sin I/O ni base de datos: las páginas y la capa de datos le pasan las listas
 * ya cacheadas y estas funciones devuelven selecciones deterministas (aptas
 * para ISR) que evitan huérfanos y cadenas largas de paginación.
 */

import { dominantCategory, shouldIndexFandomHub, type FandomHub } from '@/lib/content/franchise';

export interface SelectNeighborsOptions {
  excludeSlugs?: ReadonlySet<string>;
  limit?: number;
}

/**
 * Selecciona vecinos deterministas en anillo + cuerdas dentro de un conjunto
 * ordenado por `slug`.
 *
 * A diferencia de un «top 3 por partidas» (donde todas las fichas de una
 * categoría enlazan siempre a los mismos 3 quizzes populares), el anillo
 * cíclico (+1, -1, +2) garantiza que cada quiz reciba enlaces entrantes de sus
 * pares y las cuerdas (n/3, 2n/3, sqrt(n)) mantienen el diámetro del grafo
 * acotado a pocos saltos incluso en categorías con cientos de quizzes.
 */
export function selectCategoryNeighbors<T extends { slug: string }>(
  items: readonly T[],
  currentSlug: string,
  options: SelectNeighborsOptions = {}
): T[] {
  const limit = options.limit ?? 6;
  if (limit <= 0 || items.length === 0) return [];

  const exclude = options.excludeSlugs;
  const seenSlugs = new Set<string>();
  const unique: T[] = [];
  for (const item of items) {
    if (seenSlugs.has(item.slug)) continue;
    seenSlugs.add(item.slug);
    unique.push(item);
  }
  unique.sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));

  const n = unique.length;
  const currentIndex = unique.findIndex((item) => item.slug === currentSlug);
  const anchor = currentIndex >= 0 ? currentIndex : 0;

  const sqrtStride = Math.max(3, Math.floor(Math.sqrt(n)));
  const offsets =
    n > 6
      ? [1, -1, 2, Math.floor(n / 3), Math.floor((2 * n) / 3), sqrtStride, -2, -sqrtStride, 3, -3]
      : [1, -1, 2, -2, 3, -3];

  const picked: T[] = [];
  const pickedSlugs = new Set<string>([currentSlug]);

  const tryPick = (index: number) => {
    const wrapped = ((index % n) + n) % n;
    const candidate = unique[wrapped];
    if (!candidate) return;
    if (pickedSlugs.has(candidate.slug) || exclude?.has(candidate.slug)) return;
    pickedSlugs.add(candidate.slug);
    picked.push(candidate);
  };

  for (const offset of offsets) {
    if (picked.length >= limit) break;
    tryPick(anchor + offset);
  }

  if (picked.length < limit) {
    for (let step = 1; step < n && picked.length < limit; step += 1) {
      tryPick(anchor + step);
    }
  }

  return picked;
}

export type PaginationEntry = number | 'ellipsis';

/**
 * Ventana determinista de páginas para enlaces HTML directos (`?page=N`).
 *
 * Hasta 9 páginas lista todas en un salto; a partir de 10 incluye siempre
 * primera, última, entorno de la página actual y cuartiles (25/50/75 %) para
 * que ningún rastreador tenga que recorrer 10+ enlaces `Siguiente` en serie.
 */
export function buildPaginationWindow(currentPage: number, pageCount: number): PaginationEntry[] {
  const total = Math.trunc(pageCount);
  if (total <= 1) return [];

  if (total <= 9) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const current = Math.min(Math.max(1, Math.trunc(currentPage)), total);
  const pages = new Set<number>([
    1,
    total,
    current - 1,
    current,
    current + 1,
    Math.round(total / 4),
    Math.round(total / 2),
    Math.round((3 * total) / 4),
  ]);

  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
  const entries: PaginationEntry[] = [];

  for (const page of sorted) {
    const previous = entries[entries.length - 1];
    if (typeof previous === 'number') {
      const gap = page - previous;
      if (gap === 2) {
        entries.push(previous + 1);
      } else if (gap > 2) {
        entries.push('ellipsis');
      }
    }
    entries.push(page);
  }

  return entries;
}

export interface SelectRelatedFandomsOptions {
  excludeSlug?: string;
  categorySlug?: string | null;
  quizType?: 'trivia' | 'personality' | null;
  categoryOnly?: boolean;
  limit?: number;
}

function compareHubsByVolume<Q>(a: FandomHub<Q>, b: FandomHub<Q>): number {
  return b.quizzes.length - a.quizzes.length || (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0);
}

/**
 * Selecciona hubs de fandom **indexables** (`shouldIndexFandomHub`) para
 * enlazar desde categorías, explorador y páginas de fandom sin repartir
 * enlazado interno a hubs finos marcados como `noindex`.
 */
export function selectRelatedFandoms<
  Q extends { category?: { slug: string; name: string } | null; quiz_type?: string | null },
>(hubs: Iterable<FandomHub<Q>>, options: SelectRelatedFandomsOptions = {}): FandomHub<Q>[] {
  const limit = options.limit ?? 12;
  if (limit <= 0) return [];

  const indexable = [...hubs].filter((hub) => shouldIndexFandomHub(hub));
  if (indexable.length === 0) return [];

  const excludeSlug = options.excludeSlug;

  const targetType = options.quizType;
  if (targetType) {
    return indexable
      .filter(
        (hub) =>
          hub.slug !== excludeSlug && hub.quizzes.some((quiz) => quiz.quiz_type === targetType)
      )
      .sort(compareHubsByVolume)
      .slice(0, limit);
  }

  if (options.categorySlug) {
    const sameCategory = indexable
      .filter(
        (hub) =>
          hub.slug !== excludeSlug && dominantCategory(hub.quizzes)?.slug === options.categorySlug
      )
      .sort(compareHubsByVolume);

    if (options.categoryOnly || sameCategory.length >= limit) {
      return sameCategory.slice(0, limit);
    }

    const pickedSlugs = new Set(sameCategory.map((hub) => hub.slug));
    const fallback = selectCategoryNeighbors(indexable, excludeSlug ?? '', {
      excludeSlugs: pickedSlugs,
      limit: limit - sameCategory.length,
    });
    return [...sameCategory, ...fallback];
  }

  if (excludeSlug) {
    return selectCategoryNeighbors(indexable, excludeSlug, { limit });
  }

  return [...indexable].sort(compareHubsByVolume).slice(0, limit);
}
