import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { ProductArt } from "../art/product-art";
import { ChatPanel } from "./chat";
import { hourName } from "./day-chart";
import { BagDrawer, DesktopHeader, PhoneHeader } from "./pdp";
import type { DemoView } from "./script";
import type { Device } from "./parts";
import { Asking, Reveal, Sparkle } from "./widget";

type Article = NonNullable<PdpDemo["article"]>;
type Science = NonNullable<Article["science"]>;
type Props = { demo: PdpDemo; article: Article; view: DemoView; brand: Brand; device: Device };

/**
 * How far the story has scrolled once Crossword's card shows: the paragraph the card follows and the card, together,
 * sit in the middle of the window (for the shoe story; a story with no card sets its own). And how much of the story
 * the reading line marks, before and after (the board waits for 40% of the story).
 */
const scroll = { desktop: 626, phone: 628 };
const read = { start: 6, card: 44 };

/**
 * A story in the store's journal (`page.screen: "article"`): desktop (1000 × 600) or phone (360 × 740). Under the
 * store's header, a reading line in the brand's accent, then the story in one column: its section, title, the line
 * under it, its byline, its picture and its paragraphs. Once Crossword's card shows (`page.fit` past hidden), it opens
 * under paragraph `after`, the story has scrolled down to it and the reading line has moved on; a story with no card
 * has done so once the proactive message rises. The chat opens over the story, and so does the bag, in a demo that
 * ends there.
 */
