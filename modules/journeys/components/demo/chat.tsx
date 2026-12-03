import { type CSSProperties, Fragment, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { findProduct } from "../../config/brands";
import type { Brand, PdpDemo, Person, Product, ShopperPhoto } from "../../lib/types";
import { BrandMark } from "../art/brand-mark";
import { Charm, Dome, Gem, hash, ProductArt, tone, WearPhoto } from "../art/product-art";
import { Card } from "./cards";
import { Wash } from "./game";
import { type Device, Pointer, Text, widgetFont } from "./parts";
import { ThinkingMark } from "./pieces";
import { boldParts, type ChatEntry, type DemoView, gameAt, inlineSpot, isTapping, keepSizes, launcher, nudgeStands, pickWait, quizTimes, stripWords } from "./script";
import { Reveal } from "./widget";

/**
 * Crossword's chat as Storybook draws it, with only the store's own variables changed: its colour (--b-ink, the
 * widget's brand colour), its logo (the brand's mark), its name and its words. The launcher is the Ask AI orb at the
 * foot of the page's left edge (Primitives › Content › Ask AI Orb: `.nw-bar.is-labelled`). Over it the conversation
 * starters turn on a roller until the shopper does something (Primitives › Animation › ChipRoller), and a proactive
 * message rises in its own card (Primitives › Gallery › Chat › Nudge: `.wm-nudge-card`). A tap opens the chat window
 * (`.nw-win`): on desktop a sidebar the page's full height down its left edge, and on the phone a sheet that rises to
 * just under the status bar.
 */

const font = widgetFont;

// Storybook's icons (Phosphor, on a 256 grid).
const icons = {
  history:
    "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z",
  plus: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z",
  close:
    "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
  send: "M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z",
  expand:
    "M216,48V96a8,8,0,0,1-16,0V67.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L188.69,56H160a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM106.34,138.34,56,188.69V160a8,8,0,0,0-16,0v48a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16H67.31l50.35-50.34a8,8,0,0,0-11.32-11.32Z",
  up: "M234,80.12A24,24,0,0,0,216,72H160V56a40,40,0,0,0-40-40,8,8,0,0,0-7.16,4.42L75.06,96H32a16,16,0,0,0-16,16v88a16,16,0,0,0,16,16H204a24,24,0,0,0,23.82-21l12-96A24,24,0,0,0,234,80.12ZM32,112H72v88H32ZM223.94,97l-12,96a8,8,0,0,1-7.94,7H88V105.89l36.71-73.43A24,24,0,0,1,144,56V80a8,8,0,0,0,8,8h64a8,8,0,0,1,7.94,9Z",
  down: "M239.82,157l-12-96A24,24,0,0,0,204,40H32A16,16,0,0,0,16,56v88a16,16,0,0,0,16,16H75.06l37.78,75.58A8,8,0,0,0,120,240a40,40,0,0,0,40-40V184h56a24,24,0,0,0,23.82-27ZM72,144H32V56H72Zm150,21.29a7.88,7.88,0,0,1-6,2.71H152a8,8,0,0,0-8,8v24a24,24,0,0,1-19.29,23.54L88,150.11V56H204a8,8,0,0,1,7.94,7l12,96A7.87,7.87,0,0,1,222,165.29Z",
};

function Phosphor({ d, className }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 256 256" className={className} fill="currentColor">
      <path d={d} />
    </svg>
  );
}

/** The Crossword mark the orb wears beside its word, with Storybook's own paths on their 344 × 242 box. */
function CrosswordMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="78 122 344 242" className={className} fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M249.999 184.671C294.896 184.671 337.954 203.296 369.701 236.448C401.447 269.601 419.282 314.565 419.283 361.449H419.095C419.096 361.451 419.097 361.453 419.098 361.455H403.724C403.723 361.453 403.722 361.451 403.721 361.449H96.2718C96.2709 361.451 96.2698 361.453 96.2689 361.455H80.8958C80.8967 361.453 80.8979 361.451 80.8987 361.449H80.7161C80.7162 315.297 97.9987 271.006 128.821 238.011L130.298 236.448C162.045 203.296 205.103 184.671 249.999 184.671ZM250.05 200.944C211.85 200.945 180.475 230.163 177.052 267.47C172.236 269.34 167.507 271.4 162.881 273.646C163.048 249.12 173.344 227 189.794 211.26C171.508 219.314 154.668 231.045 140.312 246.037C117.407 269.956 102.311 300.632 96.8568 333.68C103.151 324.784 110.354 316.398 118.409 308.651L120.013 307.127C154.487 274.782 201.244 256.611 249.997 256.611L252.281 256.625C275.957 256.901 299.124 261.46 320.597 269.841C320.867 274.732 320.624 279.648 319.87 284.506C298.144 275.359 274.363 270.476 249.997 270.476C204.646 270.476 161.316 287.388 129.5 317.238C119.686 326.446 111.219 336.65 104.201 347.585H202.901C184.475 335.713 170.813 317.087 165.413 295.206C169.576 292.924 173.844 290.818 178.204 288.894C184.989 322.365 214.577 347.561 250.05 347.562C290.537 347.562 323.358 314.74 323.359 274.253C323.359 233.766 290.537 200.944 250.05 200.944ZM310.394 211.344C326.929 227.209 337.223 249.528 337.223 274.253L337.216 275.38C336.832 305.685 320.983 332.261 297.2 347.585H395.793C388.775 336.65 380.309 326.446 370.494 317.238C360.692 308.041 349.794 300.074 338.082 293.449C339.171 288.605 339.854 283.695 340.131 278.77C354.604 286.409 368.031 295.915 379.981 307.127C388.689 315.298 396.431 324.205 403.142 333.691C397.689 300.64 382.594 269.959 359.687 246.037C345.38 231.097 328.607 219.396 310.394 211.344Z"
      />
      <path d="M295.697 136.657C295.262 136.645 294.825 136.638 294.387 136.638C271.717 136.638 252.979 153.466 249.979 175.312C246.978 153.466 228.242 136.638 205.572 136.638C204.729 136.638 203.891 136.662 203.06 136.708V125.212H295.697V136.657Z" />
    </svg>
  );
}

/**
 * The store's logo in a circle, as the widget shows it: the brand's own icon on its ground, else its mark in white on
 * its colour.
 */
