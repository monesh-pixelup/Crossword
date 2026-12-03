import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { BrandLockup } from "../art/brand-mark";
import { CharmArt, ProductArt, isPack } from "../art/product-art";
import { VideoStill } from "../art/video-still";
import { StatusBar } from "./frames";
import {
  type DemoView,
  addedPrice,
  bagSet,
  bagTotal,
  engravingOf,
  everyOf,
  inlineSpot,
  isTapping,
  nudgeStands,
  planOf,
  planPrice,
  planWords,
  pointsOff,
  rewardOf,
  shippingLeft,
  shippingWords,
  shownProduct,
  sizePrice,
  sizeWords,
} from "./script";
import { ChatPanel } from "./chat";
import { LabelSection } from "./label";
import { type Device, Pointer, widgetFont } from "./parts";
import { AskButton, LookTwins, ReviewLine, ThinkingMark } from "./pieces";
import { BagOffer, InlineFit, LookSection, Reveal, badgeIcons } from "./widget";

/**
 * The brand's product page with Crossword on it: desktop (1000 × 600, gallery beside the details) or phone
 * (360 × 740, scrolling to the sizes once the on-page component opens). The state comes from the demo's script.
 */
export function PdpPage({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { product } = findProduct(shownProduct(demo, view));
  return device === "phone" ? (
    <PdpPhone demo={demo} view={view} brand={brand} product={product} />
  ) : (
    <PdpDesktop demo={demo} view={view} brand={brand} product={product} />
  );
}

type Props = { demo: PdpDemo; view: DemoView; brand: Brand; product: ReturnType<typeof findProduct>["product"] };

export function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("size-5", className)} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const icons = {
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4",
  heart: "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z",
  bag: "M5 8h14l-1.2 12H6.2L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "m6 6 12 12M18 6 6 18",
  truck: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  watch: "M12 21a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm0-11v3.8l2.4 1.6M9.5 3h5",
  bell: "M6.5 16.5v-5a5.5 5.5 0 0 1 11 0v5l1.5 2h-14l1.5-2ZM10 20.5a2.1 2.1 0 0 0 4 0",
  tick: "m5 12.5 4.5 4.5L19 7.5",
  chevron: "m7 10 5 5 5-5",
  // A gift box: its lid and body, the ribbon down the middle and the bow on top.
  gift: "M4 8h16v3.5H4zM5.5 11.5h13V20h-13zM12 8v12M12 8c-1.2-2.8-4.6-3.2-4.6-1.2 0 1.4 2.8 1.2 4.6 1.2Zm0 0c1.2-2.8 4.6-3.2 4.6-1.2 0 1.4-2.8 1.2-4.6 1.2Z",
};

/** The sizes or shades sold out at this step: the demo's own, and any that have sold out since the page opened. */
const soldOutAt = (demo: PdpDemo, view: DemoView) => [...(demo.sizes?.soldOut ?? []), ...view.page.soldOut];

