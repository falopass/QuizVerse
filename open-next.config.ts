import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
import doQueue from '@opennextjs/cloudflare/overrides/queue/do-queue';
import queueCache from '@opennextjs/cloudflare/overrides/queue/queue-cache';
import d1NextModeTagCache from '@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache';

export default defineCloudflareConfig({
  // R2 directo sin RegionalCache ni enableCacheInterception: en Next 16
  // RegionalCache activa shouldLazilyUpdateOnCacheHit y dispara lecturas R2 en
  // segundo plano por cada hit. El caché HTML en el borde vive en cloudflare/worker.ts.
  incrementalCache: r2IncrementalCache,
  // queueCache deduplica en cada colo las revalidaciones hacia DOQueueHandler.
  queue: queueCache(doQueue, { regionalCacheTtlSec: 180 }),
  tagCache: d1NextModeTagCache,
});
