import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { DemoCard } from "../../lib/types";
import { ProductArt } from "../art/product-art";
import { type Device, Pointer } from "./parts";
import { ThinkingMark } from "./pieces";
import { type DemoView, gameAt, gameRun, isTapping } from "./script";

/**
 * Storybook's game in the chat (Interaction › Games and Rewards: `.mj`, its reward `.mj-reward`, and the wash over
 * the chat while it loads), played to the demo's script: each step's run is timed (gameRun) so the runner hops each
 * hurdle as it comes, and the step that holds it lasts as long as its run. The night, the road and the hurdles are
 * Storybook's own colours; the store's are only in the wash, the runner (a gummy, in place of Storybook's mushroom)
 * and the reward. Under reduced motion, and at a later step, each part stands where its run leaves it.
 */

type Game = Extract<DemoCard, { type: "game" }>;

/** The button the shopper taps to hop, by its words. */
export const jump = "Jump ↑";

const numbers = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/** The line under the game, as Storybook writes it once `cleared` hurdles are behind the runner. */
function status(cleared: number, goal: number) {
  if (cleared === 0) return "Tap Jump or press Space to hop the hurdles.";
  if (cleared < goal) return `Cleared ${cleared} of ${goal}.`;
  return `${numbers[goal] ?? goal} hurdles cleared. Your reward is unlocked.`;
}

/** Times for a part's animation: from `at` ms, for `for` ms (see demo.css). */
const times = (at: number, span?: number) => ({ "--at": `${at}ms`, ...(span !== undefined && { "--for": `${span}ms` }) }) as CSSProperties;

/**
 * Values that take turns in one place (the count, the line under the game), each from its time (`at`, in ms) until the
 * next one's. Unless `live`, or under reduced motion, only the last shows.
 */
function Turns({ values, live }: { values: { text: ReactNode; at: number }[]; live: boolean }) {
  const shown = live ? values : values.slice(-1);
  return (
    <span className="grid">
      {shown.map((v, i) => {
        const next = shown[i + 1]?.at;
        // The last stays once it shows; each before it shows only until the next.
        const style = next === undefined ? (live && v.at > 0 ? times(0, v.at) : undefined) : times(v.at, next - v.at);
        return (
          <span key={i} style={style} className={cn("[grid-area:1/1]", next === undefined ? style && "jd-mj-later" : "invisible jd-mj-while")}>
            {v.text}
          </span>
        );
      })}
    </span>
  );
}

/** The runner: a gummy in the store's gummy orange, domed like a pastille, with its shine and a dusting of sugar. */
function Gummy() {
  return (
    <svg aria-hidden viewBox="0 0 40 34" className="block h-auto w-full">
      <path
        d="M1.6 29.7C0.45 17.05 8.5 6.7 20 6.7C31.5 6.7 39.55 17.05 38.4 29.7C37.94 32 36.1 33.15 33.8 33.15L6.2 33.15C3.9 33.15 2.06 32 1.6 29.7Z"
        fill="#f2a33a"
      />
      <path d="M8.2 19.5C8.9 14.6 12.3 11.1 16.6 10.2" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2.2} strokeLinecap="round" />
      {[
        [17.7, 10.15],
        [26.9, 12.45],
        [32.65, 19.35],
        [6.2, 24.8],
        [22.3, 18.2],
        [13.5, 25.5],
      ].map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={1.4} fill="#fff" fillOpacity={0.5} />
      ))}
    </svg>
  );
}

/**
 * The game: the stage (the night sky over hills, the moon, the road with its dashes, the runner and the hurdles, and
 * across its top the count and the hearts), the Jump button with Pause beside it, and a line on how it's going. Each
 * state of the game (`page.game`) plays its run once, from when it shows (the first from when the game appears under
 * its message): the road and the hurdles roll left together, the runner hops each hurdle as it comes, and the count
 * and the line change as each hurdle passes. Where a step hops more than one hurdle, the pointer stays on Jump and
 * presses it before each. Once won, the game turns into the reward.
 */
