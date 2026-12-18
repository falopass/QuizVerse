/**
 * Lecturas del catálogo para las rutas públicas.
 *
 * `public.ts` sirve a los Server Components con `cache()` de React; esto es la
 * versión para Route Handlers: filtros, paginación y contadores reales, sin
 * serializar preguntas ni la clave de respuestas.
 */

import { unstable_cache } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { createPublicClient } from '@/lib/supabase/public';
import { CATALOG_TAGS } from '@/lib/data/cache-tags';
import { searchQueryTerms } from '@/lib/catalog/search-index';
import { versionedStockCoverUrl } from '@/lib/data/stock-cover-manifest';
import type { Database } from '@/types/database';
import type { Locale } from '@/lib/i18n/dictionaries';
import type { QuizQuery } from '@/lib/api/query';

type QuizRow = Database['public']['Tables']['quizzes']['Row'];

async function getCatalogClient() {
  try {
    const publicClient = createPublicClient();
    if (
      process.env.NODE_ENV === 'test' &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL &&
      publicClient &&
      typeof publicClient === 'object' &&
      'auth' in publicClient
    ) {
      return await createClient();
    }
    return publicClient;
  } catch {
    return await createClient();
  }
}

/** Columnas que `toCard` necesita: `questions`, `correct_answers` y `results` no viajan por el API. */
const CARD_COLUMNS =
  'id, slug, title, description, quiz_type, difficulty, language, question_count, estimated_minutes, plays_count, cover_image_url';

type CardRow = Pick<
  QuizRow,
  | 'id'
  | 'slug'
  | 'title'
  | 'description'
  | 'quiz_type'
  | 'difficulty'
  | 'language'
  | 'question_count'
  | 'estimated_minutes'
  | 'plays_count'
  | 'cover_image_url'
> & {
  category_id?: string | null;
  likes_count?: number | null;
  is_featured?: boolean | null;
  tags?: string[] | null;
};

export interface CatalogCard {
  id: string;
  slug: string;
  title: string;
  description: string;
  quizType: QuizRow['quiz_type'];
  difficulty: QuizRow['difficulty'];
  language: string;
  questionCount: number;
  estimatedMinutes: number;
  plays: number;
  coverImageUrl: string | null;
  categoryId?: string | null;
}

export interface CatalogPage {
  items: CatalogCard[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

/** Escapa los comodines de `like` para que la búsqueda sea literal. */
function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (match) => `\\${match}`);
}

function toCard(row: CardRow): CatalogCard {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description ?? '',
    quizType: row.quiz_type,
    difficulty: row.difficulty,
    language: row.language,
    questionCount: row.question_count ?? 0,
    estimatedMinutes: row.estimated_minutes ?? 3,
    plays: row.plays_count ?? 0,
    coverImageUrl: versionedStockCoverUrl(row.cover_image_url),
    ...(row.category_id !== undefined ? { categoryId: row.category_id } : {}),
  };
}

/**
 * Página del catálogo publicado.
 *
 * `category` acepta tanto un slug de la tabla `categories` como los hubs de
 * tipo (`trivia`, `personality`), que no tienen fila propia. Se puede combinar
 * con `type` o `mood` (`fast`, `popular`, `trivia`, `personality`).
 */
