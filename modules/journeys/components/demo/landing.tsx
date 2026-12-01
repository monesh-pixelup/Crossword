import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { BrandMark } from "../art/brand-mark";
import { ProductArt } from "../art/product-art";
import { StatusBar } from "./frames";
import { BagDrawer, DesktopHeader, PhoneHeader } from "./pdp";
import { type DemoView, isTapping } from "./script";
import { ChatPanel } from "./chat";
import { type Device, Pointer } from "./parts";
import { Asking, Done, Reveal, Sparkle } from "./widget";

type Landing = NonNullable<PdpDemo["landing"]>;
type StockBlock = NonNullable<Landing["stock"]>;
type Props = { demo: PdpDemo; landing: Landing; view: DemoView; brand: Brand };

/** The ad's colours, set as the --b-* properties the page and Crossword's note draw with, in place of the brand's. */
const adColors = (palette: Landing["palette"]) =>
  ({
    "--b-ink": palette.ink,
    "--b-accent": palette.accent,
    "--b-accent2": palette.accent2,
    "--b-paper": palette.paper,
    "--b-soft": palette.soft,
  }) as CSSProperties;

/** How many pairs are left, in words: in stock, a few left (under 5), or sold out. */
const stockWord = (left: number) => (left === 0 ? "Sold out" : left < 5 ? `${left} left` : "In stock");

const sizeName = (demo: PdpDemo, size: string) => [demo.sizes?.label.match(/\((\w+)\)/)?.[1], size].filter(Boolean).join(" ");

/* ------------------------------------------------------------------------------------------------------------------ */
/* The ad                                                                                                              */
/* ------------------------------------------------------------------------------------------------------------------ */

/**
 * The store's story ad on Instagram, drawn without Instagram's own marks: the progress line, the store's handle with
 * "Sponsored", then the ad itself in its own colours (its kicker, title and line over the pair, on a pale disc), and
 * its button at the foot. On the phone it fills the screen under the status bar; on desktop it stands in the middle of
 * the browser's dark page, as stories do there.
 */
