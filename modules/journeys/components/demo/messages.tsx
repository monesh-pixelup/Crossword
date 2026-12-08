import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, DemoCard, TextLink } from "../../lib/types";
import { BrandMark } from "../art/brand-mark";
import { PassCode } from "../art/pass-code";
import { ProductArt } from "../art/product-art";
import { GuideArt, RefillArt, ReviewArt, rowsArt } from "./cards";
import { Snapshot } from "./chat";
import { hourName, timeName } from "./day-chart";
import { StatusBar } from "./frames";
import { type DemoView, isTapping, keepSizes, plain, routineName, scaleLine, sentence, type TextEntry } from "./script";
import { type Device, Pointer } from "./parts";

/**
 * The store's texts in Apple's Messages, light theme: the app on the phone (360 × 740), and Messages on a Mac on the
 * desktop (1000 × 640, a window of its own). The look follows Storybook's iMessage phone (Dashboard/Final/Channels,
 * "Behaviour · iMessage"): the shopper's messages in blue, the store's in light gray, words only and no buttons. The
 * store offers choices as a numbered list, as Crossword's note to the agent asks on iMessage, and the shopper answers
 * with a number. A link comes with its preview, as Messages shows one.
 */
export function MessagesScreen({ view, brand, device }: { view: DemoView; brand: Brand; device: Device }) {
  return device === "phone" ? <MessagesPhone view={view} brand={brand} /> : <MessagesMac view={view} brand={brand} />;
}

// Messages draws in the system's own typeface: San Francisco on Apple devices.
const systemFont = { fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif' };

/** An icon from Storybook's iMessage phone (Phosphor, on a 256 grid), filled in the current color. */
function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 256 256" className={cn("shrink-0", className)} fill="currentColor">
      <path d={d} />
    </svg>
  );
}

const icons = {
  back: "M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z",
  more: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z",
  person:
    "M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z",
  group:
    "M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z",
  video:
    "M251.77,73a8,8,0,0,0-8.21.39L208,97.05V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V159l35.56,23.71A8,8,0,0,0,248,184a8,8,0,0,0,8-8V80A8,8,0,0,0,251.77,73ZM192,184H32V72H192V184Zm48-22.95-32-21.33V116.28L240,95Z",
  plus: "M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z",
  mic: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z",
  search:
    "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z",
  compose:
    "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z",
  info: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z",
  apps: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z",
  pin: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Z",
};

/** The store's contact picture: its mark, cut to a circle. */
function Avatar({ brand, size }: { brand: Brand; size: number }) {
  return (
    <span className="grid shrink-0 overflow-hidden rounded-full" style={{ width: size, height: size }}>
      <BrandMark brand={brand} size={size} />
    </span>
  );
}

