import { findProduct, formatPrice } from "../../config/brands";
import type { AppId, Brand, DemoCard, DemoStep, InlineSpot, JourneyDemo, PdpDemo, PdpState, ShopperPhoto, TextLink } from "../../lib/types";

/**
 * A demo plays step by step, and each step in phases: the shopper taps a chip, their message lands, the agent
 * thinks, the agent answers. The step-through view and still frames show a step with every phase done.
 */
export type Phase = "tap" | "shopper" | "thinking" | "agent" | "done";

const phaseOrder: Record<Phase, number> = { tap: 0, shopper: 1, thinking: 2, agent: 3, done: 4 };

/**
 * A message in the chat, from the step that sent it (`step`); the shopper's can carry a photo (`photo`), and the
 * agent's can end on a quiz's question (`ask`), numbered `n` among the demo's questions. A person on the store's team
 * (`demo.person`) sends theirs as "person", and the strip across the chat says when they joined and when they left it
 * (`strip`).
 */
export type ChatEntry = {
  key: string;
  step: number;
  from: "shopper" | "agent" | "person" | "strip";
  text?: string;
  photo?: ShopperPhoto;
  card?: DemoCard;
  rating?: boolean;
  ask?: string;
  n?: number;
  strip?: "joined" | "left";
};

/**
 * A line in the store's texts (Messages), with the time it was sent: a day line, the shopper's message (with the photo
 * they took over their words, if any), or the store's message with its choices (numbered in the message) and a link.
 */
export type TextEntry =
  | { key: string; from: "day"; day: string }
  | { key: string; from: "shopper"; text: string; photo?: ShopperPhoto; time: string }
  | { key: string; from: "agent"; text?: string; card?: DemoCard; chips?: string[]; link?: TextLink; time: string };

/** The words on the strip across the chat as a person on the store's team joins it (after their name) or leaves it. */
export const stripWords = { joined: "joined the conversation", left: "Conversation closed. Handed off to AI." };

/** Where the shopper is: on the store's page, in its chat over the page, or in Messages, reading its texts. */
export type Surface = "page" | "chat" | "messages";

export type DemoView = {
  page: Required<PdpState>;
  /**
   * The on-page component while it asks: the agent's line and card, its chips, the one the shopper picked, and what
   * they typed in its field.
   */
  inline: { text?: string; card?: DemoCard; chips?: string[]; picked?: string; typed?: string; thinking: boolean };
  /**
   * The chat: its messages, the agent's latest chips with the one that buys (`match`), and whether it's thinking, or
   * while a person is on the way or in it (`demo.person`), what the wait shows (`wait`): the strip connecting to them,
   * or their typing dots. `human` while the person is in the chat: its head shows them.
   */
  chat: { entries: ChatEntry[]; chips?: string[]; match?: string; thinking: boolean; wait?: "connect" | "type"; human: boolean };
  /** Whether the shopper has done anything yet (a tap or a message has landed): the starters over the launcher go then. */
  acted: boolean;
  /** Whether the shopper has tapped a button on the proactive message: it has done its work and doesn't rise again. */
  answered: boolean;
  /** The store's texts: their lines, and whether the store is typing. */
  texts: { entries: TextEntry[]; typing: boolean };
  /** The phone's clock, where the demo keeps time (its texts carry times): "6:42". */
  clock?: string;
  /** What is being tapped right now (a chip, badge, size or button), and where the shopper is (auto play only). */
  tapping?: { label: string; in: Surface };
  /** The step this view shows, by its index in the demo's steps. */
  step: number;
  /**
   * The step that last set the game in the chat (`page.game`): its run plays out only at that step, and at a later one
   * (the next step's tap, or the hero's loop starting there) it stands as that run left it.
   */
  gameStep?: number;
};

/**
 * Whether the proactive message stands over the chat's orb: from the start, or from its step once that step's tap has
 * landed (the shopper taps a size, then it rises), while the chat is closed and empty, until the shopper taps one of
 * its buttons.
 */
export function nudgeStands(demo: JourneyDemo, view: DemoView) {
  const at = demo.nudge?.at;
  if (!demo.nudge || view.page.panel !== "closed" || view.chat.entries.length > 0 || view.answered) return false;
  return at === undefined || view.step > at || (view.step === at && !view.tapping);
}

/** What a step taps to open the chat at its orb, rather than at a starter or a chip. */
export const launcher = "launcher";

/** Whether `label` is being tapped right now, on the page, in the chat or in Messages. */
export const isTapping = (view: DemoView, label: string, where: Surface) => view.tapping?.label === label && view.tapping.in === where;

const startPage: Required<PdpState> = {
  screen: "site",
  product: "",
  hover: "",
  photo: 0,
  size: "",
  fit: "hidden",
  panel: "closed",
  bag: "idle",
  items: 1,
  cart: "closed",
  added: [],
  set: "",
  plan: "",
  every: "",
  everyOpen: false,
  shipping: false,
  ship: "",
  protect: false,
  payNote: "hidden",
  pay: "",
  payment: "none",
  placed: false,
  sorted: false,
  filtered: false,
  queue: 0,
  held: "",
  edit: false,
  notice: false,
  proof: "",
  review: "",
  twins: false,
  left: -1,
  soldOut: [],
  alerts: false,
  points: false,
  gift: "",
  engraving: [],
  game: { move: "run", cleared: 0, hearts: 3 },
};

