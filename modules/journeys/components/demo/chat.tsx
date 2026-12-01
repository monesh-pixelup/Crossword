import { type CSSProperties, Fragment } from "react";
import { cn } from "@/lib/cn";
import type { Brand, PdpDemo } from "../../lib/types";
import { Card } from "./cards";
import { type Device, Pointer, Text } from "./parts";
import { type DemoView, isTapping, keepSizes, launcher } from "./script";
import { Reveal } from "./widget";

/**
 * Crossword's chat as Storybook draws it, with only the store's own variables changed: its colour (--b-ink, the
 * widget's brand colour), its logo (the brand's mark), its name and its words. The launcher is the round one at the
 * foot of the page's left edge (Dev Handoff › Sidebar Extend › Final: `.vnv.is-left.is-orb.is-sidebar`). Over it, on
 * desktop, the conversation starters stack until the shopper does something, and a proactive message rises in its own
 * card (Proactive › Web › Nudges: `.wm-bar-buzz-note`). A tap opens the chat window (`.nw-win`): on desktop a sidebar
 * the page's full height down its left edge, and on the phone a sheet that rises to just under the status bar.
 */

const font: CSSProperties = { fontFamily: '-apple-system, "system-ui", "SF Pro Text", "SF Pro Display", system-ui, "Segoe UI", Roboto, sans-serif' };

// Storybook's icons (Phosphor, on a 256 grid).
const icons = {
  history:
    "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z",
  plus: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z",
  close:
    "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
  send: "M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z",
};

function Phosphor({ d, className }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 256 256" className={className} fill="currentColor">
      <path d={d} />
    </svg>
  );
}

/** The store's logo, as the widget shows it: the brand's mark in white on its colour, in a circle. */
function Logo({ brand, size, mark }: { brand: Brand; size: number; mark: number }) {
  return (
    <span aria-hidden className="grid shrink-0 place-items-center rounded-full bg-(--b-ink) text-white" style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" width={mark} height={mark} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
        <path d={brand.mark} />
      </svg>
    </span>
  );
}

type Props = { demo: PdpDemo; view: DemoView; brand: Brand; device: Device; raised?: boolean };

/**
 * The chat over the page: the launcher while it's closed (with the starters or the proactive message over it), the
 * window while it's open. `raised` lifts the phone's launcher over a bar fixed at the foot of the screen (the
 * checkout's). The launcher steps aside while the on-page component asks, since it would sit on its chips or on the
 * button under it. On a phone's product page it would sit on the sizes and the button (in a story in the journal, on
 * its words), and on a page built from an ad, on either device, on what's under the hero, so there it shows only once
 * the on-page component has done its work, or from the start when the journey begins at the launcher.
 */
export function ChatPanel({ demo, view, brand, device, raised }: Props) {
  const phone = device === "phone";
  const open = view.page.panel !== "closed";
  const fresh = !open && view.chat.entries.length === 0;
  const nudge = fresh ? demo.nudge : undefined;
  // Storybook stacks the starters over the launcher on desktop only, and a proactive message takes their place.
  const starters = !phone && fresh && !nudge && !view.acted ? demo.starters : undefined;
  const startsHere = Boolean(demo.starters || demo.nudge);
  // Where it would sit on the page's words, or under a landing page's hero: there it waits for the on-page component.
  const waits = (phone && (view.page.screen === "site" || view.page.screen === "article")) || view.page.screen === "landing";
  const hidden = open || view.page.fit === "ask" || (waits && view.page.fit !== "done" && !startsHere);
  // The launcher itself, or a starter where none show (on the phone).
  const tapped = view.tapping?.in === "page" && (view.tapping.label === launcher || (!starters && Boolean(demo.starters?.includes(view.tapping.label))));
  return (
    <>
      <Window demo={demo} view={view} brand={brand} device={device} open={open} />
      <span
        style={font}
        className={cn(
          "absolute left-6 z-20 grid size-14 place-items-center rounded-full bg-(--b-ink) text-white transition-[scale,opacity] duration-300",
          "shadow-[0_0_0_1px_rgba(18,23,20,0.09),inset_0_1px_1px_rgba(255,255,255,0.9),0_1px_2px_rgba(18,23,20,0.06),0_6px_16px_rgba(18,23,20,0.08),0_18px_30px_-6px_rgba(18,23,20,0.18)]",
          raised ? "bottom-[100px]" : "bottom-6",
          hidden ? "pointer-events-none scale-75 opacity-0" : "scale-100 opacity-100",
        )}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-[26px]" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
          <path d={brand.mark} />
        </svg>
        <span className="sr-only">Open {brand.name}’s chat</span>
        {tapped && <Pointer device={device} pressing />}
      </span>
      {starters && (
        <div style={font} className="absolute bottom-[92px] left-6 z-20 flex flex-col items-start gap-2">
          {starters.map((s, i) => (
            <span
              key={s}
              className="relative flex h-9 items-center rounded-full bg-[color-mix(in_srgb,var(--b-ink)_10%,white)] px-3.5 text-[13px] leading-[19.5px] whitespace-nowrap text-[#171717] shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-ink)_28%,white),0_2px_8px_rgba(10,10,14,0.08)] motion-safe:animate-[jd-chip-in_420ms_cubic-bezier(0.22,1,0.36,1)_both]"
              style={{ animationDelay: `${180 + (starters.length - 1 - i) * 90}ms` }}
            >
              {s}
              {isTapping(view, s, "page") && <Pointer device={device} pressing />}
            </span>
          ))}
        </div>
      )}
      {nudge && <Nudge nudge={nudge} view={view} device={device} />}
    </>
  );
}

