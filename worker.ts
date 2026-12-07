/*
 * The Worker's entry: OpenNext's own worker, with an edge cache in front of the image optimizer.
 *
 * OpenNext answers /_next/image by running a Cloudflare Images transformation on every request, and sends public/
 * images back with no Cache-Control at all. On the preview that took 0.4 to 1.5 s per image, every time, for every
 * visitor. Here each optimized image goes into the data centre's cache (the Cache API) on first use and is served
 * from there after, and images without a cache header get one, so browsers keep them too.
 *
 * The Cache API only stores on a custom domain: on workers.dev previews it is a no-op, so previews still transform
 * each time. https://developers.cloudflare.com/workers/runtime-apis/cache/
 */

// @ts-expect-error: built by `opennextjs-cloudflare build` before wrangler bundles this file
import { default as openNext } from "./.open-next/worker.js";

// @ts-expect-error: as above. Re-exported so bindings that name them keep working.
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

/** Public images: a day fresh, a month stale while re-checking (as public/_headers sets for the raw files). */
const IMAGE_CACHE_CONTROL = "public, max-age=86400, stale-while-revalidate=2592000";

type Env = Record<string, unknown>;

/** The hosts search engines may index. Anything else (staging.crossword.ai, workers.dev previews) is sent noindex. */
const INDEXED_HOSTS = new Set(["crossword.ai", "www.crossword.ai"]);

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const response = await handle(request, env, ctx);
    if (INDEXED_HOSTS.has(new URL(request.url).hostname)) return response;
    const marked = new Response(response.body, response);
    marked.headers.set("X-Robots-Tag", "noindex");
    return marked;
  },
};

export default worker;

/** OpenNext, with the edge image cache in front of /_next/image. */
async function handle(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const url = new URL(request.url);
  if (request.method !== "GET" || url.pathname !== "/_next/image") return openNext.fetch(request, env, ctx);

  // The optimizer picks AVIF, WebP or the source format from Accept, so the cache key carries that choice.
  const accept = request.headers.get("Accept") ?? "";
  const format = accept.includes("image/avif") ? "avif" : accept.includes("image/webp") ? "webp" : "source";
  const key = new Request(`${url.origin}/_next/image${url.search}${url.search ? "&" : "?"}__format=${format}`);
  const cache = (caches as unknown as { default: Cache }).default;

  const hit = await cache.match(key);
  if (hit) return hit;

  const response: Response = await openNext.fetch(request, env, ctx);
  if (!response.ok) return response;
  const cacheable = new Response(response.body, response);
  if (!cacheable.headers.has("Cache-Control")) cacheable.headers.set("Cache-Control", IMAGE_CACHE_CONTROL);
  ctx.waitUntil(cache.put(key, cacheable.clone()));
  return cacheable;
}
