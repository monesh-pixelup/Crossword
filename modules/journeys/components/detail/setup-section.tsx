import {
  ArrowElbowDownRightIcon,
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  BellIcon,
  CaretRightIcon,
  ChatCircleIcon,
  FlagIcon,
  LightningIcon,
  ListBulletsIcon,
  PlayIcon,
  PlusIcon,
  SignpostIcon,
  SparkleIcon,
} from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { Rails } from "@/modules/marketing/components/rails";
import { BandDivider } from "@/modules/pricing/components/shared/band-divider";
import { detail } from "../../config/detail";
import type { JourneyPage, JourneySummary } from "../../lib/types";
import { SectionHead } from "./section-head";

const labels = detail.setup;

/**
 * What the brand sets up, drawn as Crossword's journey editor draws a journey (the dashboard's Journeys canvas): a
 * window over a dotted canvas with three columns, Engage (where it starts, the welcome, the starters and the proactive
 * lines), Resolve (the specialist and who it hands to) and Outcome (the goal and the handoff), in the editor's own
 * neutral cards. Under it, where the journey runs, what Crossword needs and what the brand controls, then going live.
 */
export function SetupSection({ summary, page, accent }: { summary: JourneySummary; page: JourneyPage; accent: string }) {
  const { setup, agents } = page;
  return (
    <section aria-labelledby="journey-setup" className="relative bg-cream pt-[calc(var(--section-pad)+75px)] max-md:pt-[calc(var(--section-pad)+56px)]">
      <Rails />
      <BandDivider glyph="quill" />
      <div className="flex content-width flex-col gap-10 max-md:gap-8">
        <SectionHead id="journey-setup" eyebrow={labels.eyebrow} title={labels.title} intro={labels.intro} accent={accent} />

        <figure className="overflow-hidden rounded-[14px] bg-white font-sans shadow-[0_0_0_1px_#e5e5e5,0_30px_70px_-35px_rgba(20,20,20,0.35)] max-md:-mx-[calc(var(--page-pad)-var(--frame-inset))]">
          <figcaption className="flex h-12 items-center justify-between gap-4 border-b border-[#ebebeb] px-4">
            <span className="flex min-w-0 items-center gap-1.5 text-[13px] leading-5">
              <span className="text-[#737373]">{labels.journeys}</span>
              <CaretRightIcon aria-hidden size={12} className="shrink-0 text-[#a3a3a3]" />
              <span className="truncate font-medium text-[#0a0a0a]">{summary.title}</span>
            </span>
            <span aria-hidden className="flex shrink-0 items-center gap-2 text-[12.5px] leading-5 text-[#0a0a0a]">
              <span className="flex h-7 items-center gap-1.5 rounded-md border border-[#e5e5e5] px-2.5">
                <span className="size-1.5 rounded-full bg-[#16a34a]" />
                {labels.live}
              </span>
              <span className="flex h-7 items-center gap-1.5 rounded-md border border-[#e5e5e5] px-2.5 font-medium max-sm:hidden">
                <PlayIcon size={12} weight="fill" />
                {labels.test}
              </span>
            </span>
          </figcaption>

          <div className="grid items-start gap-6 bg-[#fcfcfc] bg-[radial-gradient(circle,#dbdbdb_1px,transparent_1px)] bg-size-[22px_22px] p-6 max-md:gap-8 max-md:p-4 lg:grid-cols-3">
            <Column title={labels.engage}>
              <Card icon={<SignpostIcon size={15} />} title={labels.entry} wires={["across", "outDown"]}>
                <Row>
                  <p className="font-medium text-[#0a0a0a]">{setup.entry.where}</p>
                  <p className="text-[12px] leading-[18px] text-[#737373]">{labels.startsWhen}</p>
                  <Chips items={setup.entry.when} />
                </Row>
              </Card>
              <Card icon={<ChatCircleIcon size={15} />} title={labels.welcome} wires={["out", "outDown"]}>
                <Row>
                  <p className="text-[#0a0a0a]">{setup.welcome}</p>
                  <Route to={agents.specialist} />
                </Row>
              </Card>
              <Card icon={<ListBulletsIcon size={15} />} title={labels.starters} count={setup.starters.length} wires={["out", "outDown"]}>
                <Row>
                  <Chips items={setup.starters} />
                  <Route to={agents.specialist} />
                </Row>
              </Card>
              <Card icon={<BellIcon size={15} />} title={labels.proactive} count={setup.proactive.length} wires={["out"]}>
                {setup.proactive.map((p) => (
                  <Row key={p.when}>
                    <p className="flex items-start gap-1.5 text-[12px] leading-[18px] text-[#737373]">
                      <LightningIcon aria-hidden size={12} weight="fill" className="mt-[3px] shrink-0 text-[#a3a3a3]" />
                      {p.when}
                    </p>
                    <p className="text-[#0a0a0a]">{p.says}</p>
                  </Row>
                ))}
              </Card>
            </Column>

            <Column title={labels.resolve}>
              <Card icon={<SparkleIcon size={15} />} title={agents.specialist} wires={["across"]}>
                <Row>
                  <p className="text-[#4d4d4d]">{agents.role}</p>
                  <p className="text-[12px] leading-[18px] text-[#737373]">{labels.via}</p>
                </Row>
                <Row>
                  <p className="text-[12px] leading-[18px] text-[#737373]">{labels.routes}</p>
                  {agents.partners.map((p) => (
                    <div key={p.name} className="flex flex-col gap-0.5">
                      <p className="flex items-center gap-2 font-medium text-[#0a0a0a]">
                        <ArrowElbowDownRightIcon aria-hidden size={13} className="shrink-0 text-[#737373]" />
                        {p.name}
                      </p>
                      <p className="pl-[21px] text-[12px] leading-[18px] text-[#4d4d4d]">{p.role}</p>
                    </div>
                  ))}
                </Row>
              </Card>
            </Column>

            <Column title={labels.outcome}>
              <Card icon={<FlagIcon size={15} />} title={labels.goal} badge={labels.primary} wires={["in", "inDown"]}>
                <Row>
                  <p className="text-[#0a0a0a]">{setup.goal}</p>
                </Row>
              </Card>
              <Card icon={<ArrowsLeftRightIcon size={15} />} title={labels.handoff} wires={["in"]}>
                <Row>
                  <p className="text-[#0a0a0a]">{setup.handoff}</p>
                </Row>
              </Card>
            </Column>
          </div>
        </figure>

        <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          <SetupList title={labels.platforms} items={setup.platforms} accent={accent} />
          <SetupList title={labels.data} items={setup.data} accent={accent} />
          <SetupList title={labels.controls} items={setup.controls} accent={accent} />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 bg-sand px-10 py-8 shadow-[inset_0_0_0_0.5px_var(--color-engraved)] max-md:px-6 max-md:py-7">
          <div className="flex max-w-[680px] flex-col gap-2.5">
            <h3 className="font-serif text-[26px] leading-[30px] font-light tracking-[-0.03em] text-ink">{labels.launch}</h3>
            <p className="font-sans text-[15px] leading-[23px] text-ink-muted">{labels.launchBody}</p>
          </div>
          <TextLink href="/managed-launch">{labels.launchLink}</TextLink>
        </div>
      </div>
    </section>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center justify-between px-1 text-[11px] leading-4 font-medium text-[#a3a3a3] uppercase">
        {title}
        <PlusIcon aria-hidden size={13} />
      </p>
      {children}
    </div>
  );
}

/**
 * The editor's edges, drawn from 1024px where the columns sit side by side, level with a card's title (21px down). The
 * columns are 24px apart and the cards in a column 12px: `across` runs the whole gap to the next column, `out` and `in`
 * run half of it to the bus between two columns, and `outDown` and `inDown` carry that bus down to the next card's title.
 */
type Wire = "across" | "out" | "outDown" | "in" | "inDown";

const wireLines: Record<Wire, string> = {
  across: "top-[21px] left-full h-px w-6",
  out: "top-[21px] left-full h-px w-3",
  outDown: "top-[21px] -bottom-[34px] left-[calc(100%+12px)] w-px",
  in: "top-[21px] right-full h-px w-3",
  inDown: "top-[21px] right-[calc(100%+12px)] -bottom-[34px] w-px",
};

function Card({
  icon,
  title,
  count,
  badge,
  wires = [],
  children,
}: {
  icon: ReactNode;
  title: string;
  count?: number;
  badge?: string;
  wires?: Wire[];
  children: ReactNode;
}) {
  return (
    <div className="relative">
      {wires.map((w) => (
        <span key={w} aria-hidden className={cn("absolute bg-[#d4d4d4] max-lg:hidden", wireLines[w])} />
      ))}
      <div className="overflow-hidden rounded-[10px] border border-[#ebebeb] bg-white text-[13px] leading-5 shadow-[0_1px_2px_rgba(18,20,23,0.06)]">
        <p className="flex items-center gap-2 border-b border-[#f0f0f0] px-3 py-2.5">
          <span aria-hidden className="text-[#4d4d4d]">
            {icon}
          </span>
          <span className="min-w-0 flex-1 truncate font-semibold text-[#0a0a0a]">{title}</span>
          {(count !== undefined || badge) && (
            <span className="rounded-md bg-[#f5f5f5] px-2 py-px text-[12px] leading-[18px] font-medium text-[#0a0a0a]">{badge ?? count}</span>
          )}
        </p>
        {children}
      </div>
    </div>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-2 border-t border-[#f0f0f0] px-3 py-2.5 first-of-type:border-t-0">{children}</div>;
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-[#e5e5e5] px-2.5 py-[3px] text-[12px] leading-4 text-[#0a0a0a]">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Route({ to }: { to: string }) {
  return (
    <p className="flex items-center gap-1.5 text-[12px] leading-[18px] text-[#737373]">
      <ArrowRightIcon aria-hidden size={12} className="shrink-0" />
      {to}
    </p>
  );
}

function SetupList({ title, items, accent }: { title: string; items: string[]; accent: string }) {
  return (
    <div className="flex flex-col gap-4 border-t-[0.5px] border-line pt-5">
      <h3 className="font-serif text-[23px] leading-[27px] tracking-[-0.03em] text-ink">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className={cn("flex gap-3 font-sans text-[15px] leading-[23px] text-ink-soft")}>
            <span aria-hidden className="mt-[9px] size-[5px] shrink-0 rotate-45" style={{ background: accent }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
