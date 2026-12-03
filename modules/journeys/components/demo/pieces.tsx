import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { PdpDemo } from "../../lib/types";
import { WearPhoto } from "../art/product-art";
import { type Device, Pointer, widgetFont } from "./parts";
import { type DemoView, isTapping, plain } from "./script";

/**
 * Storybook's dynamic components (Primitives › Gallery › Dynamic components): the pieces Crossword sets into a store's
 * own pages, drawn as Storybook ships them, with only the store's colour (--b-ink, the widget's brand colour) and its
 * words changed. Each is led by the Thinking Orb's mark.
 */

// The mark's parts about its centre, on a 300 box (Storybook's dh-thinker, Loader6): four hexagon petals on the axes,
// four squares on the diagonals, and a star at the centre that only shows while the mark draws in.
const petal = {
  across: "M34.66 20.34L51.94 0L34.66 -20.34L-34.66 -20.34L-51.94 0L-34.66 20.34Z",
  down: "M20.34 -34.66L0 -51.94L-20.34 -34.66L-20.34 34.66L0 51.94L20.34 34.66Z",
};
const square = "M-0.69 -21.34L-19.79 -19.79L-21.34 -0.69L0.69 21.34L19.79 19.79L21.34 0.69Z";
const star = "M11.26 0L20.85 20.85L0 11.26L-20.85 20.85L-11.26 0L-20.85 -20.85L0 -11.26L20.85 -20.85Z";

// Each petal pops 20 units outward before it settles; each square flies out from the centre. A square on the other
// diagonal is the first one mirrored, so its way back to the centre is mirrored too.
const petals = [
  { x: -93.8, y: 0, d: petal.across, out: [-20, 0] },
  { x: 94.5, y: 0, d: petal.across, out: [20, 0] },
  { x: 0, y: -93.8, d: petal.down, out: [0, -20] },
  { x: 0, y: 94.5, d: petal.down, out: [0, 20] },
];
const squares = [
  { x: -41.8, y: -41.8, mirrored: false },
  { x: 42.5, y: 42.5, mirrored: false },
  { x: 42.5, y: -41.8, mirrored: true },
  { x: -41.8, y: 42.5, mirrored: true },
];

/**
 * The Thinking Orb's mark, which leads each dynamic component, in the store's colour. It draws in once as it first
 * shows (3 seconds: the star bursts, the squares fly out, the petals pop, the whole turns once, and the star goes), and
 * under reduced motion it stands drawn (see demo.css).
 */
export function ThinkingMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 300" className={cn("jd-l6 overflow-visible", className)} fill="currentColor">
      {/* The turn is about the box's centre (demo.css), so the box starts at 0 0 and the mark is moved into its middle. */}
      <g className="jd-l6-turn">
        <g transform="translate(150 150)">
          {petals.map((p) => (
            <g key={`${p.x} ${p.y}`} transform={`translate(${p.x} ${p.y})`}>
              <path className="jd-l6-petal" d={p.d} style={{ "--px": `${p.out[0]}px`, "--py": `${p.out[1]}px` } as CSSProperties} />
            </g>
          ))}
          {squares.map((s) => (
            <g key={`${s.x} ${s.y}`} transform={`translate(${s.x} ${s.y})${s.mirrored ? " scale(-1 1)" : ""}`}>
              <path className="jd-l6-sq" d={square} style={{ "--sx": `${s.mirrored ? s.x : -s.x}px`, "--sy": `${-s.y}px` } as CSSProperties} />
            </g>
          ))}
          <path className="jd-l6-star" d={star} />
        </g>
      </g>
    </svg>
  );
}

