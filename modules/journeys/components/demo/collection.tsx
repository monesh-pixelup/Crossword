import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { ProductArt } from "../art/product-art";
import { BagDrawer, DesktopHeader, Icon, PhoneHeader } from "./pdp";
import { type DemoView, inlineSpot, isTapping } from "./script";
import { ChatPanel } from "./chat";
import { type Device, Pointer } from "./parts";
import { AskButton } from "./pieces";
import { InlineFit, Sparkle } from "./widget";

type Collection = NonNullable<PdpDemo["collection"]>;
type Mood = NonNullable<Collection["mood"]>;
type Props = { demo: PdpDemo; collection: Collection; view: DemoView; brand: Brand };

/**
 * A collection's page with Crossword on it: desktop (1000 × 600, the heading, filters and sort order over a grid four
 * across) or phone (360 × 740, two across). At the start the page is scrolled part way down, and Crossword's note opens
 * between two rows. Once Crossword sorts the page, it goes back to its top: the note first, then its picks, each
 * tagged, then the rest. With `door`, Storybook's Ask AI Button stands beside the heading, which stays in view as the
 * page scrolls. A look's page (`collection.mood`) is drawn its own way: see LookDesktop and LookPhone.
 */
export function CollectionPage({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { collection } = demo;
  if (!collection) return null;
  const { mood } = collection;
  if (mood) {
    return device === "phone" ? (
      <LookPhone demo={demo} collection={collection} mood={mood} view={view} brand={brand} />
    ) : (
      <LookDesktop demo={demo} collection={collection} mood={mood} view={view} brand={brand} />
    );
  }
  return device === "phone" ? (
    <CollectionPhone demo={demo} collection={collection} view={view} brand={brand} />
  ) : (
    <CollectionDesktop demo={demo} collection={collection} view={view} brand={brand} />
  );
}

const heart = "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z";
const chevron = "m7 10 5 5 5-5";
const sliders = "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4";

// A fashion store's filters, offered besides the ones the shopper has set; a collection can name its own (`more`).
const moreFilters = ["Price", "Style", "Brand", "Color"];

function Pill({ children, set, phone }: { children: ReactNode; set?: boolean; phone?: boolean }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center gap-1 rounded-full font-medium whitespace-nowrap",
        phone ? "px-2.5 py-[5px] text-[12px] leading-4" : "px-3 py-[6px] text-[12.5px] leading-4",
        set ? "bg-(--b-ink) text-white" : "bg-white text-(--b-ink) shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]",
      )}
    >
      {children}
    </span>
  );
}

/**
 * The sort order: the store's own, or Crossword's once it has sorted the page (marked with its sparkle). A look's page
 * is in Crossword's order from the start.
 */
function Sort({ collection, view, phone }: { collection: Collection; view: DemoView; phone?: boolean }) {
  const sorted = view.page.sorted;
  const crossword = sorted || Boolean(collection.mood);
  return (
    <span
      className={cn(
        "flex shrink-0 items-center gap-1.5 rounded-full whitespace-nowrap transition-colors duration-500",
        phone ? "px-2.5 py-[5px] text-[12px] leading-4" : "px-3 py-[6px] text-[12.5px] leading-4",
        crossword ? "bg-(--b-soft)" : "bg-transparent",
      )}
    >
      {crossword && <Sparkle className="size-3.5 text-(--b-accent)" />}
      <span className="text-(--b-ink)/60">Sort:</span>
      <span className="font-semibold">{sorted ? collection.sorted : collection.sort}</span>
    </span>
  );
}

/**
 * A product in a grid or a row: its picture (with a tag and a heart), its maker, name and price. A pick is ringed and
 * tagged. The home page draws its rows with it too, their pictures `short`.
 */
