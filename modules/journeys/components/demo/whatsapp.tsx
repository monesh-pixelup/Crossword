import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import wallpaperImage from "@/modules/retain/assets/motion/scenarios/channel-deployment/wa/wallpaper.png";
import { BACKDROP_SIZES, sceneImage } from "@/modules/retain/components/motion/scene-image";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand } from "../../lib/types";
import { BrandMark } from "../art/brand-mark";
import { PassCode } from "../art/pass-code";
import { ProductArt } from "../art/product-art";
import { GuideArt, RefillArt, ReviewArt, rowsArt } from "./cards";
import { Snapshot } from "./chat";
import { StatusBar } from "./frames";
import { cardLines, lastWrote, MapArt } from "./messages";
import { boldParts, type DemoView, isTapping, keepSizes, linkButton, plain, type TextEntry } from "./script";
import { type Device, Pointer } from "./parts";

/**
 * The store's messages in WhatsApp, light theme: the app on the phone (360 × 740), WhatsApp Web on the desktop
 * (1000 × 600, inside the browser frame). The demo's script is the one Messages plays (view.texts), set as WhatsApp
 * sets it (see forApp): the store's choices are buttons under its message, the shopper's tap on one sends its words
 * with the store's message quoted on top, and a link is a button that opens it, with its picture at the top of the
 * message. The wallpaper is the one the site's other WhatsApp scenes use.
 */
export function WhatsAppScreen({ view, brand, device }: { view: DemoView; brand: Brand; device: Device }) {
  return device === "phone" ? <WaPhone view={view} brand={brand} /> : <WaWeb view={view} brand={brand} />;
}

// WhatsApp draws in the system's own typeface: San Francisco on Apple devices, Segoe UI on Windows, Roboto on Android.
const systemFont = { fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Helvetica, Arial, sans-serif' };

const shadow = "shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]";

function Wallpaper() {
  const image = sceneImage(wallpaperImage.src, BACKDROP_SIZES);
  // eslint-disable-next-line @next/next/no-img-element -- sized by the scene, with the optimizer's srcset (sceneImage)
  return <img {...image} alt="" aria-hidden className="pointer-events-none absolute inset-0 size-full object-cover" />;
}

/** The store's picture: its mark, cut to WhatsApp's circle. */
function Avatar({ brand, size }: { brand: Brand; size: number }) {
  return (
    <span className="grid shrink-0 overflow-hidden rounded-full" style={{ width: size, height: size }}>
      <BrandMark brand={brand} size={size} />
    </span>
  );
}

/** A person's or a group's picture before they set one: WhatsApp's grey silhouette. */
function Blank({ group, size }: { group?: boolean; size: number }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" width={size} height={size} className="shrink-0">
      <circle cx="24" cy="24" r="24" fill="#dfe5e7" />
      {group ? (
        <path d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm12.5-1a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM8 36c0-6 4.5-10 10-10s10 4 10 10Zm21-.5c0-3.4-1-6.1-3-8.1 1.3-.6 2.8-.9 4.5-.9 5 0 8.5 3.6 8.5 9Z" fill="#fff" />
      ) : (
        <path d="M24 25a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm-13 15c0-7.6 5.8-12.5 13-12.5S37 32.4 37 40Z" fill="#fff" />
      )}
    </svg>
  );
}

function Verified({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 12.24 12.24" className={className}>
      <path
        d="M6.18 0 5.06 1.05 3.31.68l-.69 1.55-1.5.37.19 1.67L0 5.44l.94 1.3-.5 1.48 1.43.93.19 1.6h1.81L5 12.24l1.18-.99 1.5.87.87-1.36h1.69l.25-1.61 1.44-.93-.56-1.48.87-1.3-1.19-1.17.13-1.68-1.37-.37L8.99.68 7.37 1.05Z"
        fill="#0866FF"
      />
      <path d="m4.06 6-.63.74 2.13 1.94 3.56-4.31-.81-.69-2.94 3.5Z" fill="#fff" />
    </svg>
  );
}