/** Where a demo's on-page component sits: where its `at` says, else under the name for a badge, above the sizes for a note. */
export const inlineSpot = (demo: PdpDemo): InlineSpot => demo.inline.at ?? (demo.inline.badge ? "name" : "sizes");

export const surfaceOf = (page: Required<PdpState>): Surface => (page.screen === "messages" ? "messages" : page.panel !== "closed" ? "chat" : "page");

const acts = (s: DemoStep) => Boolean(s.tap || s.shopper || s.photo);

/** Whether the agent answers at a step (words, a card, or a quiz's question), or a person on the store's team acts. */
const answers = (s: DemoStep) => Boolean(s.agent || s.card || s.ask || s.person);

/** A line without its `**bold**` marks. */
export const plain = (text: string) => text.replace(/\*\*/g, "");

/**
 * What the shopper says at a step: their message, or the chip they tap. Any other tap (a badge, a size, the waitlist
 * button, a link) says nothing.
 */
export function said(demo: JourneyDemo, step: DemoStep) {
  const { shopper, tap } = step;
  if (shopper || !tap) return shopper;
  return demo.steps.some((s) => s.chips?.includes(tap)) ? tap : undefined;
}

/** Whether the demo goes to the store's messages (Messages, or WhatsApp), so it can play in either app. */
export const hasMessages = (demo: JourneyDemo) => demo.steps.some((s) => s.page?.screen === "messages");

/** The words on a link's button in WhatsApp: its own (`button`), else the page's title. */
export const linkButton = (link: TextLink) => link.button ?? link.title;

/**
 * The demo as it plays when the store's messages arrive in `app` (the demo's own app, or texts, when it's left out).
 * Pages write their demos for texts; for WhatsApp, a reply by number taps that choice's button, a tap on a link taps
 * its button, and the words in `whatsapp` take the place of the ones that name texts or Messages.
 */
export function forApp(demo: JourneyDemo, app: AppId = demo.app ?? "texts"): JourneyDemo {
  if (app === "texts") return { ...demo, app };
  const words = demo.whatsapp ?? {};
  // Where the shopper is before each step, and the store's latest choices and link there.
  let screen: PdpState["screen"] = "site";
  let choices: string[] | undefined;
  let link: TextLink | undefined;
  const steps = demo.steps.map((step, i) => {
    const s: DemoStep = { ...step };
    const number = s.shopper?.trim().match(/^\d+$/) ? Number(s.shopper) : undefined;
    if (screen === "messages" && !s.tap && number && choices?.[number - 1]) {
      s.tap = choices[number - 1];
      delete s.shopper;
    }
    if (link && s.tap === link.title) s.tap = link.button ?? link.title;
    Object.assign(s, words.steps?.[i]);
    screen = s.page?.screen ?? screen;
    if (screen === "messages" && answers(s)) {
      choices = s.chips;
      link = s.link ?? link;
    }
    return s;
  });
  const { inline, checkout } = demo;
  return {
    ...demo,
    app,
    steps,
    waitlist: words.waitlist ?? demo.waitlist,
    inline: words.done ? { ...inline, done: words.done } : inline,
    checkout: checkout && words.placed ? { ...checkout, placed: { ...checkout.placed, lines: words.placed } } : checkout,
  };
}