export function ArticlePage({ demo, view, brand, device }: Omit<Props, "article">) {
  const { article, nudge } = demo;
  if (!article) return null;
  const phone = device === "phone";
  const shown = view.page.fit !== "hidden" || (nudge?.at !== undefined && view.step >= nudge.at);
  const by = article.scroll ?? scroll;
  return (
    <div className={cn("relative overflow-hidden bg-(--b-paper) font-dm-sans text-(--b-ink)", phone ? "h-[740px] w-[360px]" : "flex h-[600px] w-[1000px] flex-col")}>
      {phone ? <PhoneHeader demo={demo} view={view} brand={brand} /> : <DesktopHeader demo={demo} view={view} brand={brand} />}
      <div className={cn("overflow-hidden", phone ? "absolute inset-x-0 top-[94px] bottom-0" : "relative min-h-0 flex-1")}>
        <span className="absolute inset-x-0 top-0 z-10 h-[3px] bg-black/[0.05]">
          <span className="block h-full bg-(--b-accent) transition-[width] duration-700 ease-in-out" style={{ width: `${shown ? read.card : read.start}%` }} />
        </span>
        <div className="transition-transform duration-700 ease-in-out" style={{ transform: shown ? `translateY(-${by[device]}px)` : undefined }}>
          <Story demo={demo} article={article} view={view} brand={brand} device={device} />
        </div>
        {/* On the phone the story fades out at the foot of the screen, so the home bar doesn't sit on a line of text. */}
        {phone && <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-linear-to-t from-(--b-paper) from-30% to-transparent" />}
      </div>
      <BagDrawer demo={demo} view={view} brand={brand} product={findProduct(demo.product).product} device={device} />
      <ChatPanel demo={demo} view={view} brand={brand} device={device} />
      {phone && <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />}
    </div>
  );
}

/**
 * The story itself: its head, its picture, then its paragraphs, with Crossword's card under paragraph `after` if it has
 * one.
 */
function Story({ demo, article, view, brand, device }: Props) {
  const phone = device === "phone";
  const shown = view.page.fit !== "hidden";
  return (
    <article className={phone ? "px-4 pt-6 pb-16" : "mx-auto w-[600px] pt-9 pb-16"}>
      <p className="text-[11px] leading-4 font-semibold tracking-[0.16em] text-(--b-accent) uppercase">{article.section}</p>
      <h1
        className={cn("font-semibold tracking-[-0.02em]", phone ? "mt-2 text-[34px] leading-[36px]" : "mt-2.5 text-[46px] leading-[48px]")}
        style={{ fontFamily: brand.wordmark.font }}
      >
        {article.title}
      </h1>
      <p className={cn("text-(--b-ink)/75", phone ? "mt-2.5 text-[15px] leading-[22px]" : "mt-3 text-[17px] leading-[26px]")}>{article.dek}</p>
      <p className={cn("flex items-center gap-2 text-(--b-ink)/60", phone ? "mt-3 text-[12px] leading-4" : "mt-4 text-[12.5px] leading-4")}>
        <span className="grid size-6 place-items-center rounded-full bg-(--b-soft) text-[10px] font-semibold text-(--b-ink)">
          {article.byline
            .replace(/^Words by /, "")
            .split(" ")
            .map((w) => w[0])
            .join("")}
        </span>
        <span className="font-semibold text-(--b-ink)/80">{article.byline}</span>
        <span aria-hidden>·</span>
        {article.read}
      </p>
      {article.science ? <Slump science={article.science} phone={phone} /> : <Terraces article={article} phone={phone} />}
      <div className={cn("flex flex-col", phone ? "mt-5 gap-3.5 text-[15px] leading-[24px]" : "mt-6 gap-4 text-[15.5px] leading-[26px]")}>
        {article.paragraphs.map((p, i) => (
          <Fragment key={p}>
            <p>{p}</p>
            {i + 1 === article.after && (
              <Reveal shown={shown} gap="">
                <StoryCard demo={demo} article={article} view={view} device={device} />
              </Reveal>
            )}
          </Fragment>
        ))}
      </div>
    </article>
  );
}

/**
 * The story's picture: the stepped concrete of a football ground's terraces at dusk, its crush barriers and a
 * floodlight, with the pairs the story follows standing on the steps. A caption names them under it.
 */
function Terraces({ article, phone }: { article: Article; phone: boolean }) {
  const pairs = (article.products ?? []).map((id) => findProduct(id).product);
  // Each pair's place on the steps, as a share of the picture's width and height: left, top, width.
  const spots = [
    [6, 52, 30],
    [36, 34, 30],
    [66, 58, 30],
  ];
  return (
    <figure className={phone ? "mt-5" : "mt-6"}>
      <div className={cn("relative overflow-hidden rounded-[16px] bg-(--b-ink)", phone ? "h-[170px]" : "h-[230px]")}>
        <svg aria-hidden viewBox="0 0 600 230" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="0" y={80 + i * 30} width="600" height="30" fill="#fff" fillOpacity={0.04 + i * 0.03} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M0 ${80 + i * 30}h600`} stroke="#fff" strokeOpacity={0.12} strokeWidth="1" />
          ))}
          <g stroke="#fff" strokeOpacity={0.28} strokeWidth="2" fill="none">
            <path d="M40 128h200M360 158h220" />
            <path d="M60 128v22M140 128v22M220 128v22M380 158v22M470 158v22M560 158v22" strokeWidth="1.5" />
          </g>
        </svg>
        <span className="absolute top-[8%] right-[7%] flex flex-col items-center">
          <span className="grid grid-cols-4 gap-[3px] rounded-[3px] bg-white/10 p-[4px]">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className="size-[5px] rounded-full bg-(--b-accent2)" />
            ))}
          </span>
          <span className={cn("w-[2px] bg-white/20", phone ? "h-[34px]" : "h-[52px]")} />
        </span>
        <span className="absolute top-[4%] right-[2%] size-[90px] rounded-full bg-(--b-accent2) opacity-[0.12] blur-2xl" />
        {pairs.map((p, i) => (
          <span key={p.id} className="absolute" style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%`, width: `${spots[i][2]}%` }}>
            <ProductArt product={p} fit className="w-full" />
          </span>
        ))}
      </div>
      <figcaption className={cn("text-(--b-ink)/55", phone ? "mt-2 text-[11.5px] leading-4" : "mt-2.5 text-[12px] leading-4")}>
        {pairs.map((p) => p.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, on the terraces where they started.
      </figcaption>
    </figure>
  );
}

/**
 * Crossword's card in the story, in the brand's soft colour so it reads as the journal's own: its heading, its line,
 * the pairs the story follows (each drawn, with its name, its price and that it's in stock), then its chips.
 */