export function ProductTile({ id, pick = false, tag: word, short = false, view, device }: { id: string; pick?: boolean; tag?: string; short?: boolean; view: DemoView; device: Device }) {
  const { product } = findProduct(id);
  const phone = device === "phone";
  const tag = pick ? "Picked for you" : word;
  return (
    <div className="relative flex min-w-0 flex-col">
      <div
        className={cn(
          "relative overflow-hidden rounded-[14px] bg-white",
          short ? "h-[106px]" : phone ? "h-[124px]" : "h-[150px]",
          pick ? "shadow-[0_0_0_2px_var(--b-accent)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.05)]",
        )}
      >
        {/* A shoe fills the tile's width; a taller drawing (a jar, a bottle) stops short of its top and foot. */}
        <ProductArt product={product} fit className="absolute top-[54%] left-1/2 max-h-[80%] w-[76%] -translate-x-1/2 -translate-y-1/2" />
        {tag && (
          <span
            className={cn(
              "absolute top-2 left-2 flex items-center gap-1 rounded-full px-2 py-[3px] font-semibold",
              phone ? "text-[10px] leading-3" : "text-[10.5px] leading-[13px]",
              pick ? "bg-(--b-ink) text-white" : "bg-[color-mix(in_srgb,var(--b-accent2)_30%,white)] text-(--b-ink)",
            )}
          >
            {pick && <Sparkle className="size-3 text-(--b-accent)" />}
            {tag}
          </span>
        )}
        <span className="absolute top-1.5 right-1.5 grid size-7 place-items-center text-(--b-ink)/70">
          <Icon d={heart} className="size-4" />
        </span>
      </div>
      <p className={cn("mt-2 truncate font-semibold tracking-[0.12em] text-(--b-ink)/50 uppercase", phone ? "text-[9.5px] leading-3" : "text-[10.5px] leading-[13px]")}>
        {product.label}
      </p>
      <p className={cn("mt-0.5 truncate font-semibold", phone ? "text-[13px] leading-[17px]" : "text-[13.5px] leading-[18px]")}>{product.name}</p>
      <p className={cn("truncate text-(--b-ink)/60", phone ? "text-[11.5px] leading-4" : "text-[12px] leading-4")}>{product.variant}</p>
      <p className={cn("mt-1 font-semibold", phone ? "text-[12.5px] leading-4" : "text-[13px] leading-4")}>{formatPrice(product.price)}</p>
      {isTapping(view, product.name, "page") && <Pointer device={device} pressing />}
    </div>
  );
}

/**
 * The grid. Before Crossword sorts it, the rows in view, the page scrolled so the first is half under the filters,
 * with the note after the first row; then, sorted, the note at the top, the picks and the rest.
 */
function Grid({ demo, collection, view, device }: Props & { device: Device }) {
  const phone = device === "phone";
  const columns = phone ? 2 : 4;
  const grid = phone ? "grid grid-cols-2 gap-3" : "grid grid-cols-4 gap-4";
  const tile = (id: string, pick = false) => <ProductTile key={id} id={id} pick={pick} tag={collection.tags?.[id]} view={view} device={device} />;
  if (view.page.sorted) {
    // While the chat is open over the first two columns on desktop, three picks or fewer start beside it, where the
    // shopper sees them, two to a row; once it closes, they move back to the start of the grid.
    const beside = !phone && view.page.panel !== "closed" && collection.picks.length <= 3;
    return (
      <div key="sorted" className={cn("motion-safe:animate-[jd-in_400ms_ease-out]", phone ? "px-4 pt-0.5" : "px-8 pt-1")}>
        <InlineFit demo={demo} view={view} device={device} at="grid" />
        <div className={cn(grid, phone ? "mt-3" : "mt-4")}>
          {beside && <div aria-hidden className="col-span-2" />}
          {collection.picks.slice(0, 2).map((id) => tile(id, true))}
          {beside && collection.picks.length > 2 && <div aria-hidden className="col-span-2" />}
          {collection.picks.slice(2).map((id) => tile(id, true))}
          {collection.rest.map((id) => tile(id))}
        </div>
      </div>
    );
  }
  const [first, ...more] = (phone && collection.phone) || collection.rows.map((row) => row.slice(0, columns));
  // The shopper has scrolled down the grid, unless the collection is four products or fewer: a row on desktop and two
  // on the phone, which fit the screen as they are.
  const scrolled = collection.count > 4;
  return (
    <div
      key="browsing"
      className={cn(phone ? "px-4 pt-3" : "px-8 pt-4", scrolled && (phone ? "-translate-y-[104px]" : "-translate-y-[116px]"))}
    >
      <div className={grid}>{first.map((id) => tile(id))}</div>
      <InlineFit demo={demo} view={view} device={device} at="grid" />
      {more.map((row) => (
        <div key={row.join()} className={cn(grid, phone ? "mt-3" : "mt-4")}>
          {row.map((id) => tile(id))}
        </div>
      ))}
    </div>
  );
}