function Sizes({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { hover, size, bag } = view.page;
  const { sizes } = demo;
  if (!sizes) return null;
  const out = soldOutAt(demo, view);
  if (sizes.swatches) return <Swatches swatches={sizes.swatches} options={sizes.options} out={out} view={view} device={device} />;
  // Sizes with their own prices (a brush's Full and Mini) are words, not numbers: two to a row, each with its price.
  const { prices } = sizes;
  return (
    <div className={cn("grid gap-2", prices ? "grid-cols-2" : device === "phone" ? "grid-cols-7 gap-1.5" : "grid-cols-7")}>
      {sizes.options.map((s) => {
        const selected = size === s;
        // A sold-out size the shopper picks stays struck through while the button offers the waitlist. Set any other
        // way (a pair held for them), the size is theirs.
        const soldOut = out.includes(s) && (!selected || bag === "waitlist");
        const hovered = !selected && hover === s;
        const tapping = isTapping(view, s, "page");
        return (
          <span
            key={s}
            className={cn(
              "relative rounded-[10px] font-medium transition-[background-color,color,box-shadow] duration-300",
              prices ? "flex items-center justify-between px-4" : "grid place-items-center",
              device === "phone" ? "h-10 text-[13px]" : "h-[42px] text-[14px]",
              selected
                ? soldOut
                  ? "bg-white text-(--b-ink)/60 line-through shadow-[0_0_0_1.5px_var(--b-ink)]"
                  : "bg-(--b-ink) text-white"
                : hovered
                  ? "bg-white text-(--b-ink) shadow-[0_0_0_1.5px_var(--b-ink)]"
                  : "bg-white text-(--b-ink) shadow-[0_0_0_1px_rgba(0,0,0,0.12)]",
              soldOut && !selected && "text-(--b-ink)/35 line-through",
            )}
          >
            {s}
            {prices?.[s] !== undefined && <span className={cn("font-normal", selected ? "text-white/75" : "text-(--b-ink)/60")}>{formatPrice(prices[s])}</span>}
            {(hovered || tapping) && <Pointer device={device} pressing={tapping} />}
          </span>
        );
      })}
    </div>
  );
}

/**
 * Shades in place of sizes, as a makeup store's product page shows them: a round swatch of each, lit from the top left,
 * the one picked ringed in the brand's ink past a gap in the page's colour. A shade that has sold out (`out`) fades
 * under a veil of white, struck through from corner to corner.
 */
function Swatches(props: { swatches: Record<string, string>; options: string[]; out: string[]; view: DemoView; device: Device }) {
  const { swatches, options, out, view, device } = props;
  return (
    <div className="flex gap-3">
      {options.map((s) => (
        <span
          key={s}
          className={cn(
            "relative rounded-full transition-shadow duration-300",
            device === "phone" ? "size-9" : "size-10",
            view.page.size === s ? "shadow-[0_0_0_2.5px_var(--b-paper),0_0_0_4px_var(--b-ink)]" : "shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)]",
          )}
          style={{ background: `radial-gradient(circle at 34% 30%, rgba(255,255,255,0.4), rgba(255,255,255,0) 58%), ${swatches[s]}` }}
        >
          {out.includes(s) && (
            <span aria-hidden className="absolute inset-0 overflow-hidden rounded-full bg-white/45 motion-safe:animate-[jd-fade_600ms_ease-out]">
              <span className="absolute top-1/2 left-1/2 h-[1.5px] w-[120%] -translate-1/2 -rotate-45 bg-white" />
            </span>
          )}
          {isTapping(view, s, "page") && <Pointer device={device} pressing />}
        </span>
      ))}
    </div>
  );
}

/**
 * Beside the shade picked, how many are left (`sizes.stock`), as a store's stock app prints it: "Only 9 left" once ten
 * or fewer are, and "Sold out" once the last has gone.
 */
function Stock({ demo, view }: { demo: PdpDemo; view: DemoView }) {
  const { size } = view.page;
  const left = size ? demo.sizes?.stock?.[size] : undefined;
  if (!size || left === undefined) return null;
  const out = soldOutAt(demo, view).includes(size);
  if (!out && left > 10) return null;
  return (
    <span key={String(out)} className="inline-block font-semibold text-(--b-accent) motion-safe:animate-[jd-fade_600ms_ease-out]">
      &nbsp;· {out ? "Sold out" : `Only ${left} left`}
    </span>
  );
}

/**
 * The ways to buy a product sold by subscription (`demo.plans`), a row each: a round button (filled in the brand's
 * colour for the one picked, its row ringed), the way's name and the line under it, then its price, with the full
 * price struck through under it where the way saves. Where the store's subscription app asks how often it ships
 * (`plans.every`), the way that saves, once picked, holds the list for it under its line.
 */
function Plans({ demo, view, product, device }: { demo: PdpDemo; view: DemoView; product: Props["product"]; device: Device }) {
  const phone = device === "phone";
  const plans = demo.plans;
  if (!plans) return null;
  const picked = planOf(demo, view)?.name;
  return (
    <div className="flex flex-col gap-2">
      {plans.options.map((o) => {
        const on = o.name === picked;
        const price = planPrice(product.price, o.save);
        return (
          <span
            key={o.name}
            className={cn(
              "relative flex flex-col rounded-[12px] bg-white",
              phone ? "px-3 py-2.5" : "px-3.5 py-3",
              on ? "shadow-[0_0_0_1.5px_var(--b-ink)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.12)]",
            )}
          >
            <span className="relative flex items-center gap-3">
              <span className={cn("grid size-[18px] shrink-0 place-items-center rounded-full", on ? "bg-(--b-ink)" : "shadow-[inset_0_0_0_1.5px_rgba(0,0,0,0.25)]")}>
                {on && <span className="size-[7px] rounded-full bg-white" />}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className={cn("font-semibold", phone ? "text-[13px] leading-[17px]" : "text-[14px] leading-[18px]")}>{o.name}</span>
                <span className={cn("text-(--b-ink)/60", phone ? "text-[11.5px] leading-[15px]" : "text-[12px] leading-4")}>{o.line}</span>
              </span>
              <span className="flex shrink-0 flex-col items-end">
                <span className={cn("font-semibold", phone ? "text-[13.5px] leading-[17px]" : "text-[14.5px] leading-[18px]")}>{formatPrice(price)}</span>
                {Boolean(o.save) && <span className="text-[11px] leading-[14px] text-(--b-ink)/45 line-through">{formatPrice(product.price)}</span>}
              </span>
              {isTapping(view, o.name, "page") && <Pointer device={device} pressing />}
            </span>
            {plans.every && on && Boolean(o.save) && <EveryList demo={demo} view={view} device={device} />}
          </span>
        );
      })}
    </div>
  );
}

/**
 * The store's subscription app asking how often the way that saves ships (`plans.every`): its label, then a box with
 * the gap picked and a chevron. Open (`page.everyOpen`), the gaps drop under the box over what follows, the one picked
 * ticked and the one under the shopper's pointer (`page.hover`) shaded. A step taps the box by the gap it shows.
 */
function EveryList({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const phone = device === "phone";
  const every = demo.plans?.every;
  const gap = everyOf(demo, view);
  if (!every || !gap) return null;
  const open = view.page.everyOpen;
  return (
    <span className={cn("flex items-center gap-2.5 pl-[30px]", phone ? "mt-2" : "mt-2.5")}>
      <span className={cn("shrink-0 text-(--b-ink)/60", phone ? "text-[11.5px]" : "text-[12px]")}>{every.label}</span>
      <span className="relative min-w-0 flex-1">
        <span
          key={gap}
          className={cn(
            "flex items-center justify-between gap-2 rounded-[8px] bg-white px-2.5 font-semibold motion-safe:animate-[jd-fade_600ms_ease-out]",
            phone ? "h-8 text-[12.5px]" : "h-[34px] text-[13px]",
            open ? "shadow-[0_0_0_1.5px_var(--b-ink)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.18)]",
          )}
        >
          {gap}
          <Icon d={icons.chevron} className={cn("size-4 shrink-0 text-(--b-ink)/60 transition-transform duration-300", open && "rotate-180")} />
        </span>
        {isTapping(view, gap, "page") && <Pointer device={device} pressing />}
        {open && (
          <span className="absolute inset-x-0 top-full z-20 mt-1 flex flex-col overflow-hidden rounded-[8px] bg-white py-1 shadow-[0_0_0_1px_rgba(0,0,0,0.12),0_10px_24px_-8px_rgba(0,0,0,0.3)] motion-safe:animate-[jd-in_300ms_ease-out]">
            {every.options.map((g) => {
              const hovered = view.page.hover === g && g !== gap;
              return (
                <span
                  key={g}
                  className={cn(
                    "relative flex items-center justify-between px-2.5",
                    phone ? "h-8 text-[12.5px]" : "h-[34px] text-[13px]",
                    g === gap && "font-semibold",
                    hovered && "bg-(--b-soft)",
                  )}
                >
                  {g}
                  {g === gap && <Icon d={icons.tick} className="size-4 shrink-0 text-(--b-ink)" />}
                  {hovered && <Pointer device={device} />}
                </span>
              );
            })}
          </span>
        )}
      </span>
    </span>
  );
}

/**
 * What the shopper picks before the add-to-bag button: the sizes under their label, with the size guide beside it, or,
 * for a product sold by subscription, the ways to buy it.
 */
function Options({ demo, view, product, device }: { demo: PdpDemo; view: DemoView; product: Props["product"]; device: Device }) {
  const phone = device === "phone";
  const { plans } = demo;
  // A product sold in one size and with no plans, such as a serum, has nothing to pick, so no label and no size guide.
  if (!plans && !demo.sizes) return null;
  // The shades are the demo's own product's: on the page of another (a set of minis), none show.
  if (demo.sizes?.swatches && product.name !== findProduct(demo.product).product.name) return null;
  return (
    <>
      <p className={cn("flex items-center justify-between", phone ? "mt-4 mb-2 text-[12.5px]" : "mt-5 mb-2.5 text-[13px]")}>
        <span className="font-semibold">
          {plans?.label ?? demo.sizes?.label}
          {demo.sizes?.swatches && view.page.size && <span className="font-normal">: {view.page.size}</span>}
          <Stock demo={demo} view={view} />
        </span>
        {!plans && <span className="text-(--b-ink)/65 underline underline-offset-2">{demo.sizes?.guide ?? "Size guide"}</span>}
      </p>
      {plans ? <Plans demo={demo} view={view} product={product} device={device} /> : <Sizes demo={demo} view={view} device={device} />}
    </>
  );
}

/** A charm's name on a builder's tile: a letter charm's letter ("letter-M" gives "M"), else the store's name for it. */
const charmNames: Record<string, string> = { shaker: "Shaker Heart", star: "Star", heart: "Heart", flower: "Flower", clover: "Clover", crystal: "Crystal", wishbone: "Wishbone" };
const charmName = (kind: string) => (kind.startsWith("letter-") ? kind.slice("letter-".length) : (charmNames[kind] ?? kind));

/**
 * The store's builder for a piece made to order (`demo.builder`), in place of the sizes, in three numbered steps: the
 * bases as pills with their prices, the one the piece is built on ringed, and its finish beside the step's name; the
 * charms on it as tiles, each drawn with its name and price under it, then an empty tile while there's room for more;
 * and the engraving, where the base carries it, as two fields with the characters each line uses, the store's line
 * under them. A line a step changes (a name spelled right) rises into its field.
 */
function Builder({ demo, view, product, device }: { demo: PdpDemo; view: DemoView; product: Props["product"]; device: Device }) {
  const { builder } = demo;
  if (!builder) return null;
  const phone = device === "phone";
  const base = builder.bases.find((b) => b.art === product.art) ?? builder.bases[0];
  const charms = product.charms ?? [];
  const head = (n: number, title: string, aside?: string) => (
    <p className={cn("mt-3 mb-1.5 flex items-center gap-2 font-semibold", phone ? "text-[12.5px]" : "text-[13px]")}>
      <span className="grid size-[18px] place-items-center rounded-full bg-(--b-ink) text-[10.5px] text-white">{n}</span>
      {title}
      <span className="ml-auto font-normal text-(--b-ink)/60">{aside}</span>
    </p>
  );
  return (
    <>
      {head(1, "Base", product.variant?.split(" · ")[0])}
      <div className="flex gap-2">
        {builder.bases.map((b) => (
          <span
            key={b.name}
            className={cn(
              "flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-shadow duration-300",
              b === base ? "bg-white font-semibold shadow-[0_0_0_1.5px_var(--b-ink)]" : "text-(--b-ink)/75 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)]",
            )}
          >
            {b.name}
            <span className="font-normal text-(--b-ink)/60">{formatPrice(b.price)}</span>
          </span>
        ))}
      </div>
      {head(2, "Charms", `${charms.length} of ${builder.max}`)}
      <div className="flex gap-3">
        {charms.map((kind, i) => (
          <span key={`${kind}-${i}`} className="flex w-[72px] flex-col items-center">
            <span className="h-[50px] w-full rounded-[12px] bg-(--b-soft) p-1">
              <CharmArt kind={kind} product={product} className="size-full" />
            </span>
            <span className="mt-1 text-[11.5px] leading-[14px] whitespace-nowrap">
              <span className="font-semibold">{charmName(kind)}</span>{" "}
              <span className="text-(--b-ink)/60">{formatPrice(builder.prices[kind.startsWith("letter-") ? "letter" : kind])}</span>
            </span>
          </span>
        ))}
        {charms.length < builder.max && (
          <span className="flex w-[72px] flex-col items-center">
            <span className="grid h-[50px] w-full place-items-center rounded-[12px] border border-dashed border-(--b-ink)/30 text-[22px] font-light text-(--b-ink)/50">
              +
            </span>
            <span className="mt-1 text-[11.5px] leading-[14px] text-(--b-ink)/60">Add one</span>
          </span>
        )}
      </div>
      {head(3, "Engraving", base.where)}
      <div className="flex flex-col gap-1">
        {engravingOf(demo, view).map((line, i) => (
          <span
            key={`${i}-${line}`}
            className={cn(
              "flex h-[29px] items-center justify-between rounded-[9px] bg-white px-3 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.14)]",
              phone ? "text-[13px]" : "text-[13.5px]",
              line !== builder.engraving[i] && "motion-safe:animate-[jd-in_400ms_ease-out]",
            )}
          >
            <span className="font-medium">{line}</span>
            <span className="text-[11px] text-(--b-ink)/50 tabular-nums">
              {[...line].length}/{builder.limit}
            </span>
          </span>
        ))}
      </div>
      <p className={cn("mt-1 text-(--b-ink)/60", phone ? "text-[11px] leading-[15px]" : "text-[11.5px] leading-4")}>{builder.fine}</p>
    </>
  );
}

/** The Messages app's mark: a white speech bubble on green, for the button that opens a text to the store. */
export function MessagesGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="5.5" fill="#34C759" />
      <path d="M12 5.3c-4.2 0-7.6 2.8-7.6 6.2 0 2 1.1 3.8 3 4.9-.2 1-.7 2-1.5 2.7 1.5 0 2.9-.5 4-1.4.7.1 1.4.2 2.1.2 4.2 0 7.6-2.8 7.6-6.3S16.2 5.3 12 5.3Z" fill="#fff" />
    </svg>
  );
}