/** What the demo shows at `index`, in `phase` of that step (every earlier step is done). */
export function viewAt(demo: JourneyDemo, index: number, phase: Phase = "done"): DemoView {
  let page = { ...startPage };
  const view: DemoView = {
    page,
    inline: { thinking: false },
    chat: { entries: [], thinking: false, human: false },
    texts: { entries: [], typing: false },
    acted: false,
    answered: false,
    step: index,
  };
  let time = "";

  demo.steps.slice(0, index + 1).forEach((step, j) => {
    const current = j === index;
    const reached = (p: Phase) => !current || phaseOrder[phase] >= phaseOrder[p];

    // A tap lands where the shopper is before this step: in Messages, in the chat if it's open, else on the page. The
    // store's ad is no part of the chat, so a tap on its button says nothing there, even one in a chip's words.
    const tapIn = surfaceOf(page);
    const onAd = page.screen === "ad";
    if (current && phase === "tap" && step.tap) view.tapping = { label: step.tap, in: tapIn };
    // Words for the on-page component's field (a ZIP code) are in it as the shopper taps its button.
    if (step.shopper && tapIn === "page" && demo.inline.zip) view.inline.typed = step.shopper;

    // The page changes when the shopper acts (a tap opens the chat, say), or at once on a step where they don't.
    if (!reached(acts(step) ? "shopper" : "tap")) return;
    page = { ...page, ...step.page };
    if (step.page?.game) view.gameStep = j;
    // Where the step's messages land: a tap can take the shopper somewhere new (a link in a text opens the site).
    const where = surfaceOf(page);
    if (step.time) time = step.time;
    if (where === "messages" && step.day) view.texts.entries.push({ key: `${j}d`, from: "day", day: step.day });

    if (acts(step) && reached("shopper")) {
      view.acted = true;
      if (step.tap && demo.nudge?.ctas.includes(step.tap)) view.answered = true;
      // A chip tapped in the on-page component (or a question in the Ask Block) stays marked there, even when the tap
      // opens the chat.
      if (step.tap && tapIn === "page" && (view.inline.chips?.includes(step.tap) || demo.askBlock?.includes(step.tap))) view.inline.picked = step.tap;
      const words = onAd ? step.shopper : said(demo, step);
      if ((words || step.photo) && where === "chat") {
        view.chat.entries.push({ key: `${j}s`, step: j, from: "shopper", text: words, photo: step.photo });
        view.chat.chips = undefined;
        view.chat.match = undefined;
      }
      if ((words || step.photo) && where === "messages") view.texts.entries.push({ key: `${j}s`, from: "shopper", text: words ?? "", photo: step.photo, time });
    }

    if (answers(step)) {
      if (current && phase === "thinking") {
        if (where === "messages") view.texts.typing = true;
        else if (where === "chat") view.chat.thinking = true;
        else view.inline.thinking = true;
        // Waiting on a person, the strip connects to them, or their dots show they're typing.
        if (step.person && where === "chat") view.chat.wait = step.person === "joins" ? "connect" : "type";
      }
      if (reached("agent")) {
        // A quiz's question is numbered among the demo's questions; outside the chat it ends the agent's words.
        const n = step.ask ? demo.steps.slice(0, j + 1).filter((s) => s.ask).length : undefined;
        const text = step.ask ? [step.agent, `Q${n}. ${step.ask}`].filter(Boolean).join(" ") : step.agent;
        if (where === "messages") {
          view.texts.entries.push({ key: `${j}a`, from: "agent", text, card: step.card, chips: step.chips, link: step.link, time });
        } else if (where === "chat" && step.person) {
          // A person joins (the strip says so), says their words, or says their last and leaves.
          if (step.person === "joins") view.chat.entries.push({ key: `${j}j`, step: j, from: "strip", strip: "joined" });
          if (step.agent || step.card) view.chat.entries.push({ key: `${j}a`, step: j, from: "person", text: step.agent, card: step.card });
          if (step.person === "leaves") view.chat.entries.push({ key: `${j}l`, step: j, from: "strip", strip: "left" });
          view.chat.human = step.person !== "leaves";
          view.chat.chips = step.chips;
          view.chat.match = step.match;
        } else if (where === "chat") {
          view.chat.entries.push({ key: `${j}a`, step: j, from: "agent", text: step.agent, card: step.card, rating: step.rating, ask: step.ask, n });
          view.chat.chips = step.chips;
          view.chat.match = step.match;
        } else {
          view.inline = { text, card: step.card, chips: step.chips, typed: view.inline.typed, thinking: false };
        }
      }
    }
  });

  view.page = page;
  // Before the first message with a time, the clock already reads that time.
  const now = time || demo.steps.find((s) => s.time)?.time;
  if (now) view.clock = now.replace(/\s?[AP]M$/, "");
  return view;
}

export type Beat = { index: number; phase: Phase; ms: number };

/** A region of a frame, in the frame's design pixels (see DemoCrop). */
export type Crop = { x: number; y: number; width: number; height: number };

/**
 * The part of a demo's desktop frame that shows the moment the journey starts, at its step: on a product page, the
 * buying column (the name and price, the sizes and the button), with the banner over it for a visitor from the store's
 * video or a shopper in a drop's line (down to the button that waits for their turn), the styling section when the page
 * has scrolled down to it (in a section about the store's badges, Crossword's impact card whole), the bag drawer when
 * it's open (its foot, with Crossword's button under Checkout, or with Crossword's shelf in the bag, the one product
 * and the whole shelf under it), the chat under its head when the chat is open, the conversation in Messages (or
 * WhatsApp), or on the checkout the payment options, or the message over them once the shopper has tapped Pay, on the
 * stores page the heading and the note, with the first column of shops, on the home page the proactive message over the
 * chat's launcher with the hero beside it (on a product page, a collection's or a story, a message that rises once the
 * journey starts, over the launcher, and with the photo filter or the store's own sets, the shades or the sets beside
 * it), on a collection's page the note among the products (on a look's page, under the band with the look's name; on
 * one with a door, the door by the heading over the products), in the store's ad the story itself, on the page built
 * from an ad its hero over the chat set into the page, in a story in the store's journal the Ask Block under its
 * paragraph, beside a supplement's label the note with the label, or a store's builder whole. The store (`brand`) says
 * whether a promo line stands over its header.
 */
