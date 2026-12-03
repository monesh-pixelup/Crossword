import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { DemoCard, Product } from "../../lib/types";
import { HabitFigure } from "../art/habit-figure";
import { NeckPicture, WristPicture } from "../art/on-body";
import { PassCode } from "../art/pass-code";
import { ProductArt, WearPhoto, tone } from "../art/product-art";
import { VideoStill } from "../art/video-still";
import { DayChart } from "./day-chart";
import { Facts } from "./facts";
import { GameCard } from "./game";
import { type Device, Pointer } from "./parts";
import { type DemoView, isTapping, keepSizes, routineTotal, sentence } from "./script";

/**
 * The cards Crossword's agents send, drawn as Storybook draws them in the chat (and in the on-page component, which
 * shows the same cards). Most use the custom-card kit (the `cometchat-content` look): a white card with a 1px #ebebeb
 * border, 14px corners and a soft shadow, 14px boxes split by 1px rules, labels in 12px grey, line items with a 44px
 * thumbnail, and a timeline whose done steps are green. A row of products is the chat's product cards (`.nw-win__card`,
 * 216px wide, in a row that runs past the window's edge), and a quiz ends on one of them. Only the brand's colour
 * (--b-ink) is the store's own.
 */

const kit = "w-full max-w-[350px] self-start overflow-hidden rounded-[14px] border border-[#ebebeb] bg-white text-[#262626] shadow-[0_2px_8px_rgba(0,0,0,0.06)]";
const label = "text-[12px] leading-[18px] font-semibold text-[#737373]";
const body = "text-[13.6px] leading-[20.4px]";
const small = "text-[11.84px] leading-[17.76px] text-[#737373]";
const rule = "border-t border-[#ebebeb]";
/** The tags on a sort card's parts: the city's recycling cart, back to the store, or the trash. */
const bins = { cart: "bg-[#ece6f5] text-[#5b3d91]", back: "bg-(--b-soft) text-(--b-ink)", trash: "bg-[#f0f0f0] text-[#525252]" };

/** The kit's line-item picture: the product drawn on a 44px grey tile. */
function Thumb({ product, className }: { product: Product; className?: string }) {
  return (
    <span className={cn("relative size-11 shrink-0 rounded-[10px] bg-[#f0f0f0]", className)}>
      <span className="absolute inset-[5px]">
        <ProductArt product={product} fit className="size-full" />
      </span>
    </span>
  );
}

/** A piece's finish, the first part of its variant ("Gold tone · 3 charms" gives "Gold tone"). */
const finishOf = (p: Product) => (p.variant ?? "").split(" · ")[0];