/** Storybook's chat door: a speech bubble with a four-point star at its corner, on the Ask Block's last chip. */
function ChatDoor({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="2.5 3.758 25 25" className={className} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d="M25.4478 16.2243V19.7667C25.4478 21.5053 24.038 22.9151 22.2994 22.9151H9.9195L5.50401 26.8232C5.13169 27.1531 4.54492 26.8886 4.54492 26.3911V9.12098C4.54492 7.38244 5.9547 5.97266 7.69325 5.97266H18.7788" />
      <path d="M27.0182 9.6679C25.1939 9.22599 23.786 7.81464 23.3452 5.98452C23.2816 5.72539 23.0502 5.54492 22.783 5.54492H22.7819C22.5135 5.54492 22.2821 5.72655 22.2208 5.98452C21.78 7.81464 20.3733 9.22599 18.549 9.6679C18.291 9.72922 18.1094 9.96058 18.1094 10.229C18.1094 10.4985 18.2887 10.7287 18.549 10.7935C20.3444 11.2273 21.787 12.6687 22.2219 14.4665C22.2856 14.7245 22.5169 14.9049 22.7842 14.9049C23.0526 14.9049 23.2839 14.7245 23.3452 14.4653C23.7802 12.6699 25.2216 11.2273 27.0182 10.7935C27.2773 10.7299 27.4578 10.4985 27.4566 10.2301C27.4566 9.96174 27.275 9.73269 27.017 9.66906L27.0182 9.6679Z" />
    </svg>
  );
}

/** The Ask Block's last chip, which opens the chat on its welcome. */
export const askElse = "Ask something else";

/**
 * The Ask Block (Dynamic components › Ask Block), among a page's details: a line across the column, the Ask AI door
 * (the mark and its words), then the page's questions as chips, wrapping, with Ask something else last, behind the chat
 * door. A question asks the chat that question (a step taps it by its words, and says it as the shopper), and the door
 * or Ask something else opens the chat on its welcome. The chips rise in together as the block first shows.
 */
