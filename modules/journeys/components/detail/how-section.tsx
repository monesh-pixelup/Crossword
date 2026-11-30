import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Rails } from "@/modules/marketing/components/rails";
import { BandDivider } from "@/modules/pricing/components/shared/band-divider";
import { type AgentCluster, agentSetups } from "../../config/agents";
import { detail } from "../../config/detail";
import type { JourneyPage, VerticalId } from "../../lib/types";
import { Label, SectionHead } from "./section-head";

type Props = { page: JourneyPage; vertical: VerticalId; accent: string };

/**
 * How it works: the journey in four numbered steps (joined by a hairline from 1280px), then where its specialist sits
 * in the vertical's team: the brand agent over its clusters (the board's "1 + 5"), this journey's cluster marked in
 * the stage's colour with its specialist under it and the agents it works with.
 */
export function HowSection({ page, vertical, accent }: Props) {
  return (
    <section aria-labelledby="journey-how" className="relative bg-cream pt-[calc(var(--section-pad)+75px)] max-md:pt-[calc(var(--section-pad)+56px)]">
      <Rails />
      <BandDivider glyph="gear" />
      <div className="flex content-width flex-col gap-12 max-md:gap-10">
        <SectionHead id="journey-how" eyebrow={detail.how.eyebrow} title={detail.how.title} accent={accent} />

        <ol className="grid gap-10 md:grid-cols-2 md:gap-x-8 xl:grid-cols-4">
          {page.steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full font-serif text-[20px] leading-none text-cream" style={{ background: accent }}>
                  {i + 1}
                </span>
                {i < page.steps.length - 1 && <span aria-hidden className="h-px flex-1 bg-engraved max-xl:hidden" />}
              </div>
              <h3 className="font-serif text-[23px] leading-[27px] tracking-[-0.03em] text-ink">{step.title}</h3>
              <p className="font-sans text-[15px] leading-[23px] tracking-[-0.15px] text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <Team page={page} vertical={vertical} accent={accent} />
      </div>
    </section>
  );
}

function Team({ page, vertical, accent }: Props) {
  const setup = agentSetups[vertical];
  const clusters = setup.clusters;
  const at = Math.max(
    0,
    clusters.findIndex((c) => c.id === page.agents.cluster),
  );
  // The specialist's box spans three columns, centred under its cluster where the edges allow.
  const span = Math.min(3, clusters.length);
  const start = Math.min(Math.max(at - 1, 0), clusters.length - span) + 1;
  const columns = { gridTemplateColumns: `repeat(${clusters.length}, minmax(0, 1fr))` } as CSSProperties;
  const line = "bg-engraved";

  return (
    <figure className="flex flex-col gap-10 bg-[#fffdf6] p-10 shadow-[inset_0_0_0_0.5px_var(--color-engraved)] max-md:-mx-[calc(var(--page-pad)-var(--frame-inset))] max-md:gap-8 max-md:px-4 max-md:py-7">
      <figcaption className="flex max-w-[680px] flex-col gap-3">
        <h3 className="font-serif text-[28px] leading-8 font-light tracking-[-0.03em] text-ink max-md:text-[24px]">{detail.how.team}</h3>
        <p className="font-sans text-[15px] leading-[23px] text-ink-muted">{detail.how.teamIntro}</p>
        <Label className="pt-1">{detail.how.shape(clusters.length)}</Label>
      </figcaption>

      {/* From 1024px: the brand agent, a bus to each cluster, and the specialist under its own. */}
      <div aria-hidden className="flex flex-col max-lg:hidden">
        <div className="flex justify-center">
          <BrandAgent setup={setup} className="w-[420px]" />
        </div>
        <span className={cn("mx-auto h-7 w-px", line)} />
        <div className="relative grid" style={columns}>
          <span className={cn("absolute top-0 h-px", line)} style={{ left: `${50 / clusters.length}%`, right: `${50 / clusters.length}%` }} />
          {clusters.map((c, i) => (
            <div key={c.id} className="flex flex-col px-1.5">
              <span className={cn("h-6 w-px self-center", line)} />
              <Cluster cluster={c} here={i === at} accent={accent} className="flex-1" />
              <span className="h-7 w-[1.5px] self-center" style={{ background: i === at ? accent : "transparent" }} />
            </div>
          ))}
        </div>
        <div className="grid" style={columns}>
          <div className="px-1.5" style={{ gridColumn: `${start} / span ${span}` }}>
            <Specialist page={page} accent={accent} />
          </div>
        </div>
      </div>

      {/* Below 1024px: the same tree, top to bottom. */}
      <div aria-hidden className="flex flex-col lg:hidden">
        <BrandAgent setup={setup} />
        {/* Each branch draws the trunk down to itself from the one above (or from the brand agent), and on to its own
            foot unless it is the last, so the trunk stops at the last branch. */}
        <div className="ml-5 flex flex-col gap-3 pt-5 pl-5">
          {clusters.map((c, i) => (
            <div key={c.id} className="relative flex flex-col gap-3">
              <span className={cn("absolute top-6 -left-5 h-px w-5", line)} />
              <span className={cn("absolute -left-5 w-px", i === 0 ? "-top-5 h-11" : "-top-3 h-9", line)} />
              {i < clusters.length - 1 && <span className={cn("absolute top-6 bottom-0 -left-5 w-px", line)} />}
              <Cluster cluster={c} here={i === at} accent={accent} />
              {i === at && <Specialist page={page} accent={accent} />}
            </div>
          ))}
        </div>
      </div>

      {/* The tree as a list, for screen readers (the drawing above is hidden from them). */}
      <div className="sr-only">
        <p>
          {setup.brand.name}: {setup.brand.role}
        </p>
        <ul>
          {clusters.map((c, i) => (
            <li key={c.id}>
              {c.name}: {c.role}
              {i === at && ` ${detail.how.specialist}: ${page.agents.specialist}. ${page.agents.role}`}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

function BrandAgent({ setup, className }: { setup: (typeof agentSetups)[VerticalId]; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1.5 bg-forest px-6 py-5 text-center text-cream max-lg:text-left", className)}>
      <p className="font-serif text-[22px] leading-6 tracking-[-0.02em]">{setup.brand.name}</p>
      <p className="font-sans text-[13.5px] leading-5 text-cream/75">{setup.brand.role}</p>
    </div>
  );
}

function Cluster({ cluster, here, accent, className }: { cluster: AgentCluster; here: boolean; accent: string; className?: string }) {
  return (
    <div
      className={cn("flex flex-col gap-1.5 px-4 py-4", here ? "" : "bg-cream shadow-[inset_0_0_0_0.5px_var(--color-engraved)]", className)}
      style={here ? { background: `color-mix(in srgb, ${accent} 7%, #fffdf6)`, boxShadow: `inset 0 0 0 1.5px ${accent}` } : undefined}
    >
      {here && (
        <span className="font-sans text-[10.5px] leading-4 font-semibold tracking-[0.12em] uppercase" style={{ color: accent }}>
          {detail.how.here}
        </span>
      )}
      <p className="font-sans text-[14px] leading-5 font-semibold text-ink">{cluster.name}</p>
      <p className="font-sans text-[12.5px] leading-[18px] text-ink-muted">{cluster.role}</p>
    </div>
  );
}

function Specialist({ page, accent }: { page: JourneyPage; accent: string }) {
  return (
    <div className="flex flex-col gap-5 px-6 py-6 text-cream max-md:px-5" style={{ background: accent }}>
      <div className="flex flex-col gap-1.5">
        <span className="font-sans text-[10.5px] leading-4 font-semibold tracking-[0.12em] text-cream/65 uppercase">{detail.how.specialist}</span>
        <p className="font-serif text-[26px] leading-7 tracking-[-0.03em]">{page.agents.specialist}</p>
        <p className="font-sans text-[14px] leading-[21px] text-cream/85">{page.agents.role}</p>
      </div>
      <div className="flex flex-col gap-3 border-t border-cream/20 pt-4">
        <span className="font-sans text-[10.5px] leading-4 font-semibold tracking-[0.12em] text-cream/65 uppercase">{detail.how.partners}</span>
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {page.agents.partners.map((p) => (
            <li key={p.name} className="flex flex-col gap-0.5">
              <span className="font-sans text-[13.5px] leading-5 font-semibold">{p.name}</span>
              <span className="font-sans text-[12.5px] leading-[18px] text-cream/75">{p.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
