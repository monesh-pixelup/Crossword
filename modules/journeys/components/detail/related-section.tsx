import { Rails } from "@/modules/marketing/components/rails";
import { FaqList } from "@/modules/pricing/components/faq/faq-list";
import { detail } from "../../config/detail";
import { brandBadge, hasPage } from "../../lib/catalog";
import type { JourneyPage, JourneySummary } from "../../lib/types";
import { JourneyCard } from "../hub/journey-card";
import { SectionHead } from "./section-head";

/** Three journeys that come before, beside or after this one, as the hub's cards (linked once they have a page). */
export function RelatedSection({ related, accent }: { related: JourneySummary[]; accent: string }) {
  if (related.length === 0) return null;
  return (
    <section aria-labelledby="journey-related" className="relative bg-cream pt-(--section-pad)">
      <Rails />
      <div className="flex content-width flex-col gap-10 max-md:gap-8">
        <SectionHead id="journey-related" eyebrow={detail.related.eyebrow} title={detail.related.title} accent={accent} />
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {related.map((summary) => (
            <li key={summary.slug} className="flex">
              <JourneyCard
                journey={{ summary, brand: brandBadge(summary.brand), ...(hasPage(summary.slug) && { href: `/journeys/${summary.slug}` }) }}
                className="w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The questions brands ask about the journey: the site's FAQ accordion beside the section head, as on AI Assistants. */
export function FaqSection({ faq, accent }: { faq: JourneyPage["faq"]; accent: string }) {
  return (
    <section aria-labelledby="journey-faq" className="relative bg-cream pt-(--section-pad) pb-(--section-pad-bottom)">
      <Rails />
      <div className="grid content-width gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-[100px]">
        <SectionHead id="journey-faq" eyebrow={detail.faq.eyebrow} title={detail.faq.title} accent={accent} />
        <FaqList items={faq} variant="plain" />
      </div>
    </section>
  );
}
