import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { ProductArt } from "../art/product-art";
import { DesktopHeader, Icon, PhoneHeader } from "./pdp";
import { type DemoView, isTapping } from "./script";
import { ChatPanel, type Device, InlineFit, Pointer, Sparkle } from "./widget";

type Collection = NonNullable<PdpDemo["collection"]>;
type Props = { demo: PdpDemo; collection: Collection; view: DemoView; brand: Brand };

/**
 * A collection's page with Crossword on it: desktop (1000 × 600, the heading, filters and sort order over a grid four
 * across) or phone (360 × 740, two across). At the start the page is scrolled part way down, and Crossword's note opens
 * between two rows. Once Crossword sorts the page, it goes back to its top: the note first, then its picks, each
 * tagged, then the rest.
 */
export function CollectionPage({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { collection } = demo;
  if (!collection) return null;
  return device === "phone" ? (
    <CollectionPhone demo={demo} collection={collection} view={view} brand={brand} />
  ) : (
    <CollectionDesktop demo={demo} collection={collection} view={view} brand={brand} />
  );
}

const heart = "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z";
const chevron = "m7 10 5 5 5-5";
const sliders = "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4";

// The filters every collection offers besides the ones the shopper has set.
const moreFilters = ["Price", "Style", "Brand", "Colour"];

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

/** The sort order: the store's own, or Crossword's once it has sorted the page (marked with its sparkle). */
function Sort({ collection, view, phone }: { collection: Collection; view: DemoView; phone?: boolean }) {
  const sorted = view.page.sorted;
  return (
    <span
      className={cn(
        "flex shrink-0 items-center gap-1.5 rounded-full whitespace-nowrap transition-colors duration-500",
        phone ? "px-2.5 py-[5px] text-[12px] leading-4" : "px-3 py-[6px] text-[12.5px] leading-4",
        sorted ? "bg-(--b-soft)" : "bg-transparent",
      )}
    >
      {sorted && <Sparkle className="size-3.5 text-(--b-accent)" />}
      <span className="text-(--b-ink)/60">Sort:</span>
      <span className="font-semibold">{sorted ? collection.sorted : collection.sort}</span>
    </span>
  );
}

/** A product in the grid: its picture (with a tag and a heart), its maker, name and price. A pick is ringed and tagged. */
function Tile({ id, pick, collection, view, brand, device }: { id: string; pick: boolean; collection: Collection; view: DemoView; brand: Brand; device: Device }) {
  const { product } = findProduct(id);
  const phone = device === "phone";
  const tag = pick ? "Picked for you" : collection.tags?.[id];
  return (
    <div className="relative flex min-w-0 flex-col">
      <div
        className={cn(
          "relative overflow-hidden rounded-[14px] bg-white",
          phone ? "h-[124px]" : "h-[150px]",
          pick ? "shadow-[0_0_0_2px_var(--b-accent)]" : "shadow-[0_0_0_1px_rgba(0,0,0,0.05)]",
        )}
      >
        <ProductArt product={product} fit className="absolute top-[54%] left-1/2 w-[76%] -translate-x-1/2 -translate-y-1/2" />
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
      <p className={cn("mt-1 font-semibold", phone ? "text-[12.5px] leading-4" : "text-[13px] leading-4")}>{formatPrice(product.price, brand.currency)}</p>
      {isTapping(view, product.name, "page") && <Pointer device={device} pressing />}
    </div>
  );
}

/**
 * The grid. Before Crossword sorts it, the rows in view, the page scrolled so the first is half under the filters,
 * with the note after the first row; then, sorted, the note at the top, the picks and the rest.
 */
function Grid({ demo, collection, view, brand, device }: Props & { device: Device }) {
  const phone = device === "phone";
  const columns = phone ? 2 : 4;
  const grid = phone ? "grid grid-cols-2 gap-3" : "grid grid-cols-4 gap-4";
  const tile = (id: string, pick = false) => <Tile key={id} id={id} pick={pick} collection={collection} view={view} brand={brand} device={device} />;
  if (view.page.sorted) {
    return (
      <div key="sorted" className={cn("motion-safe:animate-[jd-in_400ms_ease-out]", phone ? "px-4 pt-0.5" : "px-8 pt-1")}>
        <InlineFit demo={demo} view={view} device={device} at="grid" />
        <div className={cn(grid, phone ? "mt-3" : "mt-4")}>
          {collection.picks.map((id) => tile(id, true))}
          {collection.rest.map((id) => tile(id))}
        </div>
      </div>
    );
  }
  const [first, ...more] = collection.rows.map((row) => row.slice(0, columns));
  return (
    <div key="browsing" className={phone ? "-translate-y-[104px] px-4 pt-3" : "-translate-y-[116px] px-8 pt-4"}>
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
        <p className="flex items-baseline gap-2.5">
          <span className="text-[24px] leading-7 font-semibold tracking-[-0.01em]" style={{ fontFamily: brand.wordmark.font }}>
            {collection.title}
          </span>
          <span className="text-[13px] text-(--b-ink)/55">{collection.count} styles</span>
        </p>
        <span className="flex items-center gap-2">
          {collection.filters.map((f) => (
            <Pill key={f} set>
              {f}
              <Icon d="m7 7 10 10M17 7 7 17" className="size-3.5" />
            </Pill>
          ))}
          {moreFilters.map((f) => (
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
          <p className="flex items-baseline justify-between">
            <span className="text-[21px] leading-[26px] font-semibold tracking-[-0.01em]" style={{ fontFamily: brand.wordmark.font }}>
              {collection.title}
            </span>
            <span className="text-[12px] text-(--b-ink)/55">{collection.count} styles</span>
          </p>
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
      <ChatPanel demo={demo} view={view} brand={brand} device="phone" />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}
