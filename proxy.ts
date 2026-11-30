import { NextResponse, type NextRequest } from "next/server";
import slugs from "@/modules/blog/content/slugs.generated.json";
import { pageSlugs } from "@/modules/journeys/config/pages/slugs";

const posts = new Set<string>(slugs);
const journeyPages = new Set<string>(pageSlugs);

/** The hosts search engines may crawl. Anywhere else (staging, the issue previews) /robots.txt turns them away. */
const PUBLIC_HOSTS = new Set(["crossword.ai", "www.crossword.ai"]);

/**
 * /robots.txt: app/robots.ts on crossword.ai; on every other host, "Disallow: /".
 *
 * Unknown blog addresses (a typo, or an archived post) get a real 404 status. Without this, the post page streams its
 * "not found" content with a 200 the first time an address is asked for, which search engines treat as a live page.
 * Journey addresses get the same, for a journey without its page yet; files beside the hub (its share image) pass.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/robots.txt") {
    if (PUBLIC_HOSTS.has(request.headers.get("host")?.split(":")[0] ?? "")) return NextResponse.next();
    return new NextResponse("User-agent: *\nDisallow: /\n", {
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }
  const { pathname } = request.nextUrl;
  const journey = /^\/journeys\/([^/.]+)\/?$/.exec(pathname)?.[1];
  if (journey) {
    if (journeyPages.has(journey)) return NextResponse.next();
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  const slug = pathname.replace(/^\/blog\//, "").replace(/\/$/, "");
  if (pathname.startsWith("/blog/") && slug && !slug.includes("/") && !posts.has(slug)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/blog/:slug+", "/journeys/:slug+", "/robots.txt"] };
