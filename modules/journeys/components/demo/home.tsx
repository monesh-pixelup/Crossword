import { cn } from "@/lib/cn";
import { findProduct } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { ProductArt } from "../art/product-art";
import { ProductTile } from "./collection";
import { DesktopHeader, PhoneHeader } from "./pdp";
import type { DemoView } from "./script";
import { ChatPanel } from "./chat";
import type { Device } from "./parts";
import { Reveal, Sparkle } from "./widget";

type Home = NonNullable<PdpDemo["home"]>;
type Tile = Home["hero"][number];
type Props = { demo: PdpDemo; home: Home; view: DemoView; brand: Brand };

/**
 * The store's home page with Crossword on it: desktop (1000 × 600) or phone (360 × 740). The hero leads, its large
 * tile on the store's ink with the smaller ones beside it (under it on the phone), then a row of products, and the
 * proactive message over the Ask AI orb. Once Crossword has the visitor's answers (`page.edit`), their edit (where the demo has
 * one) opens at the top of the page and pushes the rest down.
 */
export function HomePage({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { home } = demo;
  if (!home) return null;
  return device === "phone" ? <HomePhone demo={demo} home={home} view={view} brand={brand} /> : <HomeDesktop demo={demo} home={home} view={view} brand={brand} />;
}

/**
 * The hero's large tile: its kicker, title, line and button over the store's ink, its product drawn on a disc beside
 * them (in the brand's soft colour with `home.disc`).
 */
function Feature({ tile, brand, disc, phone }: { tile: Tile; brand: Brand; disc?: Home["disc"]; phone?: boolean }) {
  const { product } = findProduct(tile.product);
  return (
    <div className={cn("relative overflow-hidden rounded-[18px] bg-(--b-ink) text-white", phone ? "h-[226px] p-4" : "h-full px-7 py-6")}>
      <span
        aria-hidden
        className={cn(
          "absolute rounded-full",
          disc === "soft" ? "bg-(--b-soft)" : "bg-[color-mix(in_srgb,var(--b-accent2)_78%,white)]",
          phone ? "-right-12 -bottom-20 size-[236px]" : "top-1/2 right-8 size-[232px] -translate-y-1/2",
        )}
      />
      <ProductArt product={product} fit className={cn("absolute", phone ? "right-3 bottom-6 h-[112px] w-[172px]" : "top-1/2 right-5 h-[176px] w-[270px] -translate-y-1/2")} />
      <div className={cn("relative flex h-full flex-col", phone ? "w-[164px]" : "w-[250px]")}>
        <p className={cn("font-semibold tracking-[0.14em] text-(--b-accent2) uppercase", phone ? "text-[10px] leading-[14px]" : "text-[11px] leading-4")}>{tile.kicker}</p>
        <p className={cn("font-semibold tracking-[-0.01em]", phone ? "mt-1 text-[23px] leading-[27px]" : "mt-2 text-[31px] leading-[35px]")} style={{ fontFamily: brand.wordmark.font }}>
          {tile.title}
        </p>
        <p className={cn("text-[rgb(255_255_255/0.75)]", phone ? "mt-1.5 text-[12px] leading-[16px]" : "mt-2 text-[13.5px] leading-[19px]")}>{tile.line}</p>
        {tile.cta && (
          <span className={cn("mt-auto self-start rounded-full bg-(--b-accent) font-semibold text-white", phone ? "px-3.5 py-[7px] text-[12px] leading-4" : "px-4 py-2 text-[13px] leading-[18px]")}>
            {tile.cta}
          </span>
        )}
      </div>
    </div>
  );
}

/** One of the hero's smaller tiles: its product drawn beside its kicker, title and line (above them on the phone). */
function SideTile({ tile, index, brand, phone }: { tile: Tile; index: number; brand: Brand; phone?: boolean }) {
  const { product } = findProduct(tile.product);
  return (
    <div
      className={cn(
        "flex min-w-0 overflow-hidden rounded-[16px]",
        index === 0 ? "bg-[color-mix(in_srgb,var(--b-accent2)_26%,white)]" : "bg-(--b-soft)",
        phone ? "flex-col" : "flex-1 items-center",
      )}
    >
      <span className={cn("relative block shrink-0", phone ? "h-[70px]" : "h-full w-[118px]")}>
        <ProductArt product={product} fit className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", phone ? "h-[54px] w-[104px]" : "h-[72px] w-[96px]")} />
      </span>
      <span className={cn("flex min-w-0 flex-col", phone ? "px-3 pb-3" : "py-3 pr-4")}>
        <span className={cn("font-semibold tracking-[0.12em] text-(--b-ink)/60 uppercase", phone ? "text-[9.5px] leading-[13px]" : "text-[10.5px] leading-[14px]")}>{tile.kicker}</span>
        <span className={cn("font-semibold", phone ? "mt-1 text-[13.5px] leading-[17px]" : "mt-1 text-[15px] leading-[19px]")} style={{ fontFamily: brand.wordmark.font }}>
          {tile.title}
        </span>
        <span className={cn("text-(--b-ink)/65", phone ? "mt-0.5 text-[11.5px] leading-[15px]" : "mt-0.5 text-[12px] leading-4")}>{tile.line}</span>
      </span>
    </div>
  );
}

/**
 * The visitor's edit, at the top of the page once Crossword has their answers: its heading and line beside its
 * products (above them on the phone, where they run off the screen's edge, as a carousel's do), each tagged. A home
 * page without one (`home.edit`) draws nothing here.
 */
function Edit({ home, view, brand, device }: Omit<Props, "demo"> & { device: Device }) {
  const phone = device === "phone";
  const { edit } = home;
  if (!edit) return null;
  return (
    <Reveal shown={view.page.edit} gap="">
      <section className={cn("border-b border-black/[0.06] bg-[color-mix(in_srgb,var(--b-accent2)_16%,var(--b-paper))]", phone ? "px-4 pt-3.5 pb-4" : "flex gap-6 px-8 pt-5 pb-5")}>
        <div className={cn("flex flex-col", !phone && "w-[206px] shrink-0 pt-1")}>
          <p className="flex items-center gap-1.5 text-[11px] leading-4 font-semibold tracking-[0.14em] text-(--b-accent) uppercase">
            <Sparkle className="size-3" />
            Your edit
          </p>
          <p className={cn("font-semibold tracking-[-0.01em]", phone ? "mt-0.5 text-[21px] leading-[26px]" : "mt-1 text-[24px] leading-[29px]")} style={{ fontFamily: brand.wordmark.font }}>
            {edit.title}
          </p>
          <p className={cn("text-(--b-ink)/70", phone ? "mt-1 text-[12.5px] leading-[17px]" : "mt-1.5 text-[13.5px] leading-[19px]")}>{edit.line}</p>
        </div>
        <div className={phone ? "mt-3 flex w-max gap-3" : "grid min-w-0 flex-1 grid-cols-4 gap-3"}>
          {edit.products.map((id) => (
            <div key={id} className={cn("min-w-0", phone && "w-[140px]")}>
              <ProductTile id={id} tag={edit.tag} short view={view} device={device} />
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

/**
 * The row under the hero: its heading and products, five across on desktop (four for a brand with four products),
 * running off the screen's edge on the phone.
 */
function Row({ home, view, brand, device }: Omit<Props, "demo"> & { device: Device }) {
  const phone = device === "phone";
  return (
    <section className={phone ? "pt-5" : "px-8 pt-6"}>
      <p className={cn("flex items-baseline justify-between", phone && "px-4")}>
        <span className={cn("font-semibold tracking-[-0.01em]", phone ? "text-[17px] leading-[22px]" : "text-[19px] leading-6")} style={{ fontFamily: brand.wordmark.font }}>
          {home.row.title}
        </span>
        <span className={cn("text-(--b-ink)/65 underline underline-offset-2", phone ? "text-[12px]" : "text-[13px]")}>See all</span>
      </p>
      <div className={phone ? "mt-2.5 flex w-max gap-3 px-4" : cn("mt-3 grid gap-4", home.row.products.length === 4 ? "grid-cols-4" : "grid-cols-5")}>
        {home.row.products.map((id) => (
          <div key={id} className={cn("min-w-0", phone && "w-[140px]")}>
            <ProductTile id={id} short view={view} device={device} />
          </div>
        ))}
      </div>
    </section>
  );
}

function HomeDesktop({ demo, home, view, brand }: Props) {
  const [feature, ...side] = home.hero;
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)">
      <DesktopHeader demo={demo} view={view} brand={brand} />
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Edit home={home} view={view} brand={brand} device="desktop" />
        {/* With the edit open the hero gets shorter, so it ends above the Ask AI orb and the orb never covers its button. */}
        <div
          className={cn(
            "grid grid-cols-[minmax(0,1fr)_316px] gap-4 px-8 pt-5 transition-[height] duration-500 ease-out",
            home.edit && view.page.edit ? "h-[200px]" : "h-[256px]",
          )}
        >
          <Feature tile={feature} brand={brand} disc={home.disc} />
          <div className="flex flex-col gap-4">
            {side.map((t, i) => (
              <SideTile key={t.title} tile={t} index={i} brand={brand} />
            ))}
          </div>
        </div>
        <Row home={home} view={view} brand={brand} device="desktop" />
      </div>
      <ChatPanel demo={demo} view={view} brand={brand} device="desktop" />
    </div>
  );
}

function HomePhone({ demo, home, view, brand }: Props) {
  const [feature, ...side] = home.hero;
  return (
    <div className="relative h-[740px] w-[360px] bg-white font-dm-sans text-(--b-ink)">
      <PhoneHeader demo={demo} view={view} brand={brand} />
      <div className="absolute inset-x-0 top-[94px] bottom-0 overflow-hidden bg-(--b-paper)">
        {brand.promo && <p className="grid h-7 place-items-center bg-(--b-ink) px-3 text-center text-[10.5px] text-white/90">{brand.promo}</p>}
        <Edit home={home} view={view} brand={brand} device="phone" />
        <div className="px-4 pt-4">
          <Feature tile={feature} brand={brand} disc={home.disc} phone />
          <div className="mt-3 grid grid-cols-2 gap-3">
            {side.map((t, i) => (
              <SideTile key={t.title} tile={t} index={i} brand={brand} phone />
            ))}
          </div>
        </div>
        <Row home={home} view={view} brand={brand} device="phone" />
      </div>
      <ChatPanel demo={demo} view={view} brand={brand} device="phone" />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}
