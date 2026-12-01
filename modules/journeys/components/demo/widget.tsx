import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, DemoCard, InlineSpot, PdpDemo } from "../../lib/types";
import { BrandMark } from "../art/brand-mark";
import { FlatLay } from "../art/look-art";
import { PassCode } from "../art/pass-code";
import { ProductArt } from "../art/product-art";
import { VideoStill } from "../art/video-still";
import { boldParts, type DemoView, inlineSpot, isTapping, keepSizes, shownProduct } from "./script";

/**
 * Crossword as the shopper sees it, in the brand's colours (set as --b-* on the demo's root): the on-page component
 * and the chat. Drawn at fixed sizes inside the demo's frame, which scales as a whole.
 */

export type Device = "desktop" | "phone";

/** The pointer (desktop) or a fingertip (phone) on whatever is being tapped or hovered. */
export function Pointer({ device, pressing = false }: { device: Device; pressing?: boolean }) {
  if (device === "phone") {
    return (
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-10 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/15 ring-2 ring-white/70 motion-safe:animate-[jd-press_700ms_ease-out]" />
    );
  }
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 24"
      className={cn("pointer-events-none absolute top-[55%] left-[60%] z-10 h-[22px] w-[18px] drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]", pressing && "motion-safe:animate-[jd-click_700ms_ease-out]")}
    >
      <path d="M2 1.5v18l4.6-4.4 3 6.6 3-1.4-3-6.4h6.4Z" fill="#141414" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  );
}

