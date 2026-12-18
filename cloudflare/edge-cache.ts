const MEDIA_CACHE_TTL_CAP_SECONDS = 86400;
const HTML_CACHE_TTL_CAP_SECONDS = 3600;

const EXACT_MEDIA_PATHS = new Set([
  '/sitemap.xml',
  '/api/sitemap',
  '/en/feed.xml',
  '/es/feed.xml',
  '/llms.txt',
  '/ads.txt',
  '/robots.txt',
]);

// Parámetros de atribución/tracking puros: se ignoran en la clave de caché HTML
// para que tráfico de campañas comparta la misma entrada. Cualquier otro query
// param funcional (?page=, ?q=, ?sort=, ?tag=, _rsc, etc.) hace bypass.
const TRACKING_QUERY_PARAMS = new Set([
  'fbclid',
  'gclid',
  'gbraid',
  'wbraid',
  'dclid',
  'msclkid',
  'ttclid',
  'twclid',
  'srsltid',
  'mc_cid',
  'mc_eid',
  'igshid',
  '_ga',
  '_gl',
]);

export function isTrackingQueryParam(name: string): boolean {
  const lower = name.toLowerCase();
  return lower.startsWith('utm_') || TRACKING_QUERY_PARAMS.has(lower);
}

function hasOnlyTrackingQueryParams(url: URL): boolean {
  for (const key of url.searchParams.keys()) {
    if (!isTrackingQueryParam(key)) return false;
  }
  return true;
}

export function edgeCacheKeyUrl(url: URL, group: EdgeCacheGroup, versionId?: string): URL {
  const cacheKeyUrl = new URL(url.toString());
  if (group === 'html') {
    for (const key of [...new Set(cacheKeyUrl.searchParams.keys())]) {
      if (isTrackingQueryParam(key)) {
        cacheKeyUrl.searchParams.delete(key);
      }
    }
    if (versionId) {
      cacheKeyUrl.searchParams.set('__cf_v', versionId);
    }
  }
  return cacheKeyUrl;
}

// Cualquier coincidencia es motivo de bypass: un falso positivo solo pierde
// caché; un falso negativo podría guardar HTML privado o específico de sesión.
const EXCLUDED_HTML_PARTS = [
  '/login',
  '/register',
  '/callback',
  '/me',
  '/settings',
  '/notifications',
  '/my-quizzes',
  '/create',
  '/admin',
  '/profile',
  '/leaderboard',
  '/random',
  '/play',
  '/result',
  '/ranking',
  '/daily',
  '/api/',
];

// App Router puede pedir el mismo path como HTML o como payload RSC. Esos
// payloads jamás comparten entrada con el documento: se excluyen antes de
// normalizar `Vary` en la copia cacheada.
const NEXT_ROUTER_HEADERS = [
  'rsc',
  'next-action',
  'next-router-prefetch',
  'next-router-state-tree',
  'next-router-segment-prefetch',
  'next-url',
];

export type EdgeCacheGroup = 'media' | 'html';

function hasSupabaseSessionCookie(request: Request): boolean {
  const cookieHeader = request.headers.get('cookie');
  if (!cookieHeader) return false;
  return cookieHeader.split(';').some((part) => part.trim().startsWith('sb-'));
}

function hasNextRouterHeader(request: Request): boolean {
  return NEXT_ROUTER_HEADERS.some((header) => request.headers.has(header));
}

function isMediaPath(pathname: string): boolean {
  return (
    pathname.startsWith('/stock-covers/') ||
    pathname.startsWith('/covers/') ||
    pathname.startsWith('/api/og/') ||
    pathname.endsWith('/opengraph-image') ||
    pathname.endsWith('/twitter-image') ||
    EXACT_MEDIA_PATHS.has(pathname)
  );
}

function isPublicHtmlPath(pathname: string): boolean {
  if (!/^\/(en|es)(\/|$)/.test(pathname)) return false;
  return !EXCLUDED_HTML_PARTS.some((part) => pathname.includes(part));
}

/**
 * Grupo de caché de edge permitido para una request anónima. Solo `GET`: un
 * `HEAD` atraviesa al origen en vez de arriesgar una entrada sin body.
 */