export function GameCard({ card, view, device }: { card: Game; view: DemoView; device: Device }) {
  const game = view.page.game;
  const live = view.gameStep === view.step;
  if (game.move === "won") return <Reward card={card} view={view} device={device} live={live} />;
  // The first run starts as the game shows, under its message.
  const start = gameAt(view.chat.entries.find((e) => e.card === card)?.text);
  const ran = gameRun(game.move === "load" ? { ...game, move: "run" as const } : game, card.goal, start);
  if (!ran) return null;
  const rolling = live && ran.stops > ran.rolls;
  const roll = times(ran.rolls, ran.stops - ran.rolls);
  const hopped = game.cleared - ran.hops.length;
  // The count and the line, as they were before this step's hurdles, then as each one passes.
  const counts = [hopped, ...ran.counts.map((_, k) => hopped + k + 1)];
  const at = [0, ...ran.counts];
  const runner = (
    <span className="absolute bottom-[20%] left-[15%] z-[2] w-[6.5%]">
      {(live ? ran.hops : []).reduce<ReactNode>(
        (inner, t) => (
          <span className="jd-mj-hop block" style={times(t)}>
            {inner}
          </span>
        ),
        <Gummy />,
      )}
    </span>
  );
  // Before each hop after the step's first (pressed by the step's own tap), the pointer presses Jump again.
  const presses = ran.hops.slice(1).map((t) => t - 120);
  const pointer = live && presses.length > 0 && (
    <span className="jd-mj-while invisible absolute inset-0" style={times(0, (presses.at(-1) ?? 0) + 620)}>
      {presses.reduce<ReactNode>(
        (inner, t) => (
          <span className="jd-mj-press absolute inset-0 origin-[60%_55%]" style={times(t)}>
            {inner}
          </span>
        ),
        <Pointer device={device} />,
      )}
    </span>
  );
  return (
    <div key={`${game.move}-${game.cleared}`} className="flex w-full flex-col gap-2.5">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[16px] bg-[#172048] text-white">
        <span className="jd-mj-sky absolute inset-0" />
        <span className="absolute top-[25%] right-[13%] aspect-square w-[8.5%] rounded-full bg-[#e8f79c]" />
        <svg aria-hidden viewBox="0 0 100 30" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[20%] h-[32%] w-full">
          <path d="M0 30 L0 16 L12 6 L26 18 L44 0 L62 18 L78 8 L100 26 L100 30Z" fill="#2c3868" />
        </svg>
        <span className="absolute inset-x-0 bottom-0 h-[20%] border-t-2 border-[#9db3ee] bg-[#34427a]">
          {/* The dashes roll left with the hurdles: the road moves under the runner. */}
          <span
            className={cn("jd-mj-dashes absolute inset-x-0 top-[35%] h-0.5", rolling && "jd-mj-roll")}
            style={{ ...roll, backgroundPosition: `${ran.to * 100}% 0`, "--r0": `${ran.from * 100}%`, "--r1": `${ran.to * 100}%` } as CSSProperties}
          />
        </span>
        {runner}
        {Array.from({ length: card.goal }, (_, i) => {
          const place = ran.place(i + 1);
          return (
            <span
              key={i}
              className={cn(
                "absolute bottom-[20%] h-[10%] w-[4.2%] rounded-[3px] bg-[#f4896b] shadow-[inset_0_4px_0_-2px_rgba(255,255,255,0.35)]",
                rolling && "jd-mj-slide",
              )}
              style={{ ...roll, left: `${(place - ran.to) * 100}%`, "--x0": `${(place - ran.from) * 100}%`, "--x1": `${(place - ran.to) * 100}%` } as CSSProperties}
            />
          );
        })}
        <span className="absolute inset-x-0 top-0 z-[3] flex h-[15%] items-center justify-between border-b border-white/5 bg-[#172048] px-4 text-[14px] font-bold">
          <Turns live={live} values={counts.map((n, k) => ({ text: `${n} / ${card.goal} hurdles`, at: at[k] }))} />
          <span role="img" aria-label={`${game.hearts} hearts left`} className="flex gap-0.5">
            {Array.from({ length: card.hearts }, (_, i) => (
              <span key={i}>{i < game.hearts ? "♥" : "♡"}</span>
            ))}
          </span>
        </span>
      </div>
      <div className="flex items-center gap-4">
        <span className="relative flex h-11 flex-1 items-center justify-center rounded-full border border-[#d9dbe0] bg-white text-[15px] font-bold text-[#171717]">
          {jump}
          {isTapping(view, jump, "chat") && <Pointer device={device} pressing />}
          {pointer}
        </span>
        <span className="text-[14px] font-bold text-[#171717]">Pause</span>
      </div>
      <p className="min-h-5 text-[13px] leading-5 text-[#6b6f78]">
        <Turns live={live} values={counts.map((n, k) => ({ text: status(n, card.goal), at: at[k] }))} />
      </p>
    </div>
  );
}

/**
 * The reward the game turns into, as Storybook's (`.mj-reward`): a card washed from the store's soft colour to white,
 * its title and line centred, then the product between two hairlines (its picture, name and variant, its price struck
 * beside the price after the reward, and the note on the reward), and the button that adds it to the bag, in the
 * store's colour. It fades in as it takes the game's place.
 */
function Reward({ card, view, device, live }: { card: Game; view: DemoView; device: Device; live: boolean }) {
  const { reward } = card;
  const { product } = findProduct(reward.product);
  return (
    <div
      className={cn(
        "flex w-full flex-col rounded-[16px] px-4 pt-5 pb-4 text-center shadow-[inset_0_0_0_1px_rgba(23,23,23,0.06)] [background:linear-gradient(180deg,var(--b-soft),#fff_70%)]",
        live && "motion-safe:animate-[jd-fade_400ms_ease_both]",
      )}
    >
      <p className="text-[26px] leading-[30px] font-bold tracking-[-0.02em]">{reward.title}</p>
      <p className="mt-1.5 text-[14px] leading-[19.6px]">{reward.line}</p>
      <div className="mt-4 flex items-center gap-4 border-y border-[rgba(23,23,23,0.08)] py-3.5 text-left">
        <span className="relative size-[88px] shrink-0">
          <ProductArt product={product} fit className="absolute inset-0 size-full" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[17px] leading-[21.25px] font-bold">{product.name}</span>
          {product.variant && <span className="mt-1 text-[13px] leading-[18px]">{product.variant}</span>}
          <span className="mt-2 flex items-baseline gap-2">
            <s className="text-[14px] leading-5 text-[#6b6f78]">{formatPrice(product.price)}</s>
            <strong className="text-[20px] leading-6 font-bold">{formatPrice(reward.price)}</strong>
          </span>
          <span className="mt-1 text-[12px] leading-4 text-[#6b6f78]">{reward.note}</span>
        </span>
      </div>
      <span className="relative mt-4 flex h-11 items-center justify-center rounded-full bg-(--b-ink) text-[15px] font-bold text-white">
        {reward.button}
        {isTapping(view, reward.button, "chat") && <Pointer device={device} pressing />}
      </span>
    </div>
  );
}

/**
 * The wash over the chat while the game loads, as Storybook's animation runs (3 seconds): white, then the store's
 * colour rises from the foot, a soft ring of light rises behind the mark (the Thinking Orb's, in white, drawing itself
 * in), and a white disc grows from the mark until the chat is white again, as the game's message comes. Unless `live`,
 * or under reduced motion, it stands with the colour risen and the mark drawn.
 */
export function Wash({ live }: { live: boolean }) {
  return (
    <div aria-hidden className={cn("absolute inset-0 z-[8] overflow-hidden bg-white", live && "jd-mj-wash")}>
      <span className={cn("jd-mj-tint absolute inset-0", live && "jd-mj-rise")} />
      <span className="absolute top-1/2 left-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2">
        <span className={cn("block size-full rounded-full border-[28px] border-white/35 blur-[22px]", live && "jd-mj-ring")} />
      </span>
      <span className="absolute top-1/2 left-1/2 size-[120px] -translate-x-1/2 -translate-y-1/2">
        <span className={cn("jd-mj-disc block size-full rounded-full bg-white", live && "jd-mj-white")} />
      </span>
      <ThinkingMark className="absolute top-1/2 left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 text-white" />
    </div>
  );
}