function CollectionDesktop({ demo, collection, view, brand }: Props) {
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)">
      <DesktopHeader demo={demo} view={view} brand={brand} active={collection.title} />
      <div className="relative z-[1] flex h-16 shrink-0 items-center justify-between gap-6 border-b border-black/[0.06] bg-(--b-paper) px-8">
        <span className="flex items-center gap-5">
          <p className="flex items-baseline gap-2.5">
            <span className="text-[24px] leading-7 font-semibold tracking-[-0.01em]" style={{ fontFamily: brand.wordmark.font }}>
              {collection.title}
            </span>
            <span className="text-[13px] text-(--b-ink)/55">{collection.count}{` ${collection.unit ?? "styles"}`}</span>
          </p>
          {collection.door && <AskButton label={collection.door} view={view} device="desktop" />}
        </span>
        <span className="flex items-center gap-2">
          {collection.filters.map((f) => (
            <Pill key={f} set>
              {f}
              <Icon d="m7 7 10 10M17 7 7 17" className="size-3.5" />
            </Pill>
          ))}
          {(collection.more ?? moreFilters).map((f) => (
            <Pill key={f}>
              {f}
              <Icon d={chevron} className="size-3.5 text-(--b-ink)/60" />
            </Pill>
          ))}
          <span className="mx-1.5 h-5 w-px bg-black/10" />
          <Sort collection={collection} view={view} />
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Grid demo={demo} collection={collection} view={view} brand={brand} device="desktop" />
      </div>
      <BagDrawer demo={demo} view={view} brand={brand} product={findProduct(demo.product).product} device="desktop" />
      <ChatPanel demo={demo} view={view} brand={brand} device="desktop" />
    </div>
  );
}

function CollectionPhone({ demo, collection, view, brand }: Props) {
  return (
    <div className="relative h-[740px] w-[360px] bg-white font-dm-sans text-(--b-ink)">
      <PhoneHeader demo={demo} view={view} brand={brand} />
      <div className="absolute inset-x-0 top-[94px] bottom-0 flex flex-col overflow-hidden bg-(--b-paper)">
        {/* The promo line has scrolled away with the page, and is back once the page returns to its top. */}
        {view.page.sorted && brand.promo && <p className="grid h-7 shrink-0 place-items-center bg-(--b-ink) px-3 text-center text-[10.5px] text-white/90">{brand.promo}</p>}
        <div className="relative z-[1] shrink-0 border-b border-black/[0.06] bg-(--b-paper) px-4 pt-3 pb-2.5">
          {/* With a door, the count sits beside the heading, and the door at the row's end. */}
          <div className="flex items-center justify-between">
            <p className={cn("flex items-baseline", collection.door ? "gap-2" : "w-full justify-between")}>
              <span className="text-[21px] leading-[26px] font-semibold tracking-[-0.01em]" style={{ fontFamily: brand.wordmark.font }}>
                {collection.title}
              </span>
              <span className="text-[12px] text-(--b-ink)/55">{collection.count}{` ${collection.unit ?? "styles"}`}</span>
            </p>
            {collection.door && <AskButton label={collection.door} small view={view} device="phone" />}
          </div>
          <div className="mt-2 flex items-center gap-1.5 overflow-hidden">
            <Pill phone>
              <Icon d={sliders} className="size-3.5" />
              Filter
            </Pill>
            {collection.filters.map((f) => (
              <Pill key={f} set phone>
                {f}
              </Pill>
            ))}
            <Sort collection={collection} view={view} phone />
          </div>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <Grid demo={demo} collection={collection} view={view} brand={brand} device="phone" />
        </div>
      </div>
      <BagDrawer demo={demo} view={view} brand={brand} product={findProduct(demo.product).product} device="phone" />
      <ChatPanel demo={demo} view={view} brand={brand} device="phone" />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}

/* A look's page ---------------------------------------------------------------------------------------------------- */

type LookProps = Props & { mood: Mood };

/** A closed ring round (cx, cy), `r` out from it and twice as wide as it is tall, rippled like a contour on a map. */
function ring(cx: number, cy: number, r: number, k: number) {
  const n = 14;
  const points = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const d = r * (1 + 0.13 * Math.sin(3 * a + k) + 0.06 * Math.sin(5 * a - 2 * k));
    return [Math.round(cx + 2 * d * Math.cos(a)), Math.round(cy + d * Math.sin(a))];
  });
  const at = (i: number) => points[(i + n) % n];
  // Through every point, smoothly: a Catmull-Rom curve, drawn as cubic Béziers. Whole numbers, so the server and the
  // browser draw the same path.
  const curves = points.map((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6].map(Math.round);
    const c2 = [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6].map(Math.round);
    return `C${c1.join(" ")} ${c2.join(" ")} ${c.join(" ")}`;
  });
  return `M${points[0].join(" ")}${curves.join("")}Z`;
}

/** Rings round a few summits: [x, y, how many rings]. */
const rings = (summits: [number, number, number][]) =>
  summits.flatMap(([cx, cy, count]) => Array.from({ length: count }, (_, i) => ring(cx, cy, 16 + i * 22, i * 0.8 + cx / 90)));

