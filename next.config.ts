import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

/** Old blog addresses (a post whose slug changed), written by scripts/blog/build.mjs before every build. */
const blogRedirectsFile = join(process.cwd(), "modules/blog/content/redirects.generated.json");
const blogRedirects: { source: string; destination: string; permanent: boolean }[] = existsSync(blogRedirectsFile)
  ? JSON.parse(readFileSync(blogRedirectsFile, "utf8"))
  : [];

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // inlineCss is off on purpose. It suits small atomic CSS, but these pages carry 170 to 600 KB of CSS (the motion
    // visuals' stylesheets), and Next writes inlined CSS into the HTML up to three times (a <style> tag plus the RSC
    // payload). The home page's HTML was 1.9 MB with it; as external files the CSS is fetched once and cached across
    // pages.
  },
  cacheComponents: true,
  poweredByHeader: false,
  // The Conversational Interface page moved from /sell: old links and bookmarks land on it (308, permanent).
  // The legal pages moved under /legal (the Terms, 5.5, give the privacy policy's address as /legal/privacy-policy). The
  // product's Shopify setup checkbox and ChatGPT app still link to /privacy and /terms, so those addresses must keep working.
  // The Vulnerability Disclosure Program was at /vulnerability-disclosure on the earlier site.
  async redirects() {
    return [
      { source: "/sell", destination: "/conversational-interface", permanent: true },
      { source: "/privacy", destination: "/legal/privacy-policy", permanent: true },
      { source: "/terms", destination: "/legal/terms-of-service", permanent: true },
      { source: "/vulnerability-disclosure", destination: "/legal/vulnerability-disclosure", permanent: true },
      ...blogRedirects,
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
