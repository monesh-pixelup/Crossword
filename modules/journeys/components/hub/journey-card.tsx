import Link from "next/link";
import { cn } from "@/lib/cn";
import { hub, stageColors } from "../../config/hub";
import { channelLabel, verticals } from "../../config/taxonomy";
import type { BrandBadge } from "../../lib/catalog";
import type { JourneySummary } from "../../lib/types";
import { BrandMark } from "../art/brand-mark";

export type CardJourney = { summary: JourneySummary; brand: BrandBadge; href?: string };

/**
 * One journey in the library: the brand that shows it and its vertical, the journey's name, what the shopper is
 * going through, what Crossword does, the outcome, and where it runs. A card whose journey has a page links to it
 * (the whole card is the link's target). The foot carries the stage's colour.
 */
export function JourneyCard({ journey, headingLevel = 3, className }: { journey: CardJourney; headingLevel?: 2 | 3; className?: string }) {
  const { summary, brand, href } = journey;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const vertical = verticals.find((v) => v.id === summary.vertical)!;
  return (
    <article
      className={cn(
        "group relative flex flex-col gap-4 bg-[#fffdf6] px-6 pt-6 pb-7 shadow-[inset_0_0_0_0.5px_var(--color-engraved)] transition-shadow duration-300",
        href && "hover:shadow-[inset_0_0_0_0.5px_var(--color-engraved),0_10px_30px_rgba(60,40,10,0.09)]",
        className,
      )}
    >
      <header className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2">
          <BrandMark brand={{ mark: brand.mark, palette: { accent: brand.accent, paper: "#fff" } }} size={22} />
          <span className="truncate font-sans text-[13px] leading-4 font-medium text-ink-soft">{brand.name}</span>
        </span>
        <span className="shrink-0 font-sans text-[11px] leading-4 font-semibold tracking-[0.1em] text-label-olive uppercase">
          {vertical.short}
        </span>
      </header>

      <Heading className="font-serif text-[25px] leading-[1.12] font-light tracking-[-0.02em] text-balance text-ink">
        {href ? (
          <Link href={href} className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline">
            {summary.title}
          </Link>
        ) : (
          summary.title
        )}
      </Heading>

      <dl className="flex flex-col gap-3 font-sans text-[14.5px] leading-[21px] tracking-[-0.15px]">
        <div className="flex flex-col gap-1">
          <dt className="text-[10.5px] leading-3 font-semibold tracking-[0.12em] text-label-olive uppercase">{hub.card.shopper}</dt>
          <dd className="text-ink-muted">{summary.problem}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-[10.5px] leading-3 font-semibold tracking-[0.12em] text-label-olive uppercase">{hub.card.crossword}</dt>
          <dd className="text-ink-soft">{summary.does}</dd>
        </div>
      </dl>

      <p className="flex gap-2 border-t-[0.5px] border-line pt-3 font-sans text-[13.5px] leading-[19px] text-ink-soft">
        <svg aria-hidden viewBox="0 0 16 16" className="mt-[2px] size-[15px] shrink-0" fill="none" stroke={stageColors[summary.stage]} strokeWidth={1.6}>
          <circle cx="8" cy="8" r="6.6" />
          <path d="m5.2 8.2 1.9 1.9 3.8-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>
          <span className="sr-only">Outcome: </span>
          {summary.goal}
        </span>
      </p>

      <footer className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
        <span className="sr-only">Runs on: </span>
        {summary.channels.map((c) => (
          <span
            key={c}
            className="bg-cream px-2 py-[3px] font-sans text-[11.5px] leading-4 text-ink-muted shadow-[inset_0_0_0_0.5px_var(--color-line)]"
          >
            {channelLabel(c)}
          </span>
        ))}
        {href && (
          <span aria-hidden className="ml-auto flex items-center gap-1 font-sans text-[13px] font-medium text-maroon">
            {hub.card.open}
            <svg viewBox="0 0 16 16" className="size-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="M3 8h9m-3.5-3.5L12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </footer>

      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]" style={{ background: stageColors[summary.stage] }} />
    </article>
  );
}