export function momentCrop(demo: JourneyDemo, step: number, brand: Brand): Crop {
  switch (demo.kind) {
    case "pdp": {
      const view = viewAt(demo, step);
      const { page } = view;
      // On the page built from an ad, the middle of the page under the store's header: the hero over the chat set into
      // the page, its welcome at the start; once the shopper talks, the hero's foot (or a search ad's comparison) over
      // their message and the answer.
      if (page.screen === "landing") return { x: 140, y: 122, width: 720, height: 518 };
      // With the chat open, the whole sidebar under its head, down to the composer: a short conversation sits at its
      // top, a long one's newest messages just over the composer, and a notice pinned under the head comes first. None
      // of the page beside it, whose menu runs level with the top of the messages.
      if (surfaceOf(page) === "chat") return { x: 0, y: 96, width: 400, height: 544 };
      // In Messages on a Mac, the conversation beside the list, from under its header down to just above its field;
      // in WhatsApp Web, the conversation beside the chat list, down to just above its composer.
      if (surfaceOf(page) === "messages") return demo.app === "whatsapp" ? { x: 394, y: 108, width: 606, height: 468 } : { x: 290, y: 52, width: 710, height: 534 };
      // A proactive message that rose over the bag drawer or the checkout, over the chat's launcher: on the checkout,
      // with the payment options above it, or once a payment has failed, across the page with the checkout's message
      // above it; over the bag, the whole page, so the pair in the bag shows beside it.
      if (demo.nudge?.at !== undefined && nudgeStands(demo, view) && (page.screen === "checkout" || page.cart === "open")) {
        if (page.screen !== "checkout") return { x: 0, y: 40, width: 1000, height: 600 };
        return page.payment !== "none" ? { x: 0, y: 190, width: 1000, height: 440 } : { x: 0, y: 164, width: 620, height: 470 };
      }
      // On the checkout, the message over it while a payment is under way or has failed, with the note in it.
      if (page.screen === "checkout" && page.payment !== "none") return { x: 250, y: 150, width: 500, height: 380 };
      // Otherwise the payment options with the note among them, down to the Pay button.
      if (page.screen === "checkout") return { x: 16, y: 162, width: 604, height: 470 };
      // On the stores page, the heading with the note under it, and the first column of shops beside them.
      if (page.screen === "stores") return { x: 12, y: 124, width: 680, height: 490 };
      // On the home page, the proactive message over the chat's launcher, with the hero beside and above it.
      if (page.screen === "home") return { x: 0, y: 128, width: 670, height: 512 };
      // A shopper in a drop's line: the whole page under the store's header, the banner with their place across its top
      // and, at its foot, the proactive message over the chat's launcher and the button that waits for their turn. On a
      // limited edition's page, the same, with the banner counting what's left and the stock beside the shade.
      if (demo.queue || demo.edition) return { x: 0, y: 40, width: 1000, height: 600 };
      // A proactive message that rose as the journey starts, over the chat's launcher: in a story in the store's
      // journal, with the part the reader has reached above it, across the story's column; on a product page or a
      // collection's, with the pictures above it, up to the gap before the buying column (or the third product). On a
      // product page with the photo filter, where it rises as the shopper switches shades, with sizes at their own
      // prices, where it rises as they switch sizes, with a list of how often a subscription ships, where it rises as
      // they linger over it, or scrolled down to the store's own sets, the page under the store's header, so the
      // shades and the button (the sizes and the price, the list or the sets) show beside it.
      const sets = Boolean(demo.inline.sets) && !demo.askBlock && inlineSpot(demo) === "below" && page.fit !== "hidden";
      if ((demo.twins || demo.sizes?.prices || demo.plans?.every || sets) && demo.nudge?.at !== undefined && nudgeStands(demo, view))
        return { x: 0, y: 122, width: 1000, height: 518 };
      if (demo.nudge?.at !== undefined && nudgeStands(demo, view) && inlineSpot(demo) !== "label")
        return page.screen === "article" ? { x: 0, y: 236, width: 820, height: 404 } : { x: 0, y: 200, width: 500, height: 440 };
      // In the store's ad, the story, from its handle down to its button.
      if (page.screen === "ad") return { x: 340, y: 64, width: 320, height: 552 };
      // In a story in the store's journal, the Ask Block, with the paragraph it follows above it and the next under it.
      if (page.screen === "article") return { x: 180, y: 154, width: 640, height: 346 };
      // On a look's page, its band (the look's name and its first two shapes), with the note and a product under it.
      if (page.screen === "collection" && demo.collection?.mood) return { x: 16, y: 124, width: 760, height: 480 };
      // On a collection's page with Storybook's Ask AI Button beside its heading, that bar over the first three columns
      // of products, down to the second row's prices and short of the filters past the third column; without it, the
      // note between the page's rows, with the products around it.
      if (page.screen === "collection" && demo.collection?.door) return { x: 28, y: 122, width: 706, height: 418 };
      if (page.screen === "collection") return { x: 16, y: 180, width: 730, height: 460 };
      // The bag drawer: the pair in the bag, and the note under it down to its products. With Crossword's button under
      // the Checkout button, the drawer's foot: the subtotal, the Checkout button, Crossword's under it and the link.
      if (page.cart === "open" && demo.checkoutDoor && page.fit !== "hidden") return { x: 600, y: 380, width: 400, height: 260 };
      // With Crossword's shelf in the bag (`inline.at: "cart"`), the one product and the whole shelf under it.
      if (page.cart === "open" && inlineSpot(demo) === "cart" && page.fit === "ask") return { x: 600, y: 98, width: 400, height: 380 };
      if (page.cart === "open") return { x: 600, y: 98, width: 400, height: 336 };
      // A visitor from the store's video: the banner across the top, over the name, the note and the sizes.
      if (demo.video) return { x: 290, y: 40, width: 700, height: 470 };
      // Scrolled down to a section about the store's badges: Crossword's impact card whole, at the page's right, with
      // the section's link over it. A store with no promo line over its header has them 26px higher.
      if (inlineSpot(demo) === "below" && demo.impact && page.fit !== "hidden")
        return brand.promo ? { x: 396, y: 166, width: 588, height: 290 } : { x: 396, y: 140, width: 588, height: 290 };
      // Scrolled down to the styling section: its heading, the note (or the Ask Block) and the first look.
      if (inlineSpot(demo) === "below" && page.fit !== "hidden") return { x: 20, y: 130, width: demo.askBlock ? 536 : 518, height: 380 };
      // Scrolled down to a supplement's label, a cosmetic's ingredient list or what a piece of jewelry is made of: the
      // section's heading, the note, the Ask Block or the decoder, and the label beside it, down to the chat's launcher
      // under them, and any message over it. A store with no promo line over its header has the heading 26px higher.
      if (inlineSpot(demo) === "label") return brand.promo ? { x: 16, y: 128, width: 780, height: 496 } : { x: 16, y: 102, width: 780, height: 522 };
      // Otherwise the buying column; with Crossword's button under a waitlist, longer, down to the delivery line, and
      // with the store's builder, longer still, down to the frame's foot.
      if (demo.waitlistDoor && page.bag === "waitlist") return { x: 500, y: 128, width: 490, height: 374 };
      if (demo.builder) return { x: 500, y: 128, width: 490, height: 512 };
      return { x: 500, y: 128, width: 490, height: 348 };
    }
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
    if (acts(step)) beat(index, "shopper", answers(step) ? 550 : 400);
    // A person takes longer than the agent: the strip connects for long enough to roll to its second line and hold it
    // a second (Storybook's roll turns 2.2 seconds in), and their dots hold as long as Storybook's (1.8 seconds).
    if (answers(step)) beat(index, "thinking", step.person === "joins" ? 3600 : step.person ? 1800 : 900);
    // The answer lands as the step finishes ("done" is past "agent"), then holds to be read.
    beat(index, "done", step.hold ?? holdFor(step, demo));
  });
  return out;
}

