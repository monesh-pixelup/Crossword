import { SITE_URL } from "@/modules/blog/lib/site";
import type { JourneyPage } from "../../lib/types";
import type { Crumb } from "./detail-hero";

/**
 * A journey page's structured data (JSON-LD), as the issue sets out: the page itself (WebPage), its place in the site
 * (BreadcrumbList, the crumbs it shows), its questions (FAQPage), its four steps (HowTo) and Crossword as the software
 * that runs it (SoftwareApplication). Everything here is also on the page; no prices or ratings are claimed.
 */
export function JourneySchema({ page, crumbs }: { page: JourneyPage; crumbs: Crumb[] }) {
  const url = `${SITE_URL}/journeys/${page.slug}`;
  const app = {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: "Crossword",
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    // The site's own line (app/layout.tsx).
    description: "Crossword is an AI shopper assistant that remembers, recommends, resolves, and reports - all within your guardrails.",
    publisher: { "@type": "Organization", name: "Crossword", url: SITE_URL },
  };

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: page.seo.title,
      headline: page.h1,
      description: page.seo.description,
      abstract: page.answer,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "Crossword", url: SITE_URL },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      about: { "@id": `${SITE_URL}/#software` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.href ? `${SITE_URL}${c.href === "/" ? "" : c.href}` : url,
      })),
    },
    {
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: page.h1,
      description: page.answer,
      tool: { "@id": `${SITE_URL}/#software` },
      step: page.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body, url: `${url}#journey-how` })),
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    app,
  ];

  // "<" is escaped so no text in a journey can close the script tag early.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
