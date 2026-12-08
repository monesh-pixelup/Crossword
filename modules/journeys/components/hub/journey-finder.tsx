"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { hub, stageColors } from "../../config/hub";
import { channelLabel, channels, stageLabel, stages, verticalLabel, verticals } from "../../config/taxonomy";
import type { ChannelId, StageId, VerticalId } from "../../lib/types";
import { type CardJourney, JourneyCard } from "./journey-card";
import { forgetList } from "./journey-link";

type Filters = { q: string; vertical: VerticalId | "all"; stage: StageId | "all"; channel: ChannelId | "all" };

const none: Filters = { q: "", vertical: "all", stage: "all", channel: "all" };

/** Lower case, accents and curly quotes folded, so "Jewelry", "jewelry" and “jewelry” all match. */
const fold = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"');

function haystack({ summary }: CardJourney) {
  return fold(
    [
      summary.title,
      summary.problem,
      summary.does,
      summary.trigger,
      summary.goal,
      summary.agent,
      summary.ref,
      summary.scope ?? "",
      verticalLabel(summary.vertical),
      stageLabel(summary.stage),
      ...summary.channels.map(channelLabel),
    ].join(" "),
  );
}

/**
 * No subscription: the address changes through writeFilters, which the component's own state already follows, or by a
 * navigation, which draws the list again.
 */
const noSubscription = () => () => {};

/** Reads the filters from the address (?q=&vertical=&stage=&channel=), ignoring values it doesn't know. */
function readFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  const pick = <T extends string>(key: string, allowed: readonly T[]) => {
    const value = params.get(key);
    return value && (allowed as readonly string[]).includes(value) ? (value as T) : "all";
  };
  return {
    q: params.get("q")?.slice(0, 80) ?? "",
    vertical: pick("vertical", verticals.map((v) => v.id)),
    stage: pick("stage", stages.map((s) => s.id)),
    channel: pick("channel", channels.map((c) => c.id)),
  };
}