function Text({ text }: { text: string }) {
  return (
    <>
      {boldParts(text).map((p, i) =>
        p.bold ? (
          <strong key={i} className="font-semibold">
            {p.text}
          </strong>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}

function Chip({ label, device, tapping, picked, onPage }: { label: string; device: Device; tapping: boolean; picked?: boolean; onPage?: boolean }) {
  return (
    <span
      className={cn(
        "relative rounded-full px-3 py-[6px] text-[12.5px] leading-4 font-medium whitespace-nowrap transition-colors duration-300",
        picked ? "bg-(--b-ink) text-white" : tapping ? "bg-(--b-soft) text-(--b-ink)" : "bg-white text-(--b-ink)",
        !picked &&
          (onPage
            ? "shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-ink)_14%,transparent)]"
            : "shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-accent)_70%,transparent)]"),
      )}
    >
      {label}
      {tapping && <Pointer device={device} pressing />}
    </span>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="currentColor">
      <path d="M8 1.5c.4 2.9 1.6 4.1 4.5 4.5-2.9.4-4.1 1.6-4.5 4.5C7.6 7.6 6.4 6.4 3.5 6 6.4 5.6 7.6 4.4 8 1.5Zm4.2 7.6c.2 1.4.8 2 2.3 2.2-1.5.2-2.1.8-2.3 2.2-.2-1.4-.8-2-2.2-2.2 1.4-.2 2-.8 2.2-2.2Z" />
    </svg>
  );
}

function Dots() {
  return (
    <span className="flex items-center gap-1 py-1" aria-label="Typing">
      {[0, 150, 300].map((d) => (
        <span key={d} className="size-[6px] rounded-full bg-(--b-ink)/40 motion-safe:animate-[jd-dot_1s_ease-in-out_infinite]" style={{ animationDelay: `${d}ms` }} />
      ))}
    </span>
  );
}

/** The on-page component's closing line, once the shopper has their answer and the size is set. */
function Done({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-[14px] bg-[color-mix(in_srgb,var(--b-accent2)_26%,white)] px-3.5 py-3">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-(--b-ink) text-white">
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <p className="text-[13px] leading-[18px] text-(--b-ink)">
        <Text text={text} />
      </p>
    </div>
  );
}

/**
 * What the on-page component says while it asks: its line (or a pulse while it thinks), then its chips; `children`
 * between. In a `cell` (a note as tall as the products beside it), the chips sit at its foot.
 */
function Asking({ view, device, cell, children }: { view: DemoView; device: Device; cell?: boolean; children?: ReactNode }) {
  return (
    <>
      {view.inline.thinking ? (
        // rgb rather than white/70: Tailwind mixes white/70 in oklab, a hair outside sRGB, and headless Chromium drew that
        // as cyan while the bars pulsed.
        <div className="mt-2 flex flex-col gap-1.5">
          <span className="h-3 w-[92%] rounded-full bg-[rgb(255_255_255/0.7)] motion-safe:animate-pulse" />
          <span className="h-3 w-[64%] rounded-full bg-[rgb(255_255_255/0.7)] motion-safe:animate-pulse" />
        </div>
      ) : (
        view.inline.text && (
          <p className="mt-1.5 text-[13.5px] leading-[19px] text-(--b-ink)">
            <Text text={view.inline.text} />
          </p>
        )
      )}
      {children}
      {view.inline.chips && (
        <div className={cn("flex flex-wrap gap-1.5", cell ? "mt-auto pt-2.5" : "mt-2.5")}>
          {view.inline.chips.map((c) => (
            <Chip key={c} label={c} device={device} onPage tapping={isTapping(view, c, "page")} picked={view.inline.picked === c} />
          ))}
        </div>
      )}
    </>
  );
}

/** Shows its children once `shown`, growing into place (and shrinking away) instead of popping; `fill` fills its parent's height. */
export function Reveal({ shown, gap, fill, children }: { shown: boolean; gap: string; fill?: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity,margin] duration-500 ease-out",
        shown ? cn("grid-rows-[1fr] opacity-100", gap) : "grid-rows-[0fr] opacity-0",
        fill && "h-full",
      )}
    >
      <div className={cn("overflow-hidden", fill && "h-full")}>{children}</div>
    </div>
  );
}

/**
 * Crossword's on-page component. A note with chips, then the closing line once the shopper has their answer; or, for
 * a demo whose component is a badge, a badge that opens into the same note when the shopper taps it. The product page
 * offers three spots (under the name, above the sizes, under the add-to-bag button), the checkout two (`pay` on the
 * payment step, `failed` in its message when a payment fails) and the stores page one (`stores`, under its heading);
 * each demo's component draws in its own and the others draw nothing. As a `cell` (a tile in a grid of products, on a
 * look's page), it fills its cell's height, with no gap above it.
 */
export function InlineFit({ demo, view, device, at, cell }: { demo: PdpDemo; view: DemoView; device: Device; at: InlineSpot; cell?: boolean }) {
  const { fit } = view.page;
  if (inlineSpot(demo) !== at) return null;
  if (demo.inline.badge) return <InlineBadge demo={demo} view={view} device={device} />;
  return (
    <Reveal shown={fit !== "hidden"} gap={cell ? "" : device === "phone" ? "mt-3" : "mt-3.5"} fill={cell}>
      {fit === "done" && demo.inline.done ? (
        <Done text={demo.inline.done} />
      ) : (
        <div className={cn("rounded-[14px] bg-(--b-soft) p-3.5", cell && "flex h-full flex-col")}>
          <p className="flex items-center gap-1.5 text-[11px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">
            <Sparkle className="size-3.5 text-(--b-accent)" />
            {demo.inline.title}
          </p>
          <Asking view={view} device={device} cell={cell} />
        </div>
      )}
    </Reveal>
  );
}

const badgeIcons = {
  shield: ["M8 1.8 13 3.6v4c0 3-2.1 5.3-5 6.6-2.9-1.3-5-3.6-5-6.6v-4Z", "m5.8 8 1.6 1.6 2.9-3.1"],
  pin: ["M8 14.4s-4.6-4-4.6-7.6a4.6 4.6 0 0 1 9.2 0c0 3.6-4.6 7.6-4.6 7.6Z", "M8 8.6a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z"],
};

/** The badge (under the name, or wherever its `at` puts it): closed, open (asking, on the soft panel), or closed with the closing line. */
function InlineBadge({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { fit } = view.page;
  const open = fit === "ask";
  const underBag = inlineSpot(demo) === "bag";
  return (
    <Reveal shown={fit !== "hidden"} gap={underBag ? "mt-3" : device === "phone" ? "mt-2" : "mt-2.5"}>
      <div className={cn("rounded-[14px] transition-[background-color,padding] duration-500 ease-out", open ? "bg-(--b-soft) p-3.5" : "bg-transparent p-0")}>
        <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white py-[5px] pr-2.5 pl-[5px] text-[12.5px] leading-4 font-semibold text-(--b-ink) shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-ink)_14%,transparent)]">
          <span className="grid size-[18px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_45%,white)]">
            <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              {badgeIcons[demo.inline.icon ?? "shield"].map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
          </span>
          {demo.inline.title}
          <svg aria-hidden viewBox="0 0 16 16" className={cn("size-3.5 text-(--b-ink)/60 transition-transform duration-300", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {isTapping(view, demo.inline.title, "page") && <Pointer device={device} pressing />}
        </span>
        <Reveal shown={open} gap="mt-0">
          <Asking view={view} device={device} />
        </Reveal>
      </div>
      {fit === "done" && demo.inline.done && (
        <div className="mt-2">
          <Done text={demo.inline.done} />
        </div>
      )}
    </Reveal>
  );
}

/**
 * The styling section below the fold (a demo whose component sits `at: "below"`): its heading, then the stylist's note
 * with its chips (or, at the end, its closing line) beside the looks, each laid flat with the shoe on the page. The
 * look whose chip the shopper taps is ringed. On the phone the looks run off the screen's edge, as a carousel's do.
 */
export function LookSection({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { product: shoe } = findProduct(shownProduct(demo, view));
  const phone = device === "phone";
  return (
    <section className={phone ? "px-4 pt-3" : "px-8 pt-9"}>
      <div className="flex items-end justify-between gap-4">
        <span className="flex flex-col">
          <span className={cn("font-semibold tracking-[-0.01em]", phone ? "text-[19px] leading-6" : "text-[23px] leading-7")} style={{ fontFamily: brand.wordmark.font }}>
            {demo.inline.title}
          </span>
          <span className={cn("text-(--b-ink)/60", phone ? "text-[12px] leading-4" : "text-[13px] leading-[18px]")}>How our stylists wear the {shoe.name}</span>
        </span>
        {!phone && <span className="text-[13px] text-(--b-ink)/65 underline underline-offset-2">See all looks</span>}
      </div>
      <div className={cn("flex gap-3", phone ? "mt-3 flex-col" : "mt-4")}>
        <div className={cn("shrink-0 rounded-[16px] bg-(--b-soft)", phone ? "p-3.5" : "w-[288px] p-4")}>
          <p className="flex items-center gap-1.5 text-[11px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">
            <Sparkle className="size-3.5 text-(--b-accent)" />
            {brand.name} stylist
          </p>
          {view.page.fit === "done" && demo.inline.done ? (
            <div className="mt-2.5">
              <Done text={demo.inline.done} />
            </div>
          ) : (
            <Asking view={view} device={device} />
          )}
        </div>
        <div className={cn("flex gap-3", phone && "w-max")}>
          {demo.inline.looks?.map((look) => {
            const pieces = look.products.map((id) => findProduct(id).product);
            const price = pieces.reduce((sum, p) => sum + p.price, 0);
            return (
              <div key={look.name} className={cn("flex shrink-0 flex-col", phone ? "w-[148px]" : "w-[200px]")}>
                <span
                  className={cn(
                    "rounded-[16px] bg-white p-2.5 transition-shadow duration-300",
                    view.inline.picked === look.name ? "shadow-[0_0_0_2px_var(--b-accent)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.07)]",
                  )}
                >
                  <FlatLay pieces={[...pieces, shoe]} className="w-full" />
                </span>
                <span className={cn("mt-2 font-semibold", phone ? "text-[12.5px] leading-4" : "text-[13.5px] leading-[18px]")}>{look.name}</span>
                <span className={cn("text-(--b-ink)/60", phone ? "text-[11.5px] leading-4" : "text-[12.5px] leading-[17px]")}>
                  {pieces.length} pieces · {formatPrice(price, brand.currency)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Crossword in the bag drawer (a demo whose component sits `at: "cart"`): the agent's note, the add-ons it offers, each
 * with its price and an Add button (the one it suggests ringed), and its chips; then the closing line once the shopper
 * has added one.
 */
export function BagOffer({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { fit, added } = view.page;
  if (inlineSpot(demo) !== "cart") return null;
  const addons = (demo.inline.addons ?? []).map((id) => findProduct(id).product);
  return (
    <Reveal shown={fit !== "hidden"} gap="mt-3.5">
      {fit === "done" && demo.inline.done ? (
        <Done text={demo.inline.done} />
      ) : (
        <div className="rounded-[14px] bg-(--b-soft) p-3.5">
          <p className="flex items-center gap-1.5 text-[11px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">
            <Sparkle className="size-3.5 text-(--b-accent)" />
            {demo.inline.title}
          </p>
          <Asking view={view} device={device}>
            {/* Once the pin code is checked, the answer's card (which names it) takes the field's place. */}
            {demo.inline.pin && !view.inline.card && <PinField pin={demo.inline.pin} view={view} device={device} />}
            {view.inline.card && (
              <div className="mt-2.5 flex flex-col [&>div]:w-full">
                <Card card={view.inline.card} brand={brand} />
              </div>
            )}
            {addons.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {addons.map((p, i) => {
                  const inBag = added.includes(p.id);
                  return (
                    <div
                      key={p.id}
                      className={cn(
                        "flex min-w-0 flex-col rounded-[12px] bg-white p-2",
                        i === 0 ? "shadow-[0_0_0_1.5px_var(--b-accent)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.06)]",
                      )}
                    >
                      <ProductArt product={p} fit className="h-[50px] w-full" />
                      <span className="mt-1.5 line-clamp-2 min-h-7 text-[11.5px] leading-[14px] font-semibold text-(--b-ink)">{p.name}</span>
                      <span className="mt-1.5 flex items-center justify-between gap-1">
                        <span className="text-[11.5px] text-(--b-ink)/65">{formatPrice(p.price, brand.currency)}</span>
                        <span className={cn("relative rounded-full px-2 py-[3px] text-[11px] leading-[13px] font-semibold", inBag ? "bg-(--b-ink) text-white" : "bg-(--b-soft) text-(--b-ink)")}>
                          {inBag ? "Added" : "Add"}
                          {isTapping(view, p.name, "page") && <Pointer device={device} pressing />}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </Asking>
        </div>
      )}
    </Reveal>
  );
}

/** The pin code field in the bag's note, and its button: the placeholder, or the pin code the shopper typed. */
function PinField({ pin, view, device }: { pin: NonNullable<PdpDemo["inline"]["pin"]>; view: DemoView; device: Device }) {
  const { typed } = view.inline;
  return (
    <div className="mt-3 flex gap-2">
      <span className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[10px] bg-white px-3 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]">
        <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 text-(--b-ink)/55" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          {badgeIcons.pin.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <span className={cn("truncate", typed ? "text-[14px] font-semibold tracking-[0.12em] text-(--b-ink)" : "text-[13px] text-(--b-ink)/50")}>{typed ?? pin.placeholder}</span>
      </span>
      <span className="relative flex h-10 shrink-0 items-center rounded-[10px] bg-(--b-ink) px-4 text-[13.5px] font-semibold text-white">
        {pin.button}
        {isTapping(view, pin.button, "page") && <Pointer device={device} pressing />}
      </span>
    </div>
  );
}

/** A tick on the brand's accent, for a picked tile. */
function Tick({ className }: { className?: string }) {
  return (
    <span className={cn("grid size-5 place-items-center rounded-full bg-(--b-accent) text-white", className)}>
      <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth={2.4}>
        <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/**
 * A card in the chat (or the on-page component). Cards the shopper taps inside (looks to pick from, a row of picks)
 * take the `view` and `device` for the pointer, and `picked`, the option the shopper chose after it.
 */
function Card({ card, brand, view, device, picked }: { card: DemoCard; brand: Brand; view?: DemoView; device?: Device; picked?: string }) {
  const tapping = (label: string) => view && device && isTapping(view, label, "chat") && <Pointer device={device} pressing />;
  if (card.type === "styles") {
    // Two by two: each look's pair on a panel tinted by its colour, then its name and a line; the one picked is ringed.
    return (
      <div className="grid w-full grid-cols-2 gap-2 self-start">
        {card.options.map((o) => {
          const { product } = findProduct(o.product);
          const on = picked === o.name;
          return (
            <div
              key={o.name}
              className={cn(
                "relative flex min-w-0 flex-col overflow-hidden rounded-[12px] bg-white transition-shadow duration-300",
                on ? "shadow-[0_0_0_2px_var(--b-accent)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05)]",
              )}
            >
              <span className="relative block h-[60px]" style={{ background: `color-mix(in srgb, ${product.colors.upper} 22%, var(--b-soft))` }}>
                <ProductArt product={product} fit className="absolute top-1/2 left-1/2 h-[46px] w-[100px] -translate-x-1/2 -translate-y-1/2" />
                {on && <Tick className="absolute top-1.5 right-1.5 motion-safe:animate-[jd-pop_450ms_ease-out]" />}
              </span>
              <span className="flex flex-col px-2.5 pt-1.5 pb-2">
                <span className="text-[12.5px] leading-4 font-semibold text-(--b-ink)">{o.name}</span>
                <span className="mt-0.5 text-[11px] leading-[14px] text-(--b-ink)/60">{o.line}</span>
              </span>
              {tapping(o.name)}
            </div>
          );
        })}
      </div>
    );
  }
  if (card.type === "picks") {
    const items = card.products.map((id) => findProduct(id).product);
    // A row that runs on past the card's edge, as a carousel's does: three in view, the next one just showing.
    return (
      <div className="w-full self-start overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="flex gap-2 px-2.5 pt-2.5 pb-2">
          {items.map((p) => (
            <div key={p.id} className="relative flex w-[92px] shrink-0 flex-col">
              <span className="h-[58px] rounded-[10px] bg-(--b-soft)/70 p-1.5">
                <ProductArt product={p} fit className="size-full" />
              </span>
              <span className="mt-1.5 truncate text-[12px] leading-4 font-semibold text-(--b-ink)">{p.name}</span>
              <span className="text-[11.5px] leading-4 text-(--b-ink)/60">{formatPrice(p.price, brand.currency)}</span>
              {tapping(p.name)}
            </div>
          ))}
        </div>
        <p className="bg-(--b-soft) px-3.5 py-2 text-[10.5px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">{card.title}</p>
      </div>
    );
  }
  if (card.type === "fit") {
    return (
      <div className="w-[92%] self-start overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05)]">
        <p className="bg-(--b-soft) px-3.5 py-2 text-[10.5px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">{card.title}</p>
        <dl className="flex flex-col px-3.5 py-1">
          {card.rows.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-3 border-b border-black/[0.06] py-[7px] last:border-0">
              <dt className="text-[12.5px] text-(--b-ink)/60">{label}</dt>
              <dd className="text-right text-[13px] font-semibold text-(--b-ink)">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="flex items-center gap-2 bg-[color-mix(in_srgb,var(--b-accent2)_26%,white)] px-3.5 py-2.5 text-[13px] font-semibold text-(--b-ink)">
          <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {card.verdict}
        </p>
      </div>
    );
  }
  if (card.type === "compare") {
    const items = card.products.map((id) => findProduct(id).product);
    // A small table: the two pairs as column heads, then a row per point, its label in the first column.
    const cols = "grid grid-cols-[88px_minmax(0,1fr)_minmax(0,1fr)]";
    return (
      <div className="w-full self-start overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05)]">
        <div className={cn(cols, "bg-(--b-soft)")}>
          <span />
          {items.map((p) => (
            <div key={p.id} className="flex flex-col items-center px-2 pt-1 pb-2 text-center">
              {/* Each drawing fits its own box, so a taller shoe (a hiker, a high-top) keeps its collar. */}
              <span className="relative h-[50px] w-[112px]">
                <ProductArt product={p} fit className="absolute inset-0 size-full" />
              </span>
              <span className="text-[12.5px] leading-4 font-semibold text-(--b-ink)">{p.name}</span>
              <span className="text-[11.5px] leading-4 text-(--b-ink)/60">{formatPrice(p.price, brand.currency)}</span>
            </div>
          ))}
        </div>
        <dl>
          {card.rows.map((r) => (
            <div key={r.label} className={cn(cols, "border-t border-black/[0.06]")}>
              <dt className="px-3 py-2 text-[11.5px] leading-4 font-medium text-(--b-ink)/55">{r.label}</dt>
              {r.values.map((v, i) => (
                <dd key={i} className="px-2 py-2 text-[12.5px] leading-4 text-(--b-ink)">
                  {v}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    );
  }
  if (card.type === "pass") {
    return (
      <div className="w-[92%] self-start overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3 bg-(--b-ink) p-3 text-white">
          <span className="size-[58px] shrink-0 rounded-[8px] bg-white p-[5px] text-(--b-ink)">
            <PassCode code={card.code} className="size-full" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-[10.5px] leading-4 font-semibold tracking-[0.12em] text-white/65 uppercase">{card.title}</span>
            <span className="text-[21px] leading-7 font-semibold tracking-[0.08em]">{card.code}</span>
          </span>
        </div>
        {/* The tear line, notched at both ends like a ticket's. */}
        <div aria-hidden className="relative border-t border-dashed border-black/15">
          <span className="absolute -top-[6px] -left-[6px] size-3 rounded-full bg-(--b-paper)" />
          <span className="absolute -top-[6px] -right-[6px] size-3 rounded-full bg-(--b-paper)" />
        </div>
        <ul className="flex flex-col gap-1 px-3.5 pt-2.5 pb-3">
          {card.lines.map((l) => (
            <li key={l} className="flex gap-2 text-[12.5px] leading-[17px] text-(--b-ink)">
              <span className="mt-[6px] size-1 shrink-0 rounded-full bg-(--b-accent)" />
              {l}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (card.type === "look") {
    const items = card.products.map((id) => findProduct(id).product);
    const price = items.reduce((sum, p) => sum + p.price, 0);
    return (
      <div className="w-full self-start overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="grid grid-cols-3 gap-2 px-2.5 pt-2.5 pb-2">
          {items.map((p) => (
            <div key={p.id} className="flex min-w-0 flex-col">
              <span className="h-[60px] rounded-[10px] bg-(--b-soft)/70 p-1.5">
                <ProductArt product={p} fit className="size-full" />
              </span>
              <span className="mt-1.5 truncate text-[12px] leading-4 font-semibold text-(--b-ink)">{p.name}</span>
              <span className="text-[11.5px] leading-4 text-(--b-ink)/60">{formatPrice(p.price, brand.currency)}</span>
            </div>
          ))}
        </div>
        <p className="flex items-baseline justify-between gap-3 bg-(--b-soft) px-3.5 py-2">
          <span className="text-[10.5px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">{card.title}</span>
          <span className="text-[13px] leading-4 font-semibold text-(--b-ink)">{formatPrice(price, brand.currency)}</span>
        </p>
      </div>
    );
  }
  if (card.type === "track") {
    const { product } = findProduct(card.product);
    return (
      <div className="w-[92%] self-start overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3 bg-(--b-soft) px-3 py-2.5">
          <span className="h-[38px] w-[54px] shrink-0 rounded-[8px] bg-white p-1">
            <ProductArt product={product} fit className="size-full" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-[10.5px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">{card.title}</span>
            <span className="truncate text-[13px] leading-[18px] font-semibold text-(--b-ink)">
              {product.name}
              {card.note && ` · ${keepSizes(card.note)}`}
            </span>
          </span>
        </div>
        {/* The steps down a line: the ones done filled and ticked, where the order is now ringed, the rest hollow. */}
        <ol className="flex flex-col px-3.5 py-1.5">
          {card.steps.map(([step, when], i) => {
            const done = i < card.at;
            const now = i === card.at;
            return (
              <li key={step} className="relative flex items-center gap-2.5 py-[5px]">
                {i < card.steps.length - 1 && <span aria-hidden className={cn("absolute top-1/2 left-[6px] h-full w-[2px]", done ? "bg-(--b-ink)" : "bg-black/10")} />}
                <span
                  className={cn(
                    "relative grid size-3.5 shrink-0 place-items-center rounded-full",
                    done && "bg-(--b-ink) text-white",
                    now && "bg-(--b-accent) shadow-[0_0_0_3px_color-mix(in_srgb,var(--b-accent)_28%,white)]",
                    !done && !now && "bg-white shadow-[inset_0_0_0_2px_rgba(0,0,0,0.14)]",
                  )}
                >
                  {done && (
                    <svg aria-hidden viewBox="0 0 16 16" className="size-2.5" fill="none" stroke="currentColor" strokeWidth={2.6}>
                      <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className={cn("min-w-0 flex-1 text-[12.5px] leading-4", now ? "font-semibold text-(--b-ink)" : done ? "text-(--b-ink)" : "text-(--b-ink)/50")}>{step}</span>
                <span className={cn("shrink-0 text-right text-[12px] leading-4", now ? "font-semibold text-(--b-ink)" : "text-(--b-ink)/55")}>{when}</span>
              </li>
            );
          })}
        </ol>
        <ul className="flex flex-col gap-1 border-t border-black/[0.06] px-3.5 pt-2 pb-2.5">
          {card.lines.map((l) => (
            <li key={l} className="flex gap-2 text-[12.5px] leading-[17px] text-(--b-ink)">
              <span className="mt-[6px] size-1 shrink-0 rounded-full bg-(--b-accent)" />
              {l}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (card.type === "match") {
    const { product } = findProduct(card.product);
    // The frame from the video and the store's own picture side by side, then each point they share, ticked.
    return (
      <div className="w-full self-start overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="grid grid-cols-2 gap-2 px-2.5 pt-2.5 pb-2">
          <VideoStill product={product} channel={card.channel} at={card.at} className="h-[72px] rounded-[10px]" />
          <span className="relative h-[72px] rounded-[10px] bg-(--b-soft)">
            <span className="absolute inset-x-[14%] top-[16%] bottom-[10%]">
              <ProductArt product={product} fit className="size-full" />
            </span>
            <span className="absolute top-1.5 left-2 text-[9.5px] leading-3 font-semibold text-(--b-ink)/55">On this page</span>
          </span>
        </div>
        <dl className="flex flex-col border-t border-black/[0.06] px-3.5 py-1">
          {card.rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 border-b border-black/[0.06] py-[5px] last:border-0">
              <dt className="text-[12.5px] leading-[18px] text-(--b-ink)/60">{label}</dt>
              <dd className="flex items-center gap-2 text-right text-[13px] leading-[18px] font-semibold text-(--b-ink)">
                {value}
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_45%,white)]">
                  <svg aria-hidden viewBox="0 0 16 16" className="size-2.5" fill="none" stroke="currentColor" strokeWidth={2.6}>
                    <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="flex items-center gap-2 bg-[color-mix(in_srgb,var(--b-accent2)_26%,white)] px-3.5 py-2 text-[13px] leading-[18px] font-semibold text-(--b-ink)">
          <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {card.verdict}
        </p>
      </div>
    );
  }
  if (card.type === "product") {
    const { product } = findProduct(card.product);
    return (
      <div className="flex w-[92%] items-center gap-3 self-start rounded-[14px] bg-white p-2.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
        <span className="grid h-[54px] w-[64px] shrink-0 place-items-center rounded-[10px] bg-(--b-soft)">
          <ProductArt product={product} className="w-[60px]" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-[13px] font-semibold text-(--b-ink)">{product.name}</span>
          <span className="text-[12px] text-(--b-ink)/60">{formatPrice(product.price, brand.currency)}</span>
          {card.note && <span className="text-[12px] text-(--b-ink)/80">{card.note}</span>}
        </span>
      </div>
    );
  }
  return (
    <div className="w-[92%] self-start rounded-[14px] bg-white px-3.5 py-3 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
      <p className="text-[10.5px] font-semibold tracking-[0.12em] text-(--b-ink)/70 uppercase">{card.title}</p>
      <ul className="mt-1.5 flex flex-col gap-1">
        {card.lines.map((l) => (
          <li key={l} className="flex gap-2 text-[12.5px] leading-[17px] text-(--b-ink)">
            <span className="mt-[6px] size-1 shrink-0 rounded-full bg-(--b-accent)" />
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The chat's conversation: the context line, the messages (newest at the foot), chips and the typing dots. */
function Conversation({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden bg-(--b-paper) px-3.5 pt-6 pb-3 *:shrink-0">
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-8 bg-linear-to-b from-(--b-paper) to-transparent" />
      {demo.context && view.chat.entries.length > 0 && (
        <p className="mx-auto mb-1 rounded-full bg-white/80 px-3 py-1 text-[11px] text-(--b-ink)/55 shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">{demo.context}</p>
      )}
      {view.chat.entries.map((e, i) =>
        e.from === "shopper" ? (
          <p key={e.key} className="max-w-[80%] self-end rounded-[16px] rounded-br-[5px] bg-(--b-ink) px-3.5 py-2 text-[13.5px] leading-[19px] text-white motion-safe:animate-[jd-in_350ms_ease-out]">
            {e.text && keepSizes(e.text)}
          </p>
        ) : (
          <Fragment key={e.key}>
            {e.text && (
              <p className="max-w-[88%] self-start rounded-[16px] rounded-bl-[5px] bg-white px-3.5 py-2.5 text-[13.5px] leading-[19.5px] text-(--b-ink) shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_1px_2px_rgba(0,0,0,0.04)] motion-safe:animate-[jd-in_350ms_ease-out]">
                <Text text={e.text} />
              </p>
            )}
            {e.card && <Card card={e.card} brand={brand} view={view} device={device} picked={view.chat.entries.slice(i + 1).find((n) => n.from === "shopper")?.text} />}
          </Fragment>
        ),
      )}
      {view.chat.thinking && (
        <span className="self-start rounded-[16px] rounded-bl-[5px] bg-white px-3.5 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">
          <Dots />
        </span>
      )}
      {view.chat.chips && !view.chat.thinking && (
        <div className="flex flex-wrap justify-end gap-1.5 motion-safe:animate-[jd-in_350ms_ease-out]">
          {view.chat.chips.map((c) => (
            <Chip key={c} label={c} device={device} tapping={isTapping(view, c, "chat")} />
          ))}
        </div>
      )}
    </div>
  );
}

function ChatHeader({ brand, sub, onPhone }: { brand: Brand; sub: string; onPhone?: boolean }) {
  return (
    <div className={cn("flex shrink-0 items-center gap-3 bg-(--b-ink) px-4", onPhone ? "h-[60px] rounded-t-[22px]" : "h-[58px]")}>
      <BrandMark brand={brand} size={32} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[14.5px] leading-[18px] font-semibold text-white" style={{ fontFamily: brand.wordmark.font }}>
          {brand.name}
        </span>
        <span className="flex items-center gap-1.5 text-[11px] leading-[14px] text-white/65">
          <span className="size-1.5 rounded-full bg-(--b-accent2)" />
          {sub}
        </span>
      </span>
      <svg viewBox="0 0 16 16" className="size-4 text-white/70" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path d="m4 4 8 8m0-8-8 8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function Composer({ placeholder, onPhone }: { placeholder: string; onPhone?: boolean }) {
  return (
    <div className={cn("shrink-0 bg-white", onPhone && "pb-4")}>
      <div className="flex h-[50px] items-center gap-2 border-t border-black/[0.07] px-3.5">
        <span className="flex-1 truncate text-[13px] text-(--b-ink)/45">{placeholder}</span>
        <span className="grid size-8 place-items-center rounded-full bg-(--b-accent) text-white">
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.9}>
            <path d="M8 13V3.5M4 7l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <p className="pb-2 text-center text-[10px] leading-3 text-(--b-ink)/40">
        Powered by <span className="font-semibold text-(--b-ink)/55">Crossword</span>
      </p>
    </div>
  );
}

/**
 * The chat over the page: on desktop a 360 × 472 panel at the lower right (just its launcher while closed), widening
 * to 560 × 520 for a side-by-side card; on the phone a sheet over the lower three quarters of the screen, the page
 * dimmed behind it. `raised` lifts the phone's launcher over a bar fixed at the foot of the screen (the checkout's).
 * The demo's pill sits beside the launcher until the chat first opens.
 */
export function ChatPanel({ demo, view, brand, device, raised }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device; raised?: boolean }) {
  const open = view.page.panel !== "closed";
  const wide = view.page.panel === "wide";
  const sub = "Replies in seconds, day or night";
  const pill = demo.pill && !open && view.chat.entries.length === 0 && <ChatPill text={demo.pill} view={view} device={device} />;
  if (device === "phone") {
    return (
      <>
        <div className={cn("absolute inset-0 z-20 bg-black/35 transition-opacity duration-500", open ? "opacity-100" : "pointer-events-none opacity-0")} />
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 z-30 flex h-[560px] flex-col overflow-hidden rounded-t-[22px] shadow-[0_-10px_40px_rgba(0,0,0,0.25)] transition-transform duration-500 ease-out",
            open ? "translate-y-0" : "translate-y-full",
          )}
        >
          <ChatHeader brand={brand} sub={sub} onPhone />
          <Conversation demo={demo} view={view} brand={brand} device={device} />
          <Composer placeholder={demo.placeholder} onPhone />
        </div>
        {/* On a product page the launcher would sit on the sizes and the button, so it shows only once the chat has closed. */}
        <Launcher brand={brand} hidden={open || (view.page.screen !== "home" && view.page.fit !== "done")} device={device} raised={raised} />
        {pill}
      </>
    );
  }
  return (
    <>
      <div
        className={cn(
          "absolute right-5 bottom-5 z-30 flex origin-bottom-right flex-col overflow-hidden rounded-[18px] shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_24px_50px_-10px_rgba(0,0,0,0.35)] transition-[opacity,scale,width,height] duration-500 ease-out",
          wide ? "h-[520px] w-[560px]" : "h-[472px] w-[360px]",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0",
        )}
      >
        <ChatHeader brand={brand} sub={sub} />
        <Conversation demo={demo} view={view} brand={brand} device={device} />
        <Composer placeholder={demo.placeholder} />
      </div>
      <Launcher brand={brand} hidden={open} device={device} />
      {pill}
    </>
  );
}

/** The pill beside the launcher: a line that invites the visitor to open the chat, pointing at it. */
function ChatPill({ text, view, device }: { text: string; view: DemoView; device: Device }) {
  const phone = device === "phone";
  return (
    <span
      className={cn(
        "absolute z-20 flex items-start gap-2 rounded-[16px] rounded-br-[5px] bg-white font-medium text-(--b-ink) shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_12px_28px_-8px_rgba(0,0,0,0.3)] motion-safe:animate-[jd-in_400ms_ease-out]",
        phone ? "right-[80px] bottom-[30px] w-[226px] px-3 py-2.5 text-[12.5px] leading-[17px]" : "right-[76px] bottom-[14px] w-[236px] px-3.5 py-2.5 text-[13px] leading-[18px]",
      )}
    >
      <Sparkle className="mt-0.5 size-3.5 shrink-0 text-(--b-accent)" />
      <span>{text}</span>
      {isTapping(view, text, "page") && <Pointer device={device} pressing />}
    </span>
  );
}

function Launcher({ brand, hidden, device, raised }: { brand: Brand; hidden: boolean; device: Device; raised?: boolean }) {
  return (
    <span
      className={cn(
        "absolute z-20 grid place-items-center rounded-full bg-(--b-ink) shadow-[0_8px_20px_-4px_rgba(0,0,0,0.4)] transition-[opacity,scale] duration-300",
        device === "phone" ? cn("right-4 size-[52px]", raised ? "bottom-[100px]" : "bottom-7") : "right-4 bottom-4 size-12",
        hidden ? "scale-75 opacity-0" : "scale-100 opacity-100",
      )}
    >
      <svg viewBox="0 0 24 24" className="size-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z" strokeLinejoin="round" />
      </svg>
      <span className="absolute -top-0.5 -right-0.5 size-3.5 rounded-full bg-(--b-accent) ring-2 ring-white" />
      <span className="sr-only">{brand.name} chat</span>
    </span>
  );
}
