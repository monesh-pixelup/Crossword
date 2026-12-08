import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RailAccent } from "@/components/ui/rail-accent";
import { StampButton } from "@/components/ui/stamp-button";
import { cn } from "@/lib/cn";
import { GiltPanel } from "@/modules/dynamic-landing-pages/components/shared/livery";
import { Rails } from "@/modules/marketing/components/rails";
import { ctaLinks } from "@/modules/marketing/config/navigation";
import { brands } from "../../config/brands";
import { detail } from "../../config/detail";
import { channelLabel, stageLabel } from "../../config/taxonomy";
import type { JourneyPage, JourneySummary } from "../../lib/types";
import { BrandMark } from "../art/brand-mark";
import { DemoAutoplay } from "../demo/journey-demo";
import { AllJourneysLink, ListCrumb } from "./all-journeys-link";
import { Label } from "./section-head";

export type Crumb = { name: string; href?: string };

const crumbLink =
  "underline-offset-[3px] transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon";

/**
 * Where the page sits (Home / Journeys / its vertical / itself), as the BreadcrumbList in its structured data. The
 * Journeys crumb leads back to the list as the reader left it, when they came from it (see ListCrumb).
 */
export function Crumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[13px] leading-5 text-ink-muted">
        {crumbs.map((c, i) => (
          <li key={c.name} className="flex items-center gap-2">
            {i > 0 && (
              <span aria-hidden className="text-engraved">
                /
              </span>
            )}
            {c.href === "/journeys" ? (
              <ListCrumb className={crumbLink}>{c.name}</ListCrumb>
            ) : c.href ? (
              <Link href={c.href} className={crumbLink}>
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink-soft">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * A journey page's opening, after the journal's post header (the crumbs and an engraved eyebrow over the headline)
 * with the demo beside it: the headline a brand would search for (Crimson ExtraLight, its capital in the stage's
 * colour), the answer that stands on its own, the facts (where it runs, the agent, the store shown), and BOOK A DEMO.
 * Beside them on a forest livery panel, the demo plays its short loop on a phone. Below 1024px the demo follows the copy.
 */
export function DetailHero({ summary, page, crumbs, accent }: { summary: JourneySummary; page: JourneyPage; crumbs: Crumb[]; accent: string }) {
  const brand = brands[summary.brand];
  const facts = [
    { label: detail.hero.runsOn, value: summary.channels.map(channelLabel).join(" · ") },
    { label: detail.hero.agent, value: page.agents.specialist },
    {
      label: detail.hero.shownOn,
      value: (
        <span className="inline-flex items-center gap-2">
          <BrandMark brand={brand} size={20} />
          {brand.name}
        </span>
      ),
    },
  ];

  return (
    <section aria-labelledby="journey-title" className="relative bg-cream pt-16 max-md:pt-8">
      <Rails />
      <RailAccent className="absolute top-16 left-[calc(var(--frame-inset)-0.5px)] z-2 h-[208.9px] w-px max-lg:hidden" />

      <div className="grid content-width items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,460px)] xl:gap-24">
        <div className="flex flex-col items-start gap-7 max-md:gap-6">
          <Crumbs crumbs={crumbs} />
          <Eyebrow>{stageLabel(summary.stage)}</Eyebrow>
          <h1
            id="journey-title"
            className="max-w-[680px] pt-[0.28em] font-serif text-[58px] leading-[1] font-extralight tracking-[-0.045em] text-balance text-ink max-lg:text-[48px] max-md:text-[38px] max-md:leading-[1.04]"
          >
            <span className="font-script text-[1.32em] leading-0 font-normal tracking-normal" style={{ color: accent }}>
              {page.h1[0]}
            </span>
            {page.h1.slice(1)}
          </h1>
          <p className="max-w-[600px] font-sans text-[17px] leading-[27px] tracking-[-0.2px] text-ink-soft max-md:text-base max-md:leading-[25px]">{page.answer}</p>

          <dl className="flex w-full max-w-[600px] flex-wrap gap-x-10 gap-y-5 border-t-[0.5px] border-line pt-6">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1.5">
                <dt>
                  <Label>{f.label}</Label>
                </dt>
                <dd className="font-sans text-[15px] leading-[22px] text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-1">
            <StampButton href={ctaLinks.bookDemo} variant="wine">
              BOOK A DEMO
            </StampButton>
            <AllJourneysLink>{detail.hero.all}</AllJourneysLink>
          </div>
        </div>

        <GiltPanel tone="forest" inset={12} className="px-10 pt-11 pb-8 text-cream max-md:px-6 max-md:pt-8">
          <div className="relative flex flex-col items-center gap-4">
            <DemoAutoplay demo={page.demo} brandId={summary.brand} device="phone" short className="w-full max-w-[290px]" />
            <p className="max-w-[300px] text-center font-sans text-[12px] leading-[17px] text-cream/50">{detail.hero.fictional(brand.name)}</p>
          </div>
        </GiltPanel>
      </div>
    </section>
  );
}

/**
 * The hero's place while a journey loads: its frame and columns, soft bars where the words go and the forest panel
 * with an empty phone. It's at least a screen tall, so what comes after the journey (the call to action, the footer)
 * never shows first.
 */
export function DetailHeroSkeleton() {
  const bar = "block rounded-full bg-ink/[0.07] motion-safe:animate-pulse";
  return (
    <section aria-busy className="relative min-h-lvh bg-cream pt-16 max-md:pt-8">
      <Rails />
      <p role="status" className="sr-only">
        {detail.hero.loading}
      </p>
      <div
        aria-hidden
        className="grid content-width items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,460px)] xl:gap-24"
      >
        <div className="flex flex-col items-start gap-7 max-md:gap-6">
          <span className={cn(bar, "h-3 w-[260px] max-w-full")} />
          <span className={cn(bar, "h-3 w-[120px]")} />
          <span className="flex w-full max-w-[680px] flex-col gap-3 pt-[0.28em]">
            <span className={cn(bar, "h-12 w-full max-md:h-9")} />
            <span className={cn(bar, "h-12 w-[88%] max-md:h-9")} />
            <span className={cn(bar, "h-12 w-[52%] max-md:h-9")} />
          </span>
          <span className="flex w-full max-w-[600px] flex-col gap-2.5">
            <span className={cn(bar, "h-3.5 w-full")} />
            <span className={cn(bar, "h-3.5 w-[94%]")} />
            <span className={cn(bar, "h-3.5 w-[70%]")} />
          </span>
          <span className="flex w-full max-w-[600px] gap-10 border-t-[0.5px] border-line pt-6">
            <span className={cn(bar, "h-9 w-[120px]")} />
            <span className={cn(bar, "h-9 w-[120px]")} />
            <span className={cn(bar, "h-9 w-[120px] max-sm:hidden")} />
          </span>
          <span className={cn(bar, "h-12 w-[180px] rounded-none")} />
        </div>
        <GiltPanel tone="forest" inset={12} className="px-10 pt-11 pb-8 max-md:px-6 max-md:pt-8">
          <span className="relative mx-auto block aspect-[384/764] w-full max-w-[290px] rounded-[44px] bg-cream/[0.08] motion-safe:animate-pulse" />
        </GiltPanel>
      </div>
    </section>
  );
}
