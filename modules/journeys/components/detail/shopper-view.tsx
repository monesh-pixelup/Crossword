import { Fragment } from "react";
import { Rails } from "@/modules/marketing/components/rails";
import { findProduct, formatPrice } from "../../config/brands";
import { detail } from "../../config/detail";
import type { AppId, Brand, DemoCard, JourneyDemo } from "../../lib/types";
import { hourName, timeName } from "../demo/day-chart";
import { DemoStepper } from "../demo/journey-demo";
import { askElse } from "../demo/pieces";
import {
  bagTotal,
  boldParts,
  forApp,
  hasMessages,
  inlineSpot,
  linkButton,
  oneByOne,
  routineName,
  routineTotal,
  said,
  scaleLine,
  sentence,
  shippingLeft,
  shippingWords,
  stripWords,
  surfaceOf,
  viewAt,
} from "../demo/script";
import { Label, SectionHead } from "./section-head";

/** A line with its `**bold**` runs set in bold. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {boldParts(text).map((p, i) =>
        p.bold ? (
          <strong key={i} className="font-semibold text-ink">
            {p.text}
          </strong>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}

function CardText({ card }: { card: DemoCard }) {
  switch (card.type) {
    case "fit":
      return (
        <div className="flex flex-col gap-1.5 bg-cream px-4 py-3 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
          <p className="font-sans text-[13px] font-semibold text-ink">{card.title}</p>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 font-sans text-[14px] leading-5">
            {card.rows.map(([k, v]) => (
              <Fragment key={k}>
                <dt className="text-ink-muted">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </Fragment>
            ))}
          </dl>
          <p className="font-sans text-[14px] font-semibold text-ink">{card.verdict}</p>
        </div>
      );
    case "set": {
      const rows = card.rows.map((r) => ({ ...r, item: findProduct(r.product).product, qty: r.qty ?? 1 }));
      const total = rows.reduce((sum, r) => sum + r.item.price * r.qty, 0);
      const saving = Math.round(total * card.off * 100) / 100;
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {rows.map((r) => (
            <p key={r.product}>
              <span className="font-semibold text-ink">{r.who}</span>: {r.item.name}, {(r.item.variant ?? "").split(" · ")[0].toLowerCase()}
              {r.qty > 1 && ` × ${r.qty}`}, {formatPrice(r.item.price * r.qty)}
              {r.bag && ", in the bag"}.
            </p>
          ))}
          <p>
            {card.offer}: −{formatPrice(saving)}
          </p>
          <p>
            {card.button}, {formatPrice(total - saving)}, not {formatPrice(total)} one by one
          </p>
        </div>
      );
    }
    case "piece": {
      const { product } = findProduct(card.product);
      return (
        <div className="flex flex-col gap-1.5 bg-cream px-4 py-3 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
          <p className="font-sans text-[13px] font-semibold text-ink">
            {product.name}, {formatPrice(product.price)}
          </p>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 font-sans text-[14px] leading-5">
            {card.rows.map(([k, v]) => (
              <Fragment key={k}>
                <dt className="text-ink-muted">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </Fragment>
            ))}
            <dt className="text-ink-muted">Engraving</dt>
            <dd className="text-ink-soft">
              {card.engraving.join(" / ")}
              {card.flag && ` (${card.flag} ringed)`}
            </dd>
          </dl>
          <p className="font-sans text-[14px] font-semibold text-ink">{card.verdict}</p>
        </div>
      );
    }
    case "product": {
      const { product } = findProduct(card.product);
      return (
        <p className="font-sans text-[14px] text-ink-soft">
          <span className="font-semibold text-ink">{product.name}</span>
          {card.note && `: ${card.note}`}
        </p>
      );
    }
    case "compare": {
      // Two shades of one product go by their shades, after the product's name.
      const items = card.products.map((id) => findProduct(id).product);
      const shades = items[0].name === items[1].name;
      const names = items.map((p) => (shades && p.variant?.split(" · ")[0]) || p.name);
      return (
        <div className="flex flex-col gap-1.5 bg-cream px-4 py-3 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
          <p className="font-sans text-[13px] font-semibold text-ink">
            {shades && `${items[0].name}: `}
            {names[0]} or {names[1]}
          </p>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 font-sans text-[14px] leading-5">
            {card.rows.map((r) => (
              <Fragment key={r.label}>
                <dt className="text-ink-muted">{r.label}</dt>
                <dd className="text-ink-soft">
                  {names[0]}: {r.values[0]}. {names[1]}: {r.values[1]}.
                </dd>
              </Fragment>
            ))}
          </dl>
        </div>
      );
    }
    case "pass":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">
            {card.title}: {card.code}
          </p>
          {card.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      );
    case "look": {
      const items = card.products.map((id) => findProduct(id).product);
      const total = items.reduce((sum, p) => sum + p.price, 0);
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {/* Each product with its colour or shade, as the card shows it, less the size ("Shade 4 · 30 ml"). */}
          {items.map((p) => (
            <p key={p.id}>
              {p.name}, {p.variant ? `${p.variant.split(" · ")[0]}, ` : ""}
              {formatPrice(p.price)}
            </p>
          ))}
          <p>The whole look: {formatPrice(total)}</p>
        </div>
      );
    }
    case "note":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      );
    case "track": {
      const { product } = findProduct(card.product);
      return (
        <div className="flex flex-col gap-1.5 bg-cream px-4 py-3 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
          <p className="font-sans text-[13px] font-semibold text-ink">
            {card.title}: {product.name}
            {card.note && `, ${card.note}`}
          </p>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 font-sans text-[14px] leading-5">
            {card.steps.map(([step, when], i) => (
              <Fragment key={step}>
                <dt className={i === card.at ? "font-semibold text-ink" : "text-ink-muted"}>{step}</dt>
                <dd className={i === card.at ? "font-semibold text-ink" : "text-ink-soft"}>
                  {when}
                  {i === card.at && " (where it is now)"}
                </dd>
              </Fragment>
            ))}
          </dl>
          {card.lines.map((l) => (
            <p key={l} className="font-sans text-[14px] leading-5 text-ink-soft">
              {l}
            </p>
          ))}
        </div>
      );
    }
    case "match": {
      const { product } = findProduct(card.product);
      return (
        <div className="flex flex-col gap-1.5 bg-cream px-4 py-3 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
          <p className="font-sans text-[13px] font-semibold text-ink">
            The {product.name} in {card.channel}’s video at {card.at}, and on the page
          </p>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 font-sans text-[14px] leading-5">
            {card.rows.map(([k, v]) => (
              <Fragment key={k}>
                <dt className="text-ink-muted">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </Fragment>
            ))}
          </dl>
          <p className="font-sans text-[14px] font-semibold text-ink">{card.verdict}</p>
        </div>
      );
    }
    case "styles":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          {card.options.map((o) => (
            <p key={o.name}>
              <span className="font-semibold text-ink">{o.name}</span>: {o.line}
            </p>
          ))}
        </div>
      );
    case "picks": {
      const items = card.products.map((id) => findProduct(id).product);
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {items.map((p) => (
            <p key={p.id}>
              {p.name}
              {p.variant && `, ${p.variant}`}, {formatPrice(p.price)}
            </p>
          ))}
        </div>
      );
    }
    case "pick": {
      const { product } = findProduct(card.product);
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p>
            <span className="font-semibold text-ink">{product.name}</span>, {card.line}, {formatPrice(product.price)}
          </p>
          <p>
            {card.plan}. Its button: {card.button}.
          </p>
        </div>
      );
    }
    case "clip":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">
            Video, {card.length}: {card.title}
          </p>
          <p>{card.line}</p>
        </div>
      );
    case "slots":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          <p>{card.line}</p>
          <ul className="flex flex-col gap-1">
            {card.slots.map((t) => (
              <li key={t.time}>
                {t.time}, {t.who}
              </li>
            ))}
          </ul>
        </div>
      );
    case "routine": {
      const total = routineTotal(card);
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.rows.map((r) => (
            <p key={`${r.time}-${r.product ?? r.habit}`}>
              <span className="font-semibold text-ink">{r.time}</span>: {routineName(r)}. {r.line}.
            </p>
          ))}
          <p>
            {card.button}, {formatPrice(card.price ?? total)}
            {card.price !== undefined && `, not ${formatPrice(total)} one by one`}
          </p>
        </div>
      );
    }
    case "guide":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.steps.map((g, i) => (
            <p key={`${i}-${g.product ?? g.habit}`}>
              <span className="font-semibold text-ink">{i + 1}.</span> {routineName(g)}: {g.line}.
            </p>
          ))}
        </div>
      );
    case "refill":
    case "care":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.rows.map((r) => (
            <p key={r.product}>
              <span className="font-semibold text-ink">{findProduct(r.product).product.name}:</span> {r.line}.
            </p>
          ))}
        </div>
      );
    case "milestone":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.rows.map((r) => (
            <p key={r.product}>
              <span className="font-semibold text-ink">{r.tag}:</span> {r.line}.
            </p>
          ))}
        </div>
      );
    case "sort":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.rows.map((r) => (
            <p key={`${r.product}-${r.part}`}>
              <span className="font-semibold text-ink">
                {findProduct(r.product).product.name} {r.part}:
              </span>{" "}
              {r.tag}. {sentence(r.line)}.
            </p>
          ))}
        </div>
      );
    case "report":
      return (
        <div className="flex flex-col gap-1.5 bg-cream px-4 py-3 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
          <p className="font-sans text-[13px] font-semibold text-ink">
            {card.title}: {card.batch}
          </p>
          <p className="font-sans text-[13px] text-ink-muted">{card.lab}</p>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 font-sans text-[14px] leading-5">
            {card.rows.map(([k, v]) => (
              <Fragment key={k}>
                <dt className="text-ink-muted">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
      );
    case "label":
      return (
        <div className="flex flex-col gap-1 bg-cream px-4 py-3 font-sans text-[14px] leading-5 text-ink-soft shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
          <p className="text-[13px] font-semibold text-ink">
            Supplement Facts: {card.facts.serving} a serving, {card.facts.servings} servings
          </p>
          {card.facts.ingredients.map((g) => (
            <p key={g.name}>
              <span className="font-semibold text-ink">{g.name}</span> {g.part}: {g.amount}
            </p>
          ))}
          <p>Other ingredients: {card.facts.other}</p>
        </div>
      );
    case "chart":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">Chart: {card.title}</p>
          <p>
            {card.label}: {hourName(card.slump[0])} to {hourName(card.slump[1])}. {card.here}: {timeName(card.now)}.
          </p>
        </div>
      );
    case "studies":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.rows.map((r) => (
            <p key={r.name}>
              <span className="font-semibold text-ink">{r.name}</span>, studied for {r.studied}: {r.found}.
            </p>
          ))}
          <p>{card.note}</p>
          <p className="text-[13px] text-ink-muted">{card.warning}</p>
        </div>
      );
    case "reviews":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.rows.map((r) => (
            <p key={r.text}>
              {r.stars} of 5 stars: “{r.text}” ({r.who})
            </p>
          ))}
          <p>{card.note}</p>
        </div>
      );
    case "review":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          <p>
            {card.stars} of 5 stars{card.photo && ", with their photo"}: “{card.text}”
          </p>
          <p>Tags: {card.tags.join(", ")}</p>
          <p>{card.note}</p>
        </div>
      );
    case "game":
      // What the game gives is read at the step where it's won (RewardText).
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.name}, a game in the chat</p>
          <p>
            A runner on a road at night hops the hurdles that come at it: {card.goal} to win, with {card.hearts} hearts. Under it, Jump ↑ and Pause.
          </p>
        </div>
      );
    case "cover":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">
            {card.title}: {card.line}
          </p>
          {card.rows.map((r) => (
            <p key={r.name}>
              <span className="font-semibold text-ink">{r.name}</span>: {r.tag.toLowerCase()}. {r.text}.
            </p>
          ))}
        </div>
      );
    case "handoff":
      return (
        <div className="flex flex-col gap-1.5 bg-cream px-4 py-3 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
          <p className="font-sans text-[13px] font-semibold text-ink">{card.title}</p>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 font-sans text-[14px] leading-5">
            {card.rows.map(([k, v]) => (
              <Fragment key={k}>
                <dt className="text-ink-muted">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </Fragment>
            ))}
          </dl>
          <p className="font-sans text-[14px] text-ink-soft">{card.line}</p>
        </div>
      );
    case "scale":
      return (
        <div className="flex flex-col gap-1 font-sans text-[14px] leading-5 text-ink-soft">
          <p className="font-semibold text-ink">{card.title}</p>
          {card.panels.map((panel) => (
            <p key={panel.tag}>{scaleLine(panel)}</p>
          ))}
        </div>
      );
    default: {
      // Every kind of card needs its words here: a new kind fails the type check until it has them.
      const unwritten: never = card;
      return unwritten;
    }
  }
}

