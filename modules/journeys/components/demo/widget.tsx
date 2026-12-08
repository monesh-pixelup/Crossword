import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, InlineSpot, PdpDemo } from "../../lib/types";
import { FlatLay, Lineup } from "../art/look-art";
import { ProductArt } from "../art/product-art";
import { Card } from "./cards";
import { type Device, Pointer, Text, widgetFont } from "./parts";
import { AiSummary, AskBlock, Bars, ImpactCard, ThinkingMark } from "./pieces";
import { type DemoView, inlineSpot, isTapping, oneByOne, plain, shownProduct } from "./script";

/**
 * Crossword's on-page component, as the shopper sees it in the brand's colours (set as --b-* on the demo's root): a
 * note with chips, a badge that opens into one, the styling section and the bag drawer's offer. The chat is chat.tsx.
 * Drawn at fixed sizes inside the demo's frame, which scales as a whole.
 */

function Chip({ label, device, tapping, picked }: { label: string; device: Device; tapping: boolean; picked?: boolean }) {
  return (
    <span
      className={cn(
        "relative rounded-full px-3 py-[6px] text-[12.5px] leading-4 font-medium whitespace-nowrap transition-colors duration-300",
        picked ? "bg-(--b-ink) text-white" : tapping ? "bg-(--b-soft) text-(--b-ink)" : "bg-white text-(--b-ink)",
        !picked && "shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-ink)_14%,transparent)]",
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

/** The on-page component's closing line, once the shopper has their answer and the size is set. */
export function Done({ text }: { text: string }) {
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
export function Asking({ view, device, cell, children }: { view: DemoView; device: Device; cell?: boolean; children?: ReactNode }) {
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
            <Chip key={c} label={c} device={device} tapping={isTapping(view, c, "page")} picked={view.inline.picked === c} />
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
 * Crossword's on-page component. A note with chips, then the closing line once the shopper has their answer; or, for a
 * demo whose component is a badge, a badge that opens into the same note when the shopper taps it. The product page
 * offers three spots (under the name, above the sizes, under the add-to-bag button), the checkout three (`ship` over
 * the ways to ship, `pay` on the payment step, `failed` in its message when a payment fails) and the stores page one
 * (`stores`, under its heading); each demo's component draws in its own and the others draw nothing. As a `cell` (a
 * tile in a grid of products, on a look's page), it fills its cell's height, with no gap above it.
 */
export function InlineFit({ demo, view, device, at, cell }: { demo: PdpDemo; view: DemoView; device: Device; at: InlineSpot; cell?: boolean }) {
  const { fit } = view.page;
  // A demo whose on-page piece is Crossword's button under the bag's Checkout button draws nothing here: `page.fit`
  // raises that button instead.
  if (inlineSpot(demo) !== at || demo.checkoutDoor) return null;
  if (demo.inline.badge) return <InlineBadge demo={demo} view={view} device={device} />;
  // Over the checkout's ways to ship, the summary leaves its gap under it, before them.
  if (demo.inline.kind === "summary")
    return (
      <Reveal shown={fit !== "hidden"} gap={at === "ship" ? "mb-2.5" : device === "phone" ? "mt-3" : "mt-3.5"}>
        <AiSummary text={view.inline.text} thinking={view.inline.thinking} unfold={demo.inline.unfold} open={fit === "done"} view={view} device={device} />
      </Reveal>
    );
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

export const badgeIcons = {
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
 * with its chips (or, at the end, its closing line) beside the looks, each laid flat with the shoe on the page. With an
 * Ask Block (`demo.askBlock`), the block takes the note's place: beside the looks on desktop, under them on the phone.
 * The look the shopper picks, by its chip or by a question that names it, is ringed. On the phone the looks run off the
 * screen's edge, as a carousel's do. A routine section (`inline.sets`) shows the store's sets in the looks' place: each
 * set's products grouped on its tile, its name, and its price as a set beside what they'd cost one by one, struck; the
 * set the chat picks (`page.set`) is ringed. Sets with no Ask Block are the store's section alone: no note beside them,
 * and on desktop the heading in a column at their left; a jewelry store counts them in pieces. A section about the
 * store's badges (`demo.impact`) shows Crossword's impact card in the looks' place once the shopper taps a badge: at
 * the right on desktop, the Ask Block at the left, and under the heading on the phone, the Ask Block under it.
 */
export function LookSection({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { product: shoe } = findProduct(shownProduct(demo, view));
  const phone = device === "phone";
  const { askBlock } = demo;
  const picked = view.inline.picked?.toLowerCase();
  const ringed = (name: string) =>
    view.page.set === name || (picked !== undefined && (picked === name.toLowerCase() || picked.includes(name.toLowerCase().replace(/^the /, ""))));
  const ring = (name: string) => (ringed(name) ? "shadow-[0_0_0_2px_var(--b-accent)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.07)]");
  // The store's own sets, with nothing of Crossword's beside them, stand at the right on desktop, the heading in a
  // column at their left: the first tile starts at x 364, clear of a proactive message over the chat's button.
  const side = !phone && Boolean(demo.inline.sets) && !askBlock;
  const tile = cn("flex shrink-0 flex-col", phone ? "w-[148px]" : side ? "w-[188px]" : "w-[200px]");
  const name = cn("mt-2 font-semibold", phone ? "text-[12.5px] leading-4" : "text-[13.5px] leading-[18px]");
  const sub = cn("text-(--b-ink)/60", phone ? "text-[11.5px] leading-4" : "text-[12.5px] leading-[17px]");
  return (
    <section className={cn(phone ? "px-4 pt-3" : "px-8 pt-9", side && "flex gap-8")}>
      <div className={cn("flex gap-4", side ? "w-[300px] shrink-0 flex-col" : "items-end justify-between")}>
        <span className="flex flex-col">
          <span className={cn("font-semibold tracking-[-0.01em]", phone ? "text-[19px] leading-6" : "text-[23px] leading-7")} style={{ fontFamily: brand.wordmark.font }}>
            {demo.inline.title}
          </span>
          <span className={cn("text-(--b-ink)/60", phone ? "text-[12px] leading-4" : "text-[13px] leading-[18px]", side && "mt-1.5")}>
            {demo.inline.line ?? <>How our stylists wear the {shoe.name}</>}
          </span>
        </span>
        {!phone && <span className={cn("text-[13px] text-(--b-ink)/65 underline underline-offset-2", side && "self-start")}>{demo.inline.more ?? "See all looks"}</span>}
      </div>
      <div className={cn("flex gap-3", phone ? "mt-3 flex-col" : !side && "mt-4")}>
        {askBlock && !phone && (
          <AskBlock questions={askBlock} view={view} device={device} className={cn("shrink-0", demo.impact ? "w-[320px]" : "mr-3 w-[288px]")} />
        )}
        {!askBlock && !demo.inline.sets && (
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
        )}
        {/* The impact card stands at the right on desktop, clear of the chat's sidebar (400px down the left), so it
            stays in view while the chat answers. */}
        {demo.impact && view.page.fit !== "hidden" && <ImpactCard impact={demo.impact} device={device} className={phone ? undefined : "ml-auto w-[556px] shrink-0 self-start"} />}
        {(demo.inline.looks || demo.inline.sets) && (
          <div className={cn("flex gap-3", phone && "w-max")}>
            {demo.inline.looks?.map((look) => {
              const pieces = look.products.map((id) => findProduct(id).product);
              const price = pieces.reduce((sum, p) => sum + p.price, 0);
              return (
                <div key={look.name} className={tile}>
                  <span className={cn("rounded-[16px] bg-white p-2.5 transition-shadow duration-300", ring(look.name))}>
                    <FlatLay pieces={[...pieces, shoe]} className="w-full" />
                  </span>
                  <span className={name}>{look.name}</span>
                  <span className={sub}>
                    {pieces.length} pieces · {formatPrice(price)}
                  </span>
                </div>
              );
            })}
            {demo.inline.sets?.map((set) => (
              <div key={set.name} className={tile}>
                <span className={cn("rounded-[16px] bg-white p-2.5 transition-shadow duration-300", ring(set.name))}>
                  <Lineup products={set.products.map((id) => findProduct(id).product)} className="w-full" />
                </span>
                <span className={name}>{set.name}</span>
                <span className={sub}>
                  {/* One text node after the count, as before: more nodes move the line a fraction of a pixel. */}
                  {set.products.length}
                  {` ${brand.vertical === "jewelry" ? "pieces" : "products"} · `}
                  <span className="font-semibold text-(--b-ink)">{formatPrice(set.price)}</span>{" "}
                  <s>{formatPrice(oneByOne(set.products))}</s>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
      {askBlock && phone && <AskBlock questions={askBlock} view={view} device={device} className="mt-4" />}
    </section>
  );
}

/**
 * Crossword's shelf in the bag drawer (a demo whose component sits `at: "cart"`), in the look of the dynamic
 * components, since Storybook has none for it: a white plate headed by its title beside the mark, the agent's words
 * (two grey bars while it writes), then what it offers to add, a row each with its picture, size and price and a ringed
 * Add button, and the agent's chips at its foot, ringed the same way. A step taps one by its product's name; once it's
 * in the bag, its button fills and says Added. A chip tapped opens the chat with its words and stays filled. A ZIP code
 * field, or an answer's card, can stand under the words instead. With `inline.done`, the shelf folds into that one
 * line, beside the mark, once a step sets `page.fit` to done (as the shopper's pick goes in, so the bag keeps room for
 * what follows).
 */
export function BagOffer({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { fit, added } = view.page;
  if (inlineSpot(demo) !== "cart") return null;
  const addons = (demo.inline.addons ?? []).map((id) => findProduct(id).product);
  const { text, thinking } = view.inline;
  const said = Boolean(text && !thinking);
  return (
    <Reveal shown={fit !== "hidden"} gap="mt-3.5">
      {fit === "done" && demo.inline.done ? (
        <p
          style={widgetFont}
          className="flex items-center gap-2 rounded-[3px] bg-white px-4 py-3 text-[14px] leading-[20.3px] text-[#16171b] shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)] motion-safe:animate-[jd-fade_400ms_ease_both]"
        >
          <ThinkingMark className="size-4 shrink-0 text-(--b-ink)" />
          <span className="min-w-0">
            <Text text={demo.inline.done} />
          </span>
        </p>
      ) : (
        <div style={widgetFont} className="flex flex-col gap-2 rounded-[3px] bg-white p-4 text-[#16171b] shadow-[inset_0_0_0_1px_rgba(22,23,27,0.08)]">
          <p className="flex items-center gap-2 text-[15px] leading-[20.25px] font-medium">
            <ThinkingMark className="size-4 shrink-0 text-(--b-ink)" />
            {demo.inline.title}
          </p>
          {said && text ? <p className="text-[14px] leading-[20.3px] motion-safe:animate-[jd-fade_400ms_ease_both]">{plain(text)}</p> : <Bars />}
          {/* Once the ZIP code is checked, the answer's card (which names it) takes the field's place. */}
          {demo.inline.zip && !view.inline.card && <ZipField zip={demo.inline.zip} view={view} device={device} />}
          {view.inline.card && (
            <div className="mt-0.5 flex flex-col [&>div]:w-full">
              <Card card={view.inline.card} />
            </div>
          )}
          {addons.length > 0 && said && (
            <ul className="flex flex-col motion-safe:animate-[jd-fade_400ms_ease_both]">
              {addons.map((p) => {
                const inBag = added.includes(p.id);
                return (
                  <li key={p.id} className="flex items-center gap-3 border-t border-[rgba(22,23,27,0.08)] py-2.5 last:pb-0">
                    <span className="grid size-11 shrink-0 place-items-center rounded-[3px] bg-(--b-soft)">
                      <ProductArt product={p} fit className="size-10" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-[13.5px] leading-[18px] font-medium">{p.name}</span>
                      <span className="truncate text-[12px] leading-4 text-[#6f7178]">{p.variant}</span>
                    </span>
                    <span className="text-[13.5px] leading-[18px] font-medium tabular-nums">{formatPrice(p.price)}</span>
                    <span
                      className={cn(
                        "relative rounded-full px-3 py-[5px] text-[12.5px] leading-4 font-medium transition-colors duration-300",
                        inBag ? "bg-(--b-ink) text-white" : "shadow-[inset_0_0_0_1px_rgba(22,23,27,0.16)]",
                      )}
                    >
                      {inBag ? "Added" : "Add"}
                      {isTapping(view, p.name, "page") && <Pointer device={device} pressing />}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          {said && view.inline.chips && (
            <div className="flex flex-wrap gap-1.5 border-t border-[rgba(22,23,27,0.08)] pt-3 motion-safe:animate-[jd-fade_400ms_ease_both]">
              {view.inline.chips.map((c) => (
                <span
                  key={c}
                  className={cn(
                    "relative rounded-full px-3 py-[5px] text-[12.5px] leading-4 font-medium whitespace-nowrap transition-colors duration-300",
                    view.inline.picked === c ? "bg-(--b-ink) text-white" : "shadow-[inset_0_0_0_1px_rgba(22,23,27,0.16)]",
                  )}
                >
                  {c}
                  {isTapping(view, c, "page") && <Pointer device={device} pressing />}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </Reveal>
  );
}

/** The ZIP code field in the bag's note, and its button: the placeholder, or the ZIP code the shopper typed. */
function ZipField({ zip, view, device }: { zip: NonNullable<PdpDemo["inline"]["zip"]>; view: DemoView; device: Device }) {
  const { typed } = view.inline;
  return (
    <div className="mt-3 flex gap-2">
      <span className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[10px] bg-white px-3 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]">
        <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 text-(--b-ink)/55" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          {badgeIcons.pin.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <span className={cn("truncate", typed ? "text-[14px] font-semibold tracking-[0.12em] text-(--b-ink)" : "text-[13px] text-(--b-ink)/50")}>{typed ?? zip.placeholder}</span>
      </span>
      <span className="relative flex h-10 shrink-0 items-center rounded-[10px] bg-(--b-ink) px-4 text-[13.5px] font-semibold text-white">
        {zip.button}
        {isTapping(view, zip.button, "page") && <Pointer device={device} pressing />}
      </span>
    </div>
  );
}