/** How long a timeline runs, in ms. */
export const runtime = (beats: Beat[]) => beats.reduce((sum, b) => sum + b.ms, 0);

/** How many words a line has, as Storybook's quiz counts them to fade them in one after another. */
export const wordCount = (text?: string) => (text ? plain(text).split(/\s+/).filter(Boolean).length : 0);

/**
 * How long the product a quiz ends on stands as a skeleton before it shows, in ms. Storybook's waits 4.5 seconds, as
 * long as a store's product takes to load; the demo keeps a second of it, so the loop has time to show the product.
 */
export const pickWait = 1000;

/**
 * When the parts of a quiz's message show, in ms after it lands, as Storybook times them: its words fade in 42ms
 * apart; the question follows after a pause as long as 33 more words, its number first, and `ask` is the index its
 * first word fades in at; 400ms after the last word, the answers rise in, 50ms apart (`after`), or the product it ends
 * on stands as a skeleton, until `card`.
 */
export function quizTimes(step: Pick<DemoStep, "agent" | "ask">) {
  const words = wordCount(step.agent);
  const ask = words + 33;
  const last = step.ask ? ask + 1 + wordCount(step.ask) : words;
  const after = last * 42 + 400;
  return { ask, after, card: after + pickWait };
}

/**
 * Storybook's game in the chat (Interaction › Games and Rewards), its sizes in widths of its stage and its times in
 * seconds, as its code sets them: hurdles come in at the stage's right edge (`enter`) and slide left at `speed`, the
 * first `spawn` after the game starts; the runner, its left edge at `runner`, is in the air for `hop`; and the reward
 * takes the game's place `won` after the last hurdle counts. Storybook spaces its hurdles at random, 1.15 to 1.85
 * seconds apart; the demo's come `gap` apart (1.5 seconds). The runner hops a hurdle as it reaches `jump`, so the top
 * of the hop is over the middle of the stretch where the two would touch, and the hurdle counts once it has passed the
 * runner (its right edge left of the runner's left edge, at `pass`).
 */
export const run = { speed: 0.4, hop: 0.72, spawn: 0.9, enter: 1.02, runner: 0.15, gap: 0.6, jump: 0.3055, pass: 0.108, won: 0.45 };

/** How long the wash over the chat lasts while the game loads, in ms, as Storybook's animation runs. */
export const washTime = 3000;

/** When the game shows under its message, in ms after the message lands: as Storybook's, 700ms after the last word. */
export const gameAt = (text?: string) => wordCount(text) * 42 + 700;

type Game = Required<PdpState>["game"];

/**
 * What one step of the game does, in ms from when its state shows (the run's from when the game first shows, `start`
 * in): how far the road has rolled at its start and at its end (`from`, `to`, in stage widths, so hurdle k, counted
 * from 1, stands at its place on the road less the distance rolled), when it rolls (`rolls` to `stops`), when the
 * runner hops (`hops`), when each hurdle it hops counts (`counts`), and when the step's run is over (`ends`). A run
 * ends with the next hurdle at the jump, waiting for the shopper's tap: the road stops while their finger finds the
 * button. The last hurdle's run ends as the reward takes the game's place, and the road stops as the last hurdle
 * counts, as Storybook's does.
 */