function StoryCard({ demo, article, view, device }: Omit<Props, "brand">) {
  const phone = device === "phone";
  return (
    <div className={cn("rounded-[16px] bg-(--b-soft)", phone ? "mt-1 p-3.5" : "mt-1 p-4")}>
      <p className="flex items-center gap-1.5 text-[11px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">
        <Sparkle className="size-3.5 text-(--b-accent)" />
        {demo.inline.title}
      </p>
      <Asking view={view} device={device}>
        <div className={cn("grid grid-cols-3", phone ? "mt-2.5 gap-1.5" : "mt-3 gap-2")}>
          {(article.products ?? []).map((id) => {
            const { product } = findProduct(id);
            return (
              <div key={id} className={cn("flex min-w-0 flex-col rounded-[12px] bg-white", phone ? "p-1.5" : "p-2")}>
                <span className={cn("relative grid place-items-center rounded-[9px] bg-(--b-paper)", phone ? "h-[52px]" : "h-[64px]")}>
                  <ProductArt product={product} fit className="h-[78%] w-[86%]" />
                </span>
                <span className={cn("mt-1.5 truncate font-semibold", phone ? "text-[12px] leading-4" : "text-[13px] leading-[18px]")}>{product.name}</span>
                <span className={cn("text-(--b-ink)/80", phone ? "text-[11.5px] leading-4" : "text-[12px] leading-4")}>{formatPrice(product.price)}</span>
                <span className={cn("mt-0.5 flex items-center gap-1 text-(--b-ink)/60", phone ? "text-[11px] leading-[14px]" : "text-[11.5px] leading-[15px]")}>
                  <span className="size-[6px] shrink-0 rounded-full bg-[#2f8a57]" />
                  In stock
                </span>
              </div>
            );
          })}
        </div>
      </Asking>
    </div>
  );
}

/**
 * The picture for a story about the afternoon slump: on the brand's ink, a clock at 3:00 with the slump's hours shaded
 * on its face, and those hours beside it, with a line on them.
 */
function Slump({ science, phone }: { science: Science; phone: boolean }) {
  const [from, to] = science.slump;
  return (
    <figure className={phone ? "mt-5" : "mt-6"}>
      <div className={cn("relative flex items-center overflow-hidden rounded-[16px] bg-(--b-ink)", phone ? "h-[170px] gap-4 px-5" : "h-[230px] gap-9 px-14")}>
        <span className={cn("absolute rounded-full bg-(--b-accent2) opacity-20 blur-2xl", phone ? "top-6 left-12 size-24" : "top-8 left-28 size-36")} />
        <Clock from={from} to={to} className={cn("relative shrink-0", phone ? "size-[112px]" : "size-[160px]")} />
        <span className="relative flex flex-col">
          <span className={cn("font-bold text-(--b-accent2)", phone ? "text-[28px] leading-[32px]" : "text-[44px] leading-[48px]")} style={{ fontFamily: "var(--font-quicksand)" }}>
            {hourName(from).replace(/ PM$/, "")} to {hourName(to)}
          </span>
          <span className={cn("text-white/75", phone ? "mt-1 text-[12.5px] leading-[17px]" : "mt-2 text-[15px] leading-[22px]")}>{science.figure}</span>
        </span>
      </div>
    </figure>
  );
}

/** A clock face at 3:00, its hour marks in the brand's ink, with the hours from `from` to `to` (24-hour) shaded. */
function Clock({ from, to, className }: { from: number; to: number; className?: string }) {
  // A point on the face, `r` from its middle, at `deg` degrees clockwise from 12.
  const at = (deg: number, r: number) => `${(50 + r * Math.sin((deg * Math.PI) / 180)).toFixed(2)} ${(50 - r * Math.cos((deg * Math.PI) / 180)).toFixed(2)}`;
  const deg = (hour: number) => (hour % 12) * 30;
  const wide = deg(to) - deg(from) > 180 ? 1 : 0;
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="48" className="fill-(--b-paper)" />
      <path d={`M50 50L${at(deg(from), 45)}A45 45 0 ${wide} 1 ${at(deg(to), 45)}Z`} className="fill-(--b-accent2)" fillOpacity={0.7} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${at(i * 30, 43)}L${at(i * 30, i % 3 ? 38.5 : 35)}`} className="stroke-(--b-ink)" strokeWidth={i % 3 ? 1.6 : 2.6} strokeLinecap="round" />
      ))}
      <path d="M50 50L73 50" className="stroke-(--b-ink)" strokeWidth={5} strokeLinecap="round" />
      <path d="M50 50L50 17" className="stroke-(--b-ink)" strokeWidth={3.4} strokeLinecap="round" />
      <circle cx="50" cy="50" r="4.2" className="fill-(--b-accent)" />
    </svg>
  );
}
