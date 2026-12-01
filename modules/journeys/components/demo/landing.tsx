import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { BrandMark } from "../art/brand-mark";
import { ProductArt } from "../art/product-art";
import { PageChat } from "./chat";
import { StatusBar } from "./frames";
import { BagDrawer, DesktopHeader, PhoneHeader } from "./pdp";
import { type DemoView, isTapping } from "./script";
import { type Device, Pointer } from "./parts";

type Landing = NonNullable<PdpDemo["landing"]>;
type Props = { demo: PdpDemo; landing: Landing; view: DemoView; brand: Brand };

/** The ad's colours, set as the --b-* properties the page and Crossword's chat draw with, in place of the brand's. */
const adColors = (palette: Landing["palette"]) =>
  ({
    "--b-ink": palette.ink,
    "--b-accent": palette.accent,
    "--b-accent2": palette.accent2,
    "--b-paper": palette.paper,
    "--b-soft": palette.soft,
  }) as CSSProperties;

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
        <BrandMark brand={brand} size={phone ? 32 : 30} round className="shadow-[0_0_0_1.5px_rgba(255,255,255,0.9)]" />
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
/* The page built from it                                                                                              */
/* ------------------------------------------------------------------------------------------------------------------ */

/**
 * The page Crossword builds for a visitor from the ad, as Storybook's adaptive pages draw it: desktop (1000 × 600) or
 * phone (360 × 740). It takes the ad's colours in place of the brand's (the store's header keeps its logo), and its
 * hero repeats the ad: the kicker in a pill, the title, the line and any pills, over the product, or for a page built
 * from a search ad, the product beside what the shopper takes now. Under the hero, Crossword's chat is set into the
 * page (a sheet across it on the phone), with its head, its welcome and its chips in view. Once the shopper says
 * something in it, the page scrolls the chat up to where their message and the answer are in view, with the product
 * above it, as Storybook's does (or the whole comparison); for an answer with a card, on up to just under the store's
 * header. The bag opens over the page.
 */
export function LandingPage({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { landing } = demo;
  if (!landing) return null;
  const phone = device === "phone";
  const { entries } = view.chat;
  const talked = entries.some((e) => e.from === "shopper");
  const card = Boolean(entries[entries.length - 1]?.card);
  // How far under the store's header the chat's top edge stops once the shopper talks: low enough to keep the product
  // or the comparison in view above it, cutting in the gap over it; for an answer with a card, just under the header.
  // The chat hangs from the hero's foot, so moving the hero up by its own height, less this, scrolls both, however many
  // lines the hero's words take.
  const stop = card ? (phone ? 12 : 9) : landing.compare ? (phone ? 220 : 215) : phone ? 118 : 146;
  const page = (
    <div className="relative transition-transform duration-700 ease-out" style={{ transform: talked ? `translateY(calc(${stop}px - 100%))` : undefined }}>
      <Hero demo={demo} landing={landing} view={view} brand={brand} phone={phone} />
      <PageChat
        demo={demo}
        view={view}
        brand={brand}
        device={device}
        className={cn("absolute top-full", phone ? "inset-x-4 h-[634px]" : "left-1/2 h-[574px] w-[480px] -translate-x-1/2")}
      />
    </div>
  );
  const product = findProduct(demo.product).product;
  if (phone) {
    return (
      <div className="relative h-[740px] w-[360px] overflow-hidden bg-(--b-paper) font-dm-sans text-(--b-ink)" style={adColors(landing.palette)}>
        <PhoneHeader demo={demo} view={view} brand={brand} />
        <div className="absolute inset-x-0 top-[94px] bottom-0 overflow-hidden">{page}</div>
        <BagDrawer demo={demo} view={view} brand={brand} product={product} device="phone" />
        <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
      </div>
    );
  }
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)" style={adColors(landing.palette)}>
      <DesktopHeader demo={demo} view={view} brand={brand} />
      <div className="relative min-h-0 flex-1 overflow-hidden">{page}</div>
      <BagDrawer demo={demo} view={view} brand={brand} product={product} device="desktop" />
    </div>
  );
}

/**
 * The hero: the ad's kicker in a pill in its accent, its title in the brand's lettering, its line, the pills (the
 * first in the accent), then the product on its shadow, or the comparison. The chat hangs from its foot.
 */