export function gameRun(game: Game, goal: number, start = 0) {
  const ms = (s: number) => Math.round(s * 1000);
  // Where hurdle k stands on the road, and how far the road has rolled once it reaches the jump.
  const place = (k: number) => run.enter + run.speed * run.spawn + (k - 1) * run.gap;
  const at = (k: number) => place(k) - run.jump;
  const hopped = game.move === "hop" ? (game.hops ?? 1) : 0;
  const before = game.cleared - hopped;
  if (game.move === "run") {
    const to = at(1);
    return { place, from: 0, to, rolls: start, stops: start + ms(to / run.speed), hops: [] as number[], counts: [] as number[], ends: start + ms(to / run.speed) };
  }
  if (game.move !== "hop") return undefined;
  const hops = Array.from({ length: hopped }, (_, k) => ms((k * run.gap) / run.speed));
  const counts = hops.map((t) => t + ms((run.jump - run.pass) / run.speed));
  const from = at(before + 1);
  const last = game.cleared >= goal;
  const stops = last ? counts[counts.length - 1] : ms((hopped * run.gap) / run.speed);
  return { place, from, to: from + (run.speed * stops) / 1000, rolls: 0, stops, hops, counts, ends: last ? stops + ms(run.won) : stops };
}

/**
 * How long a step that sets the game holds, in ms, so its run plays out before the next step: the wash, while the game
 * loads; the run to the first hurdle, from the game's message; each hop's run, to the next hurdle or to the reward. A
 * step that acts holds less its shopper's beat, when its state shows.
 */
function gameHold(step: DemoStep, demo: JourneyDemo) {
  const game = step.page?.game;
  const card = demo.steps.find((s) => s.card?.type === "game")?.card;
  if (!game || card?.type !== "game") return undefined;
  const beat = acts(step) ? (answers(step) ? 550 : 400) : 0;
  if (game.move === "load") return washTime - beat;
  const ran = gameRun(game, card.goal, game.move === "run" ? gameAt(step.agent) : 0);
  return ran && ran.ends - beat;
}

/**
 * Long enough to read: about 60ms a word, between 1.5 and 4.5 seconds; 1.8s for a step with nothing to read. A quiz's
 * question holds until its answers have risen in and been read, and the product it ends on until it has shown and been
 * read. A step of the game holds until its run has played out (gameHold).
 */
function holdFor(step: DemoStep, demo: JourneyDemo) {
  const game = gameHold(step, demo);
  if (game !== undefined) return game;
  const count = (parts: (string | undefined)[]) => parts.join(" ").split(/\s+/).filter(Boolean).length;
  const words = count([step.agent, step.ask, ...(step.chips ?? []), step.link?.title, cardWords(step.card)]);
  const read = words ? Math.min(4500, Math.max(1500, 900 + words * 60)) : 1800;
  const { after, card } = quizTimes(step);
  if (step.ask && step.chips) return Math.max(read, after + 450 + (step.chips.length - 1) * 50 + count(step.chips) * 60);
  if (step.card?.type === "pick") return Math.max(read, card + 450 + count([cardWords(step.card)]) * 60);
  return read;
}

/**
 * A card's words, for how long its step holds: a compare card is read row by row, so it counts in full; a look by its
 * pieces; an order's progress by its steps and lines; a match with the store's video by its rows and verdict; looks to
 * pick from by their names and lines; picks by their title and names; the product a quiz ends on by its name, its lines
 * and its button; a plan for the day by its heading, its rows and button; a guide by its heading and its steps; a
 * refill reminder or care card by its heading, its products and their lines; a milestone by its heading, its tags and
 * their lines; a review by its heading, its words, its tags and the line under it; where each part of the empties goes
 * by its heading and each part, its tag and line; a lab's report by its heading, its rows and button; a label by its
 * serving, its ingredients and the other ingredients; a video by its title and line; times to book by its title, line
 * and each time with who it's with; a chart of the day by its title and names; what the studies found by its title, its
 * rows and the line under them (the FDA's line is fine print); a note for the store's team by its title, its rows and
 * its line; what covers a piece by its title, line, rows and button. A game counts nothing: its run takes its own time,
 * which its steps' holds cover.
 */