/** A contact without a picture: their initial on Apple's gray, or two people for a group. */
function Initial({ name, group, size }: { name: string; group?: boolean; size: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full bg-linear-to-b from-[#a5abb8] to-[#858994] font-medium text-white"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {group ? <Icon d={icons.group} className="size-[52%]" /> : name.slice(0, 1)}
    </span>
  );
}

/** The bubble's tail, on the last message of a run: lower right for the shopper, lower left for the store. */
function Tail({ mine }: { mine?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 18 12" className={cn("absolute bottom-0 h-3 w-[18px]", mine ? "-right-[6px] text-[#007AFF]" : "-left-[6px] -scale-x-100 text-[#E9E9EB]")}>
      <path d="M0 0h12c0 6 1.5 10 6 12H0z" fill="currentColor" />
    </svg>
  );
}

type Sized = { web: boolean };

const textSize = (web: boolean) => (web ? "text-[14px] leading-[19px]" : "text-[16px] leading-[21px]");
const maxWidth = (web: boolean) => (web ? "max-w-[62%]" : "max-w-[78%]");

/**
 * A short titled list in a message, in plain words: the title on a line of its own, then a line per point, numbered
 * for a guide's steps. WhatsApp sets the same list (whatsapp.tsx).
 */
export function cardLines(card: DemoCard): { title: string; lines: string[]; numbered?: boolean } | undefined {
  switch (card.type) {
    case "note":
      return card;
    case "fit":
      return { title: card.title, lines: [...card.rows.map(([k, v]) => `${k}: ${v}`), card.verdict] };
    case "compare": {
      const [a, b] = card.products.map((id) => findProduct(id).product.name);
      return { title: `${a} or ${b}`, lines: card.rows.map((r) => `${r.label}: ${r.values[0]} / ${r.values[1]}`) };
    }
    case "look": {
      const items = card.products.map((id) => findProduct(id).product);
      const total = items.reduce((sum, p) => sum + p.price, 0);
      const lines = items.map((p) => `${p.name}, ${formatPrice(p.price)}`);
      return { title: card.title, lines: [...lines, `The whole look: ${formatPrice(total)}`] };
    }
    case "track": {
      const { product } = findProduct(card.product);
      const steps = card.steps.map(([step, when], i) => `${step}: ${when}${i === card.at ? " (now)" : ""}`);
      return { title: `${card.title}, ${product.name}${card.note ? ` in ${card.note}` : ""}`, lines: [...steps, ...card.lines] };
    }
    case "match": {
      const { product } = findProduct(card.product);
      return { title: `${product.name}, as at ${card.at} in ${card.channel}’s video`, lines: [...card.rows.map(([k, v]) => `${k}: ${v}`), card.verdict] };
    }
    case "styles":
      return { title: "", lines: card.options.map((o) => `${o.name}: ${o.line}`) };
    case "picks": {
      const items = card.products.map((id) => findProduct(id).product);
      return { title: card.title, lines: items.map((p) => `${p.name}${p.variant ? `, ${p.variant}` : ""}, ${formatPrice(p.price)}`) };
    }
    case "pass":
      // The pass comes as a picture above the words; its lines follow them.
      return { title: "", lines: card.lines };
    case "pick": {
      const { product } = findProduct(card.product);
      return { title: product.name, lines: [`${card.line}, ${formatPrice(product.price)}`, card.plan] };
    }
    case "clip":
      return { title: `${card.title} (video, ${card.length})`, lines: [card.line] };
    case "slots":
      return { title: `${card.title} (${card.line})`, lines: card.slots.map((t) => `${t.time}, ${t.who}`) };
    case "routine":
      return { title: card.title, lines: card.rows.map((r) => `${r.time}: ${routineName(r)}. ${r.line}`) };
    case "guide":
      return { title: card.title, lines: card.steps.map((g) => `${routineName(g)}: ${g.line}`), numbered: true };
    case "refill":
    case "care":
      return { title: card.title, lines: card.rows.map((r) => `${findProduct(r.product).product.name}: ${r.line}`) };
    case "milestone":
      return { title: card.title, lines: card.rows.map((r) => `${r.tag}: ${r.line}`) };
    case "review":
      return { title: card.title, lines: [`${card.stars} of 5 stars: “${card.text}”`, `Tags: ${card.tags.join(", ")}`, card.note] };
    case "sort":
      return { title: card.title, lines: card.rows.map((r) => `${findProduct(r.product).product.name} ${r.part}: ${r.tag}. ${sentence(r.line)}`) };
    case "report":
      return { title: `${card.title}: ${card.batch}, ${card.lab}`, lines: card.rows.map(([k, v]) => `${k}: ${v}`) };
    case "label":
      return {
        title: `Supplement Facts: ${card.facts.serving} a serving, ${card.facts.servings} servings`,
        lines: [...card.facts.ingredients.map((g) => `${g.name} ${g.part}: ${g.amount}`), `Other ingredients: ${card.facts.other}`],
      };
    case "chart":
      return { title: card.title, lines: [`${card.label}: ${hourName(card.slump[0])} to ${hourName(card.slump[1])}`, `${card.here}: ${timeName(card.now)}`] };
    case "studies":
      return { title: card.title, lines: [...card.rows.map((r) => `${r.name}, studied for ${r.studied}: ${r.found}`), card.note, card.warning] };
    case "reviews":
      return { title: card.title, lines: [...card.rows.map((r) => `${r.stars} of 5 stars: “${r.text}” (${r.who})`), card.note] };
    case "scale":
      return { title: card.title, lines: card.panels.map(scaleLine) };
    case "product":
    case "game":
      return undefined;
  }
}

/** A text bubble: blue on the right for the shopper, gray on the left for the store. */
function Bubble({ mine, tail, web, children }: { mine?: boolean; tail: boolean; children: ReactNode } & Sized) {
  return (
    <div
      className={cn(
        "relative rounded-[18px] px-3 py-[7px] [overflow-wrap:anywhere]",
        textSize(web),
        maxWidth(web),
        mine ? "mr-1.5 self-end bg-[#007AFF] text-white" : "ml-1.5 self-start bg-[#E9E9EB] text-black",
        tail && (mine ? "rounded-br-[5px]" : "rounded-bl-[5px]"),
      )}
    >
      {tail && <Tail mine={mine} />}
      <div className="relative flex flex-col gap-[5px]">{children}</div>
    </div>
  );
}

/** A little map for a directions link: a few streets, a park and the pin. */
export function MapArt() {
  return (
    <svg aria-hidden viewBox="0 0 240 120" className="size-full" preserveAspectRatio="xMidYMid slice">
      <rect width="240" height="120" fill="#f2efe9" />
      <path d="M150 0h90v52h-90z" fill="#d7ecd0" />
      <path d="M0 34h240M0 86h240M56 0v120M118 0v120M182 0v120" stroke="#fff" strokeWidth="9" />
      <path d="M0 60 240 18" stroke="#fde7a6" strokeWidth="11" />
      <path d="M0 60 240 18" stroke="#f7d27a" strokeWidth="1.5" />
      <g transform="translate(106 38)">
        <circle cx="12" cy="34" r="5" fill="#000" opacity=".12" />
        <path d="M12 0a12 12 0 0 0-12 12c0 9 12 22 12 22s12-13 12-22A12 12 0 0 0 12 0Z" fill="#ff3b30" />
        <circle cx="12" cy="12" r="4.5" fill="#fff" />
      </g>
    </svg>
  );
}

/**
 * A link as Messages previews it: the page's picture over a gray strip with its title and site. `tapping` when the
 * shopper is tapping it.
 */
function Preview({ link, brand, tail, tapping, device }: { link: TextLink; brand: Brand; tail: boolean; tapping: boolean; device: Device }) {
  const web = device === "desktop";
  const product = link.product ? findProduct(link.product).product : undefined;
  return (
    <div className={cn("relative ml-1.5 self-start", web ? "w-[300px]" : "w-[252px]")}>
      {tail && <Tail />}
      <div className={cn("relative overflow-hidden rounded-[18px] bg-[#E9E9EB]", tail && "rounded-bl-[5px]")}>
        <div className={cn("relative overflow-hidden", web ? "h-[150px]" : "h-[128px]", product || !link.map ? "bg-(--b-soft)" : "")}>
          {link.map ? (
            <MapArt />
          ) : product ? (
            // The drawing's own box, fitted inside the picture, so a high-top shows whole.
            <ProductArt product={product} fit className="absolute inset-0 m-auto h-[84%] w-[84%]" />
          ) : (
            <span className="grid size-full place-items-center">
              <BrandMark brand={brand} size={web ? 64 : 56} />
            </span>
          )}
        </div>
        <div className={cn("flex flex-col px-3 py-2", web ? "gap-0" : "gap-px")}>
          <span className={cn("font-semibold text-black", web ? "text-[13px] leading-[17px]" : "text-[14px] leading-[18px]")}>{keepSizes(link.title)}</span>
          <span className={cn("text-[#8E8E93]", web ? "text-[12px] leading-4" : "text-[13px] leading-[17px]")}>{link.site ?? brand.domain}</span>
        </div>
      </div>
      {tapping && <Pointer device={device} pressing />}
    </div>
  );
}

/** A picture the store sends, its store pass: the scan code and the number on the store's ink, with rounded corners. */
function PassPicture({ card, brand, web }: { card: Extract<DemoCard, { type: "pass" }>; brand: Brand } & Sized) {
  return (
    <div className={cn("ml-1.5 flex items-center gap-4 self-start rounded-[18px] bg-(--b-ink) text-white", web ? "h-[118px] w-[300px] px-5" : "h-[104px] w-[252px] px-4")}>
      <span className={cn("shrink-0 rounded-[6px] bg-white p-[6px] text-(--b-ink)", web ? "size-[84px]" : "size-[74px]")}>
        <PassCode code={card.code} className="size-full" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-[11px] leading-4 font-semibold tracking-[0.12em] text-white/65 uppercase">{card.title}</span>
        <span className={cn("font-semibold tracking-[0.08em]", web ? "text-[24px] leading-8" : "text-[22px] leading-7")}>{card.code}</span>
        <span className="text-[12px] leading-4 text-white/65">{brand.name}</span>
      </span>
    </div>
  );
}

type AgentEntry = Extract<TextEntry, { from: "agent" }>;

/** The store's choices, numbered, a line each: the shopper answers with the number. */
function Choices({ chips }: { chips: string[] }) {
  return (
    <p>
      {chips.map((c, i) => (
        <span key={c} className="block">
          {i + 1}. {keepSizes(c)}
        </span>
      ))}
    </p>
  );
}

/**
 * The words of the store's message: its text, any list from its card, then its choices unless they follow a link. A
 * note's title is left out after the text, which already leads into the list.
 */
function Words({ entry, choices }: { entry: AgentEntry; choices: boolean }) {
  const list = entry.card ? cardLines(entry.card) : undefined;
  const title = entry.card?.type === "note" && entry.text ? "" : list?.title;
  return (
    <>
      {entry.text && <p>{plain(keepSizes(entry.text))}</p>}
      {list && (
        <p>
          {title && <span className="block">{keepSizes(title)}</span>}
          {list.lines.map((l, i) => (
            <span key={l} className="block">
              {list.numbered ? `${i + 1}. ` : "• "}
              {keepSizes(l)}
            </span>
          ))}
        </p>
      )}
      {choices && entry.chips && <Choices chips={entry.chips} />}
    </>
  );
}

/** Whether the store's message has words before any link: its text, or a list from its card. */
const hasText = (entry: AgentEntry) => Boolean(entry.text || (entry.card && cardLines(entry.card)?.lines.length));

/** The link a message of the store's carries: its own, or the page of the product its card shows. */
function linkOf(entry: AgentEntry): TextLink | undefined {
  if (entry.link) return entry.link;
  if (entry.card?.type === "product") return { title: productTitle(entry.card.product), product: entry.card.product };
}

/** Minutes after midnight for a time of day ("2:20 PM"). */
function minutes(time: string) {
  const m = /^(\d{1,2}):(\d{2})\s?([AP]M)$/.exec(time.trim());
  if (!m) return undefined;
  return ((Number(m[1]) % 12) + (m[3] === "PM" ? 12 : 0)) * 60 + Number(m[2]);
}

/**
 * The line Messages sets over a message after a gap: the day in bold ("Today" for the latest), then the time. A day
 * more than a week back is a date ("Tue, Mar 9"), and Messages puts "at" before its time.
 */
function Stamp({ day, time, first, web }: { day: string; time: string; first: boolean } & Sized) {
  return (
    <span className={cn("self-center text-center text-[#8E8E93]", web ? "my-2 text-[11px] leading-[15px]" : "my-2.5 text-[12px] leading-4")}>
      {first && <span className="block font-semibold">iMessage</span>}
      <span className="font-semibold">{day}</span>
      {day.includes(",") ? " at " : " "}
      {time}
    </span>
  );
}

/** The store typing: three dots in a gray bubble. */
function Typing({ web }: Sized) {
  return (
    <div className={cn("relative mt-2 ml-1.5 flex items-center gap-[5px] self-start rounded-[18px] rounded-bl-[5px] bg-[#E9E9EB] px-3.5", web ? "h-[32px]" : "h-[36px]")}>
      <Tail />
      {[0, 1, 2].map((i) => (
        <span key={i} className="relative size-[8px] rounded-full bg-[#8E8E93] motion-safe:animate-pulse" style={{ animationDelay: `${i * 160}ms` }} />
      ))}
    </div>
  );
}

/**
 * The conversation, newest at the foot; older messages run off the top. A stamp opens each day and any gap of an hour
 * or more; "Delivered" sits under the shopper's latest message.
 */
function Thread({ view, brand, device, className }: { view: DemoView; brand: Brand; device: Device; className?: string }) {
  const web = device === "desktop";
  const { entries } = view.texts;
  const lastDay = entries.findLastIndex((e) => e.from === "day");
  const lastMine = entries.findLastIndex((e) => e.from === "shopper");
  // A link being tapped is the latest one with its title: an older message can carry the same link.
  const label = view.tapping?.in === "messages" ? view.tapping.label : undefined;
  const tapped = label ? entries.findLastIndex((e) => e.from === "agent" && linkOf(e)?.title === label) : -1;
  // Which messages open with a stamp, and the day each one reads: the first message, the first after a day line, and
  // any that comes an hour or more after the one before it.
  const stamps = new Map<number, string>();
  let day = "";
  let before: number | undefined;
  entries.forEach((e, i) => {
    if (e.from === "day") {
      day = i === lastDay ? "Today" : e.day;
      before = undefined;
      return;
    }
    const at = minutes(e.time);
    if (before === undefined || (at !== undefined && at - before >= 60)) stamps.set(i, day || "Today");
    before = at ?? before;
  });
  const nodes: ReactNode[] = [];
  entries.forEach((e, i) => {
    if (e.from === "day") return;
    const stamp = stamps.get(i);
    if (stamp !== undefined) nodes.push(<Stamp key={`${e.key}t`} day={stamp} time={e.time} first={i === Math.min(...stamps.keys())} web={web} />);
    // A run's last bubble has the tail: the next message is the other side's, opens with a stamp, or there is none.
    const k = entries.findIndex((n, j) => j > i && n.from !== "day");
    const runEnds = k < 0 || entries[k].from !== e.from || stamps.has(k);
    if (e.from === "shopper") {
      // A photo comes on its own, with rounded corners and no bubble, over the words.
      if (e.photo)
        nodes.push(<Snapshot key={`${e.key}p`} photo={e.photo} className={cn("mr-1.5 self-end rounded-[18px]", web ? "h-[180px] w-[240px]" : "h-[159px] w-[212px]")} />);
      if (e.text)
        nodes.push(
          <Bubble key={e.key} mine tail={runEnds} web={web}>
            <p>{keepSizes(e.text)}</p>
          </Bubble>,
        );
      if (i === lastMine) nodes.push(<span key={`${e.key}d`} className={cn("-mt-px mr-1.5 self-end font-medium text-[#8E8E93]", web ? "text-[11px]" : "text-[12px]")}>Delivered</span>);
      return;
    }
    // The store's message comes in parts: its pass, guide, refill reminder, care card, milestone or review (a picture),
    // its words, the link's preview, then its choices. With a link, the choices follow the preview in a bubble of their
    // own; without one, they end the words.
    const pass = e.card?.type === "pass" ? e.card : undefined;
    const guide = e.card?.type === "guide" ? e.card : undefined;
    const refill = rowsArt(e.card);
    const review = e.card?.type === "review" ? e.card : undefined;
    const link = linkOf(e);
    const after = link && e.chips?.length ? e.chips : undefined;
    const last = after ? "choices" : link ? "preview" : "words";
    if (pass) nodes.push(<PassPicture key={`${e.key}p`} card={pass} brand={brand} web={web} />);
    if (guide) nodes.push(<GuideArt key={`${e.key}g`} card={guide} className={cn("ml-1.5 self-start overflow-hidden rounded-[18px]", web ? "h-[150px] w-[300px]" : "h-[128px] w-[252px]")} />);
    if (refill) nodes.push(<RefillArt key={`${e.key}r`} card={refill} className={cn("ml-1.5 self-start overflow-hidden rounded-[18px]", web ? "h-[150px] w-[300px]" : "h-[128px] w-[252px]")} />);
    if (review) nodes.push(<ReviewArt key={`${e.key}v`} card={review} className={cn("ml-1.5 self-start overflow-hidden rounded-[18px]", web ? "h-[150px] w-[300px]" : "h-[128px] w-[252px]")} />);
    if (hasText(e) || (e.chips?.length && !after))
      nodes.push(
        <Bubble key={e.key} tail={runEnds && last === "words"} web={web}>
          <Words entry={e} choices={!after} />
        </Bubble>,
      );
    if (link)
      nodes.push(
        <Preview key={`${e.key}l`} link={link} brand={brand} tail={runEnds && last === "preview"} tapping={i === tapped && isTapping(view, link.title, "messages")} device={device} />,
      );
    if (after)
      nodes.push(
        <Bubble key={`${e.key}c`} tail={runEnds} web={web}>
          <Choices chips={after} />
        </Bubble>,
      );
  });
  return (
    <div className={cn("flex flex-col justify-end gap-[3px] overflow-hidden *:shrink-0", className)}>
      {nodes}
      {view.texts.typing && <Typing web={web} />}
    </div>
  );
}

/** A product sent as a link: its page's title, the maker's name and the product's ("Rimside Aero 1 Low"). */
function productTitle(id: string) {
  const { product } = findProduct(id);
  return product.label ? `${product.label} ${product.name}` : product.name;
}

/** The store's latest message, in plain words, for the list of conversations. */
function latestWords(view: DemoView) {
  const latest = view.texts.entries.findLast((e): e is Exclude<TextEntry, { from: "day" }> => e.from !== "day");
  if (!latest) return { words: "", time: "" };
  if (latest.from === "shopper") return { words: latest.text || "Photo", time: latest.time };
  return { words: latest.text ? plain(latest.text) : (linkOf(latest)?.title ?? ""), time: latest.time };
}

function MessagesPhone({ view, brand }: { view: DemoView; brand: Brand }) {
  return (
    <div className="relative h-[740px] w-[360px] overflow-hidden bg-white text-black" style={systemFont}>
      <div className="absolute inset-x-0 top-0 z-10 border-b-[0.5px] border-[#D1D1D6] bg-[#F9F9F9]/95">
        <StatusBar time={view.clock} />
        <div className="flex h-[70px] items-start justify-between px-3.5">
          <Icon d={icons.back} className="mt-3 size-[22px] text-[#007AFF]" />
          <span className="flex min-w-0 flex-col items-center gap-[5px]">
            <Avatar brand={brand} size={46} />
            <span className="flex max-w-[180px] items-center gap-0.5 text-[12px] leading-4">
              <span className="truncate">{brand.name}</span>
              <Icon d={icons.more} className="size-2.5 text-[#8E8E93]" />
            </span>
          </span>
          <Icon d={icons.video} className="mt-3 size-[24px] text-[#007AFF]" />
        </div>
      </div>

      <Thread view={view} brand={brand} device="phone" className="absolute inset-x-0 top-[117px] bottom-[86px] px-2.5 pb-2" />

      <div className="absolute inset-x-0 bottom-0 z-10 bg-white px-2.5 pt-2 pb-[38px]">
        <div className="flex items-center gap-2.5">
          <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-[#E9E9EB]">
            <Icon d={icons.plus} className="size-[18px] text-[#8E8E93]" />
          </span>
          <span className="flex h-[36px] flex-1 items-center justify-between rounded-full border border-[#D1D1D6] px-3.5 text-[16px] text-[#8E8E93]">
            iMessage
            <Icon d={icons.mic} className="size-[18px]" />
          </span>
        </div>
      </div>
      <span className="absolute bottom-2 left-1/2 z-20 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}

/**
 * The other conversations in the shopper's list: made-up friends and groups, there so the list looks like anyone's.
 * `ago` is how many days before the store's first text each one last wrote.
 */
const others = [
  { name: "Jess", last: "Sending you the tickets now", ago: 1 },
  { name: "Apt 4B", group: true, last: "Tyler: Paid the electric bill", ago: 1 },
  { name: "Mom", last: "Call me when you’re free", ago: 2 },
  { name: "Sunday soccer", group: true, last: "Diego: Same time this week?", ago: 3 },
  { name: "Marcus", last: "Haha, fair", ago: 4 },
];
const oldest = Math.max(...others.map((o) => o.ago));

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** The weekday a day line names, 0 for Sunday: in full ("Tuesday") or as a date's first word ("Tue, Mar 9"). */
const weekdayOf = (day: string) => weekdays.findIndex((w) => day === w || day.startsWith(`${w.slice(0, 3)},`));

/**
 * When another conversation last moved, `ago` days before the store's first day line, as the list shows it on the
 * latest one: "Yesterday", else the weekday. So the other chats keep their days while the demo moves on a day or two
 * (every day named is within the week). A demo that moves on further, so the list's oldest chat (`oldest` days back)
 * would be a week old or more, which the apps show as a date, has the other chats count back from the latest day line
 * instead, as they'd have moved on too. Day lines weeks apart are dates ("Tue, Mar 9"), whose first word gives the
 * weekday; the other chats still count back from the first line. A demo whose day lines name no weekday counts from a
 * Wednesday.
 */
export function lastWrote(ago: number, texts: TextEntry[], oldest: number) {
  const days = texts.flatMap((e) => (e.from === "day" ? [weekdayOf(e.day)] : []));
  const first = (days[0] ?? -1) < 0 ? 3 : days[0];
  const today = (days.at(-1) ?? -1) < 0 ? first : days.at(-1)!;
  const from = (today - first + 7) % 7 + oldest >= 7 ? today : first;
  const gap = ((today - from + 7) % 7) + ago;
  return gap === 1 ? "Yesterday" : weekdays[(from - ago + 7) % 7];
}

function Row({ picture, name, last, when, selected }: { picture: ReactNode; name: string; last: string; when: string; selected?: boolean }) {
  return (
    <div className={cn("flex h-[66px] items-center gap-2.5 rounded-[8px] px-2.5", selected && "bg-black/[0.09]")}>
      {picture}
      <div className="flex min-w-0 flex-1 flex-col gap-px">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[13px] leading-[17px] font-semibold">{name}</span>
          <span className="shrink-0 text-[12px] leading-4 text-[#8E8E93]">{when}</span>
        </span>
        <span className="line-clamp-2 text-[12.5px] leading-[16px] text-[#8E8E93]">{keepSizes(last)}</span>
      </div>
    </div>
  );
}

function MessagesMac({ view, brand }: { view: DemoView; brand: Brand }) {
  const latest = latestWords(view);
  return (
    <div className="flex h-[640px] w-[1000px] bg-white text-black" style={systemFont}>
      {/* The sidebar: the window's buttons and a new message, the search field, then the conversations. */}
      <aside className="flex w-[290px] shrink-0 flex-col border-r border-black/[0.1] bg-[#ececec]">
        <div className="flex h-[52px] shrink-0 items-center justify-between px-4">
          <span className="flex gap-2">
            {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
              <span key={color} className="size-3 rounded-full" style={{ background: color }} />
            ))}
          </span>
          <Icon d={icons.compose} className="size-[17px] text-[#6e6e73]" />
        </div>
        <div className="px-3 pb-2.5">
          <span className="flex h-[28px] items-center gap-1.5 rounded-[7px] bg-black/[0.06] px-2 text-[13px] text-[#8E8E93]">
            <Icon d={icons.search} className="size-[13px]" />
            Search
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-px overflow-hidden px-2">
          <Row selected picture={<Avatar brand={brand} size={40} />} name={brand.name} last={view.texts.typing ? "Typing…" : latest.words} when={latest.time} />
          {others.map((o) => (
            <Row key={o.name} picture={<Initial name={o.name} group={o.group} size={40} />} name={o.name} last={o.last} when={lastWrote(o.ago, view.texts.entries, oldest)} />
          ))}
        </div>
      </aside>

      <section className="relative flex min-w-0 flex-1 flex-col">
        <div className="relative flex h-[52px] shrink-0 items-center justify-center border-b border-black/[0.08]">
          <span className="flex flex-col items-center gap-[3px]">
            <Avatar brand={brand} size={26} />
            <span className="flex items-center gap-0.5 text-[11px] leading-[13px]">
              {brand.name}
              <Icon d={icons.more} className="size-2 text-[#8E8E93]" />
            </span>
          </span>
          <span className="absolute right-4 flex items-center gap-4 text-[#6e6e73]">
            <Icon d={icons.video} className="size-[19px]" />
            <Icon d={icons.info} className="size-[18px]" />
          </span>
        </div>
        <Thread view={view} brand={brand} device="desktop" className="min-h-0 flex-1 px-5 pt-2 pb-3" />
        <div className="flex h-[54px] shrink-0 items-center gap-3 px-4">
          <Icon d={icons.apps} className="size-[22px] text-[#8E8E93]" />
          <span className="flex h-[30px] flex-1 items-center justify-between rounded-full border border-[#D1D1D6] px-3 text-[13.5px] text-[#8E8E93]">
            iMessage
            <Icon d={icons.mic} className="size-[15px]" />
          </span>
        </div>
      </section>
    </div>
  );
}