function Hero({ demo, landing, view, brand, phone }: Props & { phone: boolean }) {
  const { product } = findProduct(demo.product);
  const { ad, pills, compare } = landing;
  return (
    <section className={cn("flex flex-col items-center text-center", phone ? "px-4 pt-5 pb-3" : "px-8 pt-6 pb-4")}>
      <p className="flex h-[26px] items-center rounded-[6px] bg-(--b-accent2) px-3 text-[11.5px] leading-4 font-bold tracking-[0.08em] uppercase">{ad.kicker}</p>
      <p
        className={cn("font-semibold tracking-[-0.02em]", phone ? "mt-2 text-[30px] leading-[34px]" : "mt-2.5 text-[40px] leading-[44px]")}
        style={{ fontFamily: brand.wordmark.font }}
      >
        {ad.title}
      </p>
      <p className={cn("text-(--b-ink)/78", phone ? "mt-1.5 text-[14px] leading-5" : "mt-2 max-w-[680px] text-[16px] leading-6")}>{ad.line}</p>
      {pills && (
        <p className={cn("flex flex-wrap justify-center", phone ? "mt-3 gap-1.5" : "mt-3.5 gap-2")}>
          {pills.map((pill, i) => (
            <span
              key={pill}
              className={cn(
                "flex h-[29px] items-center rounded-full px-3 text-[13px] leading-[19px]",
                i === 0 ? "bg-(--b-accent2) font-medium" : "bg-white shadow-[0_0_0_1px_rgba(23,23,23,0.08)]",
              )}
            >
              {pill}
            </span>
          ))}
        </p>
      )}
      {compare ? (
        <Compare demo={demo} compare={compare} view={view} phone={phone} />
      ) : (
        <span className={cn("relative", phone ? "mt-3 h-[96px] w-[200px]" : "mt-4 h-[118px] w-[240px]")}>
          <span className="absolute inset-x-[18%] bottom-0 h-3 rounded-[50%] bg-black/15 blur-[6px]" />
          <ProductArt product={product} fit className="absolute inset-0 size-full" />
        </span>
      )}
    </section>
  );
}

/**
 * The product beside what the shopper takes now (`landing.compare`), in a white box: a column for each fact, then a
 * row each for the product and the others, drawn by their name and a line on the serving, the product's in bold. The
 * row Crossword's answer points to (`page.proof`, by its name) is ringed. Under the box, where the figures come from.
 */
function Compare({ demo, compare, view, phone }: { demo: PdpDemo; compare: NonNullable<Landing["compare"]>; view: DemoView; phone: boolean }) {
  const { product } = findProduct(demo.product);
  // On the phone the figures get two short lines each, so the drinks keep room for their names.
  const columns = cn("grid items-center", phone ? "grid-cols-[minmax(0,1fr)_70px_70px] gap-x-2" : "grid-cols-[minmax(0,1fr)_150px_150px] gap-x-3");
  return (
    <div className={cn("text-left", phone ? "mt-3 w-full" : "mt-4 w-[720px]")}>
      <div className="rounded-[14px] bg-white p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
        <p className={cn(columns, "px-2.5 pt-1 pb-0.5 text-[11.5px] leading-4 font-semibold whitespace-nowrap text-(--b-ink)/60")}>
          <span />
          {compare.heads.map((head) => (
            <span key={head}>{head}</span>
          ))}
        </p>
        {compare.rows.map((row, i) => (
          <div
            key={row.name}
            className={cn(
              columns,
              "rounded-[10px] px-2.5 py-1 text-[13px] leading-[17px] transition-[background-color,box-shadow] duration-300",
              view.page.proof === row.name && "bg-[color-mix(in_srgb,var(--b-ink)_6%,white)] shadow-[inset_0_0_0_1.5px_var(--b-ink)]",
            )}
          >
            <span className={cn("flex min-w-0 items-center", phone ? "gap-2" : "gap-2.5")}>
              <span className={cn("grid h-[34px] shrink-0 place-items-center", phone ? "w-5" : "w-[34px]")}>
                <ColumnArt art={row.art} product={product} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className={cn("truncate", i === 0 ? "font-semibold" : "font-medium")}>{row.name}</span>
                <span className="truncate text-[11.5px] leading-[15px] text-(--b-ink)/60">{row.sub}</span>
              </span>
            </span>
            {row.values.map((value, j) => (
              <span key={j} className={cn("min-w-0", phone && "text-[12.5px] leading-4", i === 0 && "font-semibold")}>
                {value}
              </span>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-2 text-[12px] leading-4 text-(--b-ink)/60">{compare.note}</p>
    </div>
  );
}

/** A row's drawing in the comparison: the product's own, a cup of coffee or a can. */
function ColumnArt({ art, product }: { art: NonNullable<Landing["compare"]>["rows"][number]["art"]; product: ReturnType<typeof findProduct>["product"] }) {
  if (art === "cup") return <CupArt />;
  if (art === "can") return <CanArt />;
  return <ProductArt product={product} fit className="h-[34px] w-5" />;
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
    <svg aria-hidden viewBox="0 0 60 100" className="h-[34px] w-5 shrink-0">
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
    <svg aria-hidden viewBox="0 0 60 100" className="h-[34px] w-5 shrink-0">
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
