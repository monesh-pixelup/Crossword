import { cn } from "@/lib/cn";
import { findProduct } from "../../config/brands";
import type { Brand, PdpDemo, Product } from "../../lib/types";
import { ProductArt, artBox } from "../art/product-art";
import { ChatPanel } from "./chat";
import { hourName } from "./day-chart";
import { BagDrawer, DesktopHeader, PhoneHeader } from "./pdp";
import type { DemoView } from "./script";
import type { Device } from "./parts";
import { AskBlock } from "./pieces";
import { Reveal } from "./widget";

type Article = NonNullable<PdpDemo["article"]>;
type Science = NonNullable<Article["science"]>;
type Props = { demo: PdpDemo; article: Article; view: DemoView; brand: Brand; device: Device };

/**
 * How far the story has scrolled once Crossword's Ask Block shows or its proactive message rises (for the shoe story;
 * a story sets its own). And how much of the story the reading line marks, before and after (the board waits for 40%
 * of the story).
 */
const scroll = { desktop: 626, phone: 628 };
const read = { start: 6, card: 44 };

/**
 * A story in the store's journal (`page.screen: "article"`): desktop (1000 × 600) or phone (360 × 740). Under the
 * store's header, a reading line in the brand's accent, then the story in one column: its section, title, the line
 * under it, its byline, its picture and its paragraphs. Once Crossword's Ask Block shows (`page.fit` past hidden), it
 * opens under paragraph `after`, the story has scrolled down to it and the reading line has moved on; a story with no
 * Ask Block has done so once the proactive message rises. The chat opens over the story, and so does the bag, in a
 * demo that ends there.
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
 * The story itself: its head, its picture, then its paragraphs, with Crossword's Ask Block under paragraph `after` if
 * the demo has one. It opens there once the reader has read that far, its chips rising in as it does.
 */