/** A line drawing on a 24 × 24 grid, in the current colour. */
function Glyph({ d, className, width = 1.8 }: { d: string; className?: string; width?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("shrink-0", className)} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const glyphs = {
  back: "M15 4 7 12l8 8",
  video: "M3 7.5A2.5 2.5 0 0 1 5.5 5h7A2.5 2.5 0 0 1 15 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 3 16.5Zm12 2.8 4.6-2.9c.6-.4 1.4 0 1.4.8v7.6c0 .8-.8 1.2-1.4.8L15 13.7",
  call: "M6.6 3.5 9 7c.4.6.3 1.3-.2 1.8l-1.3 1.3c1.1 2.3 3.1 4.3 5.4 5.4l1.3-1.3c.5-.5 1.2-.6 1.8-.2l3.5 2.4c.6.4.8 1.3.3 1.9l-1.2 1.5c-.6.8-1.7 1.1-2.7.8C10.9 18.8 5.2 13.1 3.4 6.1c-.3-1 0-2.1.8-2.7l1.5-1.2c.6-.5 1.5-.3 1.9.3Z",
  plus: "M12 4v16M4 12h16",
  sticker: "M20 13V8a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h5Zm0 0h-4a3 3 0 0 0-3 3v4",
  camera: "M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.4-2h5l1.4 2h1.6A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5ZM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
  mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-6 8a6 6 0 0 0 12 0m-6 6v4",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm9.5 3-4.8-4.8",
  menu: "M12 5.5v.01M12 12v.01M12 18.5v.01",
  smiley: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-3.5-7c.8 1.4 2 2.2 3.5 2.2s2.7-.8 3.5-2.2M9 9.5v.5m6-.5v.5",
  compose: "M12 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-5M9 15l.6-3.2L18.4 3a1.5 1.5 0 0 1 2.1 0l.5.5a1.5 1.5 0 0 1 0 2.1L12.2 14.4Z",
  chats: "M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z",
  status: "M12 3a9 9 0 0 1 0 18M12 3a9 9 0 0 0-6.4 2.6M3.6 9a9 9 0 0 0 0 6M5.6 18.4A9 9 0 0 0 12 21M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
  channels: "M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Zm12-1.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12",
  communities: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.6 2.7-6 6-6s6 2.4 6 6M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.4c1.8.8 3 2.7 3 5.6",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-3a7.4 7.4 0 0 0-.1-1.3l2-1.6-2-3.4-2.4.9a7.5 7.5 0 0 0-2.2-1.3L14.3 3h-4l-.4 2.3a7.5 7.5 0 0 0-2.2 1.3L5.3 5.7l-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.6l-2 1.6 2 3.4 2.4-.9c.7.6 1.4 1 2.2 1.3l.4 2.3h4l.4-2.3c.8-.3 1.5-.7 2.2-1.3l2.4.9 2-3.4-2-1.6c.1-.4.1-.9.1-1.3Z",
  reply: "M10 6 4 12l6 6M4.5 12H15a5 5 0 0 1 5 5v1",
  link: "M14 4h6v6M20 4l-9 9M18 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4.5",
  pin: "M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
};

/** Two ticks, blue once the store has read the message. */
function Read() {
  return (
    <svg aria-hidden viewBox="0 0 16 11" className="h-[11px] w-4 shrink-0" fill="none" stroke="#53bdeb" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="m1 5.8 3 3L10.2 2M7.2 8.2l.6.6L14 2" />
    </svg>
  );
}

function Text({ text }: { text: string }) {
  return (
    <>
      {boldParts(keepSizes(text)).map((p, i) =>
        p.bold ? (
          <strong key={i} className="font-semibold">
            {p.text}
          </strong>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}

/** The bubble's corner tail, on the first message of a run: top left for the store, top right for the shopper. */
function Tail({ mine }: { mine?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 8 13" className={cn("absolute top-0 h-[13px] w-2", mine ? "-right-2" : "-left-2")}>
      <path d={mine ? "M0 0h5.2c1.6 0 2.3 1.6 1.3 2.8L0 11.5Z" : "M8 0H2.8C1.2 0 .5 1.6 1.5 2.8L8 11.5Z"} fill={mine ? "#d9fdd3" : "#fff"} />
    </svg>
  );
}

/** The time in the bubble's lower corner (with the ticks on the shopper's own), and the room it needs on the last line. */
function Meta({ time, mine }: { time: string; mine?: boolean }) {
  return (
    <span className="absolute right-[7px] bottom-[4px] flex items-center gap-[3px] text-[11px] leading-[15px] text-[#667781]">
      {time}
      {mine && <Read />}
    </span>
  );
}

const Room = ({ mine }: { mine?: boolean }) => <span aria-hidden className={cn("inline-block h-3", mine ? "w-[66px]" : "w-[50px]")} />;

type Sized = { web: boolean };

const textSize = (web: boolean) => (web ? "text-[14.2px] leading-[19px]" : "text-[15px] leading-[20px]");

type AgentEntry = Extract<TextEntry, { from: "agent" }>;

/**
 * The store's message: a picture on top (the product its card shows or its link opens, a map for directions, its pass,
 * its guide's steps, the products a refill reminder, care card or milestone holds, or a review's photo, stars and
 * tags), the words, a footer naming the card's product, then its buttons: a reply button for each choice and the
 * link's. `tapped` when the button being tapped is one of them.
 */
function Theirs({ entry, first, tapped, view, brand, device }: { entry: AgentEntry; first: boolean; tapped: boolean; view: DemoView; brand: Brand; device: Device }) {
  const web = device === "desktop";
  const { link } = entry;
  const shown = entry.card?.type === "product" ? entry.card.product : link?.product;
  const product = shown ? findProduct(shown).product : undefined;
  // A message has one picture at most: the product, else the pass, the guide, the refill reminder, care card or
  // milestone, or the review, else the map that its link opens.
  const pass = !product && entry.card?.type === "pass" ? entry.card : undefined;
  const guide = !product && entry.card?.type === "guide" ? entry.card : undefined;
  const refill = !product ? rowsArt(entry.card) : undefined;
  const review = !product && entry.card?.type === "review" ? entry.card : undefined;
  const map = !product && !pass && !guide && !refill && !review && link?.map;
  const list = entry.card ? cardLines(entry.card) : undefined;
  const note = entry.card?.type === "product" ? entry.card.note : undefined;
  const buttons = [...(entry.chips ?? []).map((label) => ({ label, link: false })), ...(link ? [{ label: linkButton(link), link: true }] : [])];
  const fixed = Boolean(product || pass || guide || refill || review || map || buttons.length);
  // The last block keeps room on its last line for the time.
  const blocks: { key: string; node: ReactNode }[] = [];
  if (entry.text) blocks.push({ key: "text", node: <Text text={entry.text} /> });
  if (list && (list.title || list.lines.length))
    blocks.push({
      key: "list",
      node: (
        <>
          {list.title && <strong className="block font-semibold">{keepSizes(list.title)}</strong>}
          {list.lines.map((l, i) => (
            <span key={l} className="block">
              {list.numbered ? `${i + 1}. ` : "• "}
              {keepSizes(l)}
            </span>
          ))}
        </>
      ),
    });
  if (product && entry.card?.type === "product")
    blocks.push({
      key: "footer",
      node: (
        <span className={cn("text-[#667781]", web ? "text-[13px] leading-[18px]" : "text-[13.5px] leading-[18px]")}>
          {product.label ? `${product.label} ` : ""}
          {product.name} · {formatPrice(entry.card.price ?? product.price)}
          {note && ` · ${keepSizes(note)}`}
        </span>
      ),
    });

  return (
    <div className={cn("flex flex-col gap-[2px] self-start", fixed ? (web ? "w-[340px]" : "w-[272px]") : web ? "max-w-[65%]" : "max-w-[82%]", first ? "mt-2" : "mt-[3px]")}>
      <div className={cn("relative rounded-[8px] bg-white", shadow, first && "rounded-tl-none", buttons.length > 0 && "rounded-b-[4px]")}>
        {first && <Tail />}
        {(product || map) && (
          <div className={cn("relative m-[3px] mb-0 overflow-hidden rounded-[6px]", product && "bg-(--b-soft)", web ? "h-[176px]" : "h-[142px]")}>
            {product ? <ProductArt product={product} fit className="absolute inset-0 m-auto h-[86%] w-[86%]" /> : <MapArt />}
          </div>
        )}
        {guide && <GuideArt card={guide} className={cn("m-[3px] mb-0 overflow-hidden rounded-[6px]", web ? "h-[176px]" : "h-[142px]")} />}
        {/* On the web the picture is 16 px shorter than a photo's, so a reminder with two rows and three buttons still
            starts in view. */}
        {refill && <RefillArt card={refill} className={cn("m-[3px] mb-0 overflow-hidden rounded-[6px]", web ? "h-[160px]" : "h-[142px]")} />}
        {review && <ReviewArt card={review} className={cn("m-[3px] mb-0 overflow-hidden rounded-[6px]", web ? "h-[160px]" : "h-[142px]")} />}
        {pass && (
          // The pass as the store sends it, a picture at the top of the message: the scan code and the number.
          <div className={cn("m-[3px] mb-0 flex items-center gap-4 rounded-[6px] bg-(--b-ink) text-white", web ? "h-[118px] px-5" : "h-[104px] px-4")}>
            <span className={cn("shrink-0 rounded-[6px] bg-white p-[6px] text-(--b-ink)", web ? "size-[84px]" : "size-[74px]")}>
              <PassCode code={pass.code} className="size-full" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-[11px] leading-4 font-semibold tracking-[0.12em] text-white/65 uppercase">{pass.title}</span>
              <span className={cn("font-semibold tracking-[0.08em]", web ? "text-[24px] leading-8" : "text-[22px] leading-7")}>{pass.code}</span>
              <span className="text-[12px] leading-4 text-white/65">{brand.name}</span>
            </span>
          </div>
        )}
        <div className={cn("flex flex-col gap-1 px-[9px] pt-[6px] pb-[8px] [overflow-wrap:anywhere]", textSize(web))}>
          {blocks.map((b, i) => (
            <p key={b.key}>
              {b.node}
              {i === blocks.length - 1 && <Room />}
            </p>
          ))}
          {blocks.length === 0 && (
            <p>
              <Room />
            </p>
          )}
        </div>
        <Meta time={entry.time} />
      </div>
      {buttons.map((b) => (
        <span
          key={b.label}
          className={cn(
            "relative flex items-center justify-center gap-1.5 rounded-[4px] bg-white px-3 text-center text-[#027eb5] last:rounded-b-[8px]",
            shadow,
            web ? "min-h-10 py-2 text-[14px] leading-[18px]" : "min-h-[38px] py-2 text-[15px] leading-[19px]",
          )}
        >
          <Glyph d={b.link ? (link?.map ? glyphs.pin : glyphs.link) : glyphs.reply} className="size-4" />
          {keepSizes(b.label)}
          {tapped && isTapping(view, b.label, "messages") && <Pointer device={device} pressing />}
        </span>
      ))}
    </div>
  );
}

/**
 * The shopper's message, green, with the store's message it answers quoted on top when they tapped one of its buttons,
 * or the photo they took over their words, as wide as the photo.
 */
function Mine({ entry, quote, first, brand, web }: { entry: Extract<TextEntry, { from: "shopper" }>; quote?: string; first: boolean; brand: Brand } & Sized) {
  const { photo } = entry;
  const width = photo ? (web ? "w-[286px]" : "w-[250px]") : web ? "max-w-[65%]" : "max-w-[82%]";
  return (
    <div className={cn("relative self-end rounded-[8px] bg-[#d9fdd3]", shadow, width, first ? "mt-2 rounded-tr-none" : "mt-[3px]")}>
      {first && <Tail mine />}
      {quote && (
        <span className="m-[3px] mb-0 flex flex-col rounded-[6px] border-l-4 border-[#06cf9c] bg-black/[0.05] px-2 py-1.5">
          <span className="text-[12.5px] leading-4 font-semibold text-[#06a57c]">{brand.name}</span>
          <span className="line-clamp-2 text-[13px] leading-[17px] text-[#667781]">{keepSizes(quote)}</span>
        </span>
      )}
      {photo && <Snapshot photo={photo} className={cn("m-[3px] mb-0 rounded-[6px]", web ? "h-[210px]" : "h-[183px]")} />}
      <p className={cn("px-[9px] pt-[6px] pb-[8px] [overflow-wrap:anywhere]", textSize(web))}>
        {keepSizes(entry.text)}
        <Room mine />
      </p>
      <Meta time={entry.time} mine />
    </div>
  );
}

function Day({ label, web }: { label: string } & Sized) {
  return <span className={cn("my-2 self-center rounded-[8px] bg-white px-3 py-[5px] font-medium text-[#54656f]", shadow, web ? "text-[12.5px]" : "text-[12px]")}>{label}</span>;
}

/** The store's message that offered `words` as a button, before `index`: the shopper's reply quotes it. */
function answered(entries: TextEntry[], index: number, words: string) {
  const from = entries.slice(0, index).findLast((e): e is AgentEntry => e.from === "agent" && Boolean(e.chips?.includes(words)));
  if (!from) return undefined;
  const list = from.card ? cardLines(from.card) : undefined;
  return from.text ? plain(from.text) : list?.title || list?.lines[0];
}

/** The store typing: its three dots in a white bubble. */
function Typing({ web }: Sized) {
  return (
    <div className={cn("relative mt-2 flex items-center gap-[5px] self-start rounded-[8px] rounded-tl-none bg-white px-3.5", shadow, web ? "h-[34px]" : "h-[36px]")}>
      <Tail />
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-[7px] rounded-full bg-[#8696a0] motion-safe:animate-pulse" style={{ animationDelay: `${i * 160}ms` }} />
      ))}
    </div>
  );
}

/** The conversation, newest at the foot; older messages run off the top. */
function Thread({ view, brand, device, className }: { view: DemoView; brand: Brand; device: Device; className?: string }) {
  const web = device === "desktop";
  const { entries } = view.texts;
  // The latest date line reads "Today"; earlier ones keep their weekday.
  const today = entries.findLastIndex((e) => e.from === "day");
  // A tapped button is the latest one with its words: an older message can offer the same button.
  const label = view.tapping?.in === "messages" ? view.tapping.label : undefined;
  const tapped = label
    ? entries.findLastIndex((e) => e.from === "agent" && Boolean(e.chips?.includes(label) || (e.link && linkButton(e.link) === label)))
    : -1;
  return (
    <div className={cn("flex flex-col justify-end overflow-hidden *:shrink-0", className)}>
      {entries.map((e, i) => {
        const first = entries[i - 1]?.from !== e.from;
        if (e.from === "day") return <Day key={e.key} label={i === today ? "Today" : e.day} web={web} />;
        if (e.from === "shopper") return <Mine key={e.key} entry={e} quote={answered(entries, i, e.text)} first={first} brand={brand} web={web} />;
        return <Theirs key={e.key} entry={e} first={first} tapped={i === tapped} view={view} brand={brand} device={device} />;
      })}
      {view.texts.typing && <Typing web={web} />}
    </div>
  );
}

/** Under the store's name: what WhatsApp says about it, or that it's typing. */
const status = (view: DemoView) => (view.texts.typing ? "typing…" : "Business account");

function WaPhone({ view, brand }: { view: DemoView; brand: Brand }) {
  return (
    <div className="relative h-[740px] w-[360px] overflow-hidden bg-[#efeae2] text-[#111b21]" style={systemFont}>
      <Wallpaper />
      <div className="absolute inset-x-0 top-0 z-10 bg-[#f6f6f6]/95 shadow-[0_0.5px_0_rgba(0,0,0,0.18)]">
        <StatusBar time={view.clock} />
        <div className="flex h-[52px] items-center gap-2.5 pr-4 pl-2">
          <Glyph d={glyphs.back} className="size-6" width={2.2} />
          <Avatar brand={brand} size={36} />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="flex items-center gap-1 text-[16px] leading-5 font-semibold">
              {brand.name}
              <Verified className="size-[13px]" />
            </span>
            <span className="text-[12px] leading-4 text-[#667781]">{status(view)}</span>
          </span>
          <span className="flex items-center gap-5">
            <Glyph d={glyphs.video} className="size-[22px]" width={1.7} />
            <Glyph d={glyphs.call} className="size-5" width={1.7} />
          </span>
        </div>
      </div>

      <Thread view={view} brand={brand} device="phone" className="absolute inset-x-0 top-[98px] bottom-[76px] px-2.5 pb-1.5" />

      <div className="absolute inset-x-0 bottom-0 z-10 bg-[#f6f6f6]/95 pb-6 shadow-[0_-0.5px_0_rgba(0,0,0,0.18)]">
        <div className="flex h-[52px] items-center gap-3.5 px-3">
          <Glyph d={glyphs.plus} className="size-6" width={1.8} />
          <span className="flex h-[34px] flex-1 items-center justify-end rounded-full bg-white px-2.5 text-[#667781] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]">
            <Glyph d={glyphs.sticker} className="size-5" width={1.6} />
          </span>
          <Glyph d={glyphs.camera} className="size-6" width={1.7} />
          <Glyph d={glyphs.mic} className="size-6" width={1.7} />
        </div>
      </div>
      <span className="absolute bottom-2 left-1/2 z-20 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}

/**
 * The other chats in the shopper's list: made-up friends and groups, there so the list looks like anyone's. `ago` is
 * how many days before the store's first message each one last wrote (see lastWrote).
 */
const others = [
  { name: "Jess", last: "Sending you the tickets now", ago: 1 },
  { name: "Apt 4B", group: true, last: "Tyler: Paid the electric bill", ago: 1, unread: 2 },
  { name: "Mom", last: "Call me when you’re free", ago: 2 },
  { name: "Sunday soccer", group: true, last: "Diego: Same time this week?", ago: 3 },
  { name: "Marcus", last: "Haha, fair", ago: 4 },
];
const oldest = Math.max(...others.map((o) => o.ago));

function Row({ picture, name, last, when, unread, selected, typing }: { picture: ReactNode; name: ReactNode; last: ReactNode; when: string; unread?: number; selected?: boolean; typing?: boolean }) {
  return (
    <div className={cn("flex h-[72px] items-center gap-3 pl-3", selected && "bg-[#f0f2f5]")}>
      {picture}
      <div className="flex h-full min-w-0 flex-1 flex-col justify-center gap-0.5 border-b border-[#e9edef] pr-3">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[16px] leading-[21px]">{name}</span>
          <span className={cn("shrink-0 text-[12px] leading-4", unread ? "text-[#1daa61]" : "text-[#667781]")}>{when}</span>
        </span>
        <span className="flex items-center justify-between gap-2">
          <span className={cn("truncate text-[14px] leading-5", typing ? "text-[#1daa61]" : "text-[#667781]")}>{last}</span>
          {unread && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#25d366] px-1 text-[12px] font-semibold text-white">{unread}</span>}
        </span>
      </div>
    </div>
  );
}

/** The store's row: its latest message (with ticks when it's the shopper's), or that it's typing. */
function StoreRow({ view, brand }: { view: DemoView; brand: Brand }) {
  const latest = view.texts.entries.findLast((e): e is Exclude<TextEntry, { from: "day" }> => e.from !== "day");
  const link = latest?.from === "agent" ? latest.link : undefined;
  const words = latest?.text ? plain(latest.text) : link ? linkButton(link) : latest?.from === "shopper" && latest.photo ? "Photo" : "";
  return (
    <Row
      selected
      picture={<Avatar brand={brand} size={49} />}
      name={
        <span className="flex items-center gap-1">
          {brand.name}
          <Verified className="size-[13px]" />
        </span>
      }
      last={
        view.texts.typing ? (
          "typing…"
        ) : (
          <span className="flex items-center gap-1">
            {latest?.from === "shopper" && <Read />}
            <span className="truncate">{keepSizes(words)}</span>
          </span>
        )
      }
      typing={view.texts.typing}
      when={latest?.time ?? ""}
    />
  );
}

function WaWeb({ view, brand }: { view: DemoView; brand: Brand }) {
  return (
    <div className="flex h-[600px] w-[1000px] bg-[#f0f2f5] text-[#111b21]" style={systemFont}>
      {/* The rail: chats (open), status, channels and communities; settings and the shopper's own picture below. */}
      <nav className="flex w-16 shrink-0 flex-col items-center justify-between border-r border-[#e9edef] py-3 text-[#54656f]">
        <span className="flex flex-col items-center gap-2">
          <span className="grid size-10 place-items-center rounded-full bg-black/[0.08] text-[#111b21]">
            <Glyph d={glyphs.chats} className="size-[22px]" />
          </span>
          {[glyphs.status, glyphs.channels, glyphs.communities].map((d) => (
            <span key={d} className="grid size-10 place-items-center">
              <Glyph d={d} className="size-[22px]" />
            </span>
          ))}
        </span>
        <span className="flex flex-col items-center gap-3">
          <Glyph d={glyphs.settings} className="size-[22px]" />
          <Blank size={30} />
        </span>
      </nav>

      <section className="flex w-[330px] shrink-0 flex-col border-r border-[#e9edef] bg-white">
        <div className="flex h-[59px] shrink-0 items-center justify-between px-4">
          <span className="text-[22px] leading-7 font-bold">Chats</span>
          <span className="flex items-center gap-5 text-[#54656f]">
            <Glyph d={glyphs.compose} className="size-[21px]" />
            <Glyph d={glyphs.menu} className="size-[22px]" width={2.8} />
          </span>
        </div>
        <div className="px-3 pb-2">
          <span className="flex h-9 items-center gap-4 rounded-lg bg-[#f0f2f5] px-3 text-[14px] text-[#667781]">
            <Glyph d={glyphs.search} className="size-[17px]" />
            Search
          </span>
        </div>
        <div className="flex gap-2 px-3 pb-2">
          {["All", "Unread", "Favorites", "Groups"].map((f, i) => (
            <span key={f} className={cn("rounded-full px-3 py-[5px] text-[14px] leading-5", i === 0 ? "bg-[#d9fdd3] text-[#008069]" : "bg-[#f0f2f5] text-[#54656f]")}>
              {f}
            </span>
          ))}
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">
          <StoreRow view={view} brand={brand} />
          {others.map((o) => (
            <Row key={o.name} picture={<Blank group={o.group} size={49} />} name={o.name} last={o.last} when={lastWrote(o.ago, view.texts.entries, oldest)} unread={o.unread} />
          ))}
        </div>
      </section>

      <section className="relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-[59px] shrink-0 items-center gap-3 border-b border-[#e9edef] bg-[#f0f2f5] px-4">
          <Avatar brand={brand} size={40} />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="flex items-center gap-1 text-[16px] leading-[21px]">
              {brand.name}
              <Verified className="size-[13px]" />
            </span>
            <span className="text-[13px] leading-[18px] text-[#667781]">{status(view)}</span>
          </span>
          <span className="flex items-center gap-6 text-[#54656f]">
            <Glyph d={glyphs.video} className="size-[22px]" width={1.7} />
            <Glyph d={glyphs.search} className="size-5" />
            <Glyph d={glyphs.menu} className="size-[22px]" width={2.8} />
          </span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden bg-[#efeae2]">
          <Wallpaper />
          <Thread view={view} brand={brand} device="desktop" className="absolute inset-0 px-[52px] pt-3 pb-2" />
        </div>
        <div className="flex h-[62px] shrink-0 items-center gap-3 bg-[#f0f2f5] px-4 text-[#54656f]">
          <Glyph d={glyphs.plus} className="size-6" />
          <span className="flex h-[42px] flex-1 items-center gap-3 rounded-lg bg-white px-3 text-[15px] text-[#667781]">
            <Glyph d={glyphs.smiley} className="size-6" width={1.6} />
            Type a message
          </span>
          <Glyph d={glyphs.mic} className="size-6" />
        </div>
      </section>
    </div>
  );
}