/** A tick on the kit's green, for a point that holds. */
function Check({ className }: { className?: string }) {
  return (
    <span className={cn("grid size-[18px] shrink-0 place-items-center rounded-full bg-[#2eb872] text-white", className)}>
      <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth={2.4}>
        <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** A habit's mark in a plan: a cup of coffee, or the sun for time outside (or a sunscreen, in a guide). */
function Habit({ icon, className }: { icon?: "coffee" | "sun"; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      {icon === "coffee" ? (
        <path d="M4.5 9.5h12v4.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z M16.5 11h1.25a2.25 2.25 0 0 1 0 4.5H16 M8.5 3.5v2.5 M12.5 3.5v2.5" />
      ) : (
        <path d="M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z M12 2.5v2 M12 19.5v2 M2.5 12h2 M19.5 12h2 M5.3 5.3l1.4 1.4 M17.3 17.3l1.4 1.4 M5.3 18.7l1.4-1.4 M17.3 6.7l1.4-1.4" />
      )}
    </svg>
  );
}

/**
 * A guide's steps as the store sends them in a message, a picture: the steps in a row on the brand's soft colour, each
 * numbered on the brand's ink, with its product drawn, or the mark of a step of the customer's own (their sunscreen) on
 * a white disc. WhatsApp sets it at the top of the message, and Messages over the words; the words list the same steps,
 * so screen readers skip it.
 */
export function GuideArt({ card, className }: { card: Extract<DemoCard, { type: "guide" }>; className?: string }) {
  return (
    <span aria-hidden className={cn("flex items-stretch bg-(--b-soft) px-1 py-2", className)}>
      {card.steps.map((g, i) => {
        const product = g.product ? findProduct(g.product).product : undefined;
        return (
          <span key={`${i}-${g.product ?? g.habit}`} className="relative flex flex-1 items-center justify-center">
            {product ? (
              <ProductArt product={product} fit className="h-[80%] w-[94%]" />
            ) : (
              <span className="grid size-10 place-items-center rounded-full bg-white text-(--b-ink)">
                <Habit icon={g.icon} className="size-6" />
              </span>
            )}
            <span className="absolute top-0 left-1 grid size-[18px] place-items-center rounded-full bg-(--b-ink) text-[10.5px] leading-none font-semibold text-white">
              {i + 1}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** The card a message shows as a picture of products side by side over their tags (see RefillArt), if it is one. */
export const rowsArt = (card?: DemoCard) =>
  card?.type === "refill" || card?.type === "care" || card?.type === "milestone" ? card : undefined;

/**
 * A refill reminder's products as the store sends them in a message, a picture: the products side by side on the
 * brand's soft colour, each over a white tag with a few words on why it's due (how much is left, or the date it's good
 * until once open), or, for care, what each is made of, or, for a milestone, which is the piece as it is and which has
 * the new charm on. WhatsApp sets it at the top of the message, and Messages over the words; the words say the same,
 * so screen readers skip it.
 */
export function RefillArt({ card, className }: { card: Extract<DemoCard, { type: "refill" | "care" | "milestone" }>; className?: string }) {
  const crop = card.type === "milestone" ? card.crop : undefined;
  return (
    <span aria-hidden className={cn("flex items-stretch gap-2 bg-(--b-soft) px-2 pt-2.5 pb-2", className)}>
      {card.rows.map((r) => (
        <span key={r.product} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
          <span className="relative min-h-0 w-full flex-1">
            <ProductArt product={findProduct(r.product).product} fit={!crop} crop={crop} className="absolute inset-0 size-full" />
          </span>
          <span className="rounded-full bg-white px-2 py-[3px] text-[10.5px] leading-[13px] font-semibold whitespace-nowrap text-(--b-ink)">
            {r.tag}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * A review before it's posted, as the store sends it in a message, a picture: the customer's photo, or the product's
 * drawing if they sent none, beside their stars and the tags it's filed under (their shade and skin, say), on the
 * brand's soft colour. WhatsApp sets it at the top of the message, and Messages over the words; the words say the same,
 * so screen readers skip it.
 */
export function ReviewArt({ card, className }: { card: Extract<DemoCard, { type: "review" }>; className?: string }) {
  return (
    <span aria-hidden className={cn("flex items-stretch gap-3 bg-(--b-soft) p-2.5", className)}>
      {card.photo ? (
        <span className="relative aspect-square h-full shrink-0 overflow-hidden rounded-[6px]">
          <WearPhoto skin={card.photo.skin} shade={card.photo.shade} className="absolute inset-0 size-full" />
        </span>
      ) : (
        card.product && (
          <span className="relative aspect-square h-full shrink-0">
            <ProductArt product={findProduct(card.product).product} fit className="absolute inset-0 size-full" />
          </span>
        )
      )}
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-2">
        <Stars stars={card.stars} className="size-4" />
        <span className="flex flex-wrap gap-1">
          {card.tags.map((t) => (
            <span key={t} className="rounded-full bg-white px-2 py-[3px] text-[10.5px] leading-[13px] font-semibold whitespace-nowrap text-(--b-ink)">
              {t}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

/** A page with its corner folded and lines of text on it, for a document the chat shows (a lab's report). */
function Doc({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z M14 3v5h5 M9 12.5h6 M9 16h6 M9 9h2" />
    </svg>
  );
}

/** Lines under a card's heading, each after a small grey dot. */
function Lines({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-1.5", className)}>
      {lines.map((l) => (
        <li key={l} className={cn(body, "flex gap-2.5")}>
          <span className="mt-[8px] size-1 shrink-0 rounded-full bg-[#737373]" />
          {l}
        </li>
      ))}
    </ul>
  );
}

const icons = {
  expand:
    "M216,48V88a8,8,0,0,1-16,0V56H168a8,8,0,0,1,0-16h40A8,8,0,0,1,216,48ZM88,200H56V168a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H88a8,8,0,0,0,0-16Zm120-40a8,8,0,0,0-8,8v32H168a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V168A8,8,0,0,0,208,160ZM88,40H48a8,8,0,0,0-8,8V88a8,8,0,0,0,16,0V56H88a8,8,0,0,0,0-16Z",
  heart:
    "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z",
  wrench:
    "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z",
  x: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
};

function Phosphor({ d, className }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 256 256" className={className} fill="currentColor">
      <path d={d} />
    </svg>
  );
}

/**
 * A cover card's mark for a row: a tick on the kit's green where the warranty covers it, a spanner in the brand's
 * colour where the store's care keeps it up free, and a cross in grey where nothing does.
 */
function CoverMark({ is }: { is: "covered" | "care" | "not" }) {
  if (is === "covered") return <Check className="mt-px" />;
  return (
    <span className={cn("mt-px grid size-[18px] shrink-0 place-items-center rounded-full", is === "care" ? "bg-(--b-soft) text-(--b-ink)" : "bg-[#f0f0f0] text-[#737373]")}>
      <Phosphor d={is === "care" ? icons.wrench : icons.x} className="size-[11px]" />
    </span>
  );
}

/** A cover card's tags: green where the warranty covers it, the brand's colour for its care, grey for neither. */
const coverTags = { covered: "bg-[#e6f6ee] text-[#1d7a4b]", care: "bg-(--b-soft) text-(--b-ink)", not: "bg-[#f0f0f0] text-[#525252]" };

/** A review's stars out of five, each `className` big: filled in the brand's colour, the rest in the kit's grey. */
function Stars({ stars, className = "size-3" }: { stars: number; className?: string }) {
  return (
    <span role="img" aria-label={`${stars} out of 5 stars`} className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden viewBox="0 0 20 20" className={cn(className, i < stars ? "text-(--b-ink)" : "text-[#e0e0e0]")} fill="currentColor">
          <path d="M10 1.6l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.5l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7Z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * The chat's product card (`.nw-win__card`): the product on a grey tile with an expand button, a line in grey (`line`:
 * its maker, or what's in it), its name and price, then a heart and the store's add button in the brand's colour. The
 * card a quiz ends on (`.nw-win__card.is-static`, `still`) moves the heart onto the tile beside the expand button, adds
 * a line on how it's bought (`plan`) and runs its button (`button`) across the card. The shopper taps the card by its
 * name (`children` holds the pointer), or the button by its words (`pressing`).
 */
function ProductCard(props: { product: Product; still?: boolean; line?: string; plan?: string; button?: string; pressing?: ReactNode; children?: ReactNode }) {
  const { product, still, line = product.label, plan, button = "Add to bag", pressing, children } = props;
  const add = (
    <span className={cn("relative flex h-10 items-center justify-center rounded-full bg-(--b-ink) text-[14px] leading-[21px] text-white", !still && "flex-1")}>
      {button}
      {pressing}
    </span>
  );
  return (
    <div className="relative flex w-[216px] shrink-0 flex-col gap-2.5 rounded-[20px] bg-white p-[2px] pb-3 text-[#16171b] shadow-[0_0_0_1px_rgba(22,23,27,0.08),0_2px_8px_rgba(10,10,14,0.05)]">
      <span className="relative block h-[192px] rounded-[18px] bg-[#f8f8f8]">
        <span className="absolute inset-x-4 top-12 bottom-10">
          <ProductArt product={product} fit className="size-full" />
        </span>
        {still && (
          <span className="absolute top-2.5 right-[50px] grid size-8 place-items-center rounded-full bg-[rgba(120,120,128,0.14)] text-[#6f7178]">
            <Phosphor d={icons.heart} className="size-[18px]" />
          </span>
        )}
        <span className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-[#e6e7eb] text-[#6f7178] shadow-[0_0_0_1px_#dcdde1]">
          <Phosphor d={icons.expand} className="size-[18px]" />
        </span>
      </span>
      <span className="flex flex-col gap-1 px-2.5">
        {line && <span className="text-[13px] leading-[17.55px] text-[#6f7178]">{line}</span>}
        <span className="truncate text-[15px] leading-[20.25px] font-medium">{product.name}</span>
        <span className="text-[14px] leading-[18.9px] font-medium">{formatPrice(product.price)}</span>
        {plan && <span className="text-[13px] leading-[17.55px] text-[#6f7178]">{plan}</span>}
        {still && add}
      </span>
      {!still && (
        <span className="flex gap-2 px-2.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[rgba(120,120,128,0.14)] text-[#6f7178]">
            <Phosphor d={icons.heart} className="size-[18px]" />
          </span>
          {add}
        </span>
      )}
      {children}
    </div>
  );
}

/**
 * A card in the chat (or the on-page component). Cards the shopper taps inside (looks to pick from, a row of products,
 * the product a quiz ends on) take the `view` and `device` for the pointer, and `picked`, the option the shopper chose
 * after it.
 */
export function Card({ card, view, device, picked }: { card: DemoCard; view?: DemoView; device?: Device; picked?: string }) {
  const tapping = (name: string) => view && device && isTapping(view, name, "chat") && <Pointer device={device} pressing />;
  const price = (p: Product) => formatPrice(p.price);

  if (card.type === "styles") {
    // Two by two: each look's pair (or a close-up, with `crop`) on a grey tile, then its name and a line; the one
    // picked is ringed in the brand's colour, with a tick.
    return (
      <div className="grid w-full max-w-[350px] grid-cols-2 gap-2 self-start">
        {card.options.map((o) => {
          const { product } = findProduct(o.product);
          const on = picked === o.name;
          return (
            <div
              key={o.name}
              className={cn(
                "relative flex min-w-0 flex-col overflow-hidden rounded-[14px] border bg-white text-[#262626] transition-[border-color,box-shadow] duration-300",
                on ? "border-(--b-ink) shadow-[0_0_0_1px_var(--b-ink),0_2px_8px_rgba(0,0,0,0.06)]" : "border-[#ebebeb] shadow-[0_2px_8px_rgba(0,0,0,0.06)]",
              )}
            >
              <span className="relative m-1 block h-[64px] rounded-[10px] bg-[#f8f8f8]">
                <span className={cn("absolute", card.crop ? "inset-1" : "inset-x-5 inset-y-2")}>
                  <ProductArt product={product} fit={!card.crop} crop={card.crop} className="size-full" />
                </span>
                {on && (
                  <span className="absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-(--b-ink) text-white motion-safe:animate-[jd-pop_450ms_ease-out]">
                    <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth={2.4}>
                      <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </span>
              <span className="flex flex-col px-2.5 pt-1 pb-2.5">
                <span className={cn(body, "font-medium")}>{o.name}</span>
                <span className={small}>{o.line}</span>
              </span>
              {tapping(o.name)}
            </div>
          );
        })}
      </div>
    );
  }

  if (card.type === "picks") {
    // The chat's product cards in a row that bleeds to the window's edges and runs on past them, as a carousel does.
    const items = card.products.map((id) => findProduct(id).product);
    return (
      <div className="-mx-4 flex gap-2.5 self-stretch overflow-hidden px-4 py-0.5">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} line={card.lines?.[i]}>
            {tapping(p.name)}
          </ProductCard>
        ))}
      </div>
    );
  }

  if (card.type === "pick") {
    // One card, as a quiz ends: what's in it over the name, and how it's bought under the price.
    const { product } = findProduct(card.product);
    return (
      <ProductCard product={product} still line={card.line} plan={card.plan} button={card.button} pressing={tapping(card.button)}>
        {tapping(product.name)}
      </ProductCard>
    );
  }

  if (card.type === "routine") {
    // The kit's line items, one per moment of the day, each after its time: a product on its grey tile, or a habit's
    // mark on the same tile. A product already in the bag says so beside its name. Then the button that puts the
    // others in the bag, with what they cost together: as one of the store's sets (`price`), with what they'd cost one
    // by one struck beside it.
    const total = routineTotal(card);
    return (
      <div className={kit}>
        <div className="flex flex-col p-[14px] pb-2">
          <span className={label}>{card.title}</span>
          {card.rows.map((r) => {
            const product = r.product ? findProduct(r.product).product : undefined;
            return (
              <div key={`${r.time}-${r.product ?? r.habit}`} className="flex items-center gap-3 py-[7px]">
                <span className="w-[54px] shrink-0 text-[11.84px] leading-[17.76px] font-semibold text-[#737373]">{r.time}</span>
                {product ? (
                  <Thumb product={product} />
                ) : (
                  <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#f0f0f0] text-(--b-ink)">
                    <Habit icon={r.icon} className="size-[22px]" />
                  </span>
                )}
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-center gap-1.5">
                    <span className={cn(body, "font-medium")}>{product?.name ?? r.habit}</span>
                    {r.bag && <span className="rounded-full bg-[#f0f0f0] px-2 text-[11px] leading-[18px] font-semibold text-[#525252]">In your bag</span>}
                  </span>
                  <span className={small}>{r.line}</span>
                </span>
              </div>
            );
          })}
        </div>
        <div className={cn(rule, "p-[14px]")}>
          <span className="relative flex h-10 items-center justify-center rounded-full bg-(--b-ink) text-[13.12px] leading-[19.68px] font-semibold text-white">
            {card.button} · {formatPrice(card.price ?? total)}
            {card.price !== undefined && <s className="ml-1.5 font-normal text-white/60">{formatPrice(total)}</s>}
            {tapping(card.button)}
          </span>
        </div>
      </div>
    );
  }

  if (card.type === "guide") {
    // The kit's line items, a step each, numbered: the product on its grey tile, or the habit's mark on the same tile,
    // its name, and how, as a line of its own.
    return (
      <div className={kit}>
        <div className="flex flex-col p-[14px] pb-2">
          <span className={label}>{card.title}</span>
          {card.steps.map((g, i) => {
            const product = g.product ? findProduct(g.product).product : undefined;
            return (
              <div key={`${i}-${g.product ?? g.habit}`} className="flex items-center gap-3 py-[7px]">
                <span className="w-3 shrink-0 text-[11.84px] leading-[17.76px] font-semibold text-[#737373]">{i + 1}</span>
                {product ? (
                  <Thumb product={product} />
                ) : (
                  <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#f0f0f0] text-(--b-ink)">
                    <Habit icon={g.icon} className="size-[22px]" />
                  </span>
                )}
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={cn(body, "font-medium")}>{product?.name ?? g.habit}</span>
                  <span className={small}>{sentence(g.line)}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (card.type === "refill" || card.type === "care" || card.type === "milestone") {
    // The kit's line items, a product each: its picture on the grey tile, its name (a milestone's tag), and why it's
    // due, how to care for it or what it has on, as a line of its own.
    return (
      <div className={kit}>
        <div className="flex flex-col p-[14px] pb-2">
          <span className={label}>{card.title}</span>
          {card.rows.map((r) => {
            const { product } = findProduct(r.product);
            return (
              <div key={r.product} className="flex items-center gap-3 py-[7px]">
                <Thumb product={product} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={cn(body, "font-medium")}>{card.type === "milestone" ? r.tag : product.name}</span>
                  <span className={small}>{sentence(r.line)}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (card.type === "sort") {
    // The kit's line items, a part each: its product on the grey tile, the part's name, then where it goes on a tag
    // (the city's recycling cart in the purple of Denver's carts, the store in its colours, the trash in grey) and why.
    return (
      <div className={kit}>
        <div className="flex flex-col p-[14px] pb-2">
          <span className={label}>{card.title}</span>
          {card.rows.map((r) => {
            const { product } = findProduct(r.product);
            return (
              <div key={`${r.product}-${r.part}`} className="flex items-center gap-3 py-[7px]">
                <Thumb product={product} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={cn(body, "font-medium")}>
                    {product.name} {r.part}
                  </span>
                  <span className={small}>
                    <span className={cn("mr-1.5 inline-block rounded-full px-1.5 text-[11px] leading-4 font-semibold", bins[r.to])}>{r.tag}</span>
                    {sentence(r.line)}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (card.type === "report") {
    // A document, as the kit draws a file: a page on the grey tile, what it is, the product and batch, and who tested
    // it when; then a row per test with its result, ticked; then the button that opens the whole report.
    return (
      <div className={kit}>
        <div className="flex items-center gap-3 p-[14px]">
          <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#f0f0f0] text-(--b-ink)">
            <Doc className="size-[22px]" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className={label}>{card.title}</span>
            <span className={cn(body, "truncate font-medium")}>{card.batch}</span>
            <span className={cn(small, "truncate")}>{card.lab}</span>
          </span>
        </div>
        <dl className={cn(rule, "flex flex-col gap-1.5 p-[14px]")}>
          {card.rows.map(([test, result]) => (
            <div key={test} className="flex items-center justify-between gap-3">
              <dt className={cn(body, "text-[#737373]")}>{test}</dt>
              <dd className={cn(body, "flex items-center gap-2 text-right font-medium")}>
                {result}
                <Check className="size-4" />
              </dd>
            </div>
          ))}
        </dl>
        <div className={cn(rule, "p-[14px]")}>
          <span className="relative flex h-10 items-center justify-center rounded-full bg-(--b-ink) text-[13.12px] leading-[19.68px] font-semibold text-white">
            {card.button}
            {tapping(card.button)}
          </span>
        </div>
      </div>
    );
  }

  if (card.type === "cover") {
    // What covers a piece: its title and the warranty's name under it, then a row per kind of trouble, its mark before
    // it, its name and its tag at the right, and a line on what it takes in; then the button that opens the terms.
    return (
      <div className={kit}>
        <div className="flex flex-col px-[14px] pt-3 pb-2.5">
          <span className={cn(body, "font-semibold")}>{card.title}</span>
          <span className={small}>{card.line}</span>
        </div>
        {card.rows.map((r) => (
          <div key={r.name} className={cn(rule, "flex gap-2.5 px-[14px] py-2.5")}>
            <CoverMark is={r.is} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center justify-between gap-2">
                <span className={cn(body, "font-medium")}>{r.name}</span>
                <span className={cn("shrink-0 rounded-full px-2 text-[11px] leading-[18px] font-semibold", coverTags[r.is])}>{r.tag}</span>
              </span>
              <span className={small}>{r.text}</span>
            </span>
          </div>
        ))}
        <div className={cn(rule, "p-3")}>
          <span className="relative flex h-9 items-center justify-center rounded-full bg-(--b-ink) text-[13.12px] leading-[19.68px] font-semibold text-white">
            {card.button}
            {tapping(card.button)}
          </span>
        </div>
      </div>
    );
  }

  if (card.type === "clip") {
    // A video playing in the kit's card: the figure on a wash of the brand's soft colour, its band buzzing, and the
    // bar along the foot, filled to `at`, with a pause button over its left end and the time over its right. Under the
    // video, its title and a line.
    const seconds = (time: string) => time.split(":").reduce((sum, n) => sum * 60 + Number(n), 0);
    const played = seconds(card.at) / seconds(card.length);
    return (
      <div className={kit}>
        <div className="relative m-1 h-[150px] overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--b-soft)_55%,white)]">
          <HabitFigure spot={card.spot} buzzing />
          <span aria-hidden className="absolute bottom-[14px] left-2 flex size-[18px] items-center justify-center gap-[3px] rounded-full bg-black/55">
            <span className="h-2 w-[2px] rounded-full bg-white" />
            <span className="h-2 w-[2px] rounded-full bg-white" />
          </span>
          <span className="absolute right-2 bottom-[15px] rounded-[4px] bg-black/55 px-1 py-px text-[10px] leading-3 font-semibold text-white">
            {card.at} / {card.length}
          </span>
          <span aria-hidden className="absolute inset-x-2 bottom-1.5 h-[3px] overflow-hidden rounded-full bg-white/80">
            <span className="block h-full bg-(--b-accent)" style={{ width: `${played * 100}%` }} />
          </span>
        </div>
        <div className="flex flex-col px-[14px] pt-1.5 pb-3">
          <span className={cn(body, "font-medium")}>{card.title}</span>
          <span className={small}>{card.line}</span>
        </div>
      </div>
    );
  }

  if (card.type === "slots") {
    // The kit's card: its title and line, then the times two by two, each a button with the time over who the visit is
    // with. The one picked is ringed in the brand's colour, with a tick, as a picked look is.
    return (
      <div className={kit}>
        <div className="flex flex-col px-[14px] pt-3 pb-2.5">
          <span className={cn(body, "font-medium")}>{card.title}</span>
          <span className={small}>{card.line}</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 px-2.5 pb-2.5">
          {card.slots.map((slot) => {
            const on = picked === slot.time;
            return (
              <span
                key={slot.time}
                className={cn(
                  "relative flex min-w-0 flex-col rounded-[10px] px-3 py-2 transition-[background-color,box-shadow] duration-300",
                  on ? "bg-[color-mix(in_srgb,var(--b-ink)_6%,white)] shadow-[inset_0_0_0_1.5px_var(--b-ink)]" : "shadow-[inset_0_0_0_1px_#ebebeb]",
                )}
              >
                <span className={cn(body, "font-medium")}>{slot.time}</span>
                <span className={cn(small, "truncate")}>{slot.who}</span>
                {on && (
                  <span className="absolute top-2 right-2 grid size-[18px] place-items-center rounded-full bg-(--b-ink) text-white motion-safe:animate-[jd-pop_450ms_ease-out]">
                    <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth={2.4}>
                      <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
                {tapping(slot.time)}
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  if (card.type === "chart") {
    // The kit's card: its title, then the chart of the day under it.
    return (
      <div className={kit}>
        <div className="flex flex-col gap-2.5 p-[14px]">
          <span className={label}>{card.title}</span>
          <DayChart slump={card.slump} label={card.label} now={card.now} here={card.here} />
        </div>
      </div>
    );
  }

  if (card.type === "studies") {
    // The kit's card: its title, then a row per ingredient (its name and what it was studied for, then what was found),
    // split by the kit's rules; under them the line, then the FDA's line in the kit's lighter grey.
    return (
      <div className={kit}>
        <div className="flex flex-col px-[14px] pt-[14px] pb-1">
          <span className={label}>{card.title}</span>
          {card.rows.map((r, i) => (
            <p key={r.name} className={cn("flex flex-col py-1.5", i > 0 && rule)}>
              <span className={body}>
                <span className="font-medium">{r.name}</span>
                <span className="text-[#737373]"> · {r.studied}</span>
              </span>
              <span className={body}>{r.found}</span>
            </p>
          ))}
        </div>
        <div className={cn(rule, "flex flex-col gap-1.5 px-[14px] py-2.5")}>
          <p className={small}>{card.note}</p>
          <p className="text-[10.5px] leading-[14px] text-[#949494]">{card.warning}</p>
        </div>
      </div>
    );
  }

  if (card.type === "reviews") {
    // The kit's card: its title, then a row per review (its stars, the customer's words, then the shade they bought
    // and their skin), split by the kit's rules; under them, how many such reviews there are and each shade's average.
    return (
      <div className={kit}>
        <div className="flex flex-col px-[14px] pt-3 pb-0.5">
          <span className={label}>{card.title}</span>
          {card.rows.map((r, i) => (
            <div key={r.text} className={cn("flex flex-col gap-1 py-2", i > 0 && rule)}>
              <Stars stars={r.stars} />
              <p className={body}>“{r.text}”</p>
              <p className={small}>{r.who}</p>
            </div>
          ))}
        </div>
        <p className={cn(rule, small, "px-[14px] py-2.5")}>{card.note}</p>
      </div>
    );
  }

  if (card.type === "review") {
    // The kit's card: the customer's photo (or the product's drawing) on a tile beside the card's title, their stars,
    // their words and the tags it's filed under; under a rule, the line on who wrote it and what they got for
    // reviewing.
    return (
      <div className={kit}>
        <div className="flex gap-3 p-[14px]">
          {card.photo ? (
            <span className="relative size-16 shrink-0 overflow-hidden rounded-[10px]">
              <WearPhoto skin={card.photo.skin} shade={card.photo.shade} className="absolute inset-0 size-full" />
            </span>
          ) : (
            card.product && (
              <span className="relative size-16 shrink-0 overflow-hidden rounded-[10px] bg-(--b-soft)">
                <ProductArt product={findProduct(card.product).product} fit className="absolute inset-1 size-14" />
              </span>
            )
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className={label}>{card.title}</span>
            <Stars stars={card.stars} />
            <p className={body}>“{card.text}”</p>
            <div className="flex flex-wrap gap-1">
              {card.tags.map((t) => (
                <span key={t} className="rounded-full bg-[#f5f5f5] px-2 text-[11.84px] leading-[20px] text-[#262626]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className={cn(rule, small, "px-[14px] py-2.5")}>{card.note}</p>
      </div>
    );
  }

  if (card.type === "label") {
    // The label as the bottle prints it, in the kit's card: the Supplement Facts panel, the other ingredients under it.
    return (
      <div className={kit}>
        <div className="p-[14px]">
          <Facts facts={card.facts} phone={device === "phone"} card />
        </div>
      </div>
    );
  }

  if (card.type === "product") {
    const { product } = findProduct(card.product);
    return (
      <div className={kit}>
        <div className="flex items-center gap-3 p-[14px]">
          <Thumb product={product} />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className={cn(body, "truncate font-medium")}>{product.name}</span>
            <span className={cn(small, "truncate")}>{card.note ?? product.variant ?? product.label}</span>
          </span>
          <span className={cn(body, "shrink-0 font-semibold")}>{card.price === undefined ? price(product) : formatPrice(card.price)}</span>
        </div>
      </div>
    );
  }

  if (card.type === "fit") {
    return (
      <div className={kit}>
        <div className="flex flex-col gap-2 p-[14px]">
          <span className={label}>{card.title}</span>
          <dl className="flex flex-col gap-1.5">
            {card.rows.map(([name, value]) => (
              <div key={name} className="flex items-baseline justify-between gap-3">
                <dt className={cn(body, "text-[#737373]")}>{name}</dt>
                <dd className={cn(body, "text-right font-medium")}>{keepSizes(value)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className={cn(rule, "flex items-center gap-2.5 p-[14px] text-[14px] leading-[21px] font-bold")}>
          <Check />
          {keepSizes(card.verdict)}
        </p>
      </div>
    );
  }

  if (card.type === "set") {
    // A row per piece as the look card's, each with its finish, how many and who it's for, those in the bag saying so;
    // then the store's offer and what it takes off, and the button that adds the rest, with the set's price and the
    // pieces' price one by one, struck.
    const rows = card.rows.map((r) => ({ ...r, item: findProduct(r.product).product, qty: r.qty ?? 1 }));
    const total = rows.reduce((sum, r) => sum + r.item.price * r.qty, 0);
    const saving = Math.round(total * card.off * 100) / 100;
    return (
      <div className={kit}>
        <div className="flex flex-col gap-3 p-[14px]">
          <span className={label}>{card.title}</span>
          {rows.map((r) => (
            <div key={r.product} className="flex items-center gap-3">
              <Thumb product={r.item} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center gap-1.5">
                  <span className={cn(body, "truncate font-medium")}>{r.item.name}</span>
                  {r.bag && <span className="shrink-0 rounded-full bg-[#f0f0f0] px-2 text-[11px] leading-[18px] font-semibold text-[#525252]">In your bag</span>}
                </span>
                <span className={cn(small, "truncate")}>
                  {finishOf(r.item)}
                  {r.qty > 1 && ` × ${r.qty}`} · {r.who}
                </span>
              </span>
              <span className={cn(body, "shrink-0 font-semibold")}>{formatPrice(r.item.price * r.qty)}</span>
            </div>
          ))}
        </div>
        <p className={cn(rule, "flex items-center justify-between gap-3 px-[14px] py-2.5", body)}>
          <span className="font-medium">{card.offer}</span>
          <span className="shrink-0 font-semibold">−{formatPrice(saving)}</span>
        </p>
        <div className={cn(rule, "p-[14px]")}>
          <span className="relative flex h-10 items-center justify-center rounded-full bg-(--b-ink) text-[13.12px] leading-[19.68px] font-semibold text-white">
            {card.button} · {formatPrice(total - saving)}
            <s className="ml-1.5 font-normal text-white/60">{formatPrice(total)}</s>
            {tapping(card.button)}
          </span>
        </div>
      </div>
    );
  }

  if (card.type === "piece") {
    // The piece's name and price, then a row per part as the fit card's; the engraving on a tag in the piece's metal,
    // in the store's serif, as it will be cut, the word to check ringed; and the verdict with a lock.
    const { product } = findProduct(card.product);
    const metal = product.colors.metal;
    const flagged = (line: string) =>
      card.flag && line.includes(card.flag)
        ? line.split(card.flag).flatMap((part, i) =>
            i === 0
              ? [part]
              : [
                  <span key={i} className="rounded-[5px] bg-white/45 px-1 shadow-[0_0_0_1.5px_var(--b-ink)]">
                    {card.flag}
                  </span>,
                  part,
                ],
          )
        : line;
    return (
      <div className={kit}>
        <div className="flex flex-col gap-2 p-[14px]">
          <span className={label}>
            {product.name} · {price(product)}
          </span>
          <dl className="flex flex-col gap-1.5">
            {card.rows.map(([name, value]) => (
              <div key={name} className="flex items-baseline justify-between gap-3">
                <dt className={cn(body, "text-[#737373]")}>{name}</dt>
                <dd className={cn(body, "text-right font-medium")}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={cn(rule, "flex flex-col gap-1.5 p-[14px]")}>
          <span className={label}>Engraving</span>
          <span
            className="flex flex-col items-center rounded-[12px] py-2 text-[17px] leading-[22px] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-1px_0_rgba(0,0,0,0.18)]"
            style={{
              fontFamily: "var(--font-crimson-pro)",
              color: tone(metal, -0.62),
              background: `linear-gradient(135deg, ${tone(metal, 0.55)}, ${metal} 48%, ${tone(metal, -0.18)})`,
            }}
          >
            {card.engraving.map((line) => (
              <span key={line}>{flagged(line)}</span>
            ))}
          </span>
        </div>
        <p className={cn(rule, "flex items-center gap-2.5 p-[14px] text-[14px] leading-[21px] font-bold")}>
          <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-(--b-ink) text-white">
            <svg aria-hidden viewBox="0 0 16 16" className="size-[11px]" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinejoin="round">
              <rect x="3.2" y="7.2" width="9.6" height="6.6" rx="1.4" />
              <path d="M5.4 7.2V5.3a2.6 2.6 0 0 1 5.2 0v1.9" />
            </svg>
          </span>
          {card.verdict}
        </p>
      </div>
    );
  }

  if (card.type === "compare") {
    // The two pairs as column heads, then a row per point, its name in the first column. Two shades of one product
    // (Soft Glaze in Amber pink and in Peach) go by their shades.
    const items = card.products.map((id) => findProduct(id).product);
    const shades = items[0].name === items[1].name;
    const cols = "grid grid-cols-[78px_minmax(0,1fr)_minmax(0,1fr)] gap-x-2.5";
    return (
      <div className={kit}>
        <div className={cn(cols, "p-[14px] pb-3")}>
          <span />
          {items.map((p) => (
            <div key={p.id} className="flex min-w-0 flex-col">
              {/* Each drawing fits its own box, so a taller shoe (a hiker, a high-top) keeps its collar. */}
              <span className="relative h-[56px] rounded-[10px] bg-[#f0f0f0]">
                <span className="absolute inset-x-2 inset-y-1.5">
                  <ProductArt product={p} fit className="size-full" />
                </span>
              </span>
              {/* A long name ("Settle Gummies" on the phone) takes a second line. */}
              <span className={cn(body, "mt-1.5 line-clamp-2 font-medium")}>{(shades && p.variant?.split(" · ")[0]) || p.name}</span>
              {/* Each price sits at the foot of its column, so the two stay level when one name wraps. */}
              <span className={cn(small, "mt-auto")}>{price(p)}</span>
            </div>
          ))}
        </div>
        <dl className={cn(rule, "flex flex-col gap-2 p-[14px]")}>
          {card.rows.map((r) => (
            <div key={r.label} className={cols}>
              <dt className="text-[11.84px] leading-[17.76px] font-semibold text-[#737373]">{r.label}</dt>
              {r.values.map((v, i) => (
                <dd key={i} className="text-[12.8px] leading-[17.76px]">
                  {keepSizes(v)}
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
      <div className={kit}>
        <div className="flex items-center gap-3.5 p-[14px]">
          <span className="size-[64px] shrink-0 rounded-[10px] bg-[#f0f0f0] p-1.5 text-[#262626]">
            <PassCode code={card.code} className="size-full" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className={label}>{card.title}</span>
            <span className="text-[22px] leading-[30px] font-bold tracking-[0.08em]">{card.code}</span>
          </span>
        </div>
        <Lines lines={card.lines} className={cn(rule, "p-[14px]")} />
      </div>
    );
  }

  if (card.type === "look") {
    // Line items, then the total.
    const items = card.products.map((id) => findProduct(id).product);
    const total = items.reduce((sum, p) => sum + p.price, 0);
    return (
      <div className={kit}>
        <div className="flex flex-col gap-3 p-[14px]">
          <span className={label}>{card.title}</span>
          {items.map((p) => (
            <div key={p.id} className="flex items-center gap-3">
              <Thumb product={p} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className={cn(body, "truncate font-medium")}>{p.name}</span>
                {(p.variant ?? p.label) && <span className={cn(small, "truncate")}>{p.variant ?? p.label}</span>}
              </span>
              <span className={cn(body, "shrink-0 font-semibold")}>{price(p)}</span>
            </div>
          ))}
        </div>
        <p className={cn(rule, "flex items-center justify-between p-[14px] text-[15.2px] leading-[22.8px] font-bold")}>
          <span>Total</span>
          {formatPrice(total)}
        </p>
      </div>
    );
  }

  if (card.type === "track") {
    const { product } = findProduct(card.product);
    return (
      <div className={kit}>
        <div className="flex items-center gap-3 p-[14px]">
          <Thumb product={product} />
          <span className="flex min-w-0 flex-col">
            <span className={label}>{card.title}</span>
            <span className={cn(body, "truncate font-medium")}>
              {product.name}
              {card.note && ` · ${keepSizes(card.note)}`}
            </span>
          </span>
        </div>
        {/* The kit's timeline: done steps green, the one under way ringed in green, the rest ringed in grey. */}
        <ol className={cn(rule, "flex flex-col p-[14px] pb-0")}>
          {card.steps.map(([step, when], i) => {
            const done = i < card.at;
            const now = i === card.at;
            return (
              <li key={step} className="relative flex gap-2.5 pb-4">
                {i < card.steps.length - 1 && <span aria-hidden className={cn("absolute top-[17px] bottom-[-3px] left-[6px] w-[2px]", done ? "bg-[#2eb872]" : "bg-[#ebebeb]")} />}
                <span
                  className={cn(
                    "relative mt-[3px] size-3.5 shrink-0 rounded-full",
                    done && "bg-[#2eb872]",
                    now && "bg-[#f4f4f6] shadow-[inset_0_0_0_2px_#2eb872]",
                    !done && !now && "bg-[#f4f4f6] shadow-[inset_0_0_0_2px_#dbdbdb]",
                  )}
                />
                <span className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
                  <span className={cn(body, "font-medium", !done && !now && "text-[#949494]")}>{step}</span>
                  <span className={cn(small, "shrink-0 text-right")}>{when}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <Lines lines={card.lines} className={cn(rule, "p-[14px]")} />
      </div>
    );
  }

  if (card.type === "game") {
    // The game plays in the chat alone, where the view and the device are known.
    return view && device ? <GameCard card={card} view={view} device={device} /> : null;
  }

  if (card.type === "match") {
    const { product } = findProduct(card.product);
    // The frame from the video and the store's own picture side by side, then each point they share, ticked.
    return (
      <div className={kit}>
        <div className="grid grid-cols-2 gap-2 p-[14px] pb-3">
          <VideoStill product={product} channel={card.channel} at={card.at} className="h-[76px] rounded-[10px]" />
          <span className="relative h-[76px] rounded-[10px] bg-[#f0f0f0]">
            <span className="absolute inset-x-[14%] top-[18%] bottom-[10%]">
              <ProductArt product={product} fit className="size-full" />
            </span>
            <span className="absolute top-1.5 left-2 text-[10px] leading-3 font-semibold text-[#737373]">On this page</span>
          </span>
        </div>
        <dl className={cn(rule, "flex flex-col gap-1.5 p-[14px]")}>
          {card.rows.map(([name, value]) => (
            <div key={name} className="flex items-center justify-between gap-3">
              <dt className={cn(body, "text-[#737373]")}>{name}</dt>
              <dd className={cn(body, "flex items-center gap-2 text-right font-medium")}>
                {value}
                <Check className="size-4" />
              </dd>
            </div>
          ))}
        </dl>
        <p className={cn(rule, "flex items-center gap-2.5 p-[14px] text-[14px] leading-[21px] font-bold")}>
          <Check />
          {card.verdict}
        </p>
      </div>
    );
  }

  if (card.type === "scale") {
    // The pictures side by side on the brand's soft colour, each tagged in a white pill at its top left, with a line
    // under it if it has one.
    return (
      <div className={kit}>
        <div className="flex flex-col gap-2.5 p-[14px]">
          <span className={label}>{card.title}</span>
          <div className="grid grid-cols-2 gap-2">
            {card.panels.map((panel) => {
              const products = panel.products.map((id) => findProduct(id).product);
              return (
                <figure key={panel.tag} className="flex min-w-0 flex-col gap-1.5">
                  <span className="relative block aspect-[200/220] overflow-hidden rounded-[10px] bg-(--b-soft)">
                    {panel.neck ? (
                      <NeckPicture length={panel.neck[0]} max={panel.neck[1]} product={products[0]} top="var(--b-ink)" className="absolute inset-0 size-full" />
                    ) : (
                      <WristPicture size={panel.wrist ?? 6} products={products} className="absolute inset-0 size-full" />
                    )}
                    <span className="absolute top-1.5 left-1.5 rounded-full bg-white/90 px-1.5 text-[10px] leading-4 font-semibold text-[#525252]">{panel.tag}</span>
                  </span>
                  {panel.caption && <figcaption className={small}>{panel.caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (card.type === "handoff") {
    // The note for the store's team: a page's mark beside its title, then each point's name over its words, and under a
    // rule, where the note goes.
    return (
      <div className={kit}>
        <div className="flex flex-col gap-2.5 p-[14px]">
          <span className={cn(label, "flex items-center gap-2")}>
            <Doc className="size-4 shrink-0 text-(--b-ink)" />
            {card.title}
          </span>
          <dl className="flex flex-col gap-2">
            {card.rows.map(([name, value]) => (
              <div key={name} className="flex flex-col">
                <dt className={small}>{name}</dt>
                <dd className={body}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className={cn(rule, small, "px-[14px] py-2.5")}>{card.line}</p>
      </div>
    );
  }

  return (
    <div className={kit}>
      <div className="flex flex-col gap-2 p-[14px]">
        <span className={label}>{card.title}</span>
        <Lines lines={card.lines} />
      </div>
    </div>
  );
}
