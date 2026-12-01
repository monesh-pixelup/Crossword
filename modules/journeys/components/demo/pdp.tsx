import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { BrandMark, Wordmark } from "../art/brand-mark";
import { ProductArt } from "../art/product-art";
import { VideoStill } from "../art/video-still";
import { StatusBar } from "./frames";
import { type DemoView, inlineSpot, isTapping, shownProduct } from "./script";
import { BagOffer, ChatPanel, type Device, InlineFit, LookSection, Pointer } from "./widget";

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
};

function Sizes({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { hover, size, bag } = view.page;
  return (
    <div className={cn("grid gap-2", device === "phone" ? "grid-cols-7 gap-1.5" : "grid-cols-7")}>
      {demo.sizes.options.map((s) => {
        const selected = size === s;
        // A sold-out size the shopper picks stays struck through while the button offers the waitlist. Set any other
        // way (a pair held for them), the size is theirs.
        const soldOut = demo.sizes.soldOut?.includes(s) && (!selected || bag === "waitlist");
        const hovered = !selected && hover === s;
        const tapping = isTapping(view, s, "page");
        return (
          <span
            key={s}
            className={cn(
              "relative grid place-items-center rounded-[10px] font-medium transition-[background-color,color,box-shadow] duration-300",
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
            {(hovered || tapping) && <Pointer device={device} pressing={tapping} />}
          </span>
        );
      })}
    </div>
  );
}

/** WhatsApp's mark: the speech bubble with a handset, for the waitlist button. */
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

/** The add-to-bag button: dark, the brand's accent once the size is set, or WhatsApp green while it offers the waitlist. */
function AddToBag({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const { bag, size } = view.page;
  const waitlist = bag === "waitlist" ? demo.waitlist : undefined;
  const ready = bag === "ready";
  return (
    <span
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-[12px] text-[15px] font-semibold transition-colors duration-300",
        device === "phone" ? "h-12" : "h-[50px]",
        waitlist
          ? "bg-[#25d366] text-[#0b141a]"
          : ready
            ? "bg-(--b-accent) text-white motion-safe:animate-[jd-ready_1.6s_ease-in-out_infinite]"
            : "bg-(--b-ink) text-white",
      )}
    >
      {waitlist && <WhatsAppGlyph className="size-[19px]" />}
      {waitlist ?? (ready && size ? `Add to bag · ${size}` : "Add to bag")}
      {isTapping(view, waitlist ?? "Add to bag", "page") && <Pointer device={device} pressing />}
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
 * A line in the bag (and the checkout's order summary): the product's picture, maker, name and details, a tag such as
 * "Limited drop" under them, and its price. New lines rise into place.
 */
export function BagLine({ product, details, brand, tag, fresh }: { product: Props["product"]; details: string[]; brand: Brand; tag?: string; fresh?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3.5 border-b border-black/[0.07] py-3", fresh && "motion-safe:animate-[jd-in_400ms_ease-out]")}>
      <span className="grid h-[58px] w-[72px] shrink-0 place-items-center rounded-[11px] bg-(--b-soft) p-1.5">
        <ProductArt product={product} fit className="size-full" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        {product.label && <span className="text-[10px] leading-[14px] font-semibold tracking-[0.12em] text-(--b-ink)/50 uppercase">{product.label}</span>}
        <span className="truncate text-[14px] leading-[18px] font-semibold">{product.name}</span>
        {details.map((d) => (
          <span key={d} className="truncate text-[12px] leading-4 text-(--b-ink)/60">
            {d}
          </span>
        ))}
        {tag && (
          <span className="mt-1 self-start rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_30%,white)] px-2 py-px text-[10.5px] leading-4 font-semibold">{tag}</span>
        )}
      </span>
      <span className="self-start pt-3.5 text-[13.5px] font-semibold">{formatPrice(product.price, brand.currency)}</span>
    </div>
  );
}

/**
 * The bag, opened as a drawer: the page's shoe in the chosen size, then anything added, Crossword's note under them (a
 * demo whose component sits `at: "cart"`), and the subtotal and checkout button at its foot. On desktop it slides in
 * from the right over the dimmed page; on the phone it takes the whole screen under the status bar. Drawn only in a
 * demo that opens it.
 */
function BagDrawer({ demo, view, brand, product, device }: Props & { device: Device }) {
  const { cart, added, items, size } = view.page;
  if (!demo.steps.some((s) => s.page?.cart === "open")) return null;
  const open = cart === "open";
  const phone = device === "phone";
  const extras = added.map((id) => findProduct(id).product);
  const total = extras.reduce((sum, p) => sum + p.price, product.price);
  // "Select size (UK)" gives "UK 8".
  const system = demo.sizes.label.match(/\(([^)]+)\)/)?.[1];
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
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-5">
          <BagLine product={product} details={[product.variant ?? "", `${system ? `${system} ` : "Size "}${size} · Qty 1`].filter(Boolean)} brand={brand} />
          {extras.map((p) => (
            <BagLine key={p.id} product={p} details={[p.variant ?? "Qty 1"]} brand={brand} fresh />
          ))}
          <BagOffer demo={demo} view={view} brand={brand} device={device} />
        </div>
        <div className={cn("shrink-0 border-t border-black/[0.07] px-5 pt-3.5", phone ? "pb-7" : "pb-5")}>
          <p className="flex items-baseline justify-between">
            <span className="text-[14px] font-semibold">Subtotal</span>
            <span className="text-[16px] font-semibold">{formatPrice(total, brand.currency)}</span>
          </p>
          <p className="mt-0.5 text-[12px] text-(--b-ink)/55">{demo.note}</p>
          <span className="relative mt-3 flex h-12 items-center justify-center rounded-[12px] bg-(--b-ink) text-[15px] font-semibold text-white">
            Checkout
            {isTapping(view, "Checkout", "page") && <Pointer device={device} pressing />}
          </span>
        </div>
      </div>
    </>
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

/**
 * The banner a visitor from the store's video sees across the top of the product page (`demo.video`): a frame of the
 * video, then the channel and the pair it shows, by maker, name and colour. On desktop it takes the promo line's
 * place; on the phone it sits under the store's header, the maker left out.
 */
function VideoBanner({ demo, device }: { demo: PdpDemo; device: Device }) {
  if (!demo.video) return null;
  const { product } = findProduct(demo.product);
  const phone = device === "phone";
  return (
    <p className={cn("flex shrink-0 items-center justify-center bg-(--b-ink) text-white", phone ? "h-9 gap-2 px-4 text-[11.5px]" : "h-9 gap-2.5 text-[12.5px]")}>
      <VideoStill product={product} small className={cn("shrink-0 rounded-[4px] shadow-[0_0_0_1px_rgba(255,255,255,0.18)]", phone ? "h-[22px] w-[36px]" : "h-6 w-10")} />
      <span className="truncate">
        <span className="text-white/70">As seen on {demo.video.channel}:</span>{" "}
        <span className="font-semibold">
          {!phone && product.label && `${product.label} `}
          {product.name} ‘{product.variant}’
        </span>
      </span>
    </p>
  );
}

/** The store's header on desktop: the promo line (or the banner for a visitor from a video), then the logo, the menu (`active` marked) and the icons. */
export function DesktopHeader({ demo, view, brand, active }: { demo: PdpDemo; view: DemoView; brand: Brand; active?: string }) {
  return (
    <>
      {demo.video ? (
        <VideoBanner demo={demo} device="desktop" />
      ) : (
        brand.promo && <p className="grid h-[26px] shrink-0 place-items-center bg-(--b-ink) text-[11.5px] tracking-[0.02em] text-white/90">{brand.promo}</p>
      )}
      <nav className="flex h-14 shrink-0 items-center justify-between border-b border-black/[0.06] bg-white px-8">
        <span className="flex items-center gap-2.5">
          <BrandMark brand={brand} size={26} />
          <Wordmark brand={brand} size={19} />
        </span>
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
        <span className="flex items-center gap-2">
          <BrandMark brand={brand} size={22} />
          <Wordmark brand={brand} size={16} />
        </span>
        <BagIcon demo={demo} view={view} />
      </nav>
    </div>
  );
}

/** The main picture for each photo in the gallery: the first as drawn, the other side, a close-up of the upper. */
const photoArt = ["", "-scale-x-100", "origin-[45%_38%] scale-[1.5]", ""];

function PdpDesktop({ demo, view, brand, product }: Props) {
  // A styling section below the fold: the page scrolls down to it once it shows, under a header that stays put.
  const below = inlineSpot(demo) === "below";
  const { photo } = view.page;
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)">
      <DesktopHeader demo={demo} view={view} brand={brand} />

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className={cn(below && "transition-transform duration-700 ease-in-out", below && view.page.fit !== "hidden" && "-translate-y-[500px]")}>
          <div className="flex gap-9 px-8 pt-6">
            <div className="flex w-[452px] shrink-0 flex-col gap-3">
              <div className="relative h-[392px] overflow-hidden rounded-[18px] bg-(--b-soft)">
                {demo.video && photo === 3 ? (
                  <VideoStill product={product} channel={demo.video.channel} at={demo.video.length} className="size-full" />
                ) : (
                  <ProductArt product={product} className={cn("absolute top-[64px] left-1/2 w-[420px] -translate-x-1/2 transition-[scale] duration-700 ease-in-out", photoArt[photo])} />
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
                          i === 1 && "-scale-x-100",
                          i === 2 ? "top-[-20px] w-[200px] translate-x-[-30%]" : "top-0 w-[108px]",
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
              {product.variant && <p className="mt-0.5 text-[14px] text-(--b-ink)/60">{product.variant}</p>}
              <InlineFit demo={demo} view={view} device="desktop" at="name" />
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="flex items-baseline gap-2">
                  <span className="text-[22px] font-semibold">{formatPrice(product.price, brand.currency)}</span>
                  {brand.currency === "INR" && <span className="text-[12px] text-(--b-ink)/50">Incl. of all taxes</span>}
                </p>
                <Badges demo={demo} view={view} device="desktop" />
              </div>
              <InlineFit demo={demo} view={view} device="desktop" at="sizes" />
              <p className="mt-5 mb-2.5 flex items-center justify-between text-[13px]">
                <span className="font-semibold">{demo.sizes.label}</span>
                <span className="text-(--b-ink)/65 underline underline-offset-2">Size guide</span>
              </p>
              <Sizes demo={demo} view={view} device="desktop" />
              <div className="mt-3.5">
                <AddToBag demo={demo} view={view} device="desktop" />
              </div>
              <InlineFit demo={demo} view={view} device="desktop" at="bag" />
              <p className="mt-2.5 flex items-center gap-2 text-[12.5px] text-(--b-ink)/60">
                <Icon d={icons.truck} className="size-4" />
                {demo.note}
              </p>
            </div>
          </div>
          {below && (
            <>
              <LookSection demo={demo} view={view} brand={brand} device="desktop" />
              <MoreDetails device="desktop" />
            </>
          )}
        </div>
      </div>

      <BagDrawer demo={demo} view={view} brand={brand} product={product} device="desktop" />
      <ChatPanel demo={demo} view={view} brand={brand} device="desktop" />
    </div>
  );
}

// How far the phone's page scrolls: once the on-page component opens, so the sizes, the component and the button are in
// view. A closed badge needs less: none above the sizes, and just enough under the button to show it with the shoe.
// A styling section below the fold takes the page down to it.
const phoneScroll = { none: "translate-y-0", badge: "-translate-y-[64px]", open: "-translate-y-[232px]", below: "-translate-y-[626px]" };

function PdpPhone({ demo, view, brand, product }: Props) {
  const { fit, photo, size } = view.page;
  const spot = inlineSpot(demo);
  // A note under the name shows with the pictures above it, until a size is set.
  const scroll =
    fit === "hidden"
      ? "none"
      : spot === "below"
        ? "below"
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

      <div className={cn("absolute inset-x-0 bottom-0 overflow-hidden bg-(--b-paper)", demo.video ? "top-[130px]" : "top-[94px]")}>
        <div className={cn("transition-transform duration-700 ease-in-out", phoneScroll[scroll])}>
          {brand.promo && !demo.video && <p className="grid h-7 place-items-center bg-(--b-ink) px-3 text-center text-[10.5px] text-white/90">{brand.promo}</p>}
          <div className="relative h-[268px] overflow-hidden bg-(--b-soft)">
            {demo.video && photo === 3 ? (
              <VideoStill product={product} channel={demo.video.channel} at={demo.video.length} className="size-full" />
            ) : (
              <ProductArt product={product} className={cn("absolute top-[52px] left-1/2 w-[330px] -translate-x-1/2 transition-[scale] duration-700 ease-in-out", photoArt[photo])} />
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
            {product.variant && <p className="text-[13px] text-(--b-ink)/60">{product.variant}</p>}
            <InlineFit demo={demo} view={view} device="phone" at="name" />
            <p className="mt-2 flex items-baseline gap-2">
              <span className="text-[19px] font-semibold">{formatPrice(product.price, brand.currency)}</span>
              {brand.currency === "INR" && <span className="text-[11px] text-(--b-ink)/50">Incl. of all taxes</span>}
            </p>
            <div className="mt-2">
              <Badges demo={demo} view={view} device="phone" />
            </div>
            <InlineFit demo={demo} view={view} device="phone" at="sizes" />
            <p className="mt-4 mb-2 flex items-center justify-between text-[12.5px]">
              <span className="font-semibold">{demo.sizes.label}</span>
              <span className="text-(--b-ink)/65 underline underline-offset-2">Size guide</span>
            </p>
            <Sizes demo={demo} view={view} device="phone" />
            <div className="mt-3">
              <AddToBag demo={demo} view={view} device="phone" />
            </div>
            <InlineFit demo={demo} view={view} device="phone" at="bag" />
            <p className="mt-2.5 flex items-center gap-2 text-[11.5px] text-(--b-ink)/60">
              <Icon d={icons.truck} className="size-4" />
              {demo.note}
            </p>
          </div>
          {spot === "below" && (
            <>
              <LookSection demo={demo} view={view} brand={brand} device="phone" />
              <MoreDetails device="phone" />
            </>
          )}
        </div>
      </div>

      <BagDrawer demo={demo} view={view} brand={brand} product={product} device="phone" />
      <ChatPanel demo={demo} view={view} brand={brand} device="phone" />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}