export function edgeCacheGroupForRequest(
  request: Request,
  url: URL = new URL(request.url)
): EdgeCacheGroup | null {
  if (request.method !== 'GET') return null;
  if (hasNextRouterHeader(request)) return null;
  if (url.searchParams.has('_rsc')) return null;
  if (hasSupabaseSessionCookie(request)) return null;
  if (request.headers.has('authorization')) return null;

  if (isMediaPath(url.pathname)) return 'media';
  if (hasOnlyTrackingQueryParams(url) && isPublicHtmlPath(url.pathname)) return 'html';
  return null;
}

export function edgeCacheTtlCapSeconds(group: EdgeCacheGroup): number {
  return group === 'media' ? MEDIA_CACHE_TTL_CAP_SECONDS : HTML_CACHE_TTL_CAP_SECONDS;
}

function directiveSeconds(cacheControl: string, directive: 'max-age' | 's-maxage'): number | null {
  for (const part of cacheControl.split(',')) {
    const equalsAt = part.indexOf('=');
    if (equalsAt === -1) continue;
    const rawName = part.slice(0, equalsAt).trim();
    const name = rawName.toLowerCase();
    if (name !== directive) continue;
    const rawValue = part.slice(equalsAt + 1).trim();
    const seconds = Number(rawValue.replace(/^"|"$/g, ''));
    return Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  }
  return null;
}

/** TTL shared-cache en segundos; `s-maxage` manda sobre `max-age` cuando existe. */
function ttlFromCacheControl(cacheControl: string | null): number | null {
  if (!cacheControl) return null;
  const shared = directiveSeconds(cacheControl, 's-maxage');
  if (shared !== null) return shared;
  return directiveSeconds(cacheControl, 'max-age');
}

function hasBlockingCacheDirective(value: string | null): boolean {
  if (!value) return false;
  return value.split(',').some((part) => {
    const name = part.split('=', 1)[0];
    return ['private', 'no-store', 'no-cache'].includes(name.trim().toLowerCase());
  });
}

function isStaleOriginResponse(headers: Headers): boolean {
  const openNextState = (headers.get('x-opennext-cache') ?? '').toUpperCase();
  const nextJsState = (headers.get('x-nextjs-cache') ?? '').toUpperCase();
  return openNextState === 'STALE' || nextJsState === 'STALE';
}

/** Política dura de salida: jamás guardar errores, cookies, STALE ni respuestas privadas. */
function isEdgeCacheableResponse(response: Response): boolean {
  if (response.status !== 200) return false;
  if (response.headers.has('set-cookie')) return false;
  if (isStaleOriginResponse(response.headers)) return false;
  return (
    !hasBlockingCacheDirective(response.headers.get('cache-control')) &&
    !hasBlockingCacheDirective(response.headers.get('cdn-cache-control'))
  );
}

export function edgeCacheResponseTtlSeconds(response: Response, ttlCapSeconds: number): number {
  if (!isEdgeCacheableResponse(response)) return 0;
  const cdnTtl = ttlFromCacheControl(response.headers.get('cdn-cache-control'));
  const ccTtl = ttlFromCacheControl(response.headers.get('cache-control'));
  let ttl = ccTtl ?? cdnTtl;
  if (cdnTtl !== null && ccTtl !== null) {
    ttl = Math.min(cdnTtl, ccTtl);
  }
  if (!ttl || ttl < 5) return 0;
  return Math.min(ttl, ttlCapSeconds);
}

/**
 * Copia apta para Cache API: Cloudflare solo acepta `Vary: Accept-Encoding`.
 * Ya se filtraron RSC/prefetch/cookies, así que esa normalización no mezcla
 * variantes de contenido. `max-age=0` deja al navegador revalidando mientras
 * `s-maxage` gobierna la vida en edge con un tope explícito por grupo.
 */
export function buildEdgeCacheResponse(response: Response, ttlSeconds: number): Response {
  const headers = new Headers(response.headers);
  headers.set('vary', 'Accept-Encoding');
  headers.set('cache-control', `public, max-age=0, s-maxage=${ttlSeconds}`);
  headers.delete('cdn-cache-control');
  headers.set('x-edge-cache', 'HIT');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export function withEdgeCacheMissHeader(response: Response): Response {
  const copy = new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
  copy.headers.set('x-edge-cache', 'MISS');
  return copy;
}
