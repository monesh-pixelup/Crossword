import type { Metadata } from "next";
import { PilotCta } from "@/modules/managed-launch/components/pilot/pilot-cta";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JourneyFinder } from "@/modules/journeys/components/hub/journey-finder";
import { hub } from "@/modules/journeys/config/hub";
import { brandBadge, hasPage, journeys } from "@/modules/journeys/lib/catalog";
import { InnerHero } from "@/modules/marketing/components/inner-hero";
import { Rails } from "@/modules/marketing/components/rails";

export const metadata: Metadata = {
  title: hub.seo.title,
  description: hub.seo.description,
  alternates: { canonical: "/journeys" },
};

/**
 * /journeys (issue #32): every journey on the journey board, searchable and filtered by vertical, stage and channel,
 * grouped by lifecycle stage. A journey with a page of its own links to /journeys/<slug>.
 */
export default function JourneysPage() {
  const cards = journeys.map((summary) => ({
    summary,
    brand: brandBadge(summary.brand),
    ...(hasPage(summary.slug) && { href: `/journeys/${summary.slug}` }),
  }));

  return (
    <main data-no-curtain>
      <InnerHero id="journeys-hero-title" initial={hub.hero.initial} lines={hub.hero.lines} copy={hub.hero.copy(journeys.length)} />
      <section aria-labelledby="journey-library-title" className="relative bg-cream">
        <Rails />
        <div className="relative flex content-width flex-col gap-8 pt-6 pb-(--section-pad-bottom) max-md:pt-2">
          <Eyebrow className="self-start">
            <span id="journey-library-title">{hub.finder.eyebrow}</span>
          </Eyebrow>
          <JourneyFinder journeys={cards} />
        </div>
      </section>
      <PilotCta />
    </main>
  );
}
