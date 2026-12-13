// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- `.open-next/worker.js` se genera durante el build de OpenNext.
import handler from '../.open-next/worker.js';
import {
  buildEdgeCacheResponse,
  edgeCacheGroupForRequest,
  edgeCacheResponseTtlSeconds,
  edgeCacheTtlCapSeconds,
  withEdgeCacheMissHeader,
} from './edge-cache';

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- `.open-next/worker.js` se genera durante el build de OpenNext.
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from '../.open-next/worker.js';

type WorkerEnv = Record<string, unknown> & {
  CF_VERSION_METADATA?: { id?: string };
};
type WorkerExecutionContext = {
  waitUntil(promise: Promise<unknown>): void;
};

function defaultEdgeCache(): Cache | null {
  if (typeof caches === 'undefined') return null;
  const cache = (caches as unknown as { default?: Cache }).default;
  return cache ?? null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'unknown error';
}

const worker = {
  async fetch(request: Request, env: WorkerEnv, ctx: WorkerExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const group = edgeCacheGroupForRequest(request, url);
    if (!group) {
      return handler.fetch(request, env, ctx);
    }

    const cache = defaultEdgeCache();
    if (!cache) {
      return handler.fetch(request, env, ctx);
    }

    // Isolate HTML cache entries by Worker deployment version to prevent retired _next/static chunk skew.
    const versionId = env?.CF_VERSION_METADATA?.id;
    if (group === 'html' && !versionId) {
      return handler.fetch(request, env, ctx);
    }
    const cacheKeyUrl = new URL(url.toString());
    if (group === 'html' && versionId) {
      cacheKeyUrl.searchParams.set('__cf_v', versionId);
    }
    const cacheKey = new Request(cacheKeyUrl.toString(), { method: 'GET' });
    try {
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
    } catch (error) {
      console.warn('edge-cache-match-failed', errorMessage(error));
    }

    const response = await handler.fetch(request, env, ctx);
    const ttlSeconds = edgeCacheResponseTtlSeconds(response, edgeCacheTtlCapSeconds(group));
    const cacheResponse =
      ttlSeconds > 0 ? buildEdgeCacheResponse(response.clone(), ttlSeconds) : null;

    if (cacheResponse) {
      try {
        ctx.waitUntil(
          cache.put(cacheKey, cacheResponse).catch((error: unknown) => {
            console.warn('edge-cache-put-failed', errorMessage(error));
          })
        );
      } catch (error) {
        console.warn('edge-cache-put-failed', errorMessage(error));
      }
    }

    return withEdgeCacheMissHeader(response);
  },
};

export default worker;