export function AskBlock({ questions, view, device, className }: { questions: string[]; view: DemoView; device: Device; className?: string }) {
  return (
    <div style={widgetFont} className={cn("flex flex-col gap-3 text-[#16171b]", className)}>
      <span aria-hidden className="h-px bg-[rgba(22,23,27,0.08)]" />
      <span className="mt-1.5 flex items-center gap-2 pt-3 pb-1.5 text-(--b-ink)">
        <ThinkingMark className="size-4" />
        <span className="text-[16px] leading-[21.6px] font-medium text-[#16171b]">Ask AI</span>
      </span>
      <div className="flex flex-wrap gap-2.5">
        {[...questions, askElse].map((q) => (
          <span
            key={q}
            className={cn(
              "relative flex h-9 items-center rounded-full px-3 py-[8.25px] text-[13px] leading-[19.5px] whitespace-nowrap",
              "bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-ink)_15%,white)]",
              "motion-safe:animate-[jd-ask-in_400ms_cubic-bezier(0.22,1,0.36,1)_both]",
            )}
          >
            {q === askElse && <ChatDoor className="mr-1.5 size-4 shrink-0" />}
            {q}
            {isTapping(view, q, "page") && <Pointer device={device} pressing />}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The Ask AI Button (Dynamic components › Button), a store page's door to the chat, as a store dresses it: a white
 * plate, its ring and words in the store's colour, the Thinking Orb's mark before the words (drawn in once), and a
 * light of the store's colour breathing out and back over the ring, as the store's own door does (still under reduced
 * motion). Its words are the store's ("Find my match"), and a step taps it by them. Large: 40px tall, 14px words, the
 * mark at 18px; small, on the phone: 32px, 12px, the mark at 16px.
 */
export function AskButton({ label, small, view, device, className }: { label: string; small?: boolean; view: DemoView; device: Device; className?: string }) {
  return (
    <span
      style={widgetFont}
      className={cn(
        "jd-btn-glow relative flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 whitespace-nowrap text-(--b-ink)",
        small ? "h-8 text-[12px] leading-[18px]" : "h-10 text-[14px] leading-[21px]",
        className,
      )}
    >
      <ThinkingMark className={small ? "size-4" : "size-[18px]"} />
      {label}
      {isTapping(view, label, "page") && <Pointer device={device} pressing />}
    </span>
  );
}

/** The AI Summary's two grey bars, waiting in the place of words still being written. */
export function Bars() {
  return (
    <span aria-hidden className="flex flex-col gap-2 py-1">
      <span className="h-3 rounded-full bg-[#f0f0f1] motion-safe:animate-pulse" />
      <span className="h-3 w-3/5 rounded-full bg-[#f0f0f1] motion-safe:animate-pulse" />
    </span>
  );
}

/**
 * The AI Summary (Dynamic components › AI Summary), under a product's price or over the checkout's ways to ship: a
 * white plate headed AI summary beside the mark, then the summary, whole, with Show more at its end. While the agent
 * writes it, two grey bars wait in its place. With `unfold`, a step opens it (`open`), as the shopper's tap on Show
 * more does in Storybook: the fold grows under the words, its two bars wait 1.2 seconds, then its heading and points
 * fade in, with Show less and Ask about this under them. A step taps either link, or Show more, by its words.
 */
export function AiSummary({
  text,
  thinking,
  unfold,
  open = false,
  view,
  device = "desktop",
}: {
  text?: string;
  thinking: boolean;
  unfold?: { title: string; points: string[] };
  open?: boolean;
  view?: DemoView;
  device?: Device;
}) {
  const tapped = (label: string) => view && isTapping(view, label, "page") && <Pointer device={device} pressing />;
  const unfolded = Boolean(unfold && open);
  // Under reduced motion the bars never show: the points stand in place at once.
  const after = "motion-safe:[animation:jd-fade_400ms_ease_1200ms_both]";
  return (
    <div style={widgetFont} className="flex flex-col gap-2 rounded-[3px] bg-white p-4 text-[#16171b] shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)]">
      <p className="flex items-center gap-2 text-[15px] leading-[20.25px] font-medium">
        <ThinkingMark className="size-4 shrink-0 text-(--b-ink)" />
        AI summary
      </p>
      {text && !thinking ? (
        <p className="text-[14px] leading-[20.3px] motion-safe:animate-[jd-fade_400ms_ease_both]">
          {plain(text)}
          {!unfolded && (
            <>
              {" "}
              <span className="relative font-medium text-(--b-ink)">
                Show more
                {tapped("Show more")}
              </span>
            </>
          )}
        </p>
      ) : (
        <Bars />
      )}
      {unfold && (
        <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", unfolded ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden">
            {unfolded && (
              <div className="grid">
                <span className="[grid-area:1/1] motion-reduce:hidden motion-safe:[animation:jd-gone_1ms_linear_1200ms_forwards]">
                  <Bars />
                </span>
                <div className={cn("flex flex-col gap-2 [grid-area:1/1]", after)}>
                  <p className="text-[14px] leading-[18.9px] font-medium">{unfold?.title}</p>
                  <ul className="mt-2 flex flex-col gap-2">
                    {unfold?.points.map((point) => (
                      <li key={point} className="relative pl-3 text-[14px] leading-[20.3px]">
                        <span aria-hidden className="absolute top-2 left-0.5 size-[5px] rounded-full bg-[#6f7178]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 flex items-center gap-3 text-[14px] leading-[21px] font-medium text-(--b-ink)">
                    <span>Show less</span>
                    <span aria-hidden className="h-[21px] w-px bg-[rgba(22,23,27,0.12)]" />
                    <span className="relative">
                      Ask about this
                      {tapped("Ask about this")}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Crossword's filter for the buyers' photos and reviews (`demo.twins`), under the product page's delivery line, in the
 * look of the dynamic components above, since Storybook has none for it: a white plate headed by its title beside the
 * mark, a pill for each filter, four of the buyers' photos, each tagged with the shade they wear (and one just posted
 * with its own word, "New", in the store's colour), and a line on how many there are. Once Crossword sets it
 * (`page.twins`), each pill fills in the store's colour with the shopper's answer in place of the filter's name, and
 * the photos and the line fade over to those of buyers who share their skin.
 */
export function LookTwins({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { twins, sizes } = demo;
  if (!twins) return null;
  const on = Boolean(view.page.twins);
  const shown = on ? twins.matched : twins.all;
  const phone = device === "phone";
  return (
    <div
      style={widgetFont}
      className={cn(
        "mt-4 flex flex-col rounded-[3px] bg-white text-[#16171b] shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)]",
        phone ? "gap-2.5 p-3" : "gap-3 p-4",
      )}
    >
      <p className={cn("flex items-center gap-2 font-medium", phone ? "text-[14px] leading-[19px]" : "text-[15px] leading-[20.25px]")}>
        <ThinkingMark className="size-4 shrink-0 text-(--b-ink)" />
        {twins.title}
      </p>
      <div className="flex flex-wrap gap-2">
        {twins.filters.map((name, i) => (
          <span
            key={name}
            className={cn(
              "flex items-center gap-1.5 rounded-full transition-[background-color,color,box-shadow] duration-500",
              phone ? "h-7 pr-2.5 pl-3 text-[12px]" : "h-8 pr-3 pl-3.5 text-[13px]",
              on
                ? "bg-(--b-ink) text-white"
                : "bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-ink)_15%,white)]",
            )}
          >
            {on ? twins.set[i] : name}
            {/* A filter's menu opens from its chevron; once set, a cross clears it. */}
            <svg aria-hidden viewBox="0 0 12 12" className="size-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
              <path d={on ? "m3.5 3.5 5 5m0-5-5 5" : "m3 4.6 3 3 3-3"} />
            </svg>
          </span>
        ))}
      </div>
      <div key={String(on)} className={cn("grid grid-cols-4 motion-safe:animate-[jd-fade_500ms_ease_both]", phone ? "gap-1.5" : "gap-2")}>
        {shown.photos.map((photo, i) => (
          <span key={i} className="relative aspect-square overflow-hidden rounded-[3px]">
            <WearPhoto skin={photo.skin} shade={sizes?.swatches?.[photo.shade] ?? photo.shade} pose={i} className="absolute inset-0 size-full" />
            {photo.tag && (
              <span className="absolute top-1 left-1 rounded-full bg-(--b-ink) px-1.5 text-[10px] leading-[15px] font-medium text-white">{photo.tag}</span>
            )}
            <span className="absolute bottom-1 left-1 rounded-full bg-white/90 px-1.5 text-[10px] leading-[15px] font-medium text-[#16171b]">
              {[sizes?.label, photo.shade].filter(Boolean).join(" ")}
            </span>
          </span>
        ))}
      </div>
      <p key={shown.line} className={cn("text-[#16171b]/70 motion-safe:animate-[jd-fade_500ms_ease_both]", phone ? "text-[12px] leading-[17px]" : "text-[13px] leading-[18px]")}>
        {shown.line}
      </p>
    </div>
  );
}

/**
 * Crossword's decoder for a cosmetic's ingredient list (`demo.decoder`), in the look of the dynamic components above,
 * since Storybook has none for it: a white plate headed by its title beside the mark, a line under it, then the
 * ingredients in groups by where they come from, each group's name in small capitals over a row per ingredient (its
 * name, then what it does), and, under a rule, what the formula leaves out. It fades in as it opens.
 */
export function Decoder({ decoder, device }: { decoder: NonNullable<PdpDemo["decoder"]>; device: Device }) {
  const phone = device === "phone";
  const row = phone ? "text-[12px] leading-[16px]" : "text-[12.5px] leading-[17px]";
  return (
    <div
      style={widgetFont}
      className={cn(
        "flex flex-col rounded-[3px] bg-white text-[#16171b] shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)] motion-safe:animate-[jd-fade_500ms_ease_both]",
        phone ? "gap-2.5 p-3" : "gap-3 p-4",
      )}
    >
      <div className="flex flex-col gap-1">
        <p className={cn("flex items-center gap-2 font-medium", phone ? "text-[14px] leading-[19px]" : "text-[15px] leading-[20.25px]")}>
          <ThinkingMark className="size-4 shrink-0 text-(--b-ink)" />
          {decoder.title}
        </p>
        <p className={cn("text-[#16171b]/70", phone ? "text-[12px] leading-[17px]" : "text-[13px] leading-[18px]")}>{decoder.line}</p>
      </div>
      {decoder.groups.map((g) => (
        <div key={g.name} className="flex flex-col gap-[3px]">
          <p className="text-[10.5px] leading-[14px] font-semibold tracking-[0.1em] text-(--b-ink) uppercase">{g.name}</p>
          {g.rows.map((r) => (
            <p key={r.name} className={cn("grid gap-2", row, phone ? "grid-cols-[108px_minmax(0,1fr)]" : "grid-cols-[120px_minmax(0,1fr)]")}>
              <span className="font-medium">{r.name}</span>
              <span className="text-[#16171b]/70">{r.does}</span>
            </p>
          ))}
        </div>
      ))}
      <p className={cn("border-t border-[#16171b]/10 pt-2.5 font-medium", row)}>{decoder.out}</p>
    </div>
  );
}

/**
 * Crossword's impact card (`demo.impact`), in the look of the dynamic components above, since Storybook has none for
 * it: a white plate headed by its title beside the mark, a line on where its figures come from, then a tile per badge
 * (its name in small capitals, the figure behind it, a line on that figure), side by side on desktop and one under
 * another on the phone, each figure at its left there, and, under a rule, what the brand hasn't done yet. A trail
 * (`impact.trail`) draws no tiles: each figure is a stop on the piece's way, a dot in the store's ink with its name,
 * figure and line under it, the dots joined by a line across the card; on the phone the stops run down it, the line
 * from dot to dot at their left, each figure after its name. It fades in as it opens.
 */
export function ImpactCard({ impact, device, className }: { impact: NonNullable<PdpDemo["impact"]>; device: Device; className?: string }) {
  const phone = device === "phone";
  const tile = "rounded-[3px] bg-[color-mix(in_srgb,var(--b-ink)_6%,white)]";
  const name = "text-[10.5px] leading-[14px] font-semibold tracking-[0.1em] text-(--b-ink) uppercase";
  return (
    <div
      style={widgetFont}
      className={cn(
        "flex flex-col rounded-[3px] bg-white text-[#16171b] shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)] motion-safe:animate-[jd-fade_500ms_ease_both]",
        phone ? "gap-2.5 p-3" : "gap-3 p-4",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <p className={cn("flex items-center gap-2 font-medium", phone ? "text-[14px] leading-[19px]" : "text-[15px] leading-[20.25px]")}>
          <ThinkingMark className="size-4 shrink-0 text-(--b-ink)" />
          {impact.title}
        </p>
        <p className={cn("text-[#16171b]/70", phone ? "text-[12px] leading-[17px]" : "text-[13px] leading-[18px]")}>{impact.line}</p>
      </div>
      {impact.trail ? (
        phone ? (
          <ol className="flex flex-col gap-2.5">
            {impact.figures.map((f, i) => (
              <li key={f.name} className="relative grid grid-cols-[10px_minmax(0,1fr)] gap-x-2.5">
                <span aria-hidden className="mt-1 size-2.5 rounded-full bg-(--b-ink)" />
                {i < impact.figures.length - 1 && <span aria-hidden className="absolute top-[17px] -bottom-[11px] left-[4.5px] w-px bg-(--b-ink)/40" />}
                <span className="flex min-w-0 flex-col">
                  <span className="flex items-baseline gap-2">
                    <span className={name}>{f.name}</span>
                    <span className="text-[14px] leading-[18px] font-semibold text-(--b-ink)">{f.value}</span>
                  </span>
                  <span className="text-[11.5px] leading-[15px] text-[#16171b]/70">{f.line}</span>
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="grid gap-3" style={{ gridTemplateColumns: `repeat(${impact.figures.length}, minmax(0, 1fr))` }}>
            {impact.figures.map((f, i) => (
              <li key={f.name} className="flex min-w-0 flex-col">
                <span aria-hidden className="relative mb-2 flex h-2.5 items-center">
                  <span className="size-2.5 rounded-full bg-(--b-ink)" />
                  {i < impact.figures.length - 1 && <span className="absolute left-3.5 -right-2 h-px bg-(--b-ink)/40" />}
                </span>
                <span className={name}>{f.name}</span>
                <span className="mt-0.5 text-[16px] leading-[21px] font-semibold text-(--b-ink)">{f.value}</span>
                <span className="mt-0.5 text-[12px] leading-4 text-[#16171b]/70">{f.line}</span>
              </li>
            ))}
          </ol>
        )
      ) : phone ? (
        <div className="flex flex-col gap-1.5">
          {impact.figures.map((f) => (
            <p key={f.name} className={cn(tile, "grid grid-cols-[68px_minmax(0,1fr)] items-center gap-2 px-2.5 py-2")}>
              <span className="text-[17px] leading-[22px] font-semibold text-(--b-ink)">{f.value}</span>
              <span className="flex min-w-0 flex-col">
                <span className={name}>{f.name}</span>
                <span className="text-[11.5px] leading-[15px] text-[#16171b]/70">{f.line}</span>
              </span>
            </p>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {impact.figures.map((f) => (
            <p key={f.name} className={cn(tile, "flex min-w-0 flex-col px-3 pt-2.5 pb-3")}>
              <span className={name}>{f.name}</span>
              <span className="mt-1 text-[22px] leading-[27px] font-semibold text-(--b-ink)">{f.value}</span>
              <span className="text-[12.5px] leading-[17px] text-[#16171b]/70">{f.line}</span>
            </p>
          ))}
        </div>
      )}
      <p className={cn("border-t border-[#16171b]/10 pt-2.5 font-medium", phone ? "text-[12px] leading-4" : "text-[12.5px] leading-[17px]")}>{impact.yet}</p>
    </div>
  );
}

/**
 * The Review Line (Dynamic components › Review Line), under a product's stars: the mark, then one line of what buyers
 * say in their reviews, cut short with an ellipsis where it runs out of room, and See more, which asks the chat what
 * buyers are saying. As it first shows, the mark draws in while "Reading the reviews…" waits under a sweep of the
 * store's colour; then those words fade out, the line fades into their seat, and See more stands beside it at once.
 * New words read the reviews again: give the line as the piece's key, so it starts over (see demo.css).
 */
export function ReviewLine({ line, className }: { line: string; className?: string }) {
  return (
    <span style={widgetFont} className={cn("flex min-w-0 items-center gap-2", className)}>
      <ThinkingMark className="size-3.5 shrink-0 text-(--b-ink)" />
      <span className="grid min-w-0 grid-cols-[minmax(0,1fr)] text-[13px] leading-[17.55px]">
        <span aria-hidden className="jd-rl-wait col-start-1 row-start-1 truncate">
          <span className="jd-rl-shimmer py-[0.3em]">Reading the reviews…</span>
        </span>
        <span className="jd-rl-said col-start-1 row-start-1 truncate text-(--b-ink)">{line}</span>
      </span>
      <span className="jd-rl-more shrink-0 text-[13px] leading-[19.5px] whitespace-nowrap text-(--b-ink) underline decoration-[color-mix(in_srgb,var(--b-ink)_70%,transparent)] decoration-dashed decoration-1 underline-offset-[0.3em]">
        See more
      </span>
    </span>
  );
}
