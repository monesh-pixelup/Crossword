import type { NextConfig } from "next";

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
  async redirects() {
    return [{ source: "/sell", destination: "/conversational-interface", permanent: true }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Blog cover images uploaded in Sanity.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" }],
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
