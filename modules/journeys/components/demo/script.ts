import type { DemoCard, DemoStep, JourneyDemo, PdpState } from "../../lib/types";

/**
 * A demo plays step by step, and each step in phases: the shopper taps a chip, their message lands, the agent
 * thinks, the agent answers. The step-through view and still frames show a step with every phase done.
 */
export type Phase = "tap" | "shopper" | "thinking" | "agent" | "done";

const phaseOrder: Record<Phase, number> = { tap: 0, shopper: 1, thinking: 2, agent: 3, done: 4 };

export type ChatEntry = { key: string; from: "shopper" | "agent"; text?: string; card?: DemoCard };

export type DemoView = {
  page: Required<PdpState>;
  /** The on-page component while it asks: the agent's line, its chips and the one the shopper picked. */
  inline: { text?: string; chips?: string[]; picked?: string; thinking: boolean };
  chat: { entries: ChatEntry[]; chips?: string[]; thinking: boolean };
  /** The chip (or badge) being tapped right now, and where: on the page, or in the chat once it's open (auto play only). */
  tapping?: { label: string; in: "page" | "chat" };
};

/** Whether `label` is being tapped right now, on the page or in the chat. */
export const isTapping = (view: DemoView, label: string, where: "page" | "chat") => view.tapping?.label === label && view.tapping.in === where;

const startPage: Required<PdpState> = { product: "", hover: "", size: "", fit: "hidden", panel: "closed", bag: "idle" };

const acts = (s: DemoStep) => Boolean(s.tap || s.shopper);

/** What the shopper says at a step: their message, or the chip they tap. A tap on a badge on the page says nothing. */
export function said(demo: JourneyDemo, step: DemoStep) {
  if (step.shopper || !step.tap) return step.shopper;
  const onBadge = (demo.inline.badge && step.tap === demo.inline.title) || demo.badges.includes(step.tap);
  return onBadge ? undefined : step.tap;
}

/** What the demo shows at `index`, in `phase` of that step (every earlier step is done). */
export function viewAt(demo: JourneyDemo, index: number, phase: Phase = "done"): DemoView {
  let page = { ...startPage };
  const view: DemoView = { page, inline: { thinking: false }, chat: { entries: [], thinking: false } };

  demo.steps.slice(0, index + 1).forEach((step, j) => {
    const current = j === index;
    const reached = (p: Phase) => !current || phaseOrder[phase] >= phaseOrder[p];

    // A tap lands in the chat if it was already open before this step, else on the page.
    const tapIn = page.panel !== "closed" ? "chat" : "page";
    if (current && phase === "tap" && step.tap) view.tapping = { label: step.tap, in: tapIn };

    // The page changes when the shopper acts (a tap opens the chat, say), or at once on a step where they don't.
    if (!reached(acts(step) ? "shopper" : "tap")) return;
    page = { ...page, ...step.page };
    const inChat = page.panel !== "closed";

    if (acts(step) && reached("shopper")) {
      // A chip tapped in the on-page component stays marked there, even when the tap opens the chat.
      if (step.tap && tapIn === "page" && view.inline.chips?.includes(step.tap)) view.inline.picked = step.tap;
      if (inChat) {
        view.chat.entries.push({ key: `${j}s`, from: "shopper", text: step.shopper ?? step.tap });
        view.chat.chips = undefined;
      }
    }

    if (step.agent || step.card) {
      if (current && phase === "thinking") {
        if (inChat) view.chat.thinking = true;
        else view.inline.thinking = true;
      }
      if (reached("agent")) {
        if (inChat) {
          view.chat.entries.push({ key: `${j}a`, from: "agent", text: step.agent, card: step.card });
          view.chat.chips = step.chips;
        } else {
          view.inline = { text: step.agent, chips: step.chips, thinking: false };
        }
      }
    }
  });

  view.page = page;
  return view;
}

export type Beat = { index: number; phase: Phase; ms: number };

/** A region of a frame, in the frame's design pixels (see DemoCrop). */
export type Crop = { x: number; y: number; width: number; height: number };

/**
 * The part of a demo's desktop frame that shows the moment the journey starts: on a product page, the buying column
 * (the name and price, the sizes and the button).
 */
export function momentCrop(demo: JourneyDemo): Crop {
  switch (demo.kind) {
    case "pdp":
      return { x: 500, y: 128, width: 490, height: 348 };
  }
}

/**
 * Autoplay's timeline: each step's phases with how long each holds, in ms. With `loop` (the hero's short loop) only
 * those steps play, every beat scaled by its pace; a skipped step still counts, since each frame shows every earlier
 * step done (viewAt).
 */
export function timeline(demo: JourneyDemo, loop?: JourneyDemo["loop"]): Beat[] {
  const out: Beat[] = [];
  const pace = loop?.pace ?? 1;
  const beat = (index: number, phase: Phase, ms: number) => out.push({ index, phase, ms: Math.round(ms * pace) });
  (loop?.steps ?? demo.steps.map((_, i) => i)).forEach((index) => {
    const step = demo.steps[index];
    if (step.tap) beat(index, "tap", 700);
    if (acts(step)) beat(index, "shopper", step.agent || step.card ? 550 : 400);
    if (step.agent || step.card) beat(index, "thinking", 900);
    // The answer lands as the step finishes ("done" is past "agent"), then holds to be read.
    beat(index, "done", step.hold ?? holdFor(step));
  });
  return out;
}

/** How long a timeline runs, in ms. */
export const runtime = (beats: Beat[]) => beats.reduce((sum, b) => sum + b.ms, 0);

/** Long enough to read: about 60ms a word, between 1.5 and 4.5 seconds; 1.8s for a step with nothing to read. */
function holdFor(step: DemoStep) {
  const words = [step.agent, ...(step.chips ?? []), cardWords(step.card)]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return words ? Math.min(4500, Math.max(1500, 900 + words * 60)) : 1800;
}

/** A card's words, for how long its step holds: a compare card is read row by row, so it counts in full. */
function cardWords(card?: DemoCard) {
  if (card?.type === "fit") return card.rows.flat().join(" ");
  if (card?.type === "compare") return card.rows.map((r) => [r.label, ...r.values].join(" ")).join(" ");
  return "";
}

/** The product a frame's page shows: the one the shopper moved to, or the demo's own. */
export const shownProduct = (demo: JourneyDemo, view: DemoView) => view.page.product || demo.product;

/** The still frame for a demo that can't play: the last step with the chat open and a card, or the last step. */
export function posterStep(demo: JourneyDemo) {
  let poster = demo.steps.length - 1;
  demo.steps.forEach((s, i) => {
    if (s.card && viewAt(demo, i).page.panel !== "closed") poster = i;
  });
  return poster;
}

/** `**bold**` runs in a line, as parts to render. */
export function boldParts(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part) => (part.startsWith("**") ? { bold: true, text: part.slice(2, -2) } : { bold: false, text: part }));
}