export function AdScreen({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { landing } = demo;
  if (!landing) return null;
  if (device === "phone") {
    return (
      <div className="relative h-[740px] w-[360px] bg-black font-dm-sans">
        <StatusBar tone="light" time={view.clock} />
        <div className="absolute inset-x-0 top-[46px] bottom-[34px] overflow-hidden rounded-[12px]">
          <Story demo={demo} landing={landing} view={view} brand={brand} device="phone" />
        </div>
        <span className="absolute bottom-2 left-1/2 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-white/80" />
      </div>
    );
  }
  return (
    <div className="relative h-[600px] w-[1000px] bg-[#121212] font-dm-sans">
      <div className="absolute top-[30px] left-1/2 h-[540px] w-[304px] -translate-x-1/2 overflow-hidden rounded-[10px]">
        <Story demo={demo} landing={landing} view={view} brand={brand} device="desktop" />
      </div>
      {[
        { side: "left-[322px]", d: "M14 6l-6 6 6 6" },
        { side: "right-[322px]", d: "M10 6l6 6-6 6" },
      ].map(({ side, d }) => (
        <span key={side} className={cn("absolute top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[#262626]", side)}>
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d={d} />
          </svg>
        </span>
      ))}
      <svg aria-hidden viewBox="0 0 24 24" className="absolute top-5 right-6 size-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </div>
  );
}

function Story({ demo, landing, view, brand, device }: Props & { device: Device }) {
  const { product } = findProduct(demo.product);
  const { ad } = landing;
  const phone = device === "phone";
  return (
    <div className="relative size-full overflow-hidden bg-(--b-ink) text-white" style={adColors(landing.palette)}>
      <span className="absolute inset-x-2 top-2 h-[2.5px] overflow-hidden rounded-full bg-white/35">
        <span className="block h-full w-[42%] bg-white" />
      </span>
      <div className="absolute inset-x-3 top-[16px] flex items-center gap-2">
        <BrandMark brand={brand} size={phone ? 32 : 30} className="rounded-full shadow-[0_0_0_1.5px_rgba(255,255,255,0.9)]" />
        <span className="flex flex-col">
          <span className="text-[13px] leading-4 font-semibold">{ad.handle}</span>
          <span className="text-[11px] leading-[14px] text-white/75">Sponsored</span>
        </span>
        <span className="ml-auto flex items-center gap-3">
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
            <circle cx="5" cy="12" r="1.7" />
            <circle cx="12" cy="12" r="1.7" />
            <circle cx="19" cy="12" r="1.7" />
          </svg>
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </span>
      </div>
      <div className={cn("absolute inset-x-5", phone ? "top-[86px]" : "top-[78px]")}>
        <p className="text-[11px] leading-4 font-semibold tracking-[0.16em] text-(--b-accent2) uppercase">{ad.kicker}</p>
        <p
          className={cn("mt-1.5 font-semibold tracking-[-0.02em] text-(--b-paper)", phone ? "text-[50px] leading-[50px]" : "text-[44px] leading-[44px]")}
          style={{ fontFamily: brand.wordmark.font }}
        >
          {ad.title}
        </p>
        <p className={cn("mt-3 text-white/80", phone ? "w-[260px] text-[14px] leading-5" : "w-[230px] text-[13px] leading-[18px]")}>{ad.line}</p>
      </div>
      <span
        className={cn(
          "absolute left-1/2 -translate-x-1/2 rounded-full bg-[color-mix(in_srgb,var(--b-paper)_14%,transparent)] shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-paper)_22%,transparent)]",
          phone ? "top-[332px] size-[268px]" : "top-[278px] size-[232px]",
        )}
      />
      <ProductArt product={product} fit className={cn("absolute left-1/2 -translate-x-1/2", phone ? "top-[392px] h-[156px] w-[316px]" : "top-[330px] h-[132px] w-[268px]")} />
      <span
        className={cn(
          "absolute rounded-full bg-(--b-paper) px-3 py-1 text-[13px] leading-[18px] font-semibold text-(--b-ink)",
          phone ? "top-[548px] right-8" : "top-[460px] right-6",
        )}
      >
        {formatPrice(product.price)}
      </span>
      <div className={cn("absolute inset-x-0 flex flex-col items-center gap-1", phone ? "bottom-5" : "bottom-4")}>
        <svg aria-hidden viewBox="0 0 24 24" className="size-4 text-white/90" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 15 6-6 6 6" />
        </svg>
        <span className="relative flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-[14px] font-semibold text-[#111]">
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
          </svg>
          {ad.cta}
          {isTapping(view, ad.cta, "page") && <Pointer device={device} pressing />}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------------------------ */
/* The page built to match it                                                                                          */
/* ------------------------------------------------------------------------------------------------------------------ */

/**
 * The page Crossword builds for a visitor from the ad: desktop (1000 × 600) or phone (360 × 740). It takes the ad's
 * colours in place of the brand's (the store's header keeps its logo), and opens on the ad's words and product, with
 * Crossword's note beside them (on the phone, in a drawer that slides up from the foot of the screen). Below them, for
 * shoes, live stock of each model in the ad and a short piece on the style (the phone shows the stock first, and once
 * the shopper picks a size, the page scrolls to it); for a supplement, what a serving holds and the batch's lab
 * results (on the phone, once Crossword points to a result, the page scrolls past the hero to show both); for a page
 * built from a search ad, the product beside what the shopper takes now (on the phone, once Crossword points to a
 * row, the page scrolls to it). The bag opens over the page, as on a product page.
 */
export function LandingPage({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { landing } = demo;
  if (!landing) return null;
  return device === "phone" ? <LandingPhone demo={demo} landing={landing} view={view} brand={brand} /> : <LandingDesktop demo={demo} landing={landing} view={view} brand={brand} />;
}

/** The ad's kicker, title and line, then the pair's price beside the page's tags. */
function HeroWords({ demo, landing, brand, phone }: Omit<Props, "view"> & { phone?: boolean }) {
  const { product } = findProduct(demo.product);
  const { ad } = landing;
  return (
    <>
      <p className="text-[11px] leading-4 font-semibold tracking-[0.16em] text-(--b-accent2) uppercase">{ad.kicker}</p>
      <p
        className={cn("font-semibold tracking-[-0.02em] text-(--b-paper)", phone ? "mt-1 text-[34px] leading-[36px]" : "mt-1.5 text-[42px] leading-[44px]")}
        style={{ fontFamily: brand.wordmark.font }}
      >
        {ad.title}
      </p>
      <p className={cn("text-white/75", phone ? "mt-2 w-[250px] text-[13px] leading-[18px]" : "mt-2.5 text-[14px] leading-5")}>{ad.line}</p>
      <p className={cn("flex items-center gap-2", phone ? "mt-3" : "mt-4")}>
        <span className="text-[19px] leading-6 font-semibold text-(--b-paper)">{formatPrice(product.price)}</span>
        {demo.badges.map((b) => (
          <span key={b} className="rounded-full bg-[rgb(255_255_255/0.12)] px-2.5 py-[3px] text-[11.5px] leading-4 font-semibold text-white/90">
            {b}
          </span>
        ))}
      </p>
    </>
  );
}

/** The ad's pair, large, on a pale disc. */
function HeroPair({ demo, className, art }: { demo: PdpDemo; className: string; art: string }) {
  const { product } = findProduct(demo.product);
  return (
    <span className={cn("absolute", className)}>
      <span className="absolute inset-0 rounded-full bg-[color-mix(in_srgb,var(--b-paper)_14%,transparent)] shadow-[0_0_0_1px_color-mix(in_srgb,var(--b-paper)_22%,transparent)]" />
      <ProductArt product={product} fit className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", art)} />
    </span>
  );
}

/** Crossword's note: its heading, then its words and chips, or its closing line once the shopper has their answer. */
function NoteBody({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  if (view.page.fit === "done" && demo.inline.done) return <Done text={demo.inline.done} />;
  return (
    <>
      <p className="flex items-center gap-1.5 text-[11px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">
        <Sparkle className="size-3.5 text-(--b-accent)" />
        {demo.inline.title}
      </p>
      <Asking view={view} device={device} />
    </>
  );
}

/**
 * Live stock of one model from the ad: the pair, its maker, name, price and colour, then a box for each size, struck
 * through where it has sold out and dotted where few are left. Once the shopper picks a size, its box is ringed and a
 * line under the boxes gives that size's stock.
 */
function StockTile({ demo, model, sizes, picked }: { demo: PdpDemo; model: StockBlock["models"][number]; sizes: string[]; picked: string }) {
  const { product } = findProduct(model.product);
  const left = model.left[picked] ?? 0;
  return (
    <div className="flex min-w-0 flex-col rounded-[14px] bg-white p-2.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
      <span className="relative grid h-[78px] place-items-center rounded-[10px] bg-(--b-soft)">
        <ProductArt product={product} fit className="h-[62px] w-[88%]" />
      </span>
      <span className="mt-2 text-[9.5px] leading-[13px] font-semibold tracking-[0.12em] text-(--b-ink)/50 uppercase">{product.label}</span>
      <span className="flex items-baseline justify-between gap-2">
        <span className="truncate text-[13.5px] leading-[18px] font-semibold">{product.name}</span>
        <span className="text-[12.5px] leading-[18px] font-semibold">{formatPrice(product.price)}</span>
      </span>
      <span className="truncate text-[11.5px] leading-[15px] text-(--b-ink)/60">{product.variant}</span>
      <span className="mt-2 flex gap-1">
        {sizes.map((s) => {
          const n = model.left[s] ?? 0;
          return (
            <span
              key={s}
              className={cn(
                "relative grid h-6 flex-1 place-items-center rounded-[6px] text-[11px] font-semibold transition-shadow duration-300",
                n === 0 ? "bg-black/[0.04] text-(--b-ink)/30 line-through" : "bg-white text-(--b-ink)",
                s === picked ? "shadow-[0_0_0_1.5px_var(--b-ink)]" : n > 0 && "shadow-[0_0_0_1px_rgba(0,0,0,0.12)]",
              )}
            >
              {s}
              {n > 0 && n < 5 && <span className="absolute top-[3px] right-[3px] size-[5px] rounded-full bg-(--b-accent)" />}
            </span>
          );
        })}
      </span>
      <Reveal shown={Boolean(picked)} gap="mt-1.5">
        <span className="flex items-center gap-1.5 text-[11.5px] leading-4 font-semibold">
          <span className={cn("size-[7px] rounded-full", left === 0 ? "bg-black/25" : left < 5 ? "bg-(--b-accent)" : "bg-[#2f8a57]")} />
          {sizeName(demo, picked)}: {stockWord(left).toLowerCase()}
        </span>
      </Reveal>
    </div>
  );
}

/** The stock section: its title, a "Live" mark, then a tile per model (in a row that runs off the phone's edge). */
function Stock({ demo, stock, view, phone }: { demo: PdpDemo; stock: StockBlock; view: DemoView; phone?: boolean }) {
  return (
    <section className={phone ? "pt-5" : ""}>
      <p className={cn("flex items-center justify-between", phone && "px-4")}>
        <span className="text-[16px] leading-[22px] font-semibold">{stock.title}</span>
        <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-[3px] text-[11px] leading-4 font-semibold shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
          <span className="size-1.5 rounded-full bg-[#2f8a57] motion-safe:animate-pulse" />
          Live
        </span>
      </p>
      <div className={phone ? "mt-2.5 flex w-max gap-3 px-4" : "mt-2.5 grid grid-cols-3 gap-3"}>
        {stock.models.map((m) => (
          <div key={m.product} className={phone ? "w-[156px]" : "min-w-0"}>
            <StockTile demo={demo} model={m} sizes={stock.sizes} picked={view.page.size} />
          </div>
        ))}
      </div>
    </section>
  );
}

/** The short piece on the style the ad sells: its kicker, title and words. */
function StoryPiece({ story, brand, phone }: { story: NonNullable<Landing["story"]>; brand: Brand; phone?: boolean }) {
  return (
    <section className={phone ? "px-4 pt-6 pb-8" : ""}>
      <p className="text-[11px] leading-4 font-semibold tracking-[0.14em] text-(--b-accent) uppercase">{story.kicker}</p>
      <p className={cn("mt-1 font-semibold tracking-[-0.01em]", phone ? "text-[20px] leading-6" : "text-[22px] leading-[27px]")} style={{ fontFamily: brand.wordmark.font }}>
        {story.title}
      </p>
      <p className={cn("text-(--b-ink)/75", phone ? "mt-1.5 text-[13px] leading-[19px]" : "mt-2 text-[13.5px] leading-5")}>{story.body}</p>
    </section>
  );
}

/** A small tick, in the colour of the text around it. */
function Tick({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

/**
 * What a serving holds (`landing.formula`): its title and a tag on the format, then a row per extract (its strength as a
 * ratio on a disc, its name, the part of the mushroom it comes from, and how much a serving holds), then the line that
 * explains the ratio.
 */
function Formula({ formula, phone }: { formula: NonNullable<Landing["formula"]>; phone?: boolean }) {
  return (
    <section className={phone ? "px-4 pt-5" : "min-w-0"}>
      <p className="flex items-center justify-between gap-3">
        <span className="text-[16px] leading-[22px] font-semibold">{formula.title}</span>
        <span className="shrink-0 rounded-full bg-white px-2.5 py-[3px] text-[11px] leading-4 font-semibold shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">{formula.tag}</span>
      </p>
      <div className="mt-2.5 flex flex-col gap-2">
        {formula.items.map((item) => (
          <div key={item.name} className="flex items-center gap-3 rounded-[14px] bg-white px-3 py-2.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-(--b-soft) text-[12.5px] font-semibold tracking-[-0.01em]">{item.ratio}</span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[14px] leading-[18px] font-semibold">{item.name}</span>
              <span className="truncate text-[12px] leading-4 text-(--b-ink)/60">{item.part}</span>
            </span>
            <span className="shrink-0 text-[16px] leading-[22px] font-semibold">{item.amount}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[12px] leading-4 text-(--b-ink)/60">{formula.note}</p>
    </section>
  );
}

/**
 * The batch's lab results (`landing.lab`): the title with a link to the full report, the batch and who tested it when,
 * then a row per test with a tick and its result. The row Crossword's answer points to (`page.proof`) is ringed.
 */
function Lab({ lab, view, phone }: { lab: NonNullable<Landing["lab"]>; view: DemoView; phone?: boolean }) {
  return (
    <section className={phone ? "px-4 pt-6 pb-8" : "min-w-0"}>
      <p className="flex items-baseline justify-between gap-3">
        <span className="text-[16px] leading-[22px] font-semibold">{lab.title}</span>
        <span className="shrink-0 text-[12px] leading-4 font-semibold underline underline-offset-2">{lab.link}</span>
      </p>
      <p className="mt-0.5 text-[12px] leading-4 text-(--b-ink)/60">{lab.batch}</p>
      <div className="mt-2.5 flex flex-col gap-0.5 rounded-[14px] bg-white p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
        {lab.rows.map((row) => (
          <p
            key={row.test}
            className={cn(
              "flex items-center justify-between gap-3 rounded-[10px] px-2.5 py-[7px] text-[13px] leading-[18px] transition-[background-color,box-shadow] duration-300",
              view.page.proof === row.test && "bg-[color-mix(in_srgb,var(--b-ink)_6%,white)] shadow-[inset_0_0_0_1.5px_var(--b-ink)]",
            )}
          >
            <span className="text-(--b-ink)/75">{row.test}</span>
            <span className="flex items-center gap-1.5 font-semibold">
              <Tick className="size-3.5 text-[#2f8a57]" />
              {row.result}
            </span>
          </p>
        ))}
      </div>
    </section>
  );
}

/**
 * The product beside what the shopper takes now (`landing.compare`): its title, then a column for each, headed by its
 * drawing, its name and a line on the serving, and a row per fact; the product's column is tinted on desktop and set
 * in bold. The row Crossword's answer points to (`page.proof`, by its label) is ringed. On the phone each row's label
 * sits over its three values.
 */
function Compare({ demo, compare, view, phone }: { demo: PdpDemo; compare: NonNullable<Landing["compare"]>; view: DemoView; phone?: boolean }) {
  const { product } = findProduct(demo.product);
  const columns = phone ? "grid grid-cols-3 gap-x-2" : "grid grid-cols-[208px_repeat(3,minmax(0,1fr))] gap-x-3";
  return (
    <section className={phone ? "px-4 pt-5 pb-8" : "min-w-0"}>
      <p className="text-[16px] leading-[22px] font-semibold">{compare.title}</p>
      <div className="relative mt-2.5 rounded-[14px] bg-white p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
        {/* The product's column, tinted from its drawing to the last row, on the same grid as the rows. */}
        {!phone && (
          <div aria-hidden className={cn("pointer-events-none absolute inset-1.5 px-2.5", columns)}>
            <span />
            <span className="-mx-1.5 rounded-[10px] bg-[color-mix(in_srgb,var(--b-soft)_55%,transparent)]" />
          </div>
        )}
        <div className={cn("relative items-end px-2.5 pt-1.5 pb-2", columns)}>
          {!phone && <span />}
          {compare.columns.map((column, i) => (
            <span key={column.name} className={cn("flex min-w-0", phone ? "flex-col items-start gap-1.5" : "items-center gap-2.5")}>
              <ColumnArt art={column.art} product={product} />
              <span className="flex min-w-0 flex-col">
                <span className={cn("text-[13px] leading-[17px]", i === 0 ? "font-semibold" : "font-medium")}>{column.name}</span>
                <span className="text-[11.5px] leading-[15px] text-(--b-ink)/60">{column.sub}</span>
              </span>
            </span>
          ))}
        </div>
        {compare.rows.map((row) => (
          <div
            key={row.label}
            className={cn(
              "relative rounded-[10px] px-2.5 text-[13px] leading-[17px] transition-[background-color,box-shadow] duration-300",
              phone ? "py-2" : cn("items-center py-[7px]", columns),
              view.page.proof === row.label && "bg-[color-mix(in_srgb,var(--b-ink)_6%,transparent)] shadow-[inset_0_0_0_1.5px_var(--b-ink)]",
            )}
          >
            <span className={cn("text-(--b-ink)/70", phone && "mb-1 block text-[12px] leading-4")}>{row.label}</span>
            <span className={phone ? columns : "contents"}>
              {row.values.map((value, i) => (
                <span key={i} className={cn("min-w-0", i === 0 && "font-semibold")}>
                  {value}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[12px] leading-4 text-(--b-ink)/60">{compare.note}</p>
    </section>
  );
}

/** A column's drawing in the comparison: the product's own, a cup of coffee or a can. */
function ColumnArt({ art, product }: { art: NonNullable<Landing["compare"]>["columns"][number]["art"]; product: ReturnType<typeof findProduct>["product"] }) {
  if (art === "cup") return <CupArt />;
  if (art === "can") return <CanArt />;
  return <ProductArt product={product} fit className="h-10 w-5 shrink-0" />;
}

/** The light that rounds a cup or a can: dark at the edges, a soft shine left of the middle. */
function Rounding({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#000" stopOpacity={0.14} />
      <stop offset="0.28" stopColor="#fff" stopOpacity={0.32} />
      <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.22} />
    </linearGradient>
  );
}

/** A paper cup of coffee with no maker's marks: the lid with its sip hole, then the cup, narrowing, in a card sleeve. */
function CupArt() {
  const cup = "M11 22L49 22L44 94L16 94Z";
  return (
    <svg aria-hidden viewBox="0 0 60 100" className="h-10 w-6 shrink-0">
      <defs>
        <Rounding id="jd-cup-light" />
      </defs>
      <ellipse cx={30} cy={95} rx={16} ry={3} fill="#000" fillOpacity={0.12} />
      <path d={cup} fill="#fbf8f2" />
      <path d="M13.4 45L46.6 45L44.7 71L15.3 71Z" fill="#c4935f" />
      <path d={cup} fill="url(#jd-cup-light)" />
      <path d="M13 15L15 8.5C15.5 7 16.6 6 18.2 6L41.8 6C43.4 6 44.5 7 45 8.5L47 15Z" fill="#4a362c" />
      <rect x={8} y={14} width={44} height={8} rx={3} fill="#3b2a22" />
      <rect x={34} y={9} width={6} height={2.4} rx={1.2} fill="#1d1410" />
    </svg>
  );
}

/** A can of energy drink with no maker's marks: silver rims, a slate body, and a band with a bolt on it. */
function CanArt() {
  return (
    <svg aria-hidden viewBox="0 0 60 100" className="h-10 w-6 shrink-0">
      <defs>
        <Rounding id="jd-can-light" />
      </defs>
      <ellipse cx={30} cy={96} rx={15} ry={2.6} fill="#000" fillOpacity={0.12} />
      <rect x={16} y={4} width={28} height={5} rx={2.5} fill="#c9ced6" />
      <path d="M16 9L44 9L48 17L12 17Z" fill="#b3bac4" />
      <rect x={12} y={17} width={36} height={72} fill="#3a4157" />
      <rect x={12} y={44} width={36} height={22} fill="#2fb5a5" />
      <path d="M32.5 47L24.5 57.5L29.6 57.5L27.5 64L35.5 53.5L30.4 53.5Z" fill="#fff" />
      <path d="M12 89L48 89L45 94L15 94Z" fill="#b3bac4" />
      <path d="M16 9L44 9L48 17L48 89L45 94L15 94L12 89L12 17Z" fill="url(#jd-can-light)" />
    </svg>
  );
}

/**
 * The band at work for each habit (`landing.habits`): its title, then a tile per habit, a figure raising a hand to its
 * hair, face or mouth with the band on its wrist, over the habit's name and the movement. The tile Crossword points to
 * (`page.proof`) is ringed and its band buzzes. On the phone the tiles stack, the figure beside the words.
 */
function Habits({ habits, view, phone }: { habits: NonNullable<Landing["habits"]>; view: DemoView; phone?: boolean }) {
  return (
    <section className={phone ? "px-4 pt-5 pb-8" : "min-w-0"}>
      <p className="text-[16px] leading-[22px] font-semibold">{habits.title}</p>
      <div className={cn("mt-2.5 grid", phone ? "gap-2" : "grid-cols-3 gap-3")}>
        {habits.tiles.map((tile) => {
          const on = view.page.proof === tile.name;
          return (
            <div
              key={tile.name}
              className={cn(
                "overflow-hidden rounded-[14px] bg-white transition-shadow duration-300",
                phone && "flex items-center gap-3 p-1.5 pr-3",
                on ? "shadow-[0_0_0_1.5px_var(--b-ink)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.06)]",
              )}
            >
              <div className={cn("bg-[color-mix(in_srgb,var(--b-soft)_55%,white)]", phone ? "h-[80px] w-[120px] shrink-0 rounded-[10px]" : "h-[96px]")}>
                <HabitFigure spot={tile.spot} buzzing={on} />
              </div>
              <div className={phone ? "min-w-0" : "px-3 pt-2 pb-2.5"}>
                <p className="text-[13.5px] leading-[18px] font-semibold">{tile.name}</p>
                <p className="mt-0.5 text-[12px] leading-4 text-(--b-ink)/60">{tile.line}</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-[12px] leading-4 text-(--b-ink)/60">{habits.note}</p>
    </section>
  );
}

/**
 * Where the hand goes for each habit, and where the elbow is on the way there: out to the side for the hair, from the
 * shoulder; below the frame for the face and the mouth, so only the forearm shows.
 */
const reach = {
  hair: { hand: [97, 25], elbow: [134, 56] },
  face: { hand: [96, 47], elbow: [124, 118] },
  mouth: { hand: [84, 54], elbow: [102, 120] },
} as const;

/** No skin tone of anyone's: the figure is drawn in a soft lilac, its hair and sweater in the page's ink. */
const lilac = "#c8bdf6";

/**
 * A figure, head and shoulders, raising a hand to its hair, its face or its mouth, with the band on its wrist. A white
 * edge keeps the forearm clear of the head and body. Buzzing, the band glows, with two rings round it (they pulse where
 * motion is allowed).
 */
function HabitFigure({ spot, buzzing }: { spot: keyof typeof reach; buzzing: boolean }) {
  const [sx, sy] = [113, 84];
  const [ex, ey] = reach[spot].elbow;
  const [hx, hy] = reach[spot].hand;
  // The band sits across the forearm, just short of the hand.
  const length = Math.hypot(hx - ex, hy - ey);
  const [dx, dy] = [(hx - ex) / length, (hy - ey) / length];
  const [bx, by] = [hx - dx * 15, hy - dy * 15];
  const [ux, uy] = [dx * 5, dy * 5];
  const ring = "[transform-box:fill-box] [transform-origin:center]";
  return (
    <svg aria-hidden viewBox="0 0 160 104" className="mx-auto block h-full">
      <circle cx={80} cy={46} r={34} fill="var(--b-soft)" />
      <path d="M34 104C34 90 47 80 66 78L94 78C113 80 126 90 126 104Z" fill="var(--b-ink)" />
      <rect x={73} y={56} width={14} height={26} rx={6} fill={lilac} />
      <circle cx={80} cy={40} r={19} fill={lilac} />
      <path d="M61 40C61 25 70 18 81 18C93 18 100 27 99 39C95 33 88 30 80 30C71 30 65 34 61 40Z" fill="var(--b-ink)" />
      <path d={`M${ex} ${ey}L${hx} ${hy}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" />
      {ey < 104 && <path d={`M${sx} ${sy}L${ex} ${ey}`} stroke="var(--b-ink)" strokeWidth={14} strokeLinecap="round" />}
      <path d={`M${ex} ${ey}L${hx} ${hy}`} stroke={lilac} strokeWidth={10} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={7} fill={lilac} />
      {buzzing && (
        <g fill="none" stroke="var(--b-accent)">
          <circle cx={bx} cy={by} r={10} fill="var(--b-accent2)" fillOpacity={0.45} stroke="none" />
          <circle cx={bx} cy={by} r={12} strokeWidth={1.6} strokeOpacity={0.9} />
          <circle cx={bx} cy={by} r={18} strokeWidth={1.4} strokeOpacity={0.45} />
          <circle cx={bx} cy={by} r={12} strokeWidth={1.6} className={cn(ring, "opacity-0 motion-safe:animate-ping")} />
        </g>
      )}
      <path d={`M${bx - ux} ${by - uy}L${bx + ux} ${by + uy}`} stroke="var(--b-accent)" strokeWidth={13} />
      <circle cx={bx} cy={by} r={2.2} fill="var(--b-accent2)" />
    </svg>
  );
}

/** A doctor's initials, from their name: "Dr. Naomi Castellanos, MD" gives NC. */
function initials(name: string) {
  const words = name.replace(/^Dr\.?\s+/, "").split(",")[0].trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
}

/**
 * A clinic's program (`landing.clinic`): its doctors, each with their initials in a circle, their name and what they
 * practice, in a box with a line under it; then what's included, a row each with a tick and a line, and the prices
 * under them. The doctors' box, or the row Crossword points to (`page.proof`), is ringed. Desktop sets the two side by
 * side; the phone stacks them, the doctors first.
 */
function Clinic({ clinic, view, phone }: { clinic: NonNullable<Landing["clinic"]>; view: DemoView; phone?: boolean }) {
  const { doctors, included } = clinic;
  return (
    <div className={phone ? "flex flex-col gap-5 px-4 pt-5 pb-8" : "grid grid-cols-[318px_minmax(0,1fr)] gap-6"}>
      <section className="min-w-0">
        <p className="text-[16px] leading-[22px] font-semibold">{doctors.title}</p>
        <div
          className={cn(
            "mt-2.5 flex flex-col rounded-[14px] bg-white p-1.5 transition-shadow duration-300",
            view.page.proof === doctors.title ? "shadow-[0_0_0_1.5px_var(--b-ink)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.06)]",
          )}
        >
          {doctors.list.map((doctor) => (
            <div key={doctor.name} className="flex items-center gap-2.5 px-2 py-[5px]">
              <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-(--b-soft) text-[12px] font-semibold tracking-[0.02em]">
                {initials(doctor.name)}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[13.5px] leading-[18px] font-semibold">{doctor.name}</span>
                <span className="truncate text-[12px] leading-4 text-(--b-ink)/60">{doctor.line}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[12px] leading-4 text-(--b-ink)/60">{doctors.note}</p>
      </section>
      <section className="min-w-0">
        <p className="text-[16px] leading-[22px] font-semibold">{included.title}</p>
        <div className={cn("mt-2.5 grid gap-0.5 rounded-[14px] bg-white p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]", !phone && "grid-cols-2")}>
          {included.rows.map((row) => (
            <div
              key={row.label}
              className={cn(
                "flex gap-2 rounded-[10px] px-2.5 py-[7px] transition-[background-color,box-shadow] duration-300",
                view.page.proof === row.label && "bg-[color-mix(in_srgb,var(--b-ink)_6%,white)] shadow-[inset_0_0_0_1.5px_var(--b-ink)]",
              )}
            >
              <Tick className="mt-[2px] size-3.5 shrink-0 text-(--b-accent)" />
              <span className="flex min-w-0 flex-col">
                <span className="text-[13px] leading-[18px] font-semibold">{row.label}</span>
                <span className="text-[12px] leading-4 text-(--b-ink)/60">{row.line}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex flex-col gap-0.5 text-[12px] leading-4 text-(--b-ink)/70">
          {included.prices.map((line, i) => (
            <p key={line} className={i === 0 ? "text-[13.5px] leading-[18px] font-semibold text-(--b-ink)" : undefined}>
              {line}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}

function LandingDesktop({ demo, landing, view, brand }: Props) {
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)" style={adColors(landing.palette)}>
      <DesktopHeader demo={demo} view={view} brand={brand} />
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {/* With the comparison, the habits or a clinic under it the banner is 20 px taller, so the note's longest answer clears its foot. */}
        <section className={cn("relative overflow-hidden bg-(--b-ink) text-white", landing.compare || landing.habits || landing.clinic ? "h-[270px]" : "h-[250px]")}>
          <HeroPair demo={demo} className="top-1/2 left-[470px] size-[236px] -translate-x-1/2 -translate-y-1/2" art="h-[160px] w-[324px]" />
          <div className="relative flex h-full w-[290px] flex-col justify-center pl-8">
            <HeroWords demo={demo} landing={landing} brand={brand} />
          </div>
          <div className="absolute top-5 right-8 w-[300px]">
            <Reveal shown={view.page.fit !== "hidden"} gap="">
              <div className="rounded-[14px] bg-(--b-soft) p-3.5 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.45)]">
                <NoteBody demo={demo} view={view} device="desktop" />
              </div>
            </Reveal>
          </div>
        </section>
        {landing.stock ? (
          <div className="grid grid-cols-[250px_minmax(0,1fr)] gap-8 px-8 pt-5">
            {landing.story ? <StoryPiece story={landing.story} brand={brand} /> : <span />}
            <Stock demo={demo} stock={landing.stock} view={view} />
          </div>
        ) : landing.compare ? (
          <div className="px-8 pt-5">
            <Compare demo={demo} compare={landing.compare} view={view} />
          </div>
        ) : landing.habits ? (
          <div className="px-8 pt-5">
            <Habits habits={landing.habits} view={view} />
          </div>
        ) : landing.clinic ? (
          <div className="px-8 pt-5">
            <Clinic clinic={landing.clinic} view={view} />
          </div>
        ) : (
          // The formula in a narrow column, so the lab results take the right of the page, under the note.
          <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-6 px-8 pt-5">
            {landing.formula && <Formula formula={landing.formula} />}
            {landing.lab && <Lab lab={landing.lab} view={view} />}
          </div>
        )}
      </div>
      <BagDrawer demo={demo} view={view} brand={brand} product={findProduct(demo.product).product} device="desktop" />
      <ChatPanel demo={demo} view={view} brand={brand} device="desktop" />
    </div>
  );
}

/**
 * How far the phone's page scrolls under the drawer, once the shopper picks a size or Crossword points to a lab result,
 * a row of the comparison, a habit or a clinic's doctors: past the hero (318 px), to the live stock, to the formula
 * with the lab results under it, to the comparison, to the habits or to the doctors. With two extracts the formula is
 * 220 px tall, so all four results stay in view above the drawer.
 */
const phoneScroll = 318;
/**
 * On a clinic's page, how much further the phone scrolls to reach what's included: the doctors' block and the gap
 * after it.
 */
const pastDoctors = 236;

function LandingPhone({ demo, landing, view, brand }: Props) {
  const shown = view.page.fit !== "hidden";
  // On a clinic's page the doctors come first, so a row of what's included scrolls on past them.
  const included = landing.clinic?.included.rows.some((row) => row.label === view.page.proof);
  const scroll = view.page.proof || view.page.size ? phoneScroll + (included ? pastDoctors : 0) : 0;
  return (
    <div className="relative h-[740px] w-[360px] overflow-hidden bg-white font-dm-sans text-(--b-ink)" style={adColors(landing.palette)}>
      <PhoneHeader demo={demo} view={view} brand={brand} />
      <div className="absolute inset-x-0 top-[94px] bottom-0 overflow-hidden bg-(--b-paper)">
        <div className="transition-transform duration-700 ease-out" style={{ transform: scroll ? `translateY(-${scroll}px)` : undefined }}>
          <section className="relative h-[318px] overflow-hidden bg-(--b-ink) px-4 pt-5 text-white">
            <HeroPair demo={demo} className="top-[150px] left-1/2 size-[188px] -translate-x-1/2" art="h-[132px] w-[268px]" />
            <div className="relative">
              <HeroWords demo={demo} landing={landing} brand={brand} phone />
            </div>
          </section>
          {landing.stock && <Stock demo={demo} stock={landing.stock} view={view} phone />}
          {landing.story && <StoryPiece story={landing.story} brand={brand} phone />}
          {landing.formula && <Formula formula={landing.formula} phone />}
          {landing.lab && <Lab lab={landing.lab} view={view} phone />}
          {landing.compare && <Compare demo={demo} compare={landing.compare} view={view} phone />}
          {landing.habits && <Habits habits={landing.habits} view={view} phone />}
          {landing.clinic && <Clinic clinic={landing.clinic} view={view} phone />}
        </div>
      </div>
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 z-30 rounded-t-[22px] bg-white px-4 pt-2.5 pb-8 shadow-[0_-12px_40px_-14px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out",
          shown ? "translate-y-0" : "translate-y-full",
        )}
      >
        <span className="mx-auto block h-[5px] w-9 rounded-full bg-black/15" />
        <div className="mt-3">
          <NoteBody demo={demo} view={view} device="phone" />
        </div>
      </div>
      <BagDrawer demo={demo} view={view} brand={brand} product={findProduct(demo.product).product} device="phone" />
      <ChatPanel demo={demo} view={view} brand={brand} device="phone" />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}