// The band's contour lines, drawn once: for the desktop band (1000 × 184) and the phone's (360 × 266).
const contours = { wide: rings([[120, 160, 5], [560, -24, 4], [930, 170, 5]]), tall: rings([[310, 30, 4], [20, 250, 5]]) };

/** The band at the top of a look's page: its name, what it means and a line under that, then a card per shape it comes in. */
function MoodBand({ mood, brand, phone }: { mood: Mood; brand: Brand; phone?: boolean }) {
  const view = phone ? "0 0 360 266" : "0 0 1000 184";
  return (
    <div
      className={cn("relative shrink-0 overflow-hidden border-b border-black/[0.06]", phone ? "h-[266px] px-4 pt-3.5" : "flex h-[184px] items-center gap-6 px-8")}
      style={{ background: `color-mix(in srgb, ${mood.tone} 10%, var(--b-paper))` }}
    >
      <svg aria-hidden viewBox={view} preserveAspectRatio="none" className="absolute inset-0 size-full">
        <g fill="none" stroke={mood.tone} strokeOpacity={0.24} strokeWidth={1.1}>
          {(phone ? contours.tall : contours.wide).map((d) => (
            <path key={d} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
      <div className={cn("relative", !phone && "w-[318px] shrink-0")}>
        <p className={cn("flex items-center gap-1.5 font-semibold tracking-[0.14em] text-(--b-accent) uppercase", phone ? "text-[10.5px] leading-4" : "text-[11px] leading-4")}>
          <Sparkle className="size-3" />
          The edit
        </p>
        <p
          className={cn("font-semibold tracking-[-0.01em]", phone ? "mt-0.5 text-[24px] leading-[30px]" : "mt-1 text-[30px] leading-[36px]")}
          style={{ fontFamily: brand.wordmark.font }}
        >
          {mood.title}
        </p>
        <p className={cn("text-(--b-ink)/75", phone ? "mt-1 text-[13px] leading-[18px]" : "mt-1.5 text-[13.5px] leading-[19px]")}>{mood.line}</p>
        <p className={cn("text-(--b-ink)/55", phone ? "mt-1.5 text-[11.5px] leading-4" : "mt-2 text-[12px] leading-4")}>{mood.meta}</p>
      </div>
      <div className={cn("relative grid grid-cols-3", phone ? "mt-3 gap-2" : "min-w-0 flex-1 gap-3")}>
        {mood.styles.map((s) => (
          <StyleCard key={s.name} style={s} phone={phone} />
        ))}
      </div>
    </div>
  );
}

/**
 * One shape the look comes in: one of its products, drawn on a panel in the shoe's colour (a piece of jewelry, which
 * has none, on the brand's soft colour), its name and (on desktop) a line on it.
 */
function StyleCard({ style, phone }: { style: Mood["styles"][number]; phone?: boolean }) {
  const { product } = findProduct(style.product);
  const panel = product.colors.upper ? `color-mix(in srgb, ${product.colors.upper} 24%, white)` : "color-mix(in srgb, var(--b-soft) 70%, white)";
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-[12px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_1px_2px_rgba(0,0,0,0.05)]">
      <span className={cn("relative block", phone ? "h-[54px]" : "h-[74px]")} style={{ background: panel }}>
        <ProductArt
          product={product}
          fit
          className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", phone ? "h-[44px] w-[86px]" : "h-[62px] w-[132px]")}
        />
      </span>
      <span className={cn("flex flex-col", phone ? "px-2 pt-1.5 pb-2" : "px-3 pt-2 pb-2.5")}>
        <span className={cn("font-semibold", phone ? "text-[11.5px] leading-[14px]" : "text-[12.5px] leading-4")}>{style.name}</span>
        {!phone && <span className="mt-0.5 text-[11px] leading-[14px] text-(--b-ink)/60">{style.line}</span>}
      </span>
    </div>
  );
}

/** The filters and the sort order under the band: how many products the page holds, the filters set, the others. */
function LookToolbar({ collection, view, phone }: { collection: Collection; view: DemoView; phone?: boolean }) {
  const { filter } = collection;
  const filtered = view.page.filtered && filter;
  const set = filtered ? [...collection.filters, filter.label] : collection.filters;
  if (phone) {
    return (
      <div className="flex items-center gap-1.5 overflow-hidden border-b border-black/[0.06] px-4 py-2.5">
        <Pill phone>
          <Icon d={sliders} className="size-3.5" />
          Filter
        </Pill>
        {set.map((f) => (
          <Pill key={f} set phone>
            {f}
          </Pill>
        ))}
        <Sort collection={collection} view={view} phone />
      </div>
    );
  }
  return (
    <div className="relative z-[1] flex h-[52px] shrink-0 items-center justify-between gap-4 border-b border-black/[0.06] px-8">
      <span className="flex items-center gap-2">
        <span className="mr-1 text-[13px] text-(--b-ink)/55">{filtered ? filter.count : collection.count}{` ${collection.unit ?? "styles"}`}</span>
        {set.map((f) => (
          <Pill key={f} set>
            {f}
            <Icon d="m7 7 10 10M17 7 7 17" className="size-3.5" />
          </Pill>
        ))}
        {(collection.more ?? moreFilters).map((f) => (
          <Pill key={f}>
            {f}
            <Icon d={chevron} className="size-3.5 text-(--b-ink)/60" />
          </Pill>
        ))}
      </span>
      <Sort collection={collection} view={view} />
    </div>
  );
}

/**
 * A look's grid: Crossword's note first, two products wide (the whole row on the phone), then the products: the edit's
 * own, those that pass the note's filter, or its picks, ringed, then the rest. A look whose chat does the narrowing has
 * no note: its products start the grid, and on desktop, while the chat is open over its first two columns, they move
 * over to start beside it, where the shopper sees them change.
 */
function LookGrid({ demo, collection, view, device }: Props & { device: Device }) {
  const phone = device === "phone";
  const { sorted, filtered } = view.page;
  const ids = sorted ? [...collection.picks, ...collection.rest] : filtered && collection.filter ? collection.filter.products : collection.rows.flat();
  // Each change to what the grid holds brings its products in afresh.
  const holds = sorted ? "sorted" : filtered ? "filtered" : "edit";
  const beside = !phone && view.page.panel !== "closed";
  return (
    <div className={cn("grid", phone ? "grid-cols-2 gap-3 px-4 pt-3" : "grid-cols-4 gap-4 px-8 pt-4")}>
      {inlineSpot(demo) === "grid" ? (
        <div className="col-span-2">
          <InlineFit demo={demo} view={view} device={device} at="grid" cell />
        </div>
      ) : (
        beside && <div aria-hidden className="col-span-2" />
      )}
      {ids.map((id) => (
        <div key={`${holds}-${id}`} className="min-w-0 motion-safe:animate-[jd-in_400ms_ease-out]">
          <ProductTile id={id} pick={sorted && collection.picks.includes(id)} tag={collection.tags?.[id]} view={view} device={device} />
        </div>
      ))}
    </div>
  );
}

/**
 * A look's page on desktop: the band, the filters, then the grid, with the note beside the first two products. A step
 * that opens the bag slides it in over the page.
 */
function LookDesktop({ demo, collection, mood, view, brand }: LookProps) {
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)">
      <DesktopHeader demo={demo} view={view} brand={brand} active={collection.title} />
      <MoodBand mood={mood} brand={brand} />
      <LookToolbar collection={collection} view={view} />
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <LookGrid demo={demo} collection={collection} view={view} brand={brand} device="desktop" />
      </div>
      <BagDrawer demo={demo} view={view} brand={brand} product={findProduct(demo.product).product} device="desktop" />
      <ChatPanel demo={demo} view={view} brand={brand} device="desktop" />
    </div>
  );
}

/**
 * A look's page on the phone: the band, the filters and the note, with the products below. Once the note has narrowed
 * the page, it scrolls down past the band, so the filters sit at the top of the screen with the note and the products
 * under them. A step that opens the bag slides it in over the page.
 */
function LookPhone({ demo, collection, mood, view, brand }: LookProps) {
  const scrolled = view.page.filtered || view.page.sorted;
  return (
    <div className="relative h-[740px] w-[360px] bg-white font-dm-sans text-(--b-ink)">
      <PhoneHeader demo={demo} view={view} brand={brand} />
      <div className="absolute inset-x-0 top-[94px] bottom-0 overflow-hidden bg-(--b-paper)">
        <div className={cn("transition-transform duration-700 ease-in-out", scrolled && "-translate-y-[266px]")}>
          <MoodBand mood={mood} brand={brand} phone />
          <LookToolbar collection={collection} view={view} phone />
          <LookGrid demo={demo} collection={collection} view={view} brand={brand} device="phone" />
        </div>
      </div>
      <BagDrawer demo={demo} view={view} brand={brand} product={findProduct(demo.product).product} device="phone" />
      <ChatPanel demo={demo} view={view} brand={brand} device="phone" />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}