function Logo({ brand, size, mark }: { brand: Brand; size: number; mark: number }) {
  if (brand.logo) return <BrandMark brand={brand} size={size} round />;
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
 * The chat over the page: the orb while it's closed (with the starters or the proactive message over it), the window
 * while it's open. `raised` lifts the phone's orb over a bar fixed at the foot of the screen (the checkout's). The orb,
 * its starters and a proactive message stand over the bag drawer's dim and the checkout's, as the widget stands over
 * the store's own layers; on the phone they rise over the drawer's foot or the checkout's message. The orb steps aside
 * while the on-page component asks, since it would sit on its chips or on the button under it, while an AI summary
 * stands over the checkout's ways to ship, since it pushes them down onto the orb, and on a phone while Crossword's
 * line on paying in installments stands at the foot of an open bag, where the orb would sit on it. On a phone's product
 * page it would sit on the sizes and the button (in a story in the journal, on its words), so there it shows only once
 * the on-page component has done its work, or from the start when the journey begins at the orb. A page built from an
 * ad has the chat set into it (PageChat) in place of this.
 */
export function ChatPanel({ demo, view, brand, device, raised }: Props) {
  const phone = device === "phone";
  const open = view.page.panel !== "closed";
  const fresh = !open && view.chat.entries.length === 0;
  const nudge = nudgeStands(demo, view) ? demo.nudge : undefined;
  // The starters roll over the orb until the shopper does something, and a proactive message takes their place.
  const starters = fresh && !nudge && !view.acted ? demo.starters : undefined;
  const startsHere = Boolean(demo.starters || demo.nudge);
  // Where it would sit on the page's words: there it waits for the on-page component.
  const waits = phone && (view.page.screen === "site" || view.page.screen === "article");
  // An AI summary asks nothing, so on a desk the orb stays beside it; over the checkout's ways to ship, though, it
  // pushes them down onto the orb, so there the orb steps aside while it shows.
  const overShipping = view.page.shipping && view.page.fit !== "hidden" && inlineSpot(demo) === "ship";
  // On a phone, the orb would stand on the bag's foot, where Crossword's line on paying in installments sits.
  const overPayNote = phone && view.page.cart === "open" && Boolean(demo.payNote) && view.page.payNote !== "hidden";
  const asks = (view.page.fit === "ask" && (phone || demo.inline.kind !== "summary")) || overShipping || overPayNote;
  const hidden = open || asks || (waits && view.page.fit !== "done" && !startsHere);
  // The orb itself, or a starter where none show.
  const tapped = view.tapping?.in === "page" && (view.tapping.label === launcher || (!starters && Boolean(demo.starters?.includes(view.tapping.label))));
  // Over the bag drawer or the checkout's message, as the widget stands over the store's own layers.
  const over = view.page.cart === "open" || view.page.payment !== "none";
  // What the phone's orb stands over: the checkout's message (a sheet), the drawer's subtotal and Checkout button, the
  // checkout's Pay button, or nothing.
  const lift = !phone ? "none" : over ? (view.page.payment !== "none" ? "sheet" : "bag") : raised ? "bar" : "none";
  const foot = { none: "bottom-6", bar: "bottom-[100px]", bag: "bottom-[164px]", sheet: "bottom-[196px]" }[lift];
  const layer = over ? "z-[27]" : "z-20";
  // The shelf over the orb, where the starters and a proactive message stand: the orb's foot, its height and a breath.
  const shelf = cn(layer, { none: "bottom-[92px]", bar: "bottom-[168px]", bag: "bottom-[232px]", sheet: "bottom-[264px]" }[lift]);
  return (
    <>
      <Window demo={demo} view={view} brand={brand} device={device} open={open} />
      <span
        style={font}
        className={cn(
          "absolute left-6 flex h-14 items-center rounded-full bg-(--b-ink) px-6 text-white transition-[scale,opacity] duration-300",
          "shadow-[0_0_0_1px_rgba(18,23,20,0.09),0_1px_2px_rgba(22,23,27,0.06),0_6px_16px_rgba(22,23,27,0.08),0_18px_30px_-6px_rgba(22,23,27,0.18)]",
          layer,
          foot,
          hidden ? "pointer-events-none scale-75 opacity-0" : "scale-100 opacity-100",
        )}
      >
        <span className="flex items-center gap-3">
          <CrosswordMark className="h-5 w-[28.4px] -translate-y-[8%]" />
          <span className="text-[16px] leading-4 font-medium">Ask AI</span>
        </span>
        {/* While a proactive message stands, the orb wears a count: the two are one message and leave together. */}
        {nudge && (
          <span className="absolute -top-1 -right-1 grid h-[22px] min-w-[22px] place-items-center rounded-full border border-white bg-[#ff3b30] px-1 text-[12px] leading-3 font-medium tabular-nums motion-safe:animate-[jd-fade_450ms_ease_both]">
            1
          </span>
        )}
        {tapped && <Pointer device={device} pressing />}
      </span>
      {starters && <Roller starters={starters} front={frontOf(demo, starters)} view={view} device={device} shelf={shelf} />}
      {nudge && <Nudge nudge={nudge} view={view} device={device} shelf={shelf} />}
    </>
  );
}

/** The starter the shopper goes on to tap, which stands in front on the roller from the start; else the first. */
const frontOf = (demo: PdpDemo, starters: string[]) => Math.max(0, starters.indexOf(demo.steps.find((s) => s.tap && starters.includes(s.tap))?.tap ?? ""));

/**
 * The conversation starters over the orb, on Storybook's roller: one chip at a time, each a face of a ten-sided drum.
 * A roll turns the drum a tenth (36°) on a swing that runs a little past and settles, so the next chip climbs in from
 * below as the last rolls up and out, hidden 200ms in, never by fading. The chip in front arrives the same way, from a
 * click below. It is the one the shopper taps, so a still shows the chip they go on to choose. On the phone its dismiss
 * stands on the chip's top corner, since a finger has no hover (on a desk it shows only under the pointer). The chips
 * are the window's grey.
 */
function Roller({ starters, front, view, device, shelf }: { starters: string[]; front: number; view: DemoView; device: Device; shelf: string }) {
  return (
    <div role="group" aria-label="Suggested questions" style={font} className={cn("absolute left-6 h-9 w-[min(30rem,calc(100%-3rem))] [clip-path:inset(-8px_-12px_-16px)]", shelf)}>
      {starters.map((s, i) => {
        const at = i === front;
        return (
          <span
            key={s}
            aria-hidden={!at}
            className={cn(
              "absolute bottom-0 left-0 max-w-full backface-hidden",
              // Under reduced motion, a turn and the arrival are swaps.
              at
                ? "motion-safe:[transition:transform_520ms_cubic-bezier(0.34,1.6,0.64,1),opacity_0s]"
                : "motion-safe:[transition:transform_520ms_cubic-bezier(0.34,1.6,0.64,1),opacity_0s_linear_200ms]",
              at && "motion-safe:animate-[jd-roll-in_520ms_cubic-bezier(0.34,1.6,0.64,1)_both]",
            )}
            style={{ transform: `perspective(420px) translateZ(-57.4px) rotateX(${(front - i) * 36}deg) translateZ(57.4px)`, opacity: at ? 1 : 0 }}
          >
            <span className="block h-9 truncate rounded-full bg-[color-mix(in_srgb,#16171b_8%,white)] px-3.5 py-[8.25px] text-[13px] leading-[19.5px] text-[#16171b] shadow-[0_0_0_1px_color-mix(in_srgb,#16171b_15%,white),0_2px_8px_rgba(10,10,14,0.08)]">
              {s}
            </span>
            {at && device === "phone" && (
              <span className="absolute -top-1.5 -right-1.5 grid size-[18px] place-items-center rounded-full bg-white text-[#16171b] shadow-[0_0_0_1px_rgba(22,23,27,0.08)]">
                <Phosphor d={icons.close} className="size-3" />
              </span>
            )}
            {isTapping(view, s, "page") && <Pointer device={device} pressing />}
          </span>
        );
      })}
    </div>
  );
}

/**
 * A proactive message over the orb, as Storybook's card ships: the store's colour, a waving hand on a white disc, the
 * greeting as its head line with the message under it (cut at two lines), a close on the top corner, then two buttons,
 * the second (the primary) in white with the store's colour for its words. The first opens the chat; the second acts
 * at once. It rises from a little below, a touch small, and its buttons follow.
 */
function Nudge({ nudge, view, device, shelf }: { nudge: NonNullable<PdpDemo["nudge"]>; view: DemoView; device: Device; shelf: string }) {
  const [head, ...rest] = nudge.text.split("\n");
  return (
    <div
      style={font}
      className={cn(
        "absolute grid grid-cols-[44px_minmax(0,1fr)] gap-3 rounded-[16px] bg-(--b-ink) p-3 text-white",
        "shadow-[0_2px_8px_color-mix(in_srgb,var(--b-ink)_8%,transparent),0_10px_32px_color-mix(in_srgb,var(--b-ink)_10%,transparent)]",
        "origin-bottom-left motion-safe:animate-[jd-nudge-in_450ms_cubic-bezier(0.22,1,0.36,1)_both]",
        device === "phone" ? "inset-x-6" : "left-6 w-80",
        shelf,
      )}
    >
      <span className="absolute top-2 right-3 grid size-[18px] place-items-center">
        <Phosphor d={icons.close} className="size-3.5" />
      </span>
      <span className="grid size-11 place-items-center rounded-[12px] bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.1)]">
        <span aria-hidden className="origin-[60.6%_61.7%] text-[24px] leading-none motion-safe:animate-[jd-wave_1667ms_cubic-bezier(0.33,0,0.67,1)_1s_both]">
          👋
        </span>
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 self-center">
        <span className="line-clamp-1 pr-6 text-[13px] leading-[18.2px] font-medium">{head}</span>
        <span className="line-clamp-2 text-[13px] leading-[16.25px] text-[color-mix(in_srgb,var(--b-ink)_8%,white)]">{rest.join(" ")}</span>
      </span>
      <div className="col-span-2 flex gap-2">
        {nudge.ctas.map((c, i) => (
          <span
            key={c}
            className={cn(
              "relative flex h-10 flex-1 items-center justify-center rounded-full px-3.5 text-[14px] leading-[21px] whitespace-nowrap motion-safe:animate-[jd-cta-in_420ms_cubic-bezier(0.22,1,0.36,1)_both]",
              i === 1 ? "bg-white text-(--b-ink)" : "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]",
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
 * In a demo with a notice (`demo.notice`), the notice is pinned under the head once the shopper asks about their
 * health, and the messages fade out under it instead.
 */
function Window({ demo, view, brand, device, open }: Props & { open: boolean }) {
  const phone = device === "phone";
  const { notice, person } = demo;
  // The note that a person joined drops in under the head as they join, and stays while their dots show.
  const joins = demo.steps.findIndex((s) => s.person === "joins");
  const joined = view.chat.human && (view.step === joins || (view.step === joins + 1 && view.chat.wait === "type")) ? person : undefined;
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
      {phone && <Grab />}
      <Head brand={brand} phone={phone} person={view.chat.human ? person : undefined} />
      {joined && <Joined person={joined} phone={phone} />}
      {/* Short, the messages start under the head or the notice; long, the newest sit just over the composer. */}
      {notice ? (
        <div className={cn("absolute inset-x-0 bottom-0 flex flex-col", phone ? "top-[79px]" : "top-[60px]")}>
          <Notice notice={notice} shown={view.page.notice} />
          <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden [mask-image:linear-gradient(transparent_0px,black_12px,black_calc(100%-100px),transparent_calc(100%-76px))]">
            <div className={cn("flex min-h-full shrink-0 flex-col gap-4 px-4 pt-2", phone ? "pb-[116px]" : "pb-[100px]")}>
              <Messages demo={demo} view={view} brand={brand} device={device} />
            </div>
          </div>
        </div>
      ) : (
        <Scroll phone={phone}>
          <Messages demo={demo} view={view} brand={brand} device={device} />
        </Scroll>
      )}
      <Composer demo={demo} phone={phone} />
    </section>
  );
}

/**
 * Crossword's chat set into a page, as Storybook's adaptive pages draw it (`.nw-win.is-solid.is-head-centered`): a
 * white window with round corners and a hairline ring, its head (history and new chat, the store's logo and name in
 * the middle, then expand and close), the conversation and the composer. On the phone it is a sheet across the page,
 * with a grab handle and no expand. A tap on a chip carries on inside it: the shopper's message sits under the head,
 * then the answer with its rating buttons and the next chips (on the phone, one under another), the earlier messages
 * scrolled up out of view. Its size and place come from the page (`className`, which must position it, since its
 * parts are placed inside it). While a game loads in it (`page.game`), a wash in the store's colour covers it all.
 */
export function PageChat({ demo, view, brand, device, className }: Omit<Props, "raised"> & { className: string }) {
  const phone = device === "phone";
  // Until its welcome, the window shows its star thinking, as it writes the welcome from the ad or the search.
  const chat = view.chat.entries.length ? view.chat : { ...view.chat, thinking: true };
  return (
    <section
      aria-label={`${brand.name} chat`}
      style={font}
      className={cn(
        "overflow-hidden bg-white text-[#16171b] shadow-[0_0_0_1px_rgba(23,23,23,0.06),0_1px_2px_rgba(23,23,23,0.04)]",
        phone ? "rounded-t-[20px]" : "rounded-[32px]",
        className,
      )}
    >
      {phone && <Grab />}
      <Head brand={brand} phone={phone} person={view.chat.human ? demo.person : undefined} centered />
      <Scroll phone={phone}>
        <Messages demo={demo} view={{ ...view, chat }} brand={brand} device={device} latest />
      </Scroll>
      <Composer demo={demo} phone={phone} />
      {view.page.game.move === "load" && <Wash live={view.gameStep === view.step} />}
    </section>
  );
}

/** The phone sheet's grab handle, across its top edge. */
function Grab() {
  return (
    <span className="absolute inset-x-0 top-0 flex justify-center pt-2.5 pb-1.5">
      <span className="h-[5px] w-10 rounded-full bg-[#9a9ca3]" />
    </span>
  );
}

/**
 * The window's head: history and new chat on the left, the store's logo and name in a pill, and close on the right.
 * Set into a page (`centered`), the pill stands in the middle, with expand before close on desktop. While a person on
 * the store's team is in the chat, the pill holds their face, with its presence dot, and their name.
 */
function Head({ brand, phone, person, centered }: { brand: Brand; phone: boolean; person?: Person; centered?: boolean }) {
  return (
    <header className={cn("absolute inset-x-0 z-[2] flex h-14 items-center justify-between gap-2 px-4 pt-4 pb-1", phone ? "top-[19px]" : "top-0")}>
      <span className="flex gap-2">
        <HeadButton d={icons.history} />
        <HeadButton d={icons.plus} />
      </span>
      <span
        className={cn(
          "flex h-9 min-w-0 items-center gap-2 rounded-full bg-white pr-3 pl-[5px] shadow-[0_0_0_1px_rgba(22,23,27,0.04),0_3px_12px_rgba(10,10,14,0.03)]",
          centered ? "absolute bottom-1 left-1/2 -translate-x-1/2" : "mx-1.5",
        )}
      >
        <span key={person ? "person" : "store"} className="flex min-w-0 items-center gap-2 motion-safe:animate-[jd-fade_300ms_ease]">
          {person ? <Avatar person={person} size={26} /> : <Logo brand={brand} size={26} mark={17} />}
          <span className="truncate text-[14px] leading-[16.1px] font-medium">{person ? person.name : brand.name}</span>
        </span>
      </span>
      <span className="flex gap-2">
        {centered && !phone && <HeadButton d={icons.expand} />}
        <HeadButton d={icons.close} />
      </span>
    </header>
  );
}

/**
 * The messages under the head, fading out under it and over the composer. Short, they start under the head; long, the
 * newest sit just over the composer.
 */
function Scroll({ phone, children }: { phone: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "absolute inset-x-0 bottom-0 flex flex-col justify-end overflow-hidden",
        "[mask-image:linear-gradient(transparent_56px,black_68px,black_calc(100%-100px),transparent_calc(100%-76px))]",
        phone ? "top-[21px]" : "top-0",
      )}
    >
      <div className={cn("flex min-h-full shrink-0 flex-col gap-4 px-4", phone ? "pt-[66px] pb-[116px]" : "pt-[68px] pb-[100px]")}>{children}</div>
    </div>
  );
}

/** The composer at the window's foot, with its placeholder and send button, and the line under it. */
function Composer({ demo, phone }: { demo: PdpDemo; phone: boolean }) {
  return (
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

/** What a photo shows of a product's 400 × 260 frame: a compact, close, with a little of the counter round it. */
const photoCrop: [number, number, number, number] = [60, 16, 280, 210];

/** A bangle's photo, closer: the front of the wire and the counter before it, the back of the wire out of the frame. */
const ringCrop: [number, number, number, number] = [84, 66, 232, 174];

/** A pendant's photo: the whole of it, close, the chain running out at the top. */
const pendantCrop: [number, number, number, number] = [93, 52, 213, 160];

/** A pendant's claw at the lower right of the stone, close up, with the claw at the lower left beside it. */
const clawCrop: [number, number, number, number] = [168, 158, 76, 57];

/** The pale stone counter a photo is taken on (`crop` of the frame), lit from a window at its top left, veined. */
function Counter({ crop }: { crop: [number, number, number, number] }) {
  const [x, y, width, height] = crop;
  return (
    <svg aria-hidden viewBox={crop.join(" ")} className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="jd-photo-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6d2cb" />
          <stop offset="1" stopColor="#ece9e4" />
        </linearGradient>
        <radialGradient id="jd-photo-window" cx="0.15" cy="0.05" r="0.9">
          <stop offset="0" stopColor="#fff" stopOpacity={0.45} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={x} y={y} width={width} height={height} fill="url(#jd-photo-stone)" />
      <path d="M60 92C112 80 150 104 198 96S286 64 340 78" fill="none" stroke="#a9a29a" strokeOpacity={0.35} strokeWidth={0.8} />
      <path d="M60 194C96 186 128 206 158 226" fill="none" stroke="#a9a29a" strokeOpacity={0.25} strokeWidth={0.7} />
      <rect x={x} y={y} width={width} height={height} fill="url(#jd-photo-window)" />
    </svg>
  );
}

/** The phone camera's falloff: the photo darker toward its corners. */
function Corners({ crop }: { crop: [number, number, number, number] }) {
  const [x, y, width, height] = crop;
  return (
    <>
      <defs>
        <radialGradient id="jd-photo-corners" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.16} />
        </radialGradient>
      </defs>
      <rect x={x} y={y} width={width} height={height} fill="url(#jd-photo-corners)" />
    </>
  );
}

/**
 * A bangle whose charm fell off ("ring-open"), close up: the bangle bare, the jump ring that held the charm still on
 * the front of the wire but twisted open at its foot, empty, and the charm on the counter in front, whole, lying flat
 * (squashed as the bangle is, seen from a little above), with the loop it hung by pointing back at the bangle and its
 * soft shadow down and to the right.
 */
function OpenRing({ alt, product, className }: { alt: string; product: Product; className: string }) {
  const c = product.colors;
  const id = `jd-ring-${hash(product.id)}`;
  // Where the charm hung, the front of the wire at its middle (the bangle drawing's spot for one charm), and the
  // ring's middle under it.
  const [x, y] = [200, 166];
  const ry = y + 5.5;
  // The ring from just right of its foot, round its top (under the wire) to just left of its foot: the gap it opened.
  const ring = `M${x + 1.6} ${ry + 4.9}A3.8 5.4 0 1 0 ${x - 1.6} ${ry + 4.9}`;
  // The charm, its bezel's middle at `at`, a little larger than on the wire as it's nearer, and flattened as it lies.
  const at = [244, 203];
  const [near, flat] = [1.15, 0.62];
  return (
    <span role="img" aria-label={alt} className={cn("relative block overflow-hidden bg-[#e4e1dc]", className)}>
      <Counter crop={ringCrop} />
      <ProductArt product={{ ...product, charms: [] }} crop={ringCrop} className="absolute inset-0 size-full" />
      <svg aria-hidden viewBox={ringCrop.join(" ")} className="absolute inset-0 size-full">
        <defs>
          <Dome id={`${id}-dome`} metal={c.metal} />
          {c.stone && <Gem id={`${id}-gem`} stone={c.stone} />}
          {/* The ring shows only under the wire, which hides its top. */}
          <clipPath id={`${id}-under`}>
            <rect x={x - 10} y={y + 3.4} width={20} height={14} />
          </clipPath>
          <radialGradient id={`${id}-shade`}>
            <stop offset="0" stopColor="#000" stopOpacity={0.24} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </radialGradient>
        </defs>
        <path d={ring} clipPath={`url(#${id}-under)`} fill="none" stroke={tone(c.metal, -0.12)} strokeWidth={2.1} strokeLinecap="round" />
        <ellipse cx={at[0] + 2} cy={at[1] + 3} rx={17 * near} ry={17 * near * flat} fill={`url(#${id}-shade)`} />
        <g transform={`translate(${at[0]} ${at[1]}) scale(${near} ${near * flat})`}>
          <circle cx={-11.2} cy={-9.4} r={2.3} fill="none" stroke={tone(c.metal, -0.12)} strokeWidth={1.4} />
          <Charm kind={product.charms?.[0] ?? "crystal"} x={0} y={-25} id={id} c={c} body />
        </g>
        <Corners crop={ringCrop} />
      </svg>
    </span>
  );
}

/**
 * A vermeil pendant a year or more on ("lifted-claw"), the gold worn through to the silver and the claw at its lower
 * right lifted off the stone (the pendant drawing's `worn`): the whole pendant on the counter, or, `close`, that claw
 * close up, the next claw round still holding beside it.
 */
function LiftedClaw({ alt, product, close, className }: { alt: string; product: Product; close?: boolean; className: string }) {
  const crop = close ? clawCrop : pendantCrop;
  return (
    <span role="img" aria-label={alt} className={cn("relative block overflow-hidden bg-[#e4e1dc]", className)}>
      <Counter crop={crop} />
      <ProductArt product={{ ...product, worn: { claw: 150 } }} crop={crop} className="absolute inset-0 size-full" />
      <svg aria-hidden viewBox={crop.join(" ")} className="absolute inset-0 size-full">
        <Corners crop={crop} />
      </svg>
    </span>
  );
}

/**
 * A photo the shopper sends (`step.photo`), as their phone took it, 4:3 in a tile with the bubbles' corners over their
 * words: WhatsApp and Messages give it their own size and corners (`className`). A product shows close up on a pale
 * stone counter, in window light, darker at the corners, with the damage drawn on it. For "cracked", a pressed
 * powder's pan breaks across in a jagged line with two branches, a piece is out at its right, showing the metal under
 * it, and that piece and its crumbs lie on the compact and the counter; for "ring-open", see OpenRing, and for
 * "lifted-claw", LiftedClaw. A shade on their skin shows its swipe close up, as the product page draws the buyers'
 * photos, its top and foot cropped.
 */
export function Snapshot({ photo, className = "h-[162px] w-[216px] rounded-[18px]" }: { photo: ShopperPhoto; className?: string }) {
  if ("wear" in photo)
    return (
      <span role="img" aria-label={photo.alt} className={cn("relative block overflow-hidden", className)}>
        <WearPhoto skin={photo.wear.skin} shade={photo.wear.shade} className="absolute top-1/2 left-0 aspect-square h-auto w-full -translate-y-1/2" />
      </span>
    );
  const { product } = findProduct(photo.product);
  if (photo.damage === "ring-open") return <OpenRing alt={photo.alt} product={product} className={className} />;
  if (photo.damage === "lifted-claw") return <LiftedClaw alt={photo.alt} product={product} close={photo.close} className={className} />;
  const powder = product.colors.powder ?? "#cfa074";
  const view = photoCrop.join(" ");
  const pan = "M140 138C140 132.5 144.5 128 150 128L250 128C255.5 128 260 132.5 260 138L260 172C260 177.5 255.5 182 250 182L150 182C144.5 182 140 177.5 140 172Z";
  // The break: across the pan, then a branch down to its front edge and one up to its back edge; finer lines off it.
  const cracks = [
    "M140 161L151 158L158 163L169 154L180 157L190 149L199 153L211 144L222 149L233 141",
    "M199 153L203 161L200 168L207 176L205 182",
    "M169 154L165 145L171 138L168 128",
  ];
  const fine = ["M151 158L148 150L152 143", "M222 149L226 160L221 170", "M180 157L183 166"];
  // Where the piece came out, between the break and the pan's right edge.
  const gap = "M233 141L244 146L252 140L262 141L262 167L250 158L239 152Z";
  // The piece, on the compact's ledge in front of the pan, and its crumbs there and on the counter.
  const piece = "M254 193L260 189L266 190L271 195L267 201L259 201L255 198Z";
  const crumbs: [number, number, number][] = [
    [246, 195, 1.8],
    [241, 201, 1.4],
    [276, 191, 1.6],
    [283, 203, 1.3],
    [291, 209, 2],
    [298, 205, 1.2],
    [233, 189, 1.1],
    [103, 207, 1.4],
  ];
  return (
    <span role="img" aria-label={photo.alt} className={cn("relative block overflow-hidden bg-[#e4e1dc]", className)}>
      <Counter crop={photoCrop} />
      <ProductArt product={product} crop={photoCrop} className="absolute inset-0 size-full" />
      <svg aria-hidden viewBox={view} className="absolute inset-0 size-full">
        <defs>
          <clipPath id="jd-photo-pan">
            <path d={pan} />
          </clipPath>
          <linearGradient id="jd-photo-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d4d0cb" />
            <stop offset="1" stopColor="#9e9891" />
          </linearGradient>
          <radialGradient id="jd-photo-corners" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.6" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.16} />
          </radialGradient>
        </defs>
        <g clipPath="url(#jd-photo-pan)">
          <path d={gap} fill="url(#jd-photo-metal)" />
          <path d={gap} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={1.4} strokeLinejoin="round" />
          {cracks.map((d) => (
            <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={d} stroke="#000" strokeOpacity={0.4} strokeWidth={1.5} />
              <path d={d} transform="translate(0.8 0.9)" stroke="#fff" strokeOpacity={0.4} strokeWidth={0.7} />
            </g>
          ))}
          {fine.map((d) => (
            <path key={d} d={d} fill="none" stroke="#000" strokeOpacity={0.22} strokeWidth={0.7} strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </g>
        <path d={piece} fill={powder} />
        <path d={piece} fill="#000" fillOpacity={0.08} />
        <path d="M255 198L259 201L267 201L271 195" fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={0.9} strokeLinejoin="round" />
        <path d="M254 193L260 189L266 190" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={0.8} strokeLinejoin="round" />
        {crumbs.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={powder} stroke="#000" strokeOpacity={0.15} strokeWidth={0.4} />
        ))}
        <rect x={60} y={16} width={280} height={210} fill="url(#jd-photo-corners)" />
      </svg>
    </span>
  );
}

/**
 * The conversation: the line the on-page component passes along, then the messages (the agent's as plain text, the
 * shopper's in grey bubbles on the right), cards, Storybook's rating buttons under each answer (none under a message
 * the shopper didn't ask for, such as the welcome, under a quiz's question, or where the step says `rating: false`),
 * the agent's chips (the one that buys, `match`, filled in the brand's colour) and its star while it thinks. Set into
 * a page (`latest`), it starts at the shopper's latest message, the earlier ones scrolled up out of view, and on the
 * phone the chips stand one under another.
 *
 * A quiz writes as Storybook's does (Interaction › Quiz): its messages' words fade in one after another, its question
 * follows on a line of its own (Q1., Q2.), and its answers rise in under it, full width and lettered, once the last
 * word is in. The product it ends on stands as a skeleton first, then rises in with the rating buttons. A game's
 * message writes the same way (Interaction › Games and Rewards), and the game comes in under it 700ms after its last
 * word.
 */
function Messages({ demo, view, device, latest }: Omit<Props, "raised"> & { latest?: boolean }) {
  const { entries, chips, match, thinking, wait } = view.chat;
  const { person } = demo;
  const stack = latest && device === "phone";
  let from = 0;
  if (latest) entries.forEach((e, i) => e.from === "shopper" && (from = i));
  // A quiz's message times its parts only as it lands, at its own step: at a later one (the hero's loop starts again
  // there), it stands written, with its answers in. The chips answer a question when the latest message asks one.
  const fresh = (e: ChatEntry) => e.step === view.step;
  const last = entries.at(-1);
  const asked = last?.from === "agent" && last.ask ? quizTimes({ agent: last.text, ask: last.ask }) : undefined;
  const rise = asked && last && fresh(last) ? asked.after : 0;
  return (
    <>
      {!latest && demo.context && entries.length > 0 && <p className="self-center text-center text-[12px] leading-4 text-[#6f7178]">{demo.context}</p>}
      {entries.slice(from).map((e, k) => {
        const i = from + k;
        const pick = e.card?.type === "pick";
        const game = e.card?.type === "game";
        const times = quizTimes({ agent: e.text, ask: e.ask });
        const landing = fresh(e);
        if (e.from === "strip" && person) return <Strip key={e.key} person={person} kind={e.strip ?? "joined"} />;
        if (e.from === "person" && person)
          return (
            <Fragment key={e.key}>
              {e.text && (
                <Plate person={person}>
                  <Text text={e.text} />
                </Plate>
              )}
              {e.card && (
                <div className="flex flex-col motion-safe:animate-[jd-in_350ms_ease-out]">
                  <Card card={e.card} view={view} device={device} />
                </div>
              )}
            </Fragment>
          );
        // A photo the shopper sends stands over their words, the two together as one message.
        if (e.from === "shopper" && e.photo)
          return (
            <div key={e.key} className="flex max-w-[78%] flex-col items-end gap-1 self-end motion-safe:animate-[jd-in_350ms_ease-out]">
              <Snapshot photo={e.photo} />
              {e.text && <p className="rounded-[18px] bg-[#f5f5f5] p-3 text-[14px] leading-[20.3px]">{keepSizes(e.text)}</p>}
            </div>
          );
        return e.from === "shopper" ? (
          <p key={e.key} className="max-w-[78%] self-end rounded-[18px] bg-[#f5f5f5] p-3 text-[14px] leading-[20.3px] motion-safe:animate-[jd-in_350ms_ease-out]">
            {e.text && keepSizes(e.text)}
          </p>
        ) : (
          <Fragment key={e.key}>
            {(e.text || e.ask) && (
              <p className="self-start text-[14px] leading-[20.3px] motion-safe:animate-[jd-in_350ms_ease-out]">
                {(e.ask || pick || game) && landing ? <Words text={e.text ?? ""} /> : <Text text={e.text ?? ""} />}
                {e.ask && (
                  <span className={cn("block text-[16px] leading-[23.2px] font-medium", e.text && "mt-2")}>
                    {landing ? <Words text={`Q${e.n}. ${e.ask}`} from={times.ask} /> : `Q${e.n}. ${e.ask}`}
                  </span>
                )}
              </p>
            )}
            {/* Once landed, the product stands without its skeleton: the card keeps its place, so it doesn't rise again. */}
            {e.card && pick && (
              <Arrival at={landing ? times.after : -pickWait}>
                <Card card={e.card} view={view} device={device} />
              </Arrival>
            )}
            {e.card && !pick && (
              <div
                style={game && landing ? { animationDelay: `${gameAt(e.text)}ms` } : undefined}
                className={cn("flex flex-col", game ? landing && "motion-safe:animate-[jd-in_400ms_ease-out_both]" : "motion-safe:animate-[jd-in_350ms_ease-out]")}
              >
                <Card card={e.card} view={view} device={device} picked={entries.slice(i + 1).find((n) => n.from === "shopper")?.text} />
              </div>
            )}
            {e.rating !== false && !e.ask && entries[i - 1]?.from === "shopper" && <Rating delay={pick && landing ? times.card : 0} />}
          </Fragment>
        );
      })}
      {thinking && person && wait === "connect" && <Strip person={person} kind="connect" />}
      {thinking && person && wait === "type" && <Typing person={person} />}
      {thinking && !wait && (
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center justify-items-start gap-x-3 self-start motion-safe:animate-[jd-fade_367ms_ease]">
          <span aria-hidden className="jd-star" />
          <span className="jd-shimmer text-[13px] leading-[18px] whitespace-nowrap">Thinking…</span>
        </div>
      )}
      {chips && !thinking && asked && (
        <div className="flex w-full flex-col gap-2">
          {chips.map((c, k) => (
            <span
              key={c}
              style={{ animationDelay: `${rise + k * 50}ms` }}
              className="flex min-h-[52px] w-full items-center gap-3 rounded-[16px] bg-white py-2 pr-4 pl-3 text-left text-[13px] leading-[19.5px] shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)] motion-safe:animate-[jd-ask-in_400ms_cubic-bezier(0.22,1,0.36,1)_both]"
            >
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[rgba(22,23,27,0.06)] text-[11px] leading-[16.5px] font-medium">
                {String.fromCharCode(65 + k)}
              </span>
              <span className="relative">
                {keepSizes(c)}
                {isTapping(view, c, "chat") && <Pointer device={device} pressing />}
              </span>
            </span>
          ))}
        </div>
      )}
      {chips && !thinking && !asked && (
        <div className={cn("-mt-1 flex", stack ? "flex-col items-start gap-2" : "flex-wrap gap-2.5")}>
          {chips.map((c) => (
            <span
              key={c}
              className={cn(
                "relative flex h-9 items-center rounded-full px-3 text-[13px] leading-[19.5px] whitespace-nowrap motion-safe:animate-[jd-chip-in_400ms_cubic-bezier(0.22,1,0.36,1)_400ms_both]",
                c === match
                  ? "bg-(--b-ink) text-white"
                  : "bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-ink)_35%,white)]",
              )}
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

/**
 * A line whose words fade in one after another, 42ms apart from the `from`th, with its `**bold**` runs set bold: a
 * quiz's message, as Storybook writes it (`.nw-win__word`).
 */
function Words({ text, from = 0 }: { text: string; from?: number }) {
  let at = from;
  const fade = (part: string) =>
    part.split(/(\s+)/).map((w, k) =>
      w.trim() ? (
        <span key={k} style={{ animationDelay: `${at++ * 42}ms` }} className="motion-safe:animate-[jd-fade_400ms_cubic-bezier(0.33,0,0.67,1)_both]">
          {w}
        </span>
      ) : (
        w
      ),
    );
  return boldParts(text).map((p, k) =>
    p.bold ? (
      <strong key={k} className="font-semibold">
        {fade(p.text)}
      </strong>
    ) : (
      <Fragment key={k}>{fade(p.text)}</Fragment>
    ),
  );
}

/**
 * The product a quiz ends on, as Storybook brings it in: from `at`, a skeleton of a card (a photo and two bars, a
 * sheen sweeping across them), then, a moment later, the card rising into its place. Under reduced motion the card
 * stands from the start.
 */
function Arrival({ at, children }: { at: number; children: ReactNode }) {
  const times = { "--at": `${at}ms`, "--end": `${at + pickWait}ms` } as CSSProperties;
  return (
    <div className="relative flex flex-col">
      <span
        aria-hidden
        style={times}
        className="absolute top-0 left-0 hidden h-64 w-[216px] flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_rgba(18,23,20,0.09),0_4px_12px_color-mix(in_srgb,var(--b-ink)_6%,transparent)] motion-safe:flex motion-safe:[animation:jd-fade_367ms_ease_var(--at)_both,jd-gone_1ms_linear_var(--end)_forwards]"
      >
        <span className="jd-bone block h-[172.8px] rounded-[20px]" />
        <span className="jd-bone mt-6 ml-3 block h-[10.8px] w-16 rounded-full" />
        <span className="jd-bone mt-1.5 ml-3 block h-[10.8px] w-[108px] rounded-full" />
      </span>
      <div style={{ animationDelay: `${at + pickWait}ms` }} className="flex origin-left flex-col motion-safe:animate-[jd-card-in_450ms_cubic-bezier(0.22,1,0.36,1)_both]">
        {children}
      </div>
    </div>
  );
}

/**
 * A person's face, drawn, since the demos use no photos (Storybook's are portraits): their hair falling to their
 * shoulders behind their head, their neck, their top in its colour, their face, then their fringe, on a warm ground.
 */
function Face({ face, size, className }: { face: Person["face"]; size: number; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" width={size} height={size} className={cn("block shrink-0", className)}>
      <rect width="40" height="40" fill="#efe4da" />
      <g transform="translate(20 20.6) scale(1.14) translate(-20 -20)">
        <path d="M11.2 31c-1.5-8.2-.5-15 2.5-18.8C15.7 9.6 17.8 8.6 20 8.6s4.3 1 6.3 3.6c3 3.8 4 10.6 2.5 18.8Z" fill={face.hair} />
        <path d="M17.3 24.6h5.4v6.6c-1.4 1.4-4 1.4-5.4 0Z" fill={face.skin} />
        <path d="M17.3 27.4c1.6.9 3.8.9 5.4 0v-2c-1.6.8-3.8.8-5.4 0Z" fill="#000" opacity={0.12} />
        <path d="M3.6 41c1-6.4 6.6-10 16.4-10S35.4 34.6 36.4 41Z" fill={face.top} />
        <ellipse cx="20" cy="19.2" rx="6.5" ry="7.9" fill={face.skin} />
        <path d="M13.4 18.4c-.5-5.6 2.4-9.4 6.7-9.4 4.1 0 6.9 3.2 6.6 8-3.4-.4-6.4-2-8.2-4.4-.9 2.7-2.8 4.9-5.1 5.8Z" fill={face.hair} />
      </g>
    </svg>
  );
}

/** A person's face in a circle, with Storybook's green presence dot on its lower corner, ringed in white. */
function Avatar({ person, size }: { person: Person; size: number }) {
  return (
    <span className="relative shrink-0" style={{ width: size, height: size }}>
      <Face face={person.face} size={size} className="rounded-full" />
      <Dot />
    </span>
  );
}

/** The green dot that says a person can be reached now. */
function Dot() {
  return <span className="absolute -right-px -bottom-px size-1.5 rounded-full bg-[#22c55e] shadow-[0_0_0_1px_white]" />;
}

/**
 * The note that drops in under the chat's head as a person joins it, as Storybook's Help Desk shows it: the proactive
 * message's card, in the store's colour, with their face where the hand waves, their name and "Just now", then "Joined
 * the conversation". It drops in from the head, and goes after a few seconds (Storybook's after 5, the demo's sooner,
 * before their first words land). With reduced motion it doesn't drop, but it still fades out.
 */
function Joined({ person, phone }: { person: Person; phone: boolean }) {
  return (
    <div
      role="status"
      className={cn(
        "absolute inset-x-4 z-[3] flex items-start gap-3 rounded-[16px] bg-(--b-ink) p-3 text-white",
        "shadow-[0_0_0_1px_var(--b-ink),0_3px_10px_color-mix(in_srgb,var(--b-ink)_10%,transparent),0_14px_36px_color-mix(in_srgb,var(--b-ink)_14%,transparent)]",
        "motion-safe:[animation:jd-drop_450ms_cubic-bezier(0.22,1,0.36,1)_both,jd-gone_300ms_ease_2.6s_forwards]",
        "motion-reduce:[animation:jd-gone_300ms_ease_2.6s_forwards]",
        phone ? "top-[83px]" : "top-16",
      )}
    >
      <span className="absolute top-2 right-3 grid size-[18px] place-items-center">
        <Phosphor d={icons.close} className="size-3.5" />
      </span>
      <span className="relative size-11 shrink-0 rounded-[12px] bg-white shadow-[0_0_0_1px_var(--b-ink)]">
        <Face face={person.face} size={44} className="rounded-[12px]" />
        <Dot />
      </span>
      <span className="flex min-w-0 flex-col self-center">
        <span className="truncate pr-6 text-[13px] leading-[18.2px]">
          {person.name}
          <span className="text-[12px] leading-[16.2px]"> · Just now</span>
        </span>
        <span className="text-[13px] leading-[16.25px] text-[color-mix(in_srgb,var(--b-ink)_8%,white)]">Joined the conversation</span>
      </span>
    </div>
  );
}

/**
 * The strip across the chat while a person on the store's team is on the way, and as they join or leave, as Storybook's
 * Help Desk draws it (`.nw-win__closedbar`): a white pill between two dashed rules. Connecting, it holds the Thinking
 * Orb's mark and two lines that roll one into the other, shimmering; joined, their face, their name and "joined the
 * conversation", in the same place; left, "Conversation closed. Handed off to AI." A new strip rises in, and the words
 * of the one that turns from connecting to joined swap in place.
 */
function Strip({ person, kind }: { person: Person; kind: "connect" | "joined" | "left" }) {
  return (
    <div
      role="status"
      className={cn(
        "flex items-center gap-3 self-stretch",
        "before:h-0 before:flex-1 before:border-t before:border-dashed before:border-[rgba(22,23,27,0.16)]",
        "after:h-0 after:flex-1 after:border-t after:border-dashed after:border-[rgba(22,23,27,0.16)]",
        kind !== "joined" && "motion-safe:animate-[jd-in_400ms_cubic-bezier(0.22,1,0.36,1)_both]",
      )}
    >
      <span
        className={cn(
          "flex h-8 shrink-0 items-center rounded-full bg-white text-[13px] leading-[19.5px] text-[#6f7178] shadow-[0_0_0_1px_rgba(22,23,27,0.08)]",
          kind === "joined" ? "pr-3.5 pl-1" : "px-3.5",
        )}
      >
        <span className="flex items-center gap-2 motion-safe:animate-[jd-swap_360ms_cubic-bezier(0.22,1,0.36,1)_both]">
          {kind === "connect" && (
            <>
              <ThinkingMark className="size-4 shrink-0 text-(--b-ink)" />
              <span className="block h-5 overflow-hidden">
                <span className="flex flex-col motion-safe:animate-[jd-join-roll_5.2s_cubic-bezier(0.22,1,0.36,1)_infinite]">
                  {[person.connecting, person.replies, person.connecting].map((w, k) => (
                    <span key={k} className="jd-shimmer jd-shimmer-ink h-5 leading-5 whitespace-nowrap">
                      {w}
                    </span>
                  ))}
                </span>
              </span>
            </>
          )}
          {kind === "joined" && (
            <>
              <Face face={person.face} size={24} className="rounded-full shadow-[0_0_0_2px_white]" />
              <span className="font-medium text-[#16171b]">{person.name}</span>
              <span>{stripWords.joined}</span>
            </>
          )}
          {kind === "left" && <span>{stripWords.left}</span>}
        </span>
      </span>
    </div>
  );
}

/**
 * A message from a person on the store's team, as Storybook's Support Message Bubble ships it: one plate on the
 * store's lightest step (its colour at 8% on white) holding their words, a hairline, then their face with its presence
 * dot, their name, a middle dot and their role. It rises in whole.
 */
function Plate({ person, children }: { person: Person; children: ReactNode }) {
  return (
    <div className="flex max-w-[78%] flex-col gap-2 self-start rounded-[18px] bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] p-3 motion-safe:animate-[jd-rise_400ms_cubic-bezier(0.22,1,0.36,1)]">
      <p className="text-[14px] leading-[20.3px]">{children}</p>
      <i aria-hidden className="block border-t border-[rgba(22,23,27,0.08)]" />
      <span className="flex items-center gap-2 text-[13px] leading-[17.55px]">
        <Avatar person={person} size={20} />
        <span className="font-medium">{person.name}</span>
        <span aria-hidden className="text-[#6f7178]">
          ·
        </span>
        <span className="text-[#6f7178]">{person.role}</span>
      </span>
    </div>
  );
}

/**
 * A person's typing dots, as Storybook's: on the plate their words will land on, with no face or name until they do,
 * three grey dots brighten and lift in turn.
 */
function Typing({ person }: { person: Person }) {
  return (
    <div
      role="status"
      aria-label={`${person.name} is typing`}
      className="flex self-start rounded-[18px] bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] p-3 motion-safe:animate-[jd-fade_300ms_ease]"
    >
      <span className="inline-flex h-5 items-center gap-[4.8px]">
        {[0, 150, 300].map((d) => (
          <i key={d} style={{ animationDelay: `${d}ms` }} className="size-1.5 rounded-full bg-[#6f7178] motion-safe:animate-[jd-type_1.2s_ease-in-out_infinite_both]" />
        ))}
      </span>
    </div>
  );
}

/** The rating buttons under an answer: helpful and not helpful, as two thumbs on grey squares, from `delay` ms. */
function Rating({ delay = 0 }: { delay?: number }) {
  return (
    <span aria-hidden style={{ animationDelay: `${delay}ms` }} className="-mt-1.5 flex gap-1.5 self-start motion-safe:animate-[jd-in_350ms_ease-out_both]">
      {[icons.up, icons.down].map((d) => (
        <span key={d} className="grid size-7 place-items-center rounded-[10px] bg-[#f5f5f5] text-[#6f7178]">
          <Phosphor d={d} className="size-[18px]" />
        </span>
      ))}
    </span>
  );
}