/** Writes the filters into the address and returns the query written there (empty for none), as location.search has it. */
function writeFilters(f: Filters) {
  const params = new URLSearchParams();
  if (f.q.trim()) params.set("q", f.q.trim());
  if (f.vertical !== "all") params.set("vertical", f.vertical);
  if (f.stage !== "all") params.set("stage", f.stage);
  if (f.channel !== "all") params.set("channel", f.channel);
  const query = params.toString() ? `?${params.toString()}` : "";
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${query}${window.location.hash}`);
  return query;
}

/**
 * The library's search and filters, over every journey grouped by stage. All journeys are in the server-rendered
 * page (so every one is readable and linkable without script); filtering only hides cards. The filters live in the
 * address, so a filtered view can be shared, and each option shows how many journeys it would leave given the others.
 */
export function JourneyFinder({ journeys }: { journeys: CardJourney[] }) {
  // The filters start from the address, read once hydrated (the server draws every journey, with no filter, and
  // hydration matches it); once the reader changes one, their choice holds and is written back to the address.
  const search = useSyncExternalStore(noSubscription, () => window.location.search, () => "");
  const fromAddress = useMemo(() => readFilters(search), [search]);
  // The reader's choice holds while the address still has it. Next keeps the list's state while a journey hides it, so
  // after back the address has the choice, but after a link with filters of its own (a vertical's crumb) or none, the
  // list follows the link.
  const [chosen, setChosen] = useState<{ filters: Filters; query: string }>();
  const filters = chosen?.query === search ? chosen.filters : fromAddress;
  // Each time the list shows, a journey's "All journeys" link opens it afresh again (see AllJourneysLink).
  useEffect(() => forgetList(), []);

  const indexed = useMemo(() => journeys.map((j) => ({ journey: j, text: haystack(j) })), [journeys]);

  const matches = (f: Filters, ignore?: keyof Filters) => {
    const words = fold(f.q).split(/\s+/).filter(Boolean);
    return indexed.filter(
      ({ journey: { summary }, text }) =>
        (ignore === "vertical" || f.vertical === "all" || summary.vertical === f.vertical) &&
        (ignore === "stage" || f.stage === "all" || summary.stage === f.stage) &&
        (ignore === "channel" || f.channel === "all" || summary.channels.includes(f.channel)) &&
        words.every((w) => text.includes(w)),
    );
  };

  const shown = matches(filters);
  const shownSlugs = new Set(shown.map(({ journey }) => journey.summary.slug));
  const active = filters.q.trim() !== "" || filters.vertical !== "all" || filters.stage !== "all" || filters.channel !== "all";

  const update = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    setChosen({ filters: next, query: writeFilters(next) });
  };

  const countBy = <K extends "vertical" | "stage" | "channel">(key: K) => {
    const pool = matches(filters, key);
    return (value: string) =>
      pool.filter(({ journey: { summary } }) =>
        key === "channel" ? summary.channels.includes(value as ChannelId) : summary[key as "vertical" | "stage"] === value,
      ).length;
  };

  return (
    <div className="flex flex-col gap-14 max-md:gap-10">
      <div className="flex flex-col gap-6">
        <label className="relative block">
          <span className="sr-only">{hub.finder.searchLabel}</span>
          <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-muted" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <circle cx="8.5" cy="8.5" r="5.75" />
            <path d="m13 13 4 4" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder={hub.finder.searchPlaceholder}
            className="h-[60px] w-full bg-[#fffdf6] pr-5 pl-[52px] font-sans text-[17px] text-ink shadow-[inset_0_0_0_0.5px_var(--color-engraved)] outline-none placeholder:text-ink-muted/70 focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-maroon)] max-md:h-[52px] max-md:text-base"
          />
        </label>

        <div className="flex flex-col gap-4">
          <FilterRow
            legend={hub.finder.filters.vertical}
            value={filters.vertical}
            options={verticals.map((v) => ({ id: v.id, label: v.label }))}
            count={countBy("vertical")}
            total={matches(filters, "vertical").length}
            onChange={(vertical) => update({ vertical: vertical as Filters["vertical"] })}
          />
          <FilterRow
            legend={hub.finder.filters.stage}
            value={filters.stage}
            options={stages.map((s) => ({ id: s.id, label: s.label }))}
            count={countBy("stage")}
            total={matches(filters, "stage").length}
            onChange={(stage) => update({ stage: stage as Filters["stage"] })}
          />
          <FilterRow
            legend={hub.finder.filters.channel}
            value={filters.channel}
            options={channels.map((c) => ({ id: c.id, label: c.label }))}
            count={countBy("channel")}
            total={matches(filters, "channel").length}
            onChange={(channel) => update({ channel: channel as Filters["channel"] })}
          />
        </div>

        <div className="flex items-center gap-4 border-t-[0.5px] border-line pt-4 font-sans text-[14px] text-ink-muted">
          <p aria-live="polite">{hub.finder.count(shown.length, journeys.length)}</p>
          {active && (
            <button
              type="button"
              onClick={() => update(none)}
              className="cursor-pointer border-b border-[rgba(40,40,40,0.3)] text-ink-soft hover:border-ink"
            >
              {hub.finder.clear}
            </button>
          )}
        </div>
      </div>

      {shown.length === 0 && (
        <p className="py-10 text-center font-serif text-[24px] font-light text-ink-muted">{hub.finder.empty}</p>
      )}

      {stages.map((stage, i) => {
        const inStage = journeys.filter((j) => j.summary.stage === stage.id);
        const visible = inStage.filter((j) => shownSlugs.has(j.summary.slug));
        return (
          <section key={stage.id} aria-labelledby={`stage-${stage.id}`} hidden={visible.length === 0} className="flex flex-col gap-7">
            <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b-[0.5px] border-line pb-5">
              <div className="flex flex-col gap-2">
                <p className="font-sans text-[12px] leading-4 font-semibold tracking-[0.12em] text-label-olive uppercase">{hub.finder.stage(i + 1)}</p>
                <h2 id={`stage-${stage.id}`} className="font-serif text-[44px] leading-[1] font-extralight tracking-[-0.04em] text-ink max-md:text-[34px]">
                  <span className="font-script text-[1.3em] leading-0 font-normal tracking-normal" style={{ color: stageColors[stage.id] }}>
                    {stage.label[0]}
                  </span>
                  {stage.label.slice(1)}
                </h2>
                <p className="max-w-[640px] font-sans text-[15px] leading-[22px] text-ink-muted">{stage.blurb}</p>
              </div>
              <p className="font-sans text-[14px] text-ink-muted">{hub.finder.stageCount(visible.length)}</p>
            </header>
            <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {inStage.map((j) => (
                <li key={j.summary.slug} hidden={!shownSlugs.has(j.summary.slug)} className="flex">
                  <JourneyCard journey={j} className="w-full" />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function FilterRow({
  legend,
  value,
  options,
  count,
  total,
  onChange,
}: {
  legend: string;
  value: string;
  options: { id: string; label: string }[];
  count: (id: string) => number;
  total: number;
  onChange: (id: string) => void;
}) {
  return (
    // min-w-0: a fieldset is otherwise at least as wide as its content, so the chips' row would never scroll on phones.
    <fieldset className="flex min-w-0 items-start gap-4 max-md:flex-col max-md:gap-2">
      <legend className="sr-only">{legend}</legend>
      <span aria-hidden className="w-[88px] shrink-0 pt-[9px] font-sans text-[11.5px] leading-4 font-semibold tracking-[0.12em] text-label-olive uppercase max-md:w-auto max-md:pt-0">
        {legend}
      </span>
      <div className="flex flex-wrap gap-2 max-md:-mx-(--page-pad) max-md:min-w-0 max-md:flex-nowrap max-md:self-stretch max-md:overflow-x-auto max-md:px-(--page-pad) max-md:pb-1 max-md:[scrollbar-width:none]">
        <Chip selected={value === "all"} onClick={() => onChange("all")} label={hub.finder.all} count={total} />
        {options.map((o) => (
          <Chip key={o.id} selected={value === o.id} onClick={() => onChange(o.id)} label={o.label} count={count(o.id)} />
        ))}
      </div>
    </fieldset>
  );
}

function Chip({ selected, onClick, label, count }: { selected: boolean; onClick: () => void; label: string; count: number }) {
  const empty = count === 0 && !selected;
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={empty}
      onClick={onClick}
      className={cn(
        "flex shrink-0 items-center gap-2 px-3 py-[7px] font-sans text-[13.5px] leading-5 whitespace-nowrap transition-colors",
        selected
          ? "cursor-pointer bg-ink text-cream"
          : empty
            ? "cursor-default bg-[#fffdf6] text-ink-soft opacity-40 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]"
            : "cursor-pointer bg-[#fffdf6] text-ink-soft shadow-[inset_0_0_0_0.5px_var(--color-engraved)] hover:bg-sand",
      )}
    >
      {label}
      <span className={cn("text-[12px] tabular-nums", selected ? "text-cream/60" : "text-ink-muted")}>{count}</span>
    </button>
  );
}