/**
 * A proactive message over the launcher: a waving hand on a tile, the message (its first line a greeting), a button
 * that opens the chat and one that acts at once, in the brand's colour. It pops in, a little past its size and back.
 */
function Nudge({ nudge, view, device }: { nudge: NonNullable<PdpDemo["nudge"]>; view: DemoView; device: Device }) {
  return (
    <div
      style={font}
      className={cn(
        "absolute bottom-[92px] z-20 grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3 rounded-[20px] bg-white p-3 pr-14 text-[#16171b]",
        "shadow-[0_0_0_1px_rgba(22,23,27,0.08),0_2px_8px_color-mix(in_srgb,var(--b-ink)_8%,transparent),0_10px_32px_color-mix(in_srgb,var(--b-ink)_10%,transparent)]",
        "motion-safe:animate-[jd-buzz-in_883ms_cubic-bezier(0.33,0,0.67,1)_both]",
        device === "phone" ? "inset-x-4" : "left-6 w-[340px]",
      )}
    >
      <span className="absolute top-3 right-3 grid size-6 place-items-center rounded-full text-[#9a9ca3]">
        <Phosphor d={icons.close} className="size-3.5" />
      </span>
      <span className="grid size-11 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--b-ink)_6%,white)] shadow-[0_0_0_1px_rgba(22,23,27,0.08)]">
        <span aria-hidden className="origin-[70%_80%] text-[24px] leading-none motion-safe:animate-[jd-wave_1667ms_cubic-bezier(0.33,0,0.67,1)_1s_both]">
          👋
        </span>
      </span>
      <p className="self-center text-[13px] leading-[18.2px] whitespace-pre-line">{nudge.text}</p>
      <div className="col-span-2 -mr-11 flex gap-2">
        {nudge.ctas.map((c, i) => (
          <span
            key={c}
            className={cn(
              "relative flex h-10 flex-1 items-center justify-center rounded-full px-3.5 text-[14px] leading-[21px] whitespace-nowrap motion-safe:animate-[jd-cta-in_420ms_cubic-bezier(0.22,1,0.36,1)_both]",
              i === 1 ? "bg-(--b-ink) text-white" : "shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)]",
            )}
            style={{ animationDelay: `${i * 90}ms` }}
          >
            {c}
            {isTapping(view, c, "page") && <Pointer device={device} pressing />}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The chat window. Its head floats over the messages (history and new chat on the left, the store's logo and name in
 * the middle, close on the right), the messages fade out under it and over the composer, and the newest stay in view.
 * In a demo with an assessment (`demo.assessment`), its card is pinned under the head while the questions run, and in
 * one with a notice (`demo.notice`), the notice, once the shopper asks about their health; the messages fade out under
 * the card or the notice instead.
 */
function Window({ demo, view, brand, device, open }: Props & { open: boolean }) {
  const phone = device === "phone";
  const { assessment, notice } = demo;
  return (
    <section
      aria-label={`${brand.name} chat`}
      style={font}
      className={cn(
        "absolute z-30 bg-white text-[#16171b]",
        "shadow-[0_0_0_1px_rgba(22,23,27,0.08),0_1px_2px_color-mix(in_srgb,var(--b-ink)_6%,transparent),0_6px_16px_color-mix(in_srgb,var(--b-ink)_8%,transparent),0_18px_30px_-6px_color-mix(in_srgb,var(--b-ink)_18%,transparent)]",
        phone
          ? "inset-x-0 top-[62px] bottom-0 rounded-t-[20px] transition-[translate,visibility] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          : "inset-y-0 left-0 w-[400px] transition-[translate,opacity,visibility] duration-[420ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
        open ? "visible translate-x-0 translate-y-0 opacity-100" : phone ? "invisible translate-y-full" : "invisible -translate-x-full opacity-40",
      )}
    >
      {phone && (
        <span className="absolute inset-x-0 top-0 flex justify-center pt-2.5 pb-1.5">
          <span className="h-[5px] w-10 rounded-full bg-[#9a9ca3]" />
        </span>
      )}
      <header className={cn("absolute inset-x-0 z-[2] flex h-14 items-center justify-between gap-2 px-4 pt-4 pb-1", phone ? "top-[19px]" : "top-0")}>
        <span className="flex gap-2">
          <HeadButton d={icons.history} />
          <HeadButton d={icons.plus} />
        </span>
        <span className="mx-1.5 flex h-9 min-w-0 items-center gap-2 rounded-full bg-white pr-3 pl-[5px] shadow-[0_0_0_1px_rgba(22,23,27,0.04),0_3px_12px_rgba(10,10,14,0.03)]">
          <Logo brand={brand} size={26} mark={17} />
          <span className="truncate text-[14px] leading-[16.1px] font-medium">{brand.name}</span>
        </span>
        <HeadButton d={icons.close} />
      </header>
      {/* Short, the messages start under the head or the card; long, the newest sit just over the composer. */}
      {assessment || notice ? (
        <div className={cn("absolute inset-x-0 bottom-0 flex flex-col", phone ? "top-[79px]" : "top-[60px]")}>
          {assessment && <Answers assessment={assessment} answers={view.page.answers} />}
          {notice && <Notice notice={notice} shown={view.page.notice} />}
          <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden [mask-image:linear-gradient(transparent_0px,black_12px,black_calc(100%-100px),transparent_calc(100%-76px))]">
            <div className={cn("flex min-h-full shrink-0 flex-col gap-4 px-4 pt-2", phone ? "pb-[116px]" : "pb-[100px]")}>
              <Messages demo={demo} view={view} brand={brand} device={device} />
            </div>
          </div>
        </div>
      ) : (
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 flex flex-col justify-end overflow-hidden",
            "[mask-image:linear-gradient(transparent_56px,black_68px,black_calc(100%-100px),transparent_calc(100%-76px))]",
            phone ? "top-[21px]" : "top-0",
          )}
        >
          <div className={cn("flex min-h-full shrink-0 flex-col gap-4 px-4", phone ? "pt-[66px] pb-[116px]" : "pt-[68px] pb-[100px]")}>
            <Messages demo={demo} view={view} brand={brand} device={device} />
          </div>
        </div>
      )}
      <footer className={cn("absolute inset-x-0 bottom-0 z-[2] bg-white px-4 pt-3", phone ? "pb-7" : "pb-3")}>
        <div className="flex h-12 items-center gap-2.5 rounded-full bg-[#f8f8f8] p-1.5 shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)]">
          <span className="min-w-0 flex-1 truncate pl-3 text-[14px] leading-[19.6px] text-[#6f7178]">{demo.placeholder}</span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#6f7178]">
            <Phosphor d={icons.send} className="size-4" />
          </span>
        </div>
        <p className="mt-2 flex justify-center gap-2 text-[11px] leading-[16.5px] tracking-[0.11px] text-[#6f7178] opacity-70">
          <span>AI can make mistakes.</span>
          <span>
            Powered by <span className="underline decoration-dotted underline-offset-2">Crossword</span>
          </span>
        </p>
      </footer>
    </section>
  );
}

/**
 * The assessment's card, pinned under the chat's head from the shopper's first answer, in the style of the chat's
 * cards: its name, a mark per question, filled once answered, and the question they're on, then their answers so far,
 * the newest fading in. It grows into place, and once the last answer is in it folds away to leave the result room.
 */
function Answers({ assessment, answers }: { assessment: NonNullable<PdpDemo["assessment"]>; answers: string[] }) {
  const { title, steps } = assessment;
  const at = answers.length;
  return (
    <Reveal shown={at > 0 && at < steps.length} gap="">
      {/* Room for the card's shadow, which the fold would clip. */}
      <div className="px-4 pb-2">
        <div className="rounded-[14px] border border-[#ebebeb] bg-white px-3.5 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <p className="flex items-center gap-3">
            <span className="text-[13.6px] leading-5 font-semibold text-[#262626]">{title}</span>
            <span className="flex flex-1 gap-1">
              {steps.map((s, i) => (
                <span
                  key={s}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-500",
                    i < at ? "bg-(--b-ink)" : i === at ? "bg-[color-mix(in_srgb,var(--b-ink)_30%,white)]" : "bg-[#ebebeb]",
                  )}
                />
              ))}
            </span>
            <span className="text-[11.84px] leading-4 text-[#737373] tabular-nums">{`${Math.min(at + 1, steps.length)} of ${steps.length}`}</span>
          </p>
          <p className="mt-1 line-clamp-2 text-[12px] leading-4 text-[#262626]">
            {answers.map((a, i) => (
              <Fragment key={a}>
                {i > 0 && " · "}
                <span className={cn(i === at - 1 && "motion-safe:animate-[jd-fade_500ms_ease]")}>{a}</span>
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * The notice pinned under the chat's head while the shopper asks about their health, on a wash of the brand's colour so
 * it reads apart from the messages: a shield and its title, a line on what the chat can share and who decides what's
 * safe, then the FDA's statement in small grey type. It unfolds across the chat the first time and stays after.
 */
function Notice({ notice, shown }: { notice: NonNullable<PdpDemo["notice"]>; shown: boolean }) {
  return (
    <Reveal shown={shown} gap="">
      <div className="px-4 pb-2">
        <div className="rounded-[14px] border border-[color-mix(in_srgb,var(--b-ink)_14%,white)] bg-[color-mix(in_srgb,var(--b-ink)_5%,white)] px-3.5 py-2.5 text-[#262626]">
          <p className="flex items-center gap-2 text-[13.6px] leading-5 font-semibold">
            <Shield className="size-4 shrink-0 text-(--b-ink)" />
            {notice.title}
          </p>
          <p className="mt-0.5 text-[12px] leading-4">{notice.text}</p>
          <p className="mt-1.5 text-[10.5px] leading-[14px] text-[#737373]">{notice.fine}</p>
        </div>
      </div>
    </Reveal>
  );
}

/** A shield with an exclamation mark in it, stroked, beside the notice's title. */
function Shield({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 1.8 13 3.6v4c0 3-2.1 5.3-5 6.6-2.9-1.3-5-3.6-5-6.6v-4Z" />
      <path d="M8 5.4v3M8 10.6v.1" />
    </svg>
  );
}

function HeadButton({ d }: { d: string }) {
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-full shadow-[0_0_0_1.25px_rgba(22,23,27,0.08)]">
      <Phosphor d={d} className="size-4" />
    </span>
  );
}

/**
 * The conversation: the line the on-page component passes along, then the messages (the agent's as plain text, the
 * shopper's in grey bubbles on the right), cards, the agent's chips, and its star while it thinks.
 */
function Messages({ demo, view, device }: Omit<Props, "raised">) {
  const { entries, chips, thinking } = view.chat;
  return (
    <>
      {demo.context && entries.length > 0 && <p className="self-center text-center text-[12px] leading-4 text-[#6f7178]">{demo.context}</p>}
      {entries.map((e, i) =>
        e.from === "shopper" ? (
          <p key={e.key} className="max-w-[78%] self-end rounded-[18px] bg-[#f5f5f5] p-3 text-[14px] leading-[20.3px] motion-safe:animate-[jd-in_350ms_ease-out]">
            {e.text && keepSizes(e.text)}
          </p>
        ) : (
          <Fragment key={e.key}>
            {e.text && (
              <p className="self-start text-[14px] leading-[20.3px] motion-safe:animate-[jd-in_350ms_ease-out]">
                <Text text={e.text} />
              </p>
            )}
            {e.card && (
              <div className="flex flex-col motion-safe:animate-[jd-in_350ms_ease-out]">
                <Card card={e.card} view={view} device={device} picked={entries.slice(i + 1).find((n) => n.from === "shopper")?.text} />
              </div>
            )}
          </Fragment>
        ),
      )}
      {thinking && (
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center justify-items-start gap-x-3 self-start motion-safe:animate-[jd-fade_367ms_ease]">
          <span aria-hidden className="jd-star" />
          <span className="jd-shimmer text-[13px] leading-[18px] whitespace-nowrap">Thinking…</span>
        </div>
      )}
      {chips && !thinking && (
        <div className="-mt-1 flex flex-wrap gap-2.5">
          {chips.map((c) => (
            <span
              key={c}
              className="relative flex h-9 items-center rounded-full bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] px-3 text-[13px] leading-[19.5px] whitespace-nowrap shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-ink)_35%,white)] motion-safe:animate-[jd-chip-in_400ms_cubic-bezier(0.22,1,0.36,1)_400ms_both]"
            >
              {c}
              {isTapping(view, c, "chat") && <Pointer device={device} pressing />}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