function Story({ demo, article, view, brand, device }: Props) {
  const phone = device === "phone";
  const shown = view.page.fit !== "hidden";
  const { askBlock } = demo;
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
      {article.science ? (
        <Slump science={article.science} phone={phone} />
      ) : article.picture === "shelf" ? (
        <Shelf article={article} phone={phone} />
      ) : article.picture === "bench" ? (
        <Bench article={article} phone={phone} />
      ) : (
        <Terraces article={article} phone={phone} />
      )}
      <div className={cn("flex flex-col", phone ? "mt-5 gap-3.5 text-[15px] leading-[24px]" : "mt-6 gap-4 text-[15.5px] leading-[26px]")}>
        {article.paragraphs.map((p, i) =>
          // The paragraph and the Ask Block under it share a box, so while it's closed the paragraphs keep their gap.
          askBlock && i + 1 === article.after ? (
            <div key={p}>
              <p>{p}</p>
              <Reveal shown={shown} gap={phone ? "mt-3.5" : "mt-4"}>
                {shown && <AskBlock questions={askBlock} view={view} device={device} className="pb-2" />}
              </Reveal>
            </div>
          ) : (
            <p key={p}>{p}</p>
          ),
        )}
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
 * The picture for a skincare guide: the products it talks about standing side by side on an oak shelf, before a wall
 * of tiles twice as wide as they're high, lit from the top left. A caption names them under it.
 */
function Shelf({ article, phone }: { article: Article; phone: boolean }) {
  const items = (article.products ?? []).map((id) => findProduct(id).product);
  // In pixels: the picture's width and height, the line the products stand on (halfway back on the shelf's top), the
  // gap between them and a tile's height; and how big a unit of the drawings' 400 × 260 frame is drawn.
  const [width, height, stand, gap, tile, unit] = phone ? [328, 170, 128, 10, 16, 0.46] : [600, 230, 176, 28, 22, 0.6];
  const { boxes, lefts } = inRow(items, width, gap, unit);
  // The grout: a line under each row of tiles, and the joints between them, each row set half a tile over.
  const grout = Array.from({ length: Math.ceil(height / tile) }, (_, row) => {
    const joints = Array.from({ length: Math.ceil(width / (tile * 2)) + 1 }, (_, k) => `M${k * tile * 2 - (row % 2) * tile} ${row * tile}v${tile}`);
    return `M0 ${row * tile}h${width}${joints.join("")}`;
  }).join("");
  return (
    <figure className={phone ? "mt-5" : "mt-6"}>
      <div className="relative overflow-hidden rounded-[16px] bg-(--b-soft)" style={{ height }}>
        <svg aria-hidden viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full">
          <path d={grout} fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={1.5} />
        </svg>
        <span className="absolute -top-24 -left-16 size-[300px] rounded-full bg-white opacity-50 blur-3xl" />
        {/* The shelf: its top in the light, its front edge, and its shadow on the tiles under it. */}
        <span className="absolute inset-x-0 bg-[#e9dbc6]" style={{ top: stand - 9, height: 18 }} />
        <span className="absolute inset-x-0 bg-[#d2bd9c]" style={{ top: stand + 9, height: phone ? 10 : 13 }} />
        <span className="absolute inset-x-0 h-4 bg-linear-to-b from-black/10 to-transparent" style={{ top: stand + (phone ? 19 : 22) }} />
        {items.map((p, i) => {
          // Each drawing stands on y 222 of its frame.
          const [, y, w, h] = boxes[i];
          return <ProductArt key={p.id} product={p} fit className="absolute" style={{ left: lefts[i], top: stand - (222 - y) * unit, width: w * unit, height: h * unit }} />;
        })}
      </div>
      <figcaption className={cn("text-(--b-ink)/55", phone ? "mt-2 text-[11.5px] leading-4" : "mt-2.5 text-[12px] leading-4")}>
        {items.map((p) => p.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, on a bathroom shelf.
      </figcaption>
    </figure>
  );
}

/**
 * Where drawings standing side by side go across a picture `width` wide: each one's box in its 400 × 260 frame, and
 * its left edge, so the row sits in the middle with `gap` between them, a unit of the frame drawn `unit` pixels wide.
 */
function inRow(items: Product[], width: number, gap: number, unit: number) {
  const boxes = items.map((p) => artBox(p));
  const across = boxes.reduce((sum, [, , w]) => sum + w * unit, 0) + gap * (items.length - 1);
  const lefts = boxes.map((_, i) => (width - across) / 2 + boxes.slice(0, i).reduce((sum, [, , w]) => sum + w * unit + gap, 0));
  return { boxes, lefts };
}

/**
 * The picture for a story about how pieces are made: the pieces it talks about standing on a maker's wooden bench,
 * before a plain wall, with a steel ring mandrel and a hammer lying in front of them. A caption names them.
 */
function Bench({ article, phone }: { article: Article; phone: boolean }) {
  const items = (article.products ?? []).map((id) => findProduct(id).product);
  // In pixels: the picture's size, where the bench's top meets the wall, its front edge, the line the pieces stand on,
  // the gap between them, and how big a unit of the drawings' 400 × 260 frame is drawn.
  const [width, height, back, front, stand, gap, unit] = phone ? [328, 170, 84, 150, 128, 10, 0.5] : [600, 230, 112, 204, 172, 30, 0.7];
  const { boxes, lefts } = inRow(items, width, gap, unit);
  const s = phone ? 0.66 : 1;
  const grain = Array.from({ length: 7 }, (_, i) => {
    const y = back + ((front - back) * (i + 0.6)) / 7;
    return `M0 ${y.toFixed(1)}C${width * 0.3} ${(y - 3 * s).toFixed(1)} ${width * 0.6} ${(y + 4 * s).toFixed(1)} ${width} ${(y + 1 * s).toFixed(1)}`;
  }).join("");
  // In front of the pieces: the mandrel, a tapered steel rod marked with ring sizes, lying from its thick end on the
  // left; and the hammer, its round steel head on the right and its wooden handle running back toward the middle.
  const [m0, m1, my, r0, r1] = [width * 0.03, width * 0.33, stand + (front - stand) * 0.52, 7 * s, 3 * s];
  const [hx, hy] = [width * 0.9, stand + (front - stand) * 0.42];
  const ticks = Array.from({ length: 8 }, (_, i) => {
    const x = m0 + ((m1 - m0) * (i + 1)) / 9;
    const r = r0 + ((r1 - r0) * (i + 1)) / 9;
    return `M${x.toFixed(1)} ${(my - r * 0.25).toFixed(1)}v${(r * 0.75).toFixed(1)}`;
  }).join("");
  return (
    <figure className={phone ? "mt-5" : "mt-6"}>
      <div className="relative overflow-hidden rounded-[16px] bg-(--b-soft)" style={{ height }}>
        <span className="absolute -top-24 -left-16 size-[300px] rounded-full bg-white opacity-50 blur-3xl" />
        <svg aria-hidden viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full">
          <rect x="0" y={back} width={width} height={front - back} fill="#d3b18b" />
          <path d={grain} fill="none" stroke="#b08a60" strokeOpacity={0.45} strokeWidth={1} />
          <rect x="0" y={back} width={width} height={4 * s} fill="#000" opacity={0.08} />
          <rect x="0" y={front} width={width} height={height - front} fill="#a97f55" />
          <rect x="0" y={front} width={width} height={1.5} fill="#fff" opacity={0.35} />
        </svg>
        {items.map((p, i) => {
          // Each drawing stands on y 222 of its frame.
          const [, y, w, h] = boxes[i];
          return <ProductArt key={p.id} product={p} fit className="absolute" style={{ left: lefts[i], top: stand - (222 - y) * unit, width: w * unit, height: h * unit }} />;
        })}
        <svg aria-hidden viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full">
          <defs>
            <linearGradient id="bench-steel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4f5f7" />
              <stop offset="0.45" stopColor="#b9bdc6" />
              <stop offset="1" stopColor="#6f747e" />
            </linearGradient>
          </defs>
          <ellipse cx={(m0 + m1) / 2} cy={my + r0 + 1.5 * s} rx={(m1 - m0) / 2} ry={2.5 * s} fill="#000" opacity={0.14} />
          <path d={`M${m0} ${my - r0}L${m1} ${my - r1}Q${m1 + r1} ${my} ${m1} ${my + r1}L${m0} ${my + r0}Z`} fill="url(#bench-steel)" />
          <path d={ticks} stroke="#5d626b" strokeOpacity={0.6} strokeWidth={0.8} />
          <ellipse cx={hx - 48 * s} cy={hy + 13 * s} rx={64 * s} ry={3.5 * s} fill="#000" opacity={0.14} />
          <path d={`M${hx - 4 * s} ${hy - 3 * s}L${hx - 112 * s} ${hy + 6 * s}L${hx - 112 * s} ${hy + 12 * s}L${hx - 4 * s} ${hy + 4 * s}Z`} fill="#8a5a33" />
          <path d={`M${hx - 4 * s} ${hy - 3 * s}L${hx - 112 * s} ${hy + 6 * s}`} stroke="#c58b5a" strokeWidth={1.2} />
          <rect x={hx - 8 * s} y={hy - 12 * s} width={16 * s} height={24 * s} rx={6 * s} fill="url(#bench-steel)" />
          <ellipse cx={hx} cy={hy - 12 * s} rx={8 * s} ry={2.6 * s} fill="#e9ebef" />
        </svg>
      </div>
      <figcaption className={cn("text-(--b-ink)/55", phone ? "mt-2 text-[11.5px] leading-4" : "mt-2.5 text-[12px] leading-4")}>
        {items.map((p) => p.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, on the bench where they’re made.
      </figcaption>
    </figure>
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