/** WhatsApp's mark: the speech bubble with a handset, for the button that opens a WhatsApp message to the store. */
export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path d="M12 3.1a8.9 8.9 0 0 0-7.7 13.4L3.1 20.9l4.5-1.2A8.9 8.9 0 1 0 12 3.1Z" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinejoin="round" />
      <path
        d="M9.2 7.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.1.7.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.5c.1-.2 0-.4 0-.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * The add-to-bag button: dark, the brand's accent once the size is set, or with the Messages mark while it offers a
 * waitlist by text (WhatsApp green, with its mark, when the messages come by WhatsApp). In a drop's line it waits,
 * grayed, until the shopper's turn, then offers to buy their size.
 */
function AddToBag({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { bag, size, queue: ahead } = view.page;
  const waitlist = bag === "waitlist" ? demo.waitlist : undefined;
  const waiting = Boolean(demo.queue) && ahead > 0;
  const buy = demo.queue && !waiting ? demo.queue.buy : undefined;
  const ready = bag === "ready" && !waiting;
  const whatsapp = Boolean(waitlist) && demo.app === "whatsapp";
  const words = buy ? (size ? `${buy} · ${sizeWords(demo, size)}` : buy) : ready && size ? `Add to bag · ${size}` : "Add to bag";
  return (
    <span
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-[12px] text-[15px] font-semibold transition-colors duration-300",
        device === "phone" ? "h-12" : "h-[50px]",
        whatsapp
          ? "bg-[#25d366] text-[#0b141a]"
          : waiting
            ? "bg-(--b-soft) text-(--b-ink)/50"
            : ready
              ? "bg-(--b-accent) text-white motion-safe:animate-[jd-ready_1.6s_ease-in-out_infinite]"
              : "bg-(--b-ink) text-white",
      )}
    >
      {waitlist && (whatsapp ? <WhatsAppGlyph className="size-[22px]" /> : <MessagesGlyph className="size-[22px]" />)}
      {waiting && <Icon d={icons.watch} className="size-[18px]" />}
      {waitlist ?? (waiting ? "Waiting for your turn" : words)}
      {isTapping(view, waitlist ?? buy ?? "Add to bag", "page") && <Pointer device={device} pressing />}
    </span>
  );
}

/**
 * Crossword's button under the add-to-bag button while it offers the waitlist (`demo.waitlistDoor`), centred: the
 * store's own button takes a sign-up for when the shade is back, and this one opens the chat on the closest shade in
 * stock. It fades in with the waitlist.
 */
