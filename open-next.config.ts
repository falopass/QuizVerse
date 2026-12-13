import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
import { withRegionalCache } from '@opennextjs/cloudflare/overrides/incremental-cache/regional-cache';
import doQueue from '@opennextjs/cloudflare/overrides/queue/do-queue';
import d1NextModeTagCache from '@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache';

export default defineCloudflareConfig({
  // short-lived (~60 s por región en @opennextjs/cloudflare 1.20.13) reduce
  // lecturas repetidas a R2/D1 sin pelear con revalidateQuizPages().
  incrementalCache: withRegionalCache(r2IncrementalCache, { mode: 'short-lived' }),
  queue: doQueue,
  tagCache: d1NextModeTagCache,
  enableCacheInterception: true,
});