function cardWords(card?: DemoCard) {
  if (card?.type === "fit") return card.rows.flat().join(" ");
  if (card?.type === "compare") return card.rows.map((r) => [r.label, ...r.values].join(" ")).join(" ");
  if (card?.type === "look") return [card.title, ...card.products.map((id) => findProduct(id).product.name)].join(" ");
  if (card?.type === "track") return [...card.steps.flat(), ...card.lines].join(" ");
  if (card?.type === "match") return [...card.rows.flat(), card.verdict].join(" ");
  if (card?.type === "styles") return card.options.map((o) => `${o.name} ${o.line}`).join(" ");
  if (card?.type === "picks") return [card.title, ...card.products.map((id) => findProduct(id).product.name)].join(" ");
  if (card?.type === "pick") return [findProduct(card.product).product.name, card.line, card.plan, card.button].join(" ");
  if (card?.type === "routine") return [card.title, ...card.rows.map((r) => [r.time, routineName(r), r.line].join(" ")), card.button].join(" ");
  if (card?.type === "guide") return [card.title, ...card.steps.map((g) => [routineName(g), g.line].join(" "))].join(" ");
  if (card?.type === "refill" || card?.type === "care") return [card.title, ...card.rows.map((r) => [findProduct(r.product).product.name, r.line].join(" "))].join(" ");
  if (card?.type === "milestone") return [card.title, ...card.rows.map((r) => [r.tag, r.line].join(" "))].join(" ");
  if (card?.type === "review") return [card.title, card.text, ...card.tags, card.note].join(" ");
  if (card?.type === "sort") return [card.title, ...card.rows.map((r) => [findProduct(r.product).product.name, r.part, r.tag, r.line].join(" "))].join(" ");
  if (card?.type === "report") return [card.title, card.batch, card.lab, ...card.rows.flat(), card.button].join(" ");
  if (card?.type === "clip") return [card.title, card.line].join(" ");
  if (card?.type === "slots") return [card.title, card.line, ...card.slots.map((t) => `${t.time} ${t.who}`)].join(" ");
  if (card?.type === "label") return [card.facts.serving, ...card.facts.ingredients.map((g) => `${g.name} ${g.part} ${g.amount}`), card.facts.other].join(" ");
  if (card?.type === "chart") return [card.title, card.label, card.here].join(" ");
  if (card?.type === "studies") return [card.title, ...card.rows.map((r) => `${r.name} ${r.studied} ${r.found}`), card.note].join(" ");
  if (card?.type === "handoff") return [card.title, ...card.rows.flat(), card.line].join(" ");
  if (card?.type === "cover") return [card.title, card.line, ...card.rows.map((r) => `${r.name} ${r.tag} ${r.text}`), card.button].join(" ");
  return "";
}

/** The product a frame's page shows: the one the shopper moved to, or the demo's own. */
export const shownProduct = (demo: JourneyDemo, view: DemoView) => view.page.product || demo.product;

/**
 * A size in words, by the system the page's size label names: "Select size (US)" gives "US 10", and a length in a unit
 * ("Select length (in)") puts the unit after it, "7 in". With no system, `bare` goes before it ("Size 10"), if given.
 */
export function sizeWords(demo: PdpDemo, size: string, bare = "") {
  const system = demo.sizes?.label.match(/\(([^)]+)\)/)?.[1];
  if (system && /^(in|cm|mm)$/.test(system)) return `${size} ${system}`;
  return [system ?? bare, size].filter(Boolean).join(" ");
}

/** A built piece's engraving, a line each: as the shopper typed it in the store's builder, until a step changes it. */
export const engravingOf = (demo: PdpDemo, view: DemoView) => (view.page.engraving.length ? view.page.engraving : (demo.builder?.engraving ?? []));

/** How the shopper buys a product sold by subscription (`demo.plans`): the way a step switched to, else the plans' pick. */
export const planOf = (demo: PdpDemo, view: DemoView) => demo.plans?.options.find((o) => o.name === (view.page.plan || demo.plans?.pick));

/**
 * How often a subscription ships, where its app asks (`plans.every`): the gap a step set, else the list's pick. Only
 * the way that saves ships again; buying once, there's none.
 */
export function everyOf(demo: PdpDemo, view: DemoView) {
  const every = demo.plans?.every;
  return every && planOf(demo, view)?.save ? view.page.every || every.pick : undefined;
}

/**
 * The words the bag and the checkout give the way the shopper buys: how often it ships, where the app asks, else the
 * way's short name ("Every 30 days"), else its name.
 */
export function planWords(demo: PdpDemo, view: DemoView) {
  const plan = planOf(demo, view);
  return plan && (everyOf(demo, view) ?? plan.short ?? plan.name);
}

/** A price less a way to buy's saving (`save`, a fraction), to the cent. */
export const planPrice = (price: number, save = 0) => Math.round(price * (1 - save) * 100) / 100;

/** What the page's product costs in the size picked, where its sizes have their own prices (`sizes.prices`). */
export const sizePrice = (demo: PdpDemo, product: { id: string; price: number }, size?: string) =>
  (product.id === demo.product && size && demo.sizes?.prices?.[size]) || product.price;
/**
 * What a reward the shopper won (`checkout.discount`) takes off the demo's product, in dollars, and its line under the
 * product's name in the bag and the order summary ("Game reward · $3 off"). Nothing comes off without one.
 */
export function rewardOf(demo: PdpDemo) {
  const reward = demo.checkout?.discount;
  return { off: reward?.amount ?? 0, line: reward && `${reward.label} · ${formatPrice(reward.amount)} off` };
}

/** On a checkout with `methods`, the way the order ships: the one a step picked (`page.ship`), else the first. */
export const shipOf = (demo: PdpDemo, view: DemoView) => {
  const methods = demo.checkout?.methods;
  return methods?.find((m) => m.label === view.page.ship) ?? methods?.[0];
};