function WaitlistDoor({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  if (!demo.waitlistDoor || view.page.bag !== "waitlist") return null;
  const phone = device === "phone";
  return (
    <span className={cn("flex justify-center motion-safe:animate-[jd-fade_500ms_ease_both]", phone ? "mt-2.5" : "mt-3")}>
      <AskButton label={demo.waitlistDoor} small={phone} view={view} device={device} />
    </span>
  );
}

/** The bag in the store's header, with its count (none while it's empty). In a demo that fills the bag, each new count pops in. */
function BagIcon({ demo, view }: { demo: PdpDemo; view: DemoView }) {
  const { items } = view.page;
  const fills = demo.steps.some((s) => s.page?.items !== undefined);
  return (
    <span className="relative">
      <Icon d={icons.bag} />
      {items > 0 && (
        <span
          key={items}
          className={cn(
            "absolute -top-1 -right-1.5 grid size-4 place-items-center rounded-full bg-(--b-accent) text-[9.5px] font-bold text-white",
            fills && "motion-safe:animate-[jd-pop_450ms_ease-out]",
          )}
        >
          {items}
        </span>
      )}
    </span>
  );
}

/** The closed sections a product page lists under the fold, under a styling section. */
function MoreDetails({ device }: { device: Device }) {
  const phone = device === "phone";
  return (
    <div className={cn("flex flex-col", phone ? "mt-6 px-4" : "mt-8 px-8")}>
      {["Product details", "Delivery and returns", "Reviews"].map((t) => (
        <p key={t} className={cn("flex items-center justify-between border-t border-black/[0.08] font-semibold", phone ? "h-12 text-[13.5px]" : "h-[52px] text-[14px]")}>
          {t}
          <span aria-hidden className="text-[18px] font-normal text-(--b-ink)/50">
            +
          </span>
        </p>
      ))}
    </div>
  );
}

/**
 * A line's details with each dot kept on the line before it, so a second line starts after a dot where it can, and a
 * number kept with the word after it ("1.00 ct total" breaks before "total", never after "1.00"). Not where the two
 * are the whole part ("60 gummies"): the page's no-widows wrapping would take them for one word alone, and pull the
 * words before the dot down to keep them company.
 */
const atDots = (d: string) =>
  d
    .split(" · ")
    .map((part) => (part.split(" ").length > 2 ? part.replace(/(\d) (?=\S)/g, "$1\u00a0") : part))
    .join("\u00a0· ");

/**
 * A line in the bag (and the checkout's order summary): the product's picture, maker, name and details, a tag such as
 * "Limited drop" under them, and its price, for as many as the shopper buys (`qty`): `price` where the line sells for
 * less (a subscription), with the full price struck through under it, or Free at nothing (a gift with purchase). New
 * lines rise into place. A rule closes it, unless the ways to buy follow it (`open`); then its price keeps one width,
 * so the details wrap the same at either price, and the line holds its height.
 */
export function BagLine(props: { product: Props["product"]; details: string[]; tag?: string; fresh?: boolean; price?: number; unit?: number; open?: boolean; qty?: number }) {
  const { product, details, tag, fresh, price, unit = product.price, open, qty = 1 } = props;
  // The full price for as many as they buy (`qty`), at the size's own price (`unit`) where it has one; `price`, when
  // less, shows in its place, with this struck under it.
  const full = unit * qty;
  const less = price !== undefined && price < full;
  return (
    <div className={cn("flex items-center gap-3.5 py-3", !open && "border-b border-black/[0.07]", fresh && "motion-safe:animate-[jd-in_400ms_ease-out]")}>
      <span className="grid h-[58px] w-[72px] shrink-0 place-items-center rounded-[11px] bg-(--b-soft) p-1.5">
        <ProductArt product={product} fit className="size-full" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        {product.label && <span className="text-[10px] leading-[14px] font-semibold tracking-[0.12em] text-(--b-ink)/50 uppercase">{product.label}</span>}
        {/* A long name ("Diamond Line Bracelet" beside $2,400) takes a second line rather than losing its end. */}
        <span className="line-clamp-2 text-[14px] leading-[18px] font-semibold">{product.name}</span>
        {/* A long variant ("Cordyceps and lion's mane · 60 gummies" on the phone) takes a second line, breaking after a dot. */}
        {details.map((d) => (
          <span key={d} className="line-clamp-2 text-[12px] leading-4 text-(--b-ink)/60">
            {atDots(d)}
          </span>
        ))}
        {tag && (
          <span className="mt-1 self-start rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_30%,white)] px-2 py-px text-[10.5px] leading-4 font-semibold">{tag}</span>
        )}
      </span>
      <span className={cn("flex flex-col items-end self-start pt-3.5", open && "min-w-12")}>
        <span className="text-[13.5px] font-semibold">{less && price === 0 ? "Free" : formatPrice(less ? price : full)}</span>
        {less && <span className="text-[11px] leading-[14px] text-(--b-ink)/45 line-through">{formatPrice(full)}</span>}
      </span>
    </div>
  );
}

/**
 * The bag, opened as a drawer: the store's free-shipping bar under its head (a demo with `freeShipping`), the page's
 * shoe in the chosen size (or a product sold by subscription, at the price of the way it's bought, with the ways under
 * it where the store's app shows them in the bag; or a product with a reward the shopper won, at its price after the
 * reward, with the reward's line; or a piece built in the store's builder, with its engraving and the store's tag),
 * then anything added, a set's saving on a line of its own once a set from the page's routine section is all in the
 * bag, the shopper's points once they use them, Crossword's note under them (a demo whose component sits `at: "cart"`),
 * and the subtotal and checkout button at its foot. On desktop it slides in from the right over the dimmed page; on the
 * phone it takes the whole screen under the status bar. Drawn only in a demo that opens it, over the product page, a
 * story in the journal or a page built from an ad.
 */
export function BagDrawer({ demo, view, brand, product, device }: Props & { device: Device }) {
  const { cart, added, items, size } = view.page;
  if (!demo.steps.some((s) => s.page?.cart === "open")) return null;
  const open = cart === "open";
  const phone = device === "phone";
  const extras = added.map((id) => findProduct(id).product);
  const plan = planOf(demo, view);
  const reward = rewardOf(demo);
  const qty = demo.qty ?? 1;
  const unit = sizePrice(demo, product, size);
  const price = (planPrice(unit, plan?.save) - reward.off) * qty;
  // A set from the page's section of sets, once all its products are in the bag: what it saves comes off the subtotal,
  // on a line named for the set or the store's offer, as do the shopper's points once they use them.
  const set = bagSet(demo, view, product);
  const points = pointsOff(demo, view);
  const total = bagTotal(demo, view, product);
  // "Select size (US)" gives "US 10". A shade (a size picked by its swatch) is in the product's own variant already
  // ("Shade 4 · 30 ml"), so only a quantity over one goes beside it.
  const sized = size && !demo.sizes?.swatches;
  const count = sized ? `${sizeWords(demo, size, "Size")} · Qty ${qty}` : qty > 1 ? `Qty ${qty}` : "";
  // Where the subscription app asks how often it ships, the bag names the gap under the variant, as the app does.
  // A piece built in the store's builder names its engraving under the variant, its lines split by a slash.
  const engraved = demo.builder ? `Engraved “${engravingOf(demo, view).join(" / ")}”` : "";
  const details = [product.variant ?? "", count, (demo.plans?.every && planWords(demo, view)) || "", reward.line ?? "", engraved];
  return (
    <>
      {!phone && <div className={cn("absolute inset-0 z-[24] bg-black/30 transition-opacity duration-500", open ? "opacity-100" : "pointer-events-none opacity-0")} />}
      <div
        className={cn(
          "absolute right-0 bottom-0 z-[25] flex flex-col bg-white transition-transform duration-500 ease-out",
          phone ? "top-[46px] left-0" : "top-0 w-[400px]",
          open ? "translate-x-0" : "translate-x-full",
          open && !phone && "shadow-[-20px_0_50px_-20px_rgba(0,0,0,0.35)]",
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-black/[0.07] px-5">
          <span className="text-[17px] font-semibold" style={{ fontFamily: brand.wordmark.font }}>
            Your bag <span className="font-normal text-(--b-ink)/50">({items})</span>
          </span>
          <Icon d={icons.close} className="size-[18px] text-(--b-ink)/70" />
        </div>
        {demo.freeShipping !== undefined && <ShippingBar line={demo.freeShipping} total={total} />}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-5">
          {/* A product with no size (a supplement) shows its variant, as the products added after it do. */}
          <BagLine
            product={product}
            price={price}
            unit={unit}
            qty={qty}
            details={details.filter(Boolean)}
            tag={demo.builder?.tag ?? demo.bagTags?.[product.id]}
            open={Boolean(demo.plans?.cart)}
          />
          {demo.plans?.cart && <CartPlans plans={demo.plans} picked={plan?.name} product={product} view={view} device={device} />}
          {extras.map((p) => (
            <BagLine key={p.id} product={p} details={[p.variant ?? "Qty 1"]} price={addedPrice(demo, p)} tag={demo.bagTags?.[p.id]} fresh />
          ))}
          {set && (
            <p className="flex items-center justify-between gap-3 border-b border-black/[0.07] py-3 motion-safe:animate-[jd-in_400ms_ease-out]">
              <span className="flex min-w-0 flex-col">
                <span className="flex min-w-0 items-center gap-2 text-[13px] leading-[18px] font-semibold">
                  <span className="rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_30%,white)] px-2 py-px text-[10.5px] leading-4">Set</span>
                  <span className="truncate">{set.name}</span>
                </span>
                {set.note && <span className="mt-1 text-[12px] leading-4 text-(--b-ink)/60">{set.note}</span>}
              </span>
              <span className="text-[13.5px] font-semibold">−{formatPrice(set.off)}</span>
            </p>
          )}
          {points > 0 && demo.points && <PointsLine count={demo.points.count} off={points} />}
          {demo.gift && <GiftRow gift={demo.gift} note={view.page.gift} />}
          <BagOffer demo={demo} view={view} device={device} />
        </div>
        <div className={cn("shrink-0 border-t border-black/[0.07] px-5 pt-3.5", phone ? "pb-7" : "pb-5")}>
          <p className="flex items-baseline justify-between">
            <span className="text-[14px] font-semibold">Subtotal</span>
            <span className="text-[16px] font-semibold">{formatPrice(total)}</span>
          </p>
          <p className="mt-0.5 text-[12px] text-(--b-ink)/55">{demo.note}</p>
          <PayNote demo={demo} view={view} device={device} />
          <span className="relative mt-3 flex h-12 items-center justify-center rounded-[12px] bg-(--b-ink) text-[15px] font-semibold text-white">
            Checkout
            {isTapping(view, "Checkout", "page") && <Pointer device={device} pressing />}
          </span>
          <CheckoutDoor demo={demo} view={view} device={device} />
          {demo.returnsLink && (
            <p className={cn("flex justify-center", demo.checkoutDoor ? "mt-1" : "mt-3")}>
              <span className="relative text-[12px] leading-4 font-medium text-(--b-ink)/70 underline decoration-(--b-ink)/30 underline-offset-2">
                {demo.returnsLink}
                {view.page.hover === demo.returnsLink && <Pointer device={device} />}
              </span>
            </p>
          )}
        </div>
      </div>
    </>
  );
}

/**
 * Crossword's line on paying in installments, above the bag's Checkout button (`demo.payNote`), in the look of
 * Storybook's Review Line, as Storybook has no piece for it: the mark, then what each payment comes to, with its link
 * dashed under. It rises once a step sets `page.payNote`; once the shopper taps the link (`open`), the link goes and
 * the line unfolds to each payment's day and amount in a ringed plate, with the terms under them.
 */
function PayNote({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const note = demo.payNote;
  if (!note) return null;
  const open = view.page.payNote === "open";
  return (
    <Reveal shown={view.page.payNote !== "hidden"} gap="mt-2.5">
      <div style={widgetFont} className="text-[#16171b]">
        <p className="flex gap-2 text-[13px] leading-[17.55px] text-(--b-ink)">
          <ThinkingMark className="mt-px size-3.5 shrink-0" />
          <span className="min-w-0">
            {note.line}
            {!open && (
              <>
                {" "}
                <span className="relative whitespace-nowrap underline decoration-[color-mix(in_srgb,var(--b-ink)_70%,transparent)] decoration-dashed decoration-1 underline-offset-[0.3em]">
                  {note.link}
                  {isTapping(view, note.link, "page") && <Pointer device={device} pressing />}
                </span>
              </>
            )}
          </span>
        </p>
        <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden">
            <div className="mt-2 flex flex-col gap-1.5 rounded-[3px] px-3 py-2.5 shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)]">
              <dl className="flex flex-col gap-1">
                {note.rows.map(([when, amount]) => (
                  <div key={when} className="flex items-baseline justify-between gap-3 text-[13px] leading-[18px]">
                    <dt>{when}</dt>
                    <dd className="font-medium tabular-nums">{amount}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-[12px] leading-4 text-[#6f7178]">{note.foot}</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * Crossword's button directly under the bag's Checkout button (`demo.checkoutDoor`), centred over the store's returns
 * link: it grows into place once the journey starts (`page.fit` past hidden), so the Checkout button and the subtotal
 * rise over it while the link under it, and the pointer resting there, stay put. Its padding leaves room for the
 * button's glow, which the growing row would otherwise clip. Where a later step hides it again, the button stays in
 * the row as the row folds away, so it fades out with it.
 */
function CheckoutDoor({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  if (!demo.checkoutDoor) return null;
  const shown = view.page.fit !== "hidden";
  const seen = demo.steps.slice(0, view.step + 1).some((s) => s.page?.fit !== undefined && s.page.fit !== "hidden");
  return (
    <Reveal shown={shown} gap="mt-0.5">
      <span className="flex justify-center px-4 py-2.5">
        {(shown || seen) && <AskButton label={demo.checkoutDoor} small={device === "phone"} view={view} device={device} />}
      </span>
    </Reveal>
  );
}

/**
 * The store's own free-shipping bar under the bag's head, not Crossword's: how far the subtotal is from the line, over
 * a bar filled as far as the bag has come, in the brand's colour; once the bag is there, that it ships free, with a
 * tick and the bar full. Crossword reads the same subtotal and line, so its words and the bar's agree.
 */
function ShippingBar({ line, total }: { line: number; total: number }) {
  const left = shippingLeft(line, total);
  return (
    <div className="shrink-0 border-b border-black/[0.07] px-5 pt-3 pb-3.5">
      <p key={left > 0 ? "short" : "free"} className="flex items-center gap-1.5 text-[12.5px] leading-4 font-semibold motion-safe:animate-[jd-in_400ms_ease-out]">
        <Icon d={left > 0 ? icons.truck : icons.tick} className="size-4 shrink-0 text-(--b-accent)" />
        {shippingWords(left)}
      </p>
      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-(--b-soft)">
        <span
          className="block h-full rounded-full bg-(--b-accent) transition-[width] duration-700 ease-out motion-reduce:transition-none"
          style={{ width: `${Math.min(100, (total / line) * 100)}%` }}
        />
      </span>
    </div>
  );
}

/**
 * The store's own gift option in the bag (`demo.gift`), not Crossword's, in the look of the checkout's package
 * protection: a gift box on a tile, the label and the line on what it does, and a switch. Once a step writes the
 * shopper's note (`page.gift`), the switch turns on and the note shows under the label, in quotes.
 */
function GiftRow({ gift, note }: { gift: NonNullable<PdpDemo["gift"]>; note: string }) {
  const on = note !== "";
  return (
    <div
      className={cn(
        "mt-3 flex shrink-0 items-start gap-3 rounded-[12px] px-3.5 py-2.5 shadow-[0_0_0_1px_rgba(0,0,0,0.1)] transition-colors duration-300",
        on ? "bg-[color-mix(in_srgb,var(--b-soft)_55%,white)]" : "bg-white",
      )}
    >
      <span className="grid size-[30px] shrink-0 place-items-center rounded-[9px] bg-(--b-soft) text-(--b-ink)">
        <Icon d={icons.gift} className="size-[17px]" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[13.5px] leading-[17px] font-semibold">{gift.label}</span>
        {on && <span className="mt-0.5 text-[12.5px] leading-4 text-(--b-ink) italic motion-safe:animate-[jd-in_400ms_ease-out]">“{note}”</span>}
        <span className="mt-0.5 text-[11.5px] leading-[15px] text-(--b-ink)/55">{on ? gift.on : gift.off}</span>
      </span>
      <span className={cn("relative mt-1.5 h-5 w-9 shrink-0 rounded-full transition-colors duration-300", on ? "bg-(--b-ink)" : "bg-black/15")}>
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.25)] transition-transform duration-300",
            on && "translate-x-4",
          )}
        />
      </span>
    </div>
  );
}

/**
 * The shopper's points from the store's rewards program, once they use them: a line of their own in the bag and the
 * order summary, as a set's saving is, with the dollars they take off.
 */
export function PointsLine({ count, off }: { count: number; off: number }) {
  return (
    <p className="flex items-center justify-between gap-3 border-b border-black/[0.07] py-3 motion-safe:animate-[jd-in_400ms_ease-out]">
      <span className="flex min-w-0 items-center gap-2 text-[13px] leading-[18px] font-semibold">
        <span className="rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_30%,white)] px-2 py-px text-[10.5px] leading-4">Rewards</span>
        <span className="truncate">{count} points</span>
      </span>
      <span className="text-[13.5px] font-semibold">−{formatPrice(off)}</span>
    </p>
  );
}

/**
 * The ways to buy a product sold by subscription, in the bag (`demo.plans` with `cart`), as the store's subscription
 * app draws them under the product: a row each, with a round button (filled in the brand's colour for the way picked,
 * its row ringed), the way's name and its price, then the app's own line on its terms beside a shield. The shopper
 * switches by tapping a way's name, and the line's price above follows.
 */
function CartPlans(props: { plans: NonNullable<PdpDemo["plans"]>; picked?: string; product: Props["product"]; view: DemoView; device: Device }) {
  const { plans, picked, product, view, device } = props;
  return (
    <div className="flex flex-col gap-1.5 border-b border-black/[0.07] pb-3">
      {plans.options.map((o) => {
        const on = o.name === picked;
        return (
          <span
            key={o.name}
            className={cn(
              "relative flex h-10 items-center gap-2.5 rounded-[10px] px-3 transition-shadow duration-300",
              on ? "shadow-[0_0_0_1.5px_var(--b-ink)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.12)]",
            )}
          >
            <span
              className={cn(
                "grid size-4 shrink-0 place-items-center rounded-full transition-[background-color,box-shadow] duration-300",
                on ? "bg-(--b-ink)" : "shadow-[inset_0_0_0_1.5px_rgba(0,0,0,0.25)]",
              )}
            >
              <span className={cn("size-1.5 rounded-full bg-white transition-opacity duration-300", on ? "opacity-100" : "opacity-0")} />
            </span>
            <span className="min-w-0 flex-1 truncate text-[12.5px] leading-4 font-semibold">{o.name}</span>
            <span className="text-[12.5px] leading-4 font-semibold">{formatPrice(planPrice(product.price, o.save))}</span>
            {isTapping(view, o.name, "page") && <Pointer device={device} pressing />}
          </span>
        );
      })}
      <span className="mt-1 flex items-center gap-1.5 text-[11.5px] leading-4 font-medium text-(--b-ink)/70">
        <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 text-(--b-ink)/70" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          {badgeIcons.shield.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        {plans.cart}
      </span>
    </div>
  );
}

/** The tags beside the price; the shopper can tap one (a final-sale label, say). */
function Badges({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {demo.badges.map((b, i) => (
        <span
          key={b}
          className={cn(
            "relative rounded-full px-2.5 py-[3px] text-[11.5px] leading-4 font-semibold",
            i === 0 ? "bg-[color-mix(in_srgb,var(--b-accent2)_30%,white)] text-(--b-ink)" : "text-(--b-ink)/75 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)]",
          )}
        >
          {b}
          {isTapping(view, b, "page") && <Pointer device={device} pressing />}
        </span>
      ))}
    </div>
  );
}

/** The star a store's reviews app draws, on a 20 box. */
const starPath = "M10 1.6l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.5l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7Z";

/**
 * The store's stars under the product's name (`demo.reviews`), as its reviews app prints them: five stars in the
 * brand's accent, filled to the rating, then the rating and how many reviews. Under them, Crossword's Review Line,
 * with what buyers say: the step's words (`page.review`) once it has read the reviews again.
 */
function Rating({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { reviews } = demo;
  if (!reviews) return null;
  const line = view.page.review || reviews.line;
  return (
    <div className={cn("flex flex-col gap-1.5", device === "phone" ? "mt-2" : "mt-2.5")}>
      <p className={cn("flex items-center gap-2", device === "phone" ? "text-[12px] leading-4" : "text-[12.5px] leading-4")}>
        <span role="img" aria-label={`${reviews.rating} out of 5 stars`} className="flex gap-px text-(--b-accent)">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="relative size-[13px]">
              <svg aria-hidden viewBox="0 0 20 20" className="absolute inset-0 size-full opacity-25" fill="currentColor">
                <path d={starPath} />
              </svg>
              {/* The part of this star the rating fills, from its left. */}
              <svg
                aria-hidden
                viewBox="0 0 20 20"
                className="absolute inset-0 size-full"
                fill="currentColor"
                style={{ clipPath: `inset(0 ${Math.round((1 - Math.min(1, Math.max(0, reviews.rating - i))) * 100)}% 0 0)` }}
              >
                <path d={starPath} />
              </svg>
            </span>
          ))}
        </span>
        <span className="font-semibold">{reviews.rating}</span>
        <span aria-hidden className="h-3 w-px bg-(--b-ink)/25" />
        <span className="text-(--b-ink)/75 underline underline-offset-2">{reviews.count.toLocaleString("en-US")} reviews</span>
      </p>
      <ReviewLine key={line} line={line} />
    </div>
  );
}

/**
 * The store's own line (`demo.storeLine`), where its `at` puts it: under the name, where the stock comes from, or under
 * the add-to-bag button, a nearby store that has the pair, or the store's warranty with its link to the terms at the
 * end. Plain words beside an icon, as a store prints them: it neither opens nor speaks, since Crossword speaks in its
 * message over the chat button.
 */
function StoreLine({ demo, at, device }: { demo: PdpDemo; at: "name" | "bag"; device: Device }) {
  const line = demo.storeLine;
  if (!line || line.at !== at) return null;
  return (
    <p className={cn("flex items-center gap-1.5 font-medium text-(--b-ink)/80", device === "phone" ? "text-[12px] leading-4" : "text-[12.5px] leading-[17px]", at === "bag" ? "mt-3" : "mt-2")}>
      <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 text-(--b-ink)/70" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        {badgeIcons[line.icon].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      {line.link ? (
        <span>
          {line.text}
          {" · "}
          <span className="underline underline-offset-2">{line.link}</span>
        </span>
      ) : (
        line.text
      )}
    </p>
  );
}

/**
 * The banner a visitor from a video sees across the top of the product page (`demo.video`): a frame of the video, then
 * the channel and the product it shows, by maker, name and colour or shade. A creator's video names the creator and
 * the look instead of a channel, and a creator's stack the creator and, on desktop, the video's title. On desktop it
 * takes the promo line's place; on the phone it sits under the store's header, the maker left out, and for a creator's
 * look the look alone, since the product is named just under it.
 */
function VideoBanner({ demo, device }: { demo: PdpDemo; device: Device }) {
  if (!demo.video) return null;
  const { product } = findProduct(demo.product);
  const { channel, look, stack } = demo.video;
  const phone = device === "phone";
  // A shade without the size after it: "Shade 1 · 30 ml" gives "Shade 1".
  const shade = product.variant?.split(" · ")[0];
  return (
    <p className={cn("flex shrink-0 items-center justify-center bg-(--b-ink) text-white", phone ? "h-9 gap-2 px-4 text-[11.5px]" : "h-9 gap-2.5 text-[12.5px]")}>
      <VideoStill product={product} small className={cn("shrink-0 rounded-[4px] shadow-[0_0_0_1px_rgba(255,255,255,0.18)]", phone ? "h-[22px] w-[36px]" : "h-6 w-10")} />
      {stack ? (
        <span className="truncate">
          <span className="text-white/70">As stacked by</span> <span className="font-semibold">{channel}</span>
          {!phone && look && <span className="text-white/70"> in “{look}”</span>}
        </span>
      ) : look && phone ? (
        <span className="truncate">
          <span className="text-white/70">As seen in</span>{" "}
          <span className="font-semibold">
            {channel}’s {look}
          </span>
        </span>
      ) : (
        <span className="truncate">
          <span className="text-white/70">{look ? `As seen in ${channel}’s ${look}:` : `As seen on ${channel}:`}</span>{" "}
          <span className="font-semibold">
            {!phone && product.label && `${product.label} `}
            {product.name} ‘{shade}’
          </span>
        </span>
      )}
    </p>
  );
}

/** A shield with a tick, for the badge that says each place in a drop's line is a person's. */
function ShieldTick({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 1.8 13 3.6v4c0 3-2.1 5.3-5 6.6-2.9-1.3-5-3.6-5-6.6v-4Z" />
      <path d="m5.8 8 1.6 1.6 2.9-3.1" />
    </svg>
  );
}

/**
 * The banner across the top of a limited drop's page while the shopper waits in its line (`demo.queue`): how many
 * people are ahead of them, about how long that takes, and the badge that says the line is fair (on the phone, its
 * first part), with a bar along its foot that fills as the line moves. At their turn it takes the brand's accent and
 * counts down the hold on their size, the bar emptying with it. On desktop it takes the promo line's place; on the
 * phone it sits under the store's header. The checkout shows it too, until the order is placed.
 */
export function QueueBanner({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { queue } = demo;
  if (!queue) return null;
  const { queue: ahead, held, size } = view.page;
  const phone = device === "phone";
  const turn = ahead === 0;
  // The line's length when the shopper joined it: the most people ahead of them at any step.
  const start = Math.max(...demo.steps.map((s) => s.page?.queue ?? 0));
  const [min = 0, sec = 0] = held.split(":").map(Number);
  const fill = turn ? (min * 60 + sec) / (queue.hold * 60) : 0.05 + 0.95 * (1 - ahead / start);
  const minutes = Math.ceil(ahead / queue.perMinute);
  const pair = size ? sizeWords(demo, size) : "your pair";
  return (
    <p
      className={cn(
        "relative flex h-9 shrink-0 items-center gap-2 overflow-hidden text-white transition-colors duration-500",
        phone ? "px-4 text-[11.5px]" : "justify-center px-8 text-[12.5px]",
        turn ? "bg-(--b-accent)" : "bg-(--b-ink)",
      )}
    >
      {turn ? (
        <>
          <Icon d={icons.watch} className="size-4 shrink-0" />
          <span className="truncate">
            <span className="font-semibold">{phone ? "Your turn:" : "It’s your turn:"}</span> {phone ? `${pair} held for` : `${pair} is held for`}{" "}
            <span className="font-semibold tabular-nums">{held}</span>
          </span>
        </>
      ) : (
        <>
          <span className="size-2 shrink-0 rounded-full bg-(--b-accent2) motion-safe:animate-[jd-live_1.6s_ease-out_infinite]" />
          <span className="truncate">
            <span key={ahead} className="inline-block font-semibold tabular-nums motion-safe:animate-[jd-in_400ms_ease-out]">
              {ahead.toLocaleString("en-US")}
            </span>{" "}
            ahead of you
            <span className="text-[rgb(255_255_255/0.65)]"> · {minutes > 1 ? `about ${minutes} min` : "under a minute"}</span>
          </span>
        </>
      )}
      <span className={cn("flex shrink-0 items-center gap-1 font-medium", phone ? "ml-auto" : "absolute right-8")}>
        <ShieldTick className="size-3.5" />
        {phone ? queue.badge.split(" · ")[0] : queue.badge}
      </span>
      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[rgb(255_255_255/0.16)]">
        <span
          className={cn("block h-full transition-[width] duration-700 ease-out", turn ? "bg-[rgb(255_255_255/0.75)]" : "bg-(--b-accent2)")}
          style={{ width: `${Math.round(fill * 1000) / 10}%` }}
        />
      </span>
    </p>
  );
}

/** A switch on the store's dark banner: a pill and a knob, which slides right as the pill takes the second accent. */
function Switch({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={cn("relative h-4 w-7 shrink-0 rounded-full transition-colors duration-500", on ? "bg-(--b-accent2)" : "bg-[rgb(255_255_255/0.28)]")}>
      <span className={cn("absolute top-0.5 left-0.5 size-3 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.3)] transition-transform duration-500", on && "translate-x-3")} />
    </span>
  );
}

/**
 * The banner across the top of a limited edition's page (`demo.edition`): a live dot, the edition's name and how many
 * of all made are left, which drops as they sell (`page.left`), and on desktop how soon orders ship. At its right, the
 * switch for restock alerts (on the phone, a bell for its words), on once the shopper has asked (`page.alerts`); a run
 * that won't be made again has none. A bar along its foot empties with the stock. On desktop it takes the promo line's
 * place; on the phone it sits under the store's header.
 */
function EditionBanner({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { edition } = demo;
  if (!edition) return null;
  const phone = device === "phone";
  const left = view.page.left < 0 ? edition.left : view.page.left;
  return (
    <p className={cn("relative flex h-9 shrink-0 items-center gap-2 overflow-hidden bg-(--b-ink) text-white", phone ? "px-4 text-[11.5px]" : "justify-center px-8 text-[12.5px]")}>
      <span className="size-2 shrink-0 rounded-full bg-(--b-accent2) motion-safe:animate-[jd-live_1.6s_ease-out_infinite]" />
      <span className="truncate">
        <span className="font-semibold">{edition.name}:</span>{" "}
        <span key={left} className="inline-block font-semibold tabular-nums motion-safe:animate-[jd-in_400ms_ease-out]">
          {left.toLocaleString("en-US")}
        </span>{" "}
        of {edition.made.toLocaleString("en-US")} left
        {!phone && <span className="text-[rgb(255_255_255/0.65)]"> · {edition.ships}</span>}
      </span>
      {edition.alerts && (
        <span className={cn("flex shrink-0 items-center gap-2 font-medium", phone ? "ml-auto" : "absolute right-8")}>
          {phone ? <Icon d={icons.bell} className="size-4" /> : edition.alerts}
          <Switch on={view.page.alerts} />
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[rgb(255_255_255/0.16)]">
        <span className="block h-full bg-(--b-accent2) transition-[width] duration-700 ease-out" style={{ width: `${Math.round((left / edition.made) * 1000) / 10}%` }} />
      </span>
    </p>
  );
}

/**
 * The store's header on desktop: the promo line (or the banner for a visitor from a video, for a shopper in a drop's
 * line, or for a limited edition), then the logo, the menu (`active` marked) and the icons.
 */
export function DesktopHeader({ demo, view, brand, active }: { demo: PdpDemo; view: DemoView; brand: Brand; active?: string }) {
  return (
    <>
      {demo.video ? (
        <VideoBanner demo={demo} device="desktop" />
      ) : demo.queue ? (
        <QueueBanner demo={demo} view={view} device="desktop" />
      ) : demo.edition ? (
        <EditionBanner demo={demo} view={view} device="desktop" />
      ) : (
        brand.promo && <p className="grid h-[26px] shrink-0 place-items-center bg-(--b-ink) text-[11.5px] tracking-[0.02em] text-white/90">{brand.promo}</p>
      )}
      <nav className="flex h-14 shrink-0 items-center justify-between border-b border-black/[0.06] bg-white px-8">
        <BrandLockup brand={brand} size={19} />
        <span className="flex gap-7 text-[13.5px] font-medium text-(--b-ink)/75">
          {brand.nav.map((n) => (
            <span key={n} className={cn(n === active && "font-semibold text-(--b-ink)")}>
              {n}
            </span>
          ))}
        </span>
        <span className="flex items-center gap-4 text-(--b-ink)">
          <Icon d={icons.search} />
          <Icon d={icons.heart} />
          <BagIcon demo={demo} view={view} />
        </span>
      </nav>
    </>
  );
}

/** The store's header on the phone: the status bar, then the menu button, the logo and the bag. */
export function PhoneHeader({ demo, view, brand }: { demo: PdpDemo; view: DemoView; brand: Brand }) {
  return (
    <div className="relative z-10 bg-white">
      <StatusBar time={view.clock} />
      <nav className="flex h-12 items-center justify-between border-b border-black/[0.06] px-4">
        <Icon d={icons.menu} />
        <BrandLockup brand={brand} size={16} />
        <BagIcon demo={demo} view={view} />
      </nav>
    </div>
  );
}

/**
 * The main picture for each photo in the gallery: the first as drawn, the other side, a close-up of the upper. A pack
 * with words or a logo on it can't be turned around, so its second photo comes in a little closer instead.
 */
const photoArt = ["", "-scale-x-100", "origin-[45%_38%] scale-[1.5]", ""];
const packArt = ["", "origin-[50%_30%] scale-[1.2]", "origin-[45%_38%] scale-[1.5]", ""];

function PdpDesktop({ demo, view, brand, product }: Props) {
  // A styling section below the fold: the page scrolls down to it once it shows, under a header that stays put. A
  // supplement's label is below the fold too, and the page opens scrolled down to it. Once Crossword sets the photo
  // filter under the delivery line, the page scrolls down far enough to show it whole, the price and shades above it
  // (the Review Line just under the header). An AI Summary that unfolds under the button takes the page down with it,
  // far enough to show it whole, the finish and the button above it.
  const below = inlineSpot(demo) === "below";
  const label = inlineSpot(demo) === "label";
  const twins = Boolean(demo.twins && view.page.twins);
  const unfolds = inlineSpot(demo) === "bag" && Boolean(demo.inline.unfold);
  const { photo } = view.page;
  const shoe = product.art.startsWith("sneaker");
  const pack = isPack(product);
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)">
      <DesktopHeader demo={demo} view={view} brand={brand} />

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div
          className={cn(
            (below || demo.twins || unfolds) && "transition-transform duration-700 ease-in-out",
            ((below && view.page.fit !== "hidden") || label) && "-translate-y-[500px]",
            twins && "-translate-y-[138px]",
            unfolds && view.page.fit === "done" && "-translate-y-[144px]",
          )}
        >
          <div className="flex gap-9 px-8 pt-6">
            <div className="flex w-[452px] shrink-0 flex-col gap-3">
              <div className="relative h-[392px] overflow-hidden rounded-[18px] bg-(--b-soft)">
                {demo.video && photo === 3 ? (
                  <VideoStill product={product} channel={demo.video.channel} at={demo.video.length} className="size-full" />
                ) : (
                  <ProductArt product={product} className={cn("absolute top-[64px] left-1/2 w-[420px] -translate-x-1/2 transition-[scale] duration-700 ease-in-out", (pack ? packArt : photoArt)[photo])} />
                )}
                <span className="absolute top-4 left-4 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-(--b-ink)">{demo.badges[0]}</span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "relative h-16 overflow-hidden rounded-[12px] transition-shadow duration-300",
                      i === 3 ? "bg-(--b-accent)" : "bg-(--b-soft)",
                      i === photo && "shadow-[0_0_0_2px_var(--b-ink)]",
                    )}
                  >
                    {demo.video && i === 3 ? (
                      <VideoStill product={product} at={demo.video.length} className="size-full" />
                    ) : (
                      <ProductArt
                        product={product}
                        className={cn(
                          "absolute left-1/2 -translate-x-1/2",
                          i === 1 && !pack && "-scale-x-100",
                          // The close-up: a shoe's upper, or the label of a pack or a bottle. A pack's second
                          // picture sits between the two.
                          i === 2
                            ? shoe
                              ? "top-[-20px] w-[200px] translate-x-[-30%]"
                              : "top-[-36px] w-[200px]"
                            : i === 1 && pack
                              ? "top-[-14px] w-[136px]"
                              : "top-0 w-[108px]",
                        )}
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex w-[448px] flex-col">
              {product.label && <p className="text-[11.5px] font-semibold tracking-[0.14em] text-(--b-ink)/55 uppercase">{product.label}</p>}
              <p className="mt-1 text-[30px] leading-[34px] font-semibold tracking-[-0.01em]" style={{ fontFamily: brand.wordmark.font }}>
                {product.name}
              </p>
              {/* A builder names the piece's parts itself. */}
              {product.variant && !demo.builder && <p className="mt-0.5 text-[14px] text-(--b-ink)/60">{product.variant}</p>}
              <Rating demo={demo} view={view} device="desktop" />
              <StoreLine demo={demo} at="name" device="desktop" />
              <InlineFit demo={demo} view={view} device="desktop" at="name" />
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="flex items-baseline gap-2">
                  <span className="text-[22px] font-semibold">{formatPrice(sizePrice(demo, product, view.page.size))}</span>
                </p>
                <Badges demo={demo} view={view} device="desktop" />
              </div>
              <InlineFit demo={demo} view={view} device="desktop" at="sizes" />
              <Options demo={demo} view={view} product={product} device="desktop" />
              <Builder demo={demo} view={view} product={product} device="desktop" />
              <div className="mt-3.5">
                <AddToBag demo={demo} view={view} device="desktop" />
              </div>
              <WaitlistDoor demo={demo} view={view} device="desktop" />
              <StoreLine demo={demo} at="bag" device="desktop" />
              <InlineFit demo={demo} view={view} device="desktop" at="bag" />
              <p className="mt-2.5 flex items-center gap-2 text-[12.5px] text-(--b-ink)/60">
                <Icon d={icons.truck} className="size-4" />
                {demo.note}
              </p>
              <LookTwins demo={demo} view={view} device="desktop" />
            </div>
          </div>
          {below && (
            <>
              <LookSection demo={demo} view={view} brand={brand} device="desktop" />
              <MoreDetails device="desktop" />
            </>
          )}
          {label && <LabelSection demo={demo} view={view} brand={brand} device="desktop" />}
        </div>
      </div>

      <BagDrawer demo={demo} view={view} brand={brand} product={product} device="desktop" />
      <ChatPanel demo={demo} view={view} brand={brand} device="desktop" />
    </div>
  );
}

// How far the phone's page scrolls: once the on-page component opens, so the sizes, the component and the button are in
// view. A closed badge needs less: none above the sizes, and just enough under the button to show it with the shoe.
// A styling section below the fold takes the page down to it ("below"), and less far on a page whose sizes are shades
// ("belowSwatches", a row of swatches being shorter than a size grid) or that has no sizes above it ("belowNoSizes"),
// so its heading opens at the same height.
// How far the phone's page has scrolled. A journey that starts at the chat's orb scrolls just enough for the button and
// the delivery line to clear the orb and, with starters, the roller over it: a size grid ("launcher", "roller") or a
// supplement's two plans, which stand taller ("plans").
// A supplement's label opens in view ("label"), and the page goes on down to the note under it once it opens ("note"),
// or opens a little further down, to the Ask Block under it ("ask"). A cosmetic's ingredient list, on a page with no
// plans above it, opens in view under its heading ("inci"), and once the decoder opens under the list, the page goes on
// down to it and the Ask Block under it ("decoder"). What a piece of jewelry is made of, on a page with nothing to pick
// above it, opens in view under its heading, the Ask Block under the list ("materials").
// The store's own line under the name or the button takes the delivery line lower, so a journey that starts at the orb
// scrolls a little further for it ("line"). A proactive message that rises once the shopper picks a size would sit on
// the sizes and the button, so the page scrolls them clear of it, as far as an open note takes it ("open"). Once
// Crossword sets the photo filter under the delivery line, the page goes down to it, the shades above it ("twins").
// Crossword's button under a waitlist takes the delivery line lower, so the page goes down far enough to keep it clear
// of the screen's foot ("door"). Where the store's subscription app asks how often it ships, its list makes the plans
// taller still, so the page starts low enough for the delivery line to clear the orb ("every"), and goes on down as the
// list opens, so its gaps stand clear of a proactive message rising over the orb ("everyOpen"). An AI Summary that
// unfolds under the button takes the page down far enough for its foot to clear the orb, the button just under the
// banner and the swatches gone up behind it ("unfold"). A store's builder, taller than any size grid, opens with the
// name just under the header, so the builder, the button and the delivery line all clear the roller ("builder").
const phoneScroll = {
  none: "translate-y-0",
  launcher: "-translate-y-[64px]",
  line: "-translate-y-[92px]",
  roller: "-translate-y-[112px]",
  plans: "-translate-y-[168px]",
  badge: "-translate-y-[64px]",
  open: "-translate-y-[232px]",
  below: "-translate-y-[626px]",
  belowSwatches: "-translate-y-[606.25px]",
  belowNoSizes: "-translate-y-[527.5px]",
  label: "-translate-y-[704px]",
  ask: "-translate-y-[714px]",
  note: "-translate-y-[786px]",
  inci: "-translate-y-[542.25px]",
  decoder: "-translate-y-[755.25px]",
  materials: "-translate-y-[531px]",
  twins: "-translate-y-[450px]",
  door: "-translate-y-[68px]",
  every: "-translate-y-[150px]",
  everyOpen: "-translate-y-[290px]",
  unfold: "-translate-y-[484px]",
  builder: "-translate-y-[296px]",
};

function PdpPhone({ demo, view, brand, product }: Props) {
  const { fit, photo, size } = view.page;
  const spot = inlineSpot(demo);
  const door = demo.waitlistDoor && view.page.bag === "waitlist";
  // A note under the name shows with the pictures above it, until a size is set.
  const scroll = demo.builder
    ? "builder"
    : demo.twins && view.page.twins
      ? "twins"
      : spot === "label"
        ? demo.decoder
          ? fit === "hidden"
            ? "inci"
            : "decoder"
          : demo.label && "materials" in demo.label
            ? "materials"
            : fit === "hidden"
              ? demo.askBlock
                ? "ask"
                : "label"
              : "note"
        : fit === "hidden"
          ? demo.starters
            ? demo.plans
              ? "plans"
              : "roller"
            : demo.plans?.every
              ? view.page.everyOpen
                ? "everyOpen"
                : "every"
              : demo.nudge
                ? size && nudgeStands(demo, view)
                  ? "open"
                  : demo.storeLine
                    ? "line"
                    : "launcher"
                : "none"
          : spot === "below"
            ? demo.sizes
              ? demo.sizes.swatches
                ? "belowSwatches"
                : "below"
              : "belowNoSizes"
            : spot === "bag" && demo.inline.unfold && fit === "done"
              ? "unfold"
              : spot === "name" && !demo.inline.badge
                ? size
                  ? "open"
                  : "none"
                : fit !== "badge"
                  ? "open"
                  : spot === "bag"
                    ? "badge"
                    : "none";
  return (
    <div className="relative h-[740px] w-[360px] bg-white font-dm-sans text-(--b-ink)">
      <PhoneHeader demo={demo} view={view} brand={brand} />
      <VideoBanner demo={demo} device="phone" />
      <QueueBanner demo={demo} view={view} device="phone" />
      <EditionBanner demo={demo} view={view} device="phone" />

      <div className={cn("absolute inset-x-0 bottom-0 overflow-hidden bg-(--b-paper)", demo.video || demo.queue || demo.edition ? "top-[130px]" : "top-[94px]")}>
        <div className={cn("transition-transform duration-700 ease-in-out", phoneScroll[door ? "door" : scroll])}>
          {brand.promo && !demo.video && !demo.queue && !demo.edition && (
            <p className="grid h-7 place-items-center bg-(--b-ink) px-3 text-center text-[10.5px] text-white/90">{brand.promo}</p>
          )}
          <div className="relative h-[268px] overflow-hidden bg-(--b-soft)">
            {demo.video && photo === 3 ? (
              <VideoStill product={product} channel={demo.video.channel} at={demo.video.length} className="size-full" />
            ) : (
              <ProductArt product={product} className={cn("absolute top-[52px] left-1/2 w-[330px] -translate-x-1/2 transition-[scale] duration-700 ease-in-out", (isPack(product) ? packArt : photoArt)[photo])} />
            )}
            <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold">{demo.badges[0]}</span>
            <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={cn("size-1.5 rounded-full transition-colors duration-300", i === photo ? "bg-(--b-ink)" : "bg-(--b-ink)/25")} />
              ))}
            </span>
          </div>
          <div className="flex flex-col px-4 pt-4 pb-6">
            {product.label && <p className="text-[10.5px] font-semibold tracking-[0.14em] text-(--b-ink)/55 uppercase">{product.label}</p>}
            <p className="mt-0.5 text-[24px] leading-[28px] font-semibold" style={{ fontFamily: brand.wordmark.font }}>
              {product.name}
            </p>
            {product.variant && !demo.builder && <p className="text-[13px] text-(--b-ink)/60">{product.variant}</p>}
            <Rating demo={demo} view={view} device="phone" />
            <StoreLine demo={demo} at="name" device="phone" />
            <InlineFit demo={demo} view={view} device="phone" at="name" />
            <p className="mt-2 flex items-baseline gap-2">
              <span className="text-[19px] font-semibold">{formatPrice(sizePrice(demo, product, view.page.size))}</span>
            </p>
            <div className="mt-2">
              <Badges demo={demo} view={view} device="phone" />
            </div>
            <InlineFit demo={demo} view={view} device="phone" at="sizes" />
            <Options demo={demo} view={view} product={product} device="phone" />
            <Builder demo={demo} view={view} product={product} device="phone" />
            <div className="mt-3">
              <AddToBag demo={demo} view={view} device="phone" />
            </div>
            <WaitlistDoor demo={demo} view={view} device="phone" />
            <StoreLine demo={demo} at="bag" device="phone" />
            <InlineFit demo={demo} view={view} device="phone" at="bag" />
            <p className="mt-2.5 flex items-center gap-2 text-[11.5px] text-(--b-ink)/60">
              <Icon d={icons.truck} className="size-4" />
              {demo.note}
            </p>
            <LookTwins demo={demo} view={view} device="phone" />
          </div>
          {spot === "below" && (
            <>
              <LookSection demo={demo} view={view} brand={brand} device="phone" />
              <MoreDetails device="phone" />
            </>
          )}
          {spot === "label" && <LabelSection demo={demo} view={view} brand={brand} device="phone" />}
        </div>
      </div>

      <BagDrawer demo={demo} view={view} brand={brand} product={product} device="phone" />
      <ChatPanel demo={demo} view={view} brand={brand} device="phone" />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}