/** The reward a game turns into once it's won: its title and line, the product at its new price, the button. */
function RewardText({ card }: { card: Extract<DemoCard, { type: "game" }> }) {
  const { reward } = card;
  const { product } = findProduct(reward.product);
  return (
    <div className="flex flex-col gap-1 bg-cream px-4 py-3 font-sans text-[14px] leading-5 text-ink-soft shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
      <p className="text-[13px] font-semibold text-ink">{reward.title}</p>
      <p>{reward.line}</p>
      <p>
        <span className="font-semibold text-ink">{product.name}</span>
        {product.variant && ` (${product.variant})`}: {formatPrice(product.price)}, now {formatPrice(reward.price)}. {reward.note}.
      </p>
      <p>{reward.button}</p>
    </div>
  );
}

/**
 * The demo as text, every step in order: what happens on the page, what the shopper says or taps, and what Crossword
 * answers, on the page, in the chat (signed with the store's name, as the chat shows it) or by text. Rendered on
 * the server, so readers, screen readers and search engines all get the words the shopper reads.
 */
export function Transcript({ demo, brand }: { demo: JourneyDemo; brand: Brand }) {
  const labels = detail.sees;
  // The step where the on-page component shows its last words (inline.done), so they're read where the page shows them.
  const finish = demo.inline.done ? demo.steps.findIndex((s) => s.page?.fit === "done") : -1;
  // The step where an AI Summary unfolds (inline.unfold): its heading and points, read where the page shows them.
  const unfolds = demo.inline.unfold ? demo.steps.findIndex((s) => s.page?.fit === "done") : -1;
  // The step where it first offers add-ons, each with its price.
  const offer = demo.inline.addons ? demo.steps.findIndex((s) => s.page?.fit === "ask") : -1;
  const addons = (demo.inline.addons ?? []).map((id) => findProduct(id).product);
  // The step where a proactive message rises over the chat button, read with its two buttons.
  const rises = demo.nudge ? (demo.nudge.at ?? 0) : -1;
  // The step where the add-to-bag button turns into the waitlist, with Crossword's button under it: read with both.
  const doors = demo.waitlistDoor ? demo.steps.findIndex((s) => s.page?.bag === "waitlist") : -1;
  // The step where Crossword's button rises under the bag's Checkout button, read with its words.
  const underCheckout = demo.checkoutDoor ? demo.steps.findIndex((s) => s.page?.fit !== undefined && s.page.fit !== "hidden") : -1;
  // The steps where Crossword's line on paying in installments rises above the bag's Checkout button, read with its
  // words, and where the shopper unfolds it, read with each payment and the terms under them.
  const payShows = demo.payNote ? demo.steps.findIndex((s) => s.page?.payNote === "shown") : -1;
  const payOpens = demo.payNote ? demo.steps.findIndex((s) => s.page?.payNote === "open") : -1;
  // The step where the Ask Block first shows its questions: as the page opens, or once the shopper scrolls down to a
  // styling section below the fold or reads down to it in a story, or opens the decoder beside an ingredient list.
  const later = inlineSpot(demo) === "below" || inlineSpot(demo) === "story" || Boolean(demo.decoder);
  const asks = demo.askBlock ? (later ? demo.steps.findIndex((s) => s.page?.fit === "ask") : 0) : -1;
  // The step where a routine section below the fold shows the store's sets, each read with its products and prices.
  const sets = demo.inline.sets ? demo.steps.findIndex((s) => s.page?.fit === "ask") : -1;
  // The step where Crossword's decoder opens beside an ingredient list: its title and line, then each group's rows.
  const decodes = demo.decoder ? demo.steps.findIndex((s) => s.page?.fit !== undefined && s.page.fit !== "hidden") : -1;
  // The step where Crossword's impact card opens below the fold, once the shopper taps a badge: its title and line, the
  // figure behind each badge, then what the brand hasn't done yet.
  const impacts = demo.impact ? demo.steps.findIndex((s) => s.page?.fit !== undefined && s.page.fit !== "hidden") : -1;
  // The steps where the Review Line under the stars has new words: as the page opens (at once, or once a link in the
  // store's messages opens it), and where it reads them again, after the chat's answer.
  const screens = demo.steps.reduce<string[]>((seen, s) => [...seen, s.page?.screen ?? seen.at(-1) ?? "site"], []);
  const opens = screens.indexOf("site");
  const reviewLine = (i: number) => (demo.reviews ? (i === opens ? demo.steps[i].page?.review || demo.reviews.line : demo.steps[i].page?.review) : undefined);
  // The step where Crossword sets the photo filter under the delivery line to the shopper's skin: its filters, then
  // what the photos and reviews it narrowed to show.
  const filtered = demo.twins ? demo.steps.findIndex((s) => s.page?.twins) : -1;
  // The step where a game in the chat is won and turns into its reward, read with the store's name.
  const game = demo.steps.find((s) => s.card?.type === "game")?.card;
  const won = demo.steps.findIndex((s) => s.page?.game?.move === "won");
  // A person on the store's team who joins the chat: their messages are signed with their name and role.
  const { person } = demo;
  // In a demo with a free-shipping line, the bag's lines wherever they change while it's open: as it opens, and as its
  // subtotal moves. Read with the points line where the shopper uses their points, then the subtotal and the bar.
  const bagLines = (i: number) => {
    const line = demo.freeShipping;
    const view = viewAt(demo, i);
    if (line === undefined || view.page.cart !== "open") return undefined;
    const before = i > 0 ? viewAt(demo, i - 1) : undefined;
    const total = bagTotal(demo, view);
    const moved = !(before?.page.cart === "open" && bagTotal(demo, before) === total);
    // The bag's own gift option, at the step the chat writes the shopper's note in it.
    const note = view.page.gift;
    const gift = demo.gift && note && note !== before?.page.gift ? [`${demo.gift.label}: “${note}”`, demo.gift.on] : [];
    if (!moved && !gift.length) return undefined;
    const points = view.page.points && !before?.page.points && demo.points ? `Rewards: ${demo.points.count} points, −${formatPrice(demo.points.off)}` : "";
    const sums = moved ? [`Subtotal ${formatPrice(total)}`, shippingWords(shippingLeft(line, total))] : [];
    return [points, ...sums, ...gift].filter(Boolean).join(" · ");
  };
  return (
    <details className="group bg-[#fffdf6] shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-7 py-5 font-serif text-[21px] leading-6 tracking-[-0.03em] text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-maroon max-md:px-5 [&::-webkit-details-marker]:hidden">
        {labels.transcript}
        <span aria-hidden className="relative size-3.5 shrink-0">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink-soft" />
          <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink-soft transition-transform duration-300 group-open:scale-y-0 motion-reduce:transition-none" />
        </span>
      </summary>
      <ol className="flex flex-col px-7 pb-3 max-md:px-5">
        {demo.steps.map((step, i) => {
          const where = surfaceOf(viewAt(demo, i).page);
          const says = said(demo, step);
          // A link is offered by its title in Messages, and by its button in WhatsApp.
          const link = step.link && (demo.app === "whatsapp" ? linkButton(step.link) : step.link.title);
          // A quiz's answers go by their letters, as the chat shows them.
          const chips = step.ask ? step.chips?.map((c, k) => `${String.fromCharCode(65 + k)}. ${c}`) : step.chips;
          const choices = [...(chips ?? []), ...(link ? [link] : [])];
          return (
            <li key={i} className="grid gap-x-6 gap-y-3 border-t-[0.5px] border-line py-5 md:grid-cols-[40px_minmax(0,1fr)]">
              <span className="font-serif text-[22px] leading-6 font-light text-label-olive tabular-nums">{i + 1}</span>
              <div className="flex flex-col gap-3">
                <p className="font-sans text-[14px] leading-5 text-ink-muted italic">{step.caption}</p>
                {i === rises && demo.nudge && (
                  <>
                    <p className="flex flex-col gap-1">
                      <Label>{`${brand.name} ${labels.overChat}`}</Label>
                      <span className="font-sans text-[15.5px] leading-6 text-ink-soft">{demo.nudge.text.replace(/\n/g, " ")}</span>
                    </p>
                    <p className="flex flex-col gap-1">
                      <Label>{labels.choices}</Label>
                      <span className="font-sans text-[15px] leading-6 text-ink-soft">{demo.nudge.ctas.join(" · ")}</span>
                    </p>
                  </>
                )}
                {i === doors && demo.waitlist && demo.waitlistDoor && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.waitlist}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">
                      {demo.waitlist} · {demo.waitlistDoor}
                    </span>
                  </p>
                )}
                {i === underCheckout && demo.checkoutDoor && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.underCheckout}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{demo.checkoutDoor}</span>
                  </p>
                )}
                {i === decodes && demo.decoder && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.decoder}</Label>
                    <span className="font-sans text-[15.5px] leading-6 text-ink-soft">
                      <span className="font-semibold text-ink">{demo.decoder.title}.</span> {demo.decoder.line}
                    </span>
                    {demo.decoder.groups.map((g) => (
                      <span key={g.name} className="font-sans text-[15px] leading-6 text-ink-soft">
                        {g.name}: {g.rows.map((r) => `${r.name}, ${r.does}`).join(" · ")}
                      </span>
                    ))}
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{demo.decoder.out}</span>
                  </p>
                )}
                {i === impacts && demo.impact && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.impact}</Label>
                    <span className="font-sans text-[15.5px] leading-6 text-ink-soft">
                      <span className="font-semibold text-ink">{demo.impact.title}.</span> {demo.impact.line}
                    </span>
                    {demo.impact.figures.map((f) => (
                      <span key={f.name} className="font-sans text-[15px] leading-6 text-ink-soft">
                        {f.name}: {f.value} {f.line}
                      </span>
                    ))}
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{demo.impact.yet}</span>
                  </p>
                )}
                {i === sets && demo.inline.sets && (
                  <p className="flex flex-col gap-1">
                    <Label>{demo.inline.title}</Label>
                    {demo.inline.sets.map((set) => (
                      <span key={set.name} className="font-sans text-[15px] leading-6 text-ink-soft">
                        {set.name}:{" "}
                        {set.products
                          .map((id) => findProduct(id).product.name)
                          .join(", ")
                          .replace(/, ([^,]*)$/, " and $1")}
                        , {formatPrice(set.price)} as a set, not {formatPrice(oneByOne(set.products))}
                      </span>
                    ))}
                  </p>
                )}
                {i === asks && demo.askBlock && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.askBlock}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{[...demo.askBlock, askElse].join(" · ")}</span>
                  </p>
                )}
                {(says || step.photo) && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.you}</Label>
                    {step.photo && (
                      <span className="font-sans text-[15px] leading-6 text-ink-soft">
                        {labels.photo}: {step.photo.alt}
                      </span>
                    )}
                    {says && <span className="font-sans text-[15.5px] leading-6 text-ink-soft">{says}</span>}
                  </p>
                )}
                {bagLines(i) && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.bag}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{bagLines(i)}</span>
                  </p>
                )}
                {step.person === "joins" && person && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.inChat}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">
                      {person.connecting}. {person.name} {stripWords.joined}.
                    </span>
                  </p>
                )}
                {(step.agent || step.ask) && (
                  <p className="flex flex-col gap-1">
                    <Label>
                      {where === "messages"
                        ? `${brand.name} ${demo.app === "whatsapp" ? labels.onWhatsApp : labels.byText}`
                        : where === "chat"
                          ? step.person && person
                            ? `${person.name} · ${person.role}`
                            : brand.name
                          : labels.page}
                    </Label>
                    {step.agent && (
                      <span className="font-sans text-[15.5px] leading-6 text-ink-soft">
                        <Rich text={step.agent} />
                      </span>
                    )}
                    {step.ask && (
                      <span className="font-sans text-[15.5px] leading-6 font-semibold text-ink">
                        Q{demo.steps.slice(0, i + 1).filter((s) => s.ask).length}. {step.ask}
                      </span>
                    )}
                  </p>
                )}
                {step.card && <CardText card={step.card} />}
                {step.person === "leaves" && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.inChat}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{stripWords.left}</span>
                  </p>
                )}
                {i === won && game?.type === "game" && (
                  <div className="flex flex-col gap-1">
                    <Label>{brand.name}</Label>
                    <RewardText card={game} />
                  </div>
                )}
                {i === offer && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.addons}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">
                      {addons.map((p) => `${p.name}${p.variant ? ` (${p.variant})` : ""}, ${formatPrice(p.price)}`).join(" · ")}
                    </span>
                  </p>
                )}
                {choices.length > 0 && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.choices}</Label>
                    {/* A line each when an answer or a choice carries its price after a dot, as a quiz's can. */}
                    {step.ask || choices.some((c) => c.includes(" · ")) ? (
                      choices.map((c) => (
                        <span key={c} className="font-sans text-[15px] leading-6 text-ink-soft">
                          {c}
                        </span>
                      ))
                    ) : (
                      <span className="font-sans text-[15px] leading-6 text-ink-soft">{choices.join(" · ")}</span>
                    )}
                  </p>
                )}
                {i === finish && demo.inline.done && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.page}</Label>
                    <span className="font-sans text-[15.5px] leading-6 text-ink-soft">
                      <Rich text={demo.inline.done} />
                    </span>
                  </p>
                )}
                {i === unfolds && demo.inline.unfold && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.page}</Label>
                    <span className="font-sans text-[15.5px] leading-6 font-semibold text-ink">{demo.inline.unfold.title}</span>
                    {demo.inline.unfold.points.map((point) => (
                      <span key={point} className="font-sans text-[15px] leading-6 text-ink-soft">
                        {point}
                      </span>
                    ))}
                  </p>
                )}
                {i === payShows && demo.payNote && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.aboveCheckout}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{demo.payNote.line}</span>
                  </p>
                )}
                {i === payOpens && demo.payNote && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.aboveCheckout}</Label>
                    {demo.payNote.rows.map(([when, amount]) => (
                      <span key={when} className="font-sans text-[15px] leading-6 text-ink-soft">
                        {when}: {amount}
                      </span>
                    ))}
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{demo.payNote.foot}</span>
                  </p>
                )}
                {i === filtered && demo.twins && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.twins}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{demo.twins.set.join(" · ")}</span>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{demo.twins.matched.line}</span>
                  </p>
                )}
                {reviewLine(i) && (
                  <p className="flex flex-col gap-1">
                    <Label>{labels.reviewLine}</Label>
                    <span className="font-sans text-[15px] leading-6 text-ink-soft">{reviewLine(i)}</span>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </details>
  );
}

/**
 * What the shopper sees: the demo one step at a time (desktop or phone), on a sand panel, with the transcript under it.
 * A demo that goes to the store's messages has a transcript for each app, and shows the one its switch is on.
 */
export function ShopperView({ demo, brand, accent }: { demo: JourneyDemo; brand: Brand; accent: string }) {
  const apps: AppId[] = hasMessages(demo) ? ["texts", "whatsapp"] : [demo.app ?? "texts"];
  // One key for every app's transcript, so an open transcript stays open when the reader switches apps.
  const transcripts = Object.fromEntries(apps.map((app) => [app, <Transcript key="transcript" demo={forApp(demo, app)} brand={brand} />]));
  return (
    <section aria-labelledby="journey-sees" className="relative bg-cream pt-(--section-pad)">
      <Rails />
      <div className="flex content-width flex-col gap-10 max-md:gap-8">
        <SectionHead id="journey-sees" eyebrow={detail.sees.eyebrow} title={detail.sees.title} intro={detail.sees.intro} accent={accent} />
        <DemoStepper demo={demo} brandId={brand.id} transcripts={transcripts} />
      </div>
    </section>
  );
}