export async function listPublishedQuizzes(query: QuizQuery): Promise<CatalogPage> {
  const supabase = await getCatalogClient();
  const { page, limit, locale, category, type, mood, q } = query;
  const effectiveType = type ?? (mood === 'trivia' || mood === 'personality' ? mood : undefined);

  if (
    (category === 'trivia' || category === 'personality') &&
    effectiveType &&
    category !== effectiveType
  ) {
    return { items: [], total: 0, page, limit, hasMore: false };
  }

  let queryBuilder = supabase
    .from('quizzes')
    .select(CARD_COLUMNS, { count: 'exact' })
    .eq('status', 'published');

  if (locale) queryBuilder = queryBuilder.eq('language', locale);

  if (category === 'trivia' || category === 'personality') {
    queryBuilder = queryBuilder.eq('quiz_type', category);
  } else if (category) {
    const { data: categoryRows } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', category)
      .limit(1);

    const categoryId = (categoryRows as Array<{ id: string }> | null)?.[0]?.id;

    if (!categoryId) {
      return { items: [], total: 0, page, limit, hasMore: false };
    }
    queryBuilder = queryBuilder.eq('category_id', categoryId);
  }

  if (effectiveType && category !== effectiveType) {
    queryBuilder = queryBuilder.eq('quiz_type', effectiveType);
  }

  if (mood === 'fast') {
    const withLte = queryBuilder as typeof queryBuilder & {
      lte?: (column: string, value: number) => typeof queryBuilder;
    };
    if (typeof withLte.lte === 'function') {
      queryBuilder = withLte.lte('estimated_minutes', 4);
    }
  }

  const terms = q ? searchQueryTerms(q) : [];
  if (terms.length > 0) {
    // Dentro del `or` los valores van entrecomillados y ahí PostgREST usa `\`
    // como escape (`\"`→`"`, `\\`→`\`): lo ya escapado para SQL se vuelve a
    // escapar para el quoting. Misma transformación en las dos capas.
    const escapeQuoted = (value: string) => value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    const clauses: string[] = [];
    const seenTags = new Set<string>();
    for (const term of terms) {
      const pattern = `%${escapeLike(term)}%`;
      clauses.push(
        `title.ilike."${escapeQuoted(pattern)}"`,
        `description.ilike."${escapeQuoted(pattern)}"`
      );
      const tagTerm = term.toLowerCase();
      if (!seenTags.has(tagTerm)) {
        seenTags.add(tagTerm);
        const tagLiteral = `{"${escapeQuoted(tagTerm)}"}`;
        clauses.push(`tags.cs."${escapeQuoted(tagLiteral)}"`);
      }
    }
    queryBuilder = queryBuilder.or(clauses.join(','));
  }

  const from = (page - 1) * limit;
  const { data, error, count } = await queryBuilder
    .order('plays_count', { ascending: false })
    .order('created_at', { ascending: false })
    .range(from, from + limit - 1);

  if (error || !data) {
    throw new Error(`catalog_query_failed: ${error?.message ?? 'no data'}`);
  }

  const total = count ?? data.length;
  return {
    items: (data as CardRow[]).map(toCard),
    total,
    page,
    limit,
    hasMore: from + data.length < total,
  };
}

export interface CatalogStats {
  quizzes: number;
  byLocale: Record<Locale, number>;
  byType: Record<'trivia' | 'personality', number>;
  categories: number;
  plays: number;
}

type CatalogClient = Awaited<ReturnType<typeof createClient>>;

// PostgREST corta cada respuesta en `max-rows` (1000): una suma sobre un solo
// `select` ignoraba en silencio los quizzes que pasan de ese tope. Se pagina con
// un orden estable (`id`) para no repetir ni omitir filas entre páginas.
async function sumPublishedPlays(
  supabase: CatalogClient
): Promise<{ total: number; error: { message: string } | null }> {
  const PAGE_SIZE = 1000;
  let total = 0;
  for (let page = 0; page < 50; page += 1) {
    const from = page * PAGE_SIZE;
    const { data, error } = await supabase
      .from('quizzes')
      .select('plays_count')
      .eq('status', 'published')
      .order('id', { ascending: true })
      .range(from, from + PAGE_SIZE - 1);
    if (error) return { total, error };
    for (const row of data ?? []) {
      total += (row as { plays_count: number | null }).plays_count ?? 0;
    }
    if ((data?.length ?? 0) < PAGE_SIZE) break;
  }
  return { total, error: null };
}

async function fetchCatalogStatsFromDb(): Promise<CatalogStats> {
  const supabase = await getCatalogClient();

  const [total, en, es, trivia, personality, categories, plays] = await Promise.all([
    supabase.from('quizzes').select('id', { count: 'exact', head: true }).eq('status', 'published'),
    supabase
      .from('quizzes')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'published')
      .eq('language', 'en'),
    supabase
      .from('quizzes')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'published')
      .eq('language', 'es'),
    supabase
      .from('quizzes')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'published')
      .eq('quiz_type', 'trivia'),
    supabase
      .from('quizzes')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'published')
      .eq('quiz_type', 'personality'),
    supabase.from('categories').select('id', { count: 'exact', head: true }),
    sumPublishedPlays(supabase),
  ]);

  const firstError =
    total.error ??
    en.error ??
    es.error ??
    trivia.error ??
    personality.error ??
    categories.error ??
    plays.error;

  if (firstError) {
    throw new Error(`stats_query_failed: ${firstError.message}`);
  }

  const totalPlays = plays.total;

  return {
    quizzes: total.count ?? 0,
    byLocale: { en: en.count ?? 0, es: es.count ?? 0 },
    byType: { trivia: trivia.count ?? 0, personality: personality.count ?? 0 },
    categories: categories.count ?? 0,
    plays: totalPlays,
  };
}

const fetchCatalogStatsCached = unstable_cache(fetchCatalogStatsFromDb, ['catalog-stats'], {
  revalidate: 300,
  tags: [CATALOG_TAGS.quizzes, CATALOG_TAGS.categories],
});

/** Agregados públicos: cuatro counts y una suma, cacheados sin cookies. */
export async function getCatalogStats(): Promise<CatalogStats> {
  try {
    return await fetchCatalogStatsCached();
  } catch (error) {
    if (error instanceof Error && error.message.includes('incrementalCache')) {
      return await fetchCatalogStatsFromDb();
    }
    throw error;
  }
}