/** The still frame for a demo that can't play: the last step with a card in the chat or Messages, or the last step. */
export function posterStep(demo: JourneyDemo) {
  let poster = demo.steps.length - 1;
  demo.steps.forEach((s, i) => {
    if (s.card && surfaceOf(viewAt(demo, i).page) !== "page") poster = i;
  });
  return poster;
}

type Routine = Extract<DemoCard, { type: "routine" }>;

/** What a routine card's button adds to the bag, in dollars: its products, less any already in the bag. */
export const routineTotal = (card: Routine) => card.rows.reduce((sum, r) => sum + (r.product && !r.bag ? findProduct(r.product).product.price : 0), 0);

/** What products (ids) cost bought one by one: the price a set (`inline.sets`) is compared with. */
export const oneByOne = (ids: string[]) => ids.reduce((sum, id) => sum + findProduct(id).product.price, 0);

/**
 * The set from the page's section of sets that the bag holds: the one a step named (`page.set`), once the page's
 * product (as many as the shopper buys) and the products added hold all of its own, a product the set holds twice
 * twice over. Its name, or the store's offer it comes under with that offer's note, and what it saves on its products
 * bought one by one.
 */
export function bagSet(demo: PdpDemo, view: DemoView, product: { id: string }) {
  const set = demo.inline.sets?.find((s) => s.name === view.page.set);
  const held = [...Array<string>(demo.qty ?? 1).fill(product.id), ...view.page.added];
  const count = (ids: string[], id: string) => ids.filter((x) => x === id).length;
  if (!set || !set.products.every((id) => count(set.products, id) <= count(held, id))) return undefined;
  const { offer } = demo.inline;
  return { name: offer?.name ?? set.name, note: offer?.note, off: Math.round((oneByOne(set.products) - set.price) * 100) / 100 };
}

/** What the shopper's points take off the order once a step uses them (`page.points`), in dollars. */
export const pointsOff = (demo: PdpDemo, view: DemoView) => (view.page.points && demo.points ? demo.points.off : 0);

/** What a product added to the bag costs there: nothing for the store's gift with purchase (`demo.gifts`). */
export const addedPrice = (demo: PdpDemo, product: { id: string; price: number }) => (demo.gifts?.includes(product.id) ? 0 : product.price);

/**
 * The bag's subtotal, as its foot shows it: its first product (the page's, unless the bag is given one) at the price of
 * its size and the way it's bought, less any reward won, for as many as the shopper buys; then anything added (a gift
 * with purchase at nothing); less a set's saving and the points used.
 */
export function bagTotal(demo: PdpDemo, view: DemoView, product = findProduct(shownProduct(demo, view)).product) {
  const price = (planPrice(sizePrice(demo, product, view.page.size), planOf(demo, view)?.save) - rewardOf(demo).off) * (demo.qty ?? 1);
  const extras = view.page.added.reduce((sum, id) => sum + addedPrice(demo, findProduct(id).product), 0);
  return Math.round((price + extras - (bagSet(demo, view, product)?.off ?? 0) - pointsOff(demo, view)) * 100) / 100;
}

/** How far a subtotal is from the store's free-shipping line (`freeShipping`), in dollars: 0 once it's there. */
export const shippingLeft = (line: number, total: number) => Math.max(0, Math.round((line - total) * 100) / 100);

/** The store's bar in the bag, in words: how far the bag is from free shipping, or that it ships free. */
export const shippingWords = (left: number) => (left > 0 ? `You’re ${formatPrice(left)} away from free shipping` : "You’ve got free shipping");

/** A guide step's line on its own: written to follow the step's name and a colon, it takes a capital here. */
export const sentence = (line: string) => line.charAt(0).toUpperCase() + line.slice(1);

/** A routine row's or a guide step's name: its product (saying so when it's already in the bag), or its habit. */
export function routineName(row: Pick<Routine["rows"][number], "product" | "habit" | "bag">) {
  const name = row.product ? findProduct(row.product).product.name : row.habit;
  return row.bag ? `${name}, in your bag` : name;
}

/** Inches as a store writes them, with a half as ½: 7.5 gives "7½". */
export const inches = (n: number) => `${Math.floor(n)}${n % 1 ? "½" : ""}`;

/**
 * A scale card's panel in words, for a text or the transcript: its tag, then the pieces in it and, for a necklace,
 * how long its chain is worn and how far it lets out.
 */
export function scaleLine(panel: Extract<DemoCard, { type: "scale" }>["panels"][number]) {
  const names = panel.products.map((id) => findProduct(id).product.name);
  const pieces = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
  const chain = panel.neck ? `, its chain at ${inches(panel.neck[0])} inches, letting out to ${inches(panel.neck[1])}` : "";
  return `${panel.tag}: ${pieces}${chain}`;
}

/** A size ("US 10") never breaks across lines: a no-break space joins the size system to the number. */
export const keepSizes = (text: string) => text.replace(/\b(UK|US|EU) (?=\d)/g, "$1\u00a0");

/** `**bold**` runs in a line, as parts to render. */
export function boldParts(text: string) {
  return keepSizes(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .map((part) => (part.startsWith("**") ? { bold: true, text: part.slice(2, -2) } : { bold: false, text: part }));
}
