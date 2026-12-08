/**
 * The journeys library (issue #32): every shopping journey Crossword runs, from Payal's journey board (the Miro PDF in
 * the project files), listed on /journeys and, once written, given a page of its own at /journeys/<slug>.
 *
 * A journey has a summary (config/summaries: what the hub lists, written for all of them) and, once its page is
 * built, a page (config/pages: one file per journey). The brands that show each journey are fictional (config/brands).
 */

export type VerticalId = "apparel" | "wellness" | "beauty" | "jewelry";

/** The customer lifecycle stages Anant set out on #32, in order. */
export type StageId = "discovery" | "consideration" | "checkout" | "post-purchase" | "retention";

/** Where the journey reaches the shopper. */
export type ChannelId = "website-chat" | "on-page" | "landing-page" | "whatsapp" | "texts" | "email" | "in-store";

export type BrandId =
  | "stillblock"
  | "sera-vale"
  | "mileward"
  | "daygrove"
  | "tendloop"
  | "alderday"
  | "melloa"
  | "doseline"
  | "swayloom"
  | "keepside"
  | "orewild"
  | "arvell";

/** What the hub lists for every journey: enough to find it and see what it does. */
export type JourneySummary = {
  /** The journey's ID on the board, e.g. "MOFU-02" (unique within its vertical). */
  ref: string;
  /** The page's address under /journeys/, unique across the library. */
  slug: string;
  vertical: VerticalId;
  stage: StageId;
  /** The fictional brand that shows the journey. */
  brand: BrandId;
  /** The journey's name, as a shopper's moment (sentence case, short). */
  title: string;
  /** What the shopper is going through, in one sentence. */
  problem: string;
  /** What Crossword does about it, in one sentence. */
  does: string;
  /** When the journey starts. */
  trigger: string;
  /** What success looks like, from the board's "Goal and outcome". */
  goal: string;
  channels: ChannelId[];
  /** The specialist agent that runs it, in plain words (e.g. "Fit specialist"). */
  agent: string;
  /** The board's archetype tag where it has one (wellness and beauty, jewelry "core" journeys). */
  scope?: string;
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Brands                                                                                                              */
/* ------------------------------------------------------------------------------------------------------------------ */

export type ArtKind =
  | "sneaker-terrace"
  | "sneaker-court"
  | "sneaker-trail"
  | "sneaker-hiker"
  | "sneaker-runner"
  | "sneaker-high"
  | "tee"
  | "hoodie"
  | "cap"
  | "cargo"
  | "trousers"
  | "socks"
  | "care-kit"
  | "wipes"
  | "stain-spray"
  | "gummy-jar"
  | "spray"
  | "pouch"
  | "mist"
  | "ritual-kit"
  | "habit-band"
  | "test-kit"
  | "tint-bottle"
  | "blush-bottle"
  | "tint-mini"
  | "blush-mini"
  | "lip-oil"
  | "compact"
  | "mini-set"
  | "pump-bottle"
  | "metal-tube"
  | "airless-pump"
  | "cream-jar"
  | "shampoo-bottle"
  | "squeeze-tube"
  | "curler-set"
  | "detangling-brush"
  | "bangle"
  | "letter-charm"
  | "cuff"
  | "stack"
  | "hoops"
  | "signet"
  | "ring"
  | "solitaire"
  | "line"
  | "pendant"
  | "necklace"
  | "charm-necklace"
  | "studs"
  | "gift-box"
  | "cloth"
  | "travel-case";

export type Product = {
  id: string;
  /** The maker's name where the store sells other labels (Stillblock's sneakers); else the brand's own. */
  label?: string;
  name: string;
  /** Colour, shade, metal or size line under the name. */
  variant?: string;
  /** In US dollars, whole units: every brand sells in dollars. */
  price: number;
  art: ArtKind;
  /** Colours for the drawing; each kind reads the ones it needs (see components/art/product-art.tsx). */
  colors: Record<string, string>;
  /**
   * A word or two printed on packaging drawings (jar labels, tubes), or engraved on a piece (a cuff's words, a charm's
   * letter).
   */
  printed?: string;
  /**
   * The charms hanging on a bangle or a charm necklace, left to right; a `crystal` is a round one in a bezel, in
   * `colors.stone`, a `letter-` one the letter after the dash ("letter-M"), cut from the metal, and a `shaker` a glass
   * heart with month crystals loose inside (`inside`).
   */
  charms?: ("star" | "heart" | "flower" | "clover" | "crystal" | "wishbone" | "shaker" | `letter-${string}`)[];
  /** The colours of the crystals inside a Shaker Heart (`charms`), a month each, in the order they went in. */
  inside?: string[];
  /** On a bangle built in a store's builder, the round tag that carries the engraving, hung where its ends slide. */
  tag?: boolean;
  /** A brand whose logo file (see brandFile) is printed on the pack: Daygrove's pouches, sprays and kit. */
  logo?: BrandId;
  /**
   * A shoe whose upper is suede or nubuck (`suede`): drawn matte, with a fine nap. A leather shoe with suede overlays
   * (`suede-trim`) has the nap on its toe, eyestay and heel only.
   */
  finish?: "suede" | "suede-trim";
  /**
   * A natural stone's flash of colour, on a pendant: the way it lies across the stone, in degrees clockwise from
   * upright (0 runs it top to bottom), since no two stones flash alike.
   */
  flash?: number;
  /**
   * A vermeil pendant worn for a year or more: its gold rubbed through to the sterling silver under it on the bail,
   * along the rim and on the claws' tips, and one claw (`claw`, in degrees clockwise from the top) bent up and out by a
   * snag, off the stone, so the stone sits loose.
   */
  worn?: { claw: number };
};

export type Brand = {
  id: BrandId;
  name: string;
  vertical: VerticalId;
  /** The kind of brand it stands for, from the board's "Brand USP calibration" (e.g. "Streetwear"). */
  archetype: string;
  /** One line on what it sells and where. */
  about: string;
  /** The storefront's address in mock-ups. */
  domain: string;
  /** How the brand speaks, for the brand-voice section. */
  voice: string;
  palette: {
    /** Text and dark surfaces. */
    ink: string;
    /** Buttons, links, the user's chat bubbles. */
    accent: string;
    /** Highlights and badges. */
    accent2: string;
    /** Page ground in mock-ups. */
    paper: string;
    /** Product panels, chips. */
    soft: string;
  };
  /**
   * The typeface its pages set headings in (a next/font variable already on the site), and how the name is drawn where
   * the brand has no logo of its own.
   */
  wordmark: { font: string; weight: number; case?: "upper" | "lower"; tracking?: string; italic?: boolean };
  /** A 24 × 24 path for the brand's mark, drawn where the brand has no logo of its own. */
  mark: string;
  /**
   * The brand's own logo and icon, from the brand pack Anant sent on 1 Dec 2026, cut to size in
   * public/journeys/brands/<id>/ (logo.webp, logo-white.webp, icon.webp; logo-ink.webp where the logo is light).
   */
  logo?: {
    /** The trimmed logo's width over its height. */
    ratio: number;
    /**
     * Its height over the size the name would be set in, so logos of different shapes read at the same size: about 1.15
     * for one line of capitals, 2 for a logo with its mark stacked over the name.
     */
    scale: number;
    /** The tile or circle the icon sits on in avatars. */
    ground: string;
    /** The logo is light, so light grounds take logo-ink.webp, recoloured to the ink. */
    light?: boolean;
  };
  /** Top navigation in storefront mock-ups. */
  nav: string[];
  /** The strip above the storefront's navigation. */
  promo?: string;
  /** Policies the agent quotes in demos (all fictional). */
  policies: string[];
  /** The sales tax its checkout adds to the order, as a fraction (Stillblock, in Denver: 0.0915). */
  tax?: number;
  products: Product[];
};

/* ------------------------------------------------------------------------------------------------------------------ */
/* Pages                                                                                                               */
/* ------------------------------------------------------------------------------------------------------------------ */

/** A rich card the agent sends inside the chat. */
export type DemoCard =
  /** Rows of label and value, then the verdict: a side-by-side fit read, or a delivery estimate. */
  | { type: "fit"; title: string; rows: [string, string][]; verdict: string }
  /**
   * One of the brand's products, with a line on why, and what the shopper pays for it (`price`) where that isn't its
   * price (a subscriber's refill, at the subscription's saving).
   */
  | { type: "product"; product: string; note?: string; price?: number }
  /** A short titled list (policy terms, what's included). */
  | { type: "note"; title: string; lines: string[] }
  /**
   * A piece made to order (an id from the brand's products), read back before it's made: its name and price, a row per
   * part with what it is, then the engraving as it will be cut, a line each, on a tag in the piece's metal, a word that
   * may be wrong (`flag`) ringed in the brand's colour, and the verdict under a rule ("Final sale once it's made").
   */
  | { type: "piece"; product: string; rows: [string, string][]; engraving: string[]; flag?: string; verdict: string }
  /** Two products side by side (ids from the brand's products), a row per point of difference with each one's value. */
  | { type: "compare"; products: [string, string]; rows: { label: string; values: [string, string] }[] }
  /** A pass to show at a store: its title, its number (drawn with a scan code beside it), then a line per detail. */
  | { type: "pass"; title: string; code: string; lines: string[] }
  /** An outfit: its name, then its pieces (ids from the brand's products) side by side with their prices and the total. */
  | { type: "look"; title: string; products: string[] }
  /**
   * An order on its way: its number, the product (an id from the brand's products) with a note such as the size, then
   * each step with when it happened or is due. Steps before `at` are done, `at` is where the order is now; a line per
   * detail (the courier, the tracking number) follows.
   */
  | { type: "track"; title: string; product: string; note?: string; steps: [string, string][]; at: number; lines: string[] }
  /**
   * The pair on the page beside the frame of the store's video that shows it: the channel and the frame's time in the
   * video, the product (an id from the brand's products), then a row per point the two share and the verdict.
   */
  | { type: "match"; product: string; channel: string; at: string; rows: [string, string][]; verdict: string }
  /**
   * Looks to pick from, two by two: each a tile with one of its pairs drawn (an id from the brand's products), its name
   * and a line on it. The shopper taps one by its name, and it stays ringed. With `crop`, each tile shows only that
   * region of the drawing's frame (x, y, width, height), close up, for a piece too small to read whole on a tile: a
   * pendant's stone, say.
   */
  | { type: "styles"; options: { name: string; product: string; line: string }[]; crop?: [number, number, number, number] }
  /**
   * Products picked for the shopper, in a row that scrolls sideways, each with its name and price, and over the name a
   * grey line from `lines` (a shade, say), in the products' order; the maker's name without them. The title heads the
   * list when the picks arrive in a text.
   */
  | { type: "picks"; title: string; products: string[]; lines?: string[] }
  /**
   * The product a quiz ends on, as Storybook's chat sends it (`.nw-win__card.is-static`): after a moment's skeleton,
   * its photo with the save and expand buttons over it, a line on what's in it (`line`, "30 ml"), its name and price,
   * how it's bought (`plan`, "One-time purchase") and the button that adds it (`button`). The shopper taps it by its
   * name, or the button by its words.
   */
  | { type: "pick"; product: string; line: string; plan: string; button: string }
  /**
   * A plan for the shopper's day: its heading, then a row per moment at its time, each one of the brand's products (an
   * id) with how to take it, or a habit (`habit`, with its `icon`) with a line on why. Under them, the button that puts
   * the plan's products in the bag, with what they cost together; the shopper taps it by its words. A product already
   * in the bag (`bag`) says so, and the button leaves it out.
   */
  | {
      type: "routine";
      title: string;
      rows: { time: string; product?: string; habit?: string; icon?: "coffee" | "sun"; line: string; bag?: boolean }[];
      button: string;
      /**
       * What the plan's products cost as one of the store's sets (`inline.sets`), less than one by one: the button shows
       * it, with what they'd cost one by one struck beside it.
       */
      price?: number;
    }
  /**
   * A short guide to using what the customer bought, in order: its title, then a step per product (an id from the
   * brand's products) or per step of their own that the store doesn't sell (`habit`, such as their sunscreen, with its
   * `icon`), each numbered, with a line on how, written to follow the step's name and a colon ("let it set for 2
   * minutes"). In WhatsApp or Messages it comes as a picture of the steps in a row, numbered, over its words.
   */
  | { type: "guide"; title: string; steps: { product?: string; habit?: string; icon?: "coffee" | "sun"; line: string }[] }
  /**
   * A refill reminder: what the customer bought that is due again, under its title, a row per product (an id from the
   * brand's products) with a few words for the picture (`tag`, "7 weeks left") and a line on why it's due,
   * written to follow the product's name and a colon ("about 7 weeks left, at one pump each morning"). In WhatsApp or
   * Messages it comes as a picture of the products side by side, each over its tag, then its words.
   */
  | { type: "refill"; title: string; rows: { product: string; tag: string; line: string }[] }
  /**
   * Care for what the customer bought, a few days after it arrives: its title, then a row per piece (an id from the
   * brand's products) with a few words for the picture (`tag`, what it's made of: "Gold vermeil") and a line on how to
   * care for it, written to follow the piece's name and a colon ("a soft cloth after wearing"). In WhatsApp or Messages
   * it comes as a picture of the pieces side by side, each over its tag, then its words, as a refill reminder does.
   */
  | { type: "care"; title: string; rows: { product: string; tag: string; line: string }[] }
  /**
   * A piece the customer gave or bought before, as it is and with what the chat suggests adding for the date ahead (a
   * charm clipped on, say): its title, then a row per picture, an id from the brand's products each, with a few words
   * for it (`tag`: "Hers now") and a line written to follow the tag and a colon ("December's crystal, from last year").
   * In WhatsApp or Messages it comes as a picture of the two side by side, each over its tag, then its words, as a
   * refill reminder does. With `crop`, each picture shows only that region of the drawing's frame (x, y, width,
   * height), close up, so a small charm reads: a bangle's front, say.
   */
  | { type: "milestone"; title: string; rows: { product: string; tag: string; line: string }[]; crop?: [number, number, number, number] }
  /**
   * The customer's review before it's posted, as shoppers will see it: their photo (`photo`, the shade they wear swiped
   * on their skin, both colours) or, if they sent none, the product's drawing (`product`, an id), their stars out of
   * five, their words, the tags it's filed under (their shade and skin, or a ring's size and fit), and a line under it
   * (`note`: that they bought it, and what they got for reviewing, if anything). In WhatsApp or Messages it comes as a
   * picture of the photo or the drawing beside its stars and tags, then its words.
   */
  | {
      type: "review";
      title: string;
      stars: number;
      text: string;
      tags: string[];
      photo?: { skin: string; shade: string };
      product?: string;
      note: string;
    }
  /**
   * Where each part of a customer's empties goes under their city's rules: its title, then a row per part, each one of
   * the brand's products (an id) with the part (`part`, "jar"), where it goes (`to`: the city's recycling cart, back
   * to the brand, or the trash) in a few words on a tag (`tag`, "Purple cart"), and a line on why, written to follow
   * the tag ("Denver takes glass jars 2 inches or larger").
   */
  | { type: "sort"; title: string; rows: { product: string; part: string; to: "cart" | "back" | "trash"; tag: string; line: string }[] }
  /**
   * A lab's report on a batch, as the chat shows a document: what it is, the product and batch, who tested it and
   * when, then a row per test with its result, ticked, and the button that opens the whole report.
   */
  | { type: "report"; title: string; batch: string; lab: string; rows: [string, string][]; button: string }
  /**
   * A short video in the chat, playing: a figure raising a hand to its hair, face or mouth (`spot`) with the band on
   * its wrist, buzzing, the video's bar and its time (`at` of `length`), then its title and a line under it.
   */
  | { type: "clip"; title: string; line: string; spot: "hair" | "face" | "mouth"; at: string; length: string }
  /**
   * Times to book a visit: the card's title and a line under it, then a button per time, two by two, with who the visit
   * is with. The shopper taps a time by its words (`time`), and the one picked is ringed, with a tick.
   */
  | { type: "slots"; title: string; line: string; slots: { time: string; who: string }[] }
  /**
   * A product's label in the chat, as the bottle prints it, for the shopper to show a doctor or pharmacist: the FDA's
   * Supplement Facts panel, with the other ingredients under it.
   */
  | { type: "label"; facts: SupplementFacts }
  /**
   * A chart of the day: its title, then how alert most people feel from 7 AM to 11 PM, with the slump's hours (`slump`,
   * from and to on a 24-hour clock) shaded and named (`label`), and a dot at the shopper's time (`now`, the hour with
   * its fraction: 14.7 is 2:42 PM) named `here`.
   */
  | { type: "chart"; title: string; slump: [number, number]; label: string; now: number; here: string }
  /**
   * What the studies on each ingredient found: its title, a row per ingredient with what it was studied for and what
   * was found, a line under them, and the FDA's line (`warning`) at its foot.
   */
  | { type: "studies"; title: string; rows: { name: string; studied: string; found: string }[]; note: string; warning: string }
  /**
   * Reviews from customers who share the shopper's skin (their tone, undertone or type, in the title): a row per
   * review with its stars out of five, what the customer wrote and who they are (`who`: the shade they bought and
   * their skin), then a line on how many such reviews there are and each shade's average. Low stars are quoted too.
   */
  | { type: "reviews"; title: string; rows: { stars: number; text: string; who: string }[]; note: string }
  /**
   * Storybook's game in the chat (Interaction › Games and Rewards, `.mj`), named `name`: a runner on a road at night
   * hops the hurdles that come at it, `goal` of them to win, with `hearts` to lose; the count and the hearts across the
   * top, the Jump button and Pause under it, and a line on how it's going. Each step sets the run (`page.game`). Once
   * won, the card turns into the reward (`.mj-reward`): its title and line, the product (an id from the brand's
   * products) with its price struck and the price after the reward (`price`), a note on the reward, and the button that
   * adds it, which the shopper taps by its words.
   */
  | {
      type: "game";
      name: string;
      goal: number;
      hearts: number;
      reward: { title: string; line: string; product: string; price: number; note: string; button: string };
    }
  /**
   * Pieces on a body, to scale, for a viewer who can't tell from a video how big they are: the card's title, then a
   * picture per panel, side by side, each with its tag at its top left ("6-inch wrist") and a line under it
   * (`caption`) if it has one: bangles (ids from the brand's products) on a wrist `wrist` inches round, or a necklace
   * on the neck, its chain at `neck[0]` inches and let out to `neck[1]`.
   */
  | { type: "scale"; title: string; panels: { tag: string; products: string[]; wrist?: number; neck?: [number, number]; caption?: string }[] }
  /**
   * The note Crossword writes for the store's team before it hands the chat to a person (`demo.person`): its title, a
   * row per point the person would otherwise ask about (the shopper's skin, the shades they looked at, what worries
   * them), and a line on where it goes.
   */
  | { type: "handoff"; title: string; rows: [string, string][]; line: string }
  /**
   * A set the chat puts together for a group, a bridal party say: a row per piece (an id from the brand's products),
   * with how many (`qty`), who it's for and whether it's in the bag already (`bag`); then the store's offer on the set
   * and what it takes off (`off`, a fraction: 0.2 takes 20% off the pieces one by one), and the button that adds the
   * pieces not yet in the bag, with the set's price beside the pieces' price one by one, struck. The shopper taps the
   * button by its words.
   */
  | { type: "set"; title: string; rows: { product: string; qty?: number; who: string; bag?: boolean }[]; offer: string; off: number; button: string }
  /**
   * What covers a piece, as the store's warranty and care set it out: the card's title and a line under it (the
   * warranty's name and how long it lasts), then a row per kind of trouble, each marked by what the store does about it
   * (`is`: covered by the warranty, kept up free by its care, or not covered), with its name, a tag that says so and a
   * line on what it takes in; then the button that opens the store's terms in full, which buyers can read before they
   * buy.
   */
  | { type: "cover"; title: string; line: string; rows: { name: string; is: "covered" | "care" | "not"; tag: string; text: string }[]; button: string };

/**
 * A supplement's label, as the FDA's Supplement Facts panel sets it out: the serving and how many a container holds, a
 * row per nutrient with its amount and % Daily Value (`indent` sets a row under the one above it, once or twice; a
 * label with none skips them), then a row per ingredient with the part it comes from and its amount, its Daily Value
 * not set, and the other ingredients under the panel.
 */
export type SupplementFacts = {
  serving: string;
  servings: string;
  nutrients: { name: string; amount: string; dv?: string; indent?: 1 | 2 }[];
  ingredients: { name: string; part: string; amount: string }[];
  other: string;
};

/**
 * A cosmetic's ingredients as its pack prints them: each by its name on the pack (its INCI name), the most first and
 * the colors last (`inci`), then how much the pack holds (`size`) and how long it keeps once opened (`opened`, the
 * months beside the open jar).
 */
export type IngredientList = { inci: string[]; size: string; opened: string };

/**
 * What a piece of jewelry is made of, as its product page lists it: a row per part, by its name (the metal, its finish,
 * the stone, the chain), with what it is (`value`) and a line on it.
 */
export type MaterialList = { materials: { name: string; value: string; line: string }[] };

/** What a demo shows at a step: the product page and its parts. Each step's `page` is merged over the steps before it. */
export type PdpState = {
  /**
   * The screen in front of the shopper: the store's site (the default, its product page), the store's home page (a
   * demo with `home`), the store's checkout at its payment step (a demo with `checkout`), the store's page about its
   * shops (a demo with `stores`), a collection's page (a demo with `collection`), a story in the store's journal (a
   * demo with `article`), Messages, the store's texts in the app on a phone and on a Mac on a desktop, or, in a demo
   * with `landing`, the store's ad (an Instagram story, or a video in a short-video feed) and then the page Crossword
   * builds to match it, with its chat set into the page.
   */
  screen?: "site" | "home" | "checkout" | "stores" | "collection" | "article" | "messages" | "ad" | "landing";
  /** The product the page shows (an id from the brand's products), when the shopper moves to another one. */
  product?: string;
  /**
   * The size under the shopper's pointer; in the open list of how often a subscription ships, the gap; or, in the bag
   * drawer, the store's returns link (`returnsLink`).
   */
  hover?: string;
  /**
   * The picture the product page's gallery shows, counted along its thumbnails from 0 (the first, where it opens): 1
   * is the other side, 2 a close-up of the upper, 3 the last tile (the store's video, in a demo with `video`).
   */
  photo?: number;
  /** The size selected on the page. */
  size?: string;
  /**
   * Crossword's on-page component: hidden, a closed badge (for a component that is one), asking, or showing the answer.
   * An AI Summary with `inline.unfold` unfolds at done.
   */
  fit?: "hidden" | "badge" | "ask" | "done";
  /**
   * Crossword's chat: closed (just its launcher), or open over the page (a sidebar on desktop, a sheet on the phone).
   * On the page built from an ad, the chat is set into the page itself, and open means the shopper is talking in it.
   */
  panel?: "closed" | "open";
  /** The add-to-bag button: idle, highlighted once the size is set, or the demo's waitlist button (a sold-out size picked). */
  bag?: "idle" | "ready" | "waitlist";
  /** The count on the bag icon in the store's header: 1 unless a step changes it, and none at 0 (an empty bag). */
  items?: number;
  /** The bag, opened as a drawer over the page (from the right on desktop, the whole screen on a phone). */
  cart?: "closed" | "open";
  /** What the shopper has put in the bag besides the page's shoe (ids from the brand's products); a step gives the whole list. */
  added?: string[];
  /**
   * A set from the page's routine section (`inline.sets`), by name, once the chat picks it: ringed in the section, and
   * once all its products are in the bag, what it saves comes off the bag's subtotal, on a line of its own.
   */
  set?: string;
  /**
   * For a product sold by subscription (`demo.plans`), the way the shopper buys it, by name, once a step switches it
   * (in the bag, or from the chat): the plans' `pick` until then. The product page, the bag and the checkout follow it.
   */
  plan?: string;
  /**
   * For a subscription whose app asks how often it ships (`plans.every`), the gap, once a step sets it (from the chat,
   * say): the list's `pick` until then. The list on the product page, the bag and the checkout follow it.
   */
  every?: string;
  /** That list, open under the shopper's pointer, as they linger over how often it should ship. */
  everyOpen?: boolean;
  /**
   * On the checkout (one with `methods`), its shipping step, before payment: the address, and the ways the order can
   * ship. Off, it shows the payment step.
   */
  shipping?: boolean;
  /** On a checkout with `methods`, the way the order ships, by its label: the first until a step picks another. */
  ship?: string;
  /** On a checkout with `protection`, whether the shopper has added the store's package protection: its switch is on. */
  protect?: boolean;
  /**
   * On a demo with `payNote`, whether Crossword's line on paying in installments shows above the bag's Checkout button
   * (`shown`), and whether the shopper has unfolded it to each payment (`open`).
   */
  payNote?: "hidden" | "shown" | "open";
  /** On the checkout, the payment option picked, by its label ("" for none yet). */
  pay?: string;
  /**
   * On the checkout, the payment after the shopper taps Pay: none yet, waiting for the bank (or for the shopper to
   * confirm it with Apple Pay), or failed. Waiting and failed show the checkout's message over the payment step (a
   * sheet on the phone).
   */
  payment?: "none" | "waiting" | "failed";
  /** On the checkout, the order placed: its confirmation takes the payment step's place. */
  placed?: boolean;
  /**
   * On a collection's page, sorted by Crossword's answer: the page goes back to its top, with the note first in the
   * grid and its picks after it.
   */
  sorted?: boolean;
  /**
   * On a look's page (`collection.mood`), the filter the note set from the shopper's answer (`collection.filter`): its
   * pill shows as set, and the grid holds only the products that pass it.
   */
  filtered?: boolean;
  /** In a demo with `queue`, how many people are ahead of the shopper in the drop's line: 0 is their turn. */
  queue?: number;
  /** In a demo with `queue`, from the shopper's turn: the time left on the hold on their size, as the banner shows it ("4:58"). */
  held?: string;
  /** On the home page (a demo with `home`), the visitor's edit, once Crossword has their answers: it opens at the page's top. */
  edit?: boolean;
  /** In a demo with `notice`, the notice pinned under the chat's head, from the shopper's first question about their health. */
  notice?: boolean;
  /**
   * The part of the page Crossword's answer points to, which is ringed: in a demo with `label`, an ingredient's row or
   * a part of a piece of jewelry, by its name; on a page built from a search ad, a row of its comparison, by its name.
   */
  proof?: string;
  /**
   * The Review Line's words from this step on (a demo with `reviews`): Crossword reads the reviews again for them, as
   * it does when the page opens.
   */
  review?: string;
  /** In a demo with `twins`, whether Crossword has set the filter to the shopper's skin, showing `twins.matched`. */
  twins?: boolean;
  /** With `edition`, how many are left from this step on, as the banner counts them (until then, `edition.left`). */
  left?: number;
  /** Shades or sizes that have sold out since the page opened, beside the demo's own `sizes.soldOut`. */
  soldOut?: string[];
  /** In a demo with `edition`, whether the shopper has asked for restock alerts: the banner's switch is on. */
  alerts?: boolean;
  /** In a demo with `points`, whether the shopper has used their points on this order. */
  points?: boolean;
  /**
   * In a demo with `gift`, the shopper's note for the gift box, once the chat writes it there: the bag's gift switch is
   * on from this step, with the note under it ("" leaves it off).
   */
  gift?: string;
  /** In a demo with `builder`, the engraving from this step on, a line each (until then, `builder.engraving`). */
  engraving?: string[];
  /**
   * The game in the chat (a `game` card), as the step leaves it: the hurdles cleared and the hearts left, and what
   * happens in the step (`move`). "load" is the wash in the store's colours over the chat while the game loads; "run",
   * the game, with the first hurdle coming; "hop", the runner hopping `hops` hurdles (1 when left out), the last of
   * them the `cleared`th, and the next coming unless that was the last; "won", the card turned into the reward.
   */
  game?: { move: "load" | "run" | "hop" | "won"; cleared: number; hearts: number; hops?: number };
};

/**
 * One step of a demo: what the shopper does (taps a chip, writes), what the agent answers, and how the page changes.
 * `caption` narrates the step in the step-through view.
 */
export type DemoStep = {
  caption: string;
  /**
   * What the shopper taps: a chip (in the on-page component or the chat), or something on the page: a badge (the
   * component's own, by its title, or one beside the price), a size, the waitlist button, a link in a text (by its
   * title), a conversation starter or a proactive message's button over the chat's launcher, or the launcher itself
   * ("launcher").
   */
  tap?: string;
  /**
   * What the shopper says (a tapped chip sends this, or the chip's own text when it's left out). In Messages, where
   * the store's choices come numbered, it's the number they reply with.
   */
  shopper?: string;
  /** A photo the shopper sends in the chat, over their words. */
  photo?: ShopperPhoto;
  /** The agent's reply (`**bold**` allowed). In the on-page component while the chat is closed. */
  agent?: string;
  /** Quick replies under the agent's message; in Messages, its choices, as a numbered list in the message. */
  chips?: string[];
  /**
   * A question in Storybook's quiz: a line of its own under the agent's reply, numbered in order ("Q2."), its words
   * fading in one after another. The step's chips stand under it as its answers, full width and one under another,
   * each after its letter (A, B, C); a tap on one answers it, and the next question follows.
   */
  ask?: string;
  /**
   * In the chat, the chip that buys, or moves on to buying (Storybook's `is-match`, its "Pick My Bag"): drawn filled in
   * the brand's colour, with white words.
   */
  match?: string;
  /**
   * False leaves Storybook's rating buttons out under this step's answer in the sidebar chat: where its card fills the
   * demo's window, which is shorter than a real browser's, they would push the answer's first lines under the head.
   */
  rating?: boolean;
  /** In Messages, a link after the agent's message, with its preview (the pair's page, back at the store, say). */
  link?: TextLink;
  card?: DemoCard;
  page?: PdpState;
  /**
   * The store's person in the chat (`demo.person`) at this step. "joins": the chat connects the shopper to them (the
   * strip rolls its words where the agent would think), then the strip says they joined, and the chat's head takes
   * their face and name. "says": the step's words, card and chips are theirs, after their typing dots. "leaves": their
   * last words, then the strip says the chat went back to the AI, and the head goes back to the store.
   */
  person?: "joins" | "says" | "leaves";
  /** How long autoplay holds the step once it has played, in ms (a default from its text otherwise). */
  hold?: number;
  /**
   * In Messages, the day this step's texts are sent (a weekday, "Tuesday"): a stamp over them, which reads "Today"
   * while it is the latest day in the conversation.
   */
  day?: string;
  /**
   * The time of day at this step ("6:42 PM"), on its texts and the phone's clock; a step without one keeps the time
   * before it, and the steps before the first time already show it.
   */
  time?: string;
};

/**
 * A photo the shopper takes and sends in the store's chat or messages, with what it shows in words (`alt`), for screen
 * readers and the transcript: one of the brand's products (an id), close up on a stone counter, with what's wrong with
 * it (`damage`: "cracked", a pressed powder broken across its pan, a piece out and crumbs around it; "ring-open", a
 * bangle whose charm fell off, the jump ring that held it twisted open on the wire and the charm lying in front, whole;
 * or "lifted-claw", a vermeil pendant a year or more on, its gold worn through to the silver and the claw at its lower
 * right bent off the stone, the whole pendant on its chain or, `close`, that claw close up), in a photo made of just
 * that product and that damage (see Snapshot); or the shade they wear swiped on their skin (`wear`: both colours), as
 * the buyers' photos on a product page show it (see WearPhoto).
 */
export type ShopperPhoto = { alt: string } & (
  | { product: string; damage: "cracked" | "ring-open" }
  | { product: string; damage: "lifted-claw"; close?: boolean }
  | { wear: { skin: string; shade: string } }
);

/**
 * A link in a text, as Messages previews it: the page's title (which a step taps it by), its site (the store's own
 * unless given), and its picture: a product, a map (for directions), or else the store's mark. In WhatsApp it's a
 * button under the message, with `button` on it (the title otherwise), and the picture at the top of the message.
 */
export type TextLink = { title: string; site?: string; product?: string; map?: boolean; button?: string };

/** The app the store's messages arrive in: Messages (texts, by iMessage) or WhatsApp. */
export type AppId = "texts" | "whatsapp";

/**
 * What changes when a demo's messages arrive by WhatsApp in place of texts. The engine makes the rest of the change
 * itself: a numbered reply becomes a tap on that choice's button, and a tap on a link taps its button instead. Words
 * that name the app change here: each step's by its index in `steps`, and the demo's waitlist button, the on-page
 * component's last words and the checkout's lines.
 */
export type WhatsAppWords = {
  steps?: Record<number, Partial<Pick<DemoStep, "caption" | "tap" | "shopper" | "agent" | "chips">>>;
  waitlist?: string;
  done?: string;
  placed?: string[];
};

/**
 * Where the on-page component sits: under the product's name, above the sizes, under the add-to-bag button, below the
 * fold, in a section of its own that the page scrolls down to, in the bag drawer, under what's in the bag, on the
 * checkout's payment step, under one of the payment options (`inline.option`) or above them, in the message the
 * checkout shows when a payment fails (`page.payment: "failed"`), under the heading of the store's page about its
 * shops, in a collection's grid, between two rows of products (first in the grid once the page is sorted), in a story
 * in the store's journal, under one of its paragraphs (`article.after`), or beside a supplement's label (`label`),
 * under it on the phone.
 */
export type InlineSpot = "name" | "sizes" | "bag" | "below" | "cart" | "ship" | "pay" | "failed" | "stores" | "grid" | "story" | "label";

/** A payment option's icon: a card, a phone's wallet (Apple Pay), an account (PayPal), a split plan or a store. */
export type PayIcon = "card" | "wallet" | "account" | "later" | "store";

/** One of a store's shops, as its page about them shows it (see PdpDemo["stores"]). */
export type StoreInfo = {
  /** Where it is, as the store names it ("RiNo"), and its corner ("Larimer & 27th"). */
  name: string;
  street: string;
  /** What it has besides the shoes, in a few words: "Terrace café · Garden stage". */
  has: string;
  /** Today's hours: "11 AM to 9 PM". */
  hours: string;
  /**
   * How its front looks: its floors, its colour, and what marks it out (a roof terrace, a tree beside it, a balcony,
   * arched windows), drawn where it has no photo (config/scene-photos.ts).
   */
  look: { floors: 1 | 2 | 3; tone: string; extra?: "terrace" | "tree" | "balcony" | "arches" };
};

/** A journey that happens on a product page, with Crossword's on-page component and chat. */
/**
 * What the buyers' photos and reviews filter shows (`PdpDemo.twins`): four photos, each the shade a buyer wears
 * (`shade`, one of the page's swatches) swiped on their skin (`skin`), with a word in its top corner if it has one
 * (`tag`, "New" on a photo just posted), and the line under them ("38 photos...").
 */
export type TwinsView = { photos: { skin: string; shade: string; tag?: string }[]; line: string };

/**
 * Someone on the store's team, by name and role (as their messages are signed), with what their face shows (drawn,
 * where they have no photo), and the strip's two lines while the chat connects to them ("Connecting you to a makeup
 * artist", then "Usually replies in minutes").
 */
export type Person = { name: string; role: string; face: { skin: string; hair: string; top: string }; connecting: string; replies: string };

export type PdpDemo = {
  kind: "pdp";
  /** The product on the page at the start (an id from the brand's products). */
  product: string;
  /**
   * The sizes the product page offers, under their label ("Select size (US)"), and any sold out. With `swatches`, they
   * are shades (each option's colour): round swatches under the label and the shade picked ("Shade: Rose"), and
   * `guide` in place of the size guide's link ("Find your shade"). With `stock`, how many of each are left: beside the
   * shade picked, the label says so once ten or fewer are ("Only 9 left"), and when it has sold out. With `prices`,
   * each size costs its own amount (a brush's Full and Mini): the sizes show it beside their names, two to a row, and
   * the page's price, the bag and the checkout follow the size picked.
   */
  sizes?: {
    label: string;
    options: string[];
    soldOut?: string[];
    swatches?: Record<string, string>;
    guide?: string;
    stock?: Record<string, number>;
    prices?: Record<string, number>;
  };
  /**
   * How a product sold by subscription is bought, in place of the sizes: under the label, a row for each way, with its
   * name, a line on it and its price (less `save`, a fraction: 0.15 takes 15% off), the one `pick` names chosen. The
   * checkout sells the product the way `pick` names, at its price, under its `short` name ("Every 30 days") or its name.
   * With `cart`, the bag shows the ways too, under the product, as the store's subscription app draws them there, so
   * the shopper can switch in the bag; `cart` is the app's own line under them, its terms beside a shield.
   *
   * With `every`, the app also asks how often the way that saves ships, once it's picked: its `label` beside a list
   * that shows the gap `pick` names ("Every month") until a step sets another (`page.every`), and opens under the
   * shopper's pointer (`page.everyOpen`) with each of its `options`. The bag and the checkout then name the gap in
   * place of the way's `short` name.
   */
  plans?: {
    label: string;
    pick: string;
    options: { name: string; line: string; save?: number; short?: string }[];
    cart?: string;
    every?: { label: string; pick: string; options: string[] };
  };
  /** Tags beside the price, e.g. "Limited drop". */
  badges: string[];
  /**
   * How many of the product the shopper buys, when more than one (three pouches for three months, say): its line in the
   * bag and at checkout says "Qty 3", at its price times that.
   */
  qty?: number;
  /**
   * A line of the store's own on the product page, beside its icon, not Crossword's: under the product's name (where
   * the stock comes from, `at: "name"`) or under the add-to-bag button (a store near the shopper with the pair on its
   * shelf, `at: "bag"`). With `link`, the line ends in the store's link on it, underlined: its warranty's terms, say.
   */
  storeLine?: { text: string; icon: "shield" | "pin"; at: "name" | "bag"; link?: string };
  /**
   * The store's free-shipping line, in dollars. The bag shows how far its subtotal is from the line on the store's own
   * bar under its head, and the checkout charges `checkout.shipping` only on an order under it, points used included.
   */
  freeShipping?: number;
  /**
   * The signed-in shopper's points in the store's rewards program, and the dollars they take off an order. A step with
   * `page.points` uses them: a line of their own in the bag and the order summary, off the subtotal.
   */
  points?: { count: number; off: number };
  /**
   * The store's own gift option in the bag, not Crossword's: its label beside a switch, and its line on what it does,
   * while it's off (`off`) and once a step writes the shopper's note (`page.gift`) and turns it on (`on`).
   */
  gift?: { label: string; off: string; on: string };
  /**
   * The on-page component: its heading, and its closing line. It sits above the sizes; with `badge`, it is a badge (the
   * heading, with `icon`) that opens into the component when the shopper taps it, under the product's name unless `at`
   * puts it elsewhere ("bag": under the add-to-bag button). Below the fold (`at: "below"`), it is a styling section:
   * the heading, the agent's note with its chips, and `looks`, each laid flat with the page's shoe. In the bag drawer
   * (`at: "cart"`), it is the note with its chips, and `addons` (each with an Add button) or a `zip` code field; an
   * answer's card shows in it too.
   */
  inline: {
    title: string;
    /**
     * Storybook's AI Summary in place of the note (Dynamic components › AI Summary): a white plate under the price,
     * headed AI summary beside the Thinking Orb's mark, with the agent's words (no chips) and Show more at their end.
     * On the checkout's shipping step (`at: "ship"`), it sits over the ways to ship.
     */
    kind?: "summary";
    /**
     * What an AI Summary unfolds to once a step sets `page.fit` to done (the shopper taps Show more): under its words, a
     * second heading and its points, then Show less and Ask about this, which a step taps to open the chat. Under the
     * add-to-bag button (`at: "bag"`), the page scrolls down as it unfolds, to show it whole under the button.
     */
    unfold?: { title: string; points: string[] };
    done?: string;
    badge?: boolean;
    at?: InlineSpot;
    icon?: "shield" | "pin";
    /** The looks a styling section shows: each a name and its pieces (ids from the brand's products), the shoe added. */
    looks?: { name: string; products: string[] }[];
    /**
     * In place of looks, the sets a routine section shows, for a product that isn't a shoe: each a name, its products
     * (ids from the brand's products, the page's own among them), standing side by side, and what they cost as a set,
     * beside what they'd cost one by one, struck. A set named by `page.set` is ringed, and comes off in the bag. A
     * product can stand in a set twice (two of the same bangle, for two bridesmaids), as the page's own does when the
     * shopper buys two (`qty`). With no Ask Block beside them, the sets are the store's own section, with no note.
     */
    sets?: { name: string; products: string[]; price: number }[];
    /**
     * The store's offer its sets come under, where the sets are its examples of it (Keepside's bridal party price, 20%
     * off three pieces or more): the bag names it on the set's line in place of the set's name, with `note` under it.
     */
    offer?: { name: string; note?: string };
    /** The line under a section's heading below the fold, and its link at the right, in place of a styling section's. */
    line?: string;
    more?: string;
    /**
     * What the component in the bag offers to add (ids from the brand's products), each with its price and an Add
     * button. A step taps one by its product's name; the first is the one the agent suggests.
     */
    addons?: string[];
    /**
     * A ZIP code field in the component in the bag, with its button. A step's `shopper` words are what the shopper
     * types in it, and its `tap` is the button.
     */
    zip?: { placeholder: string; button: string };
    /** On the checkout (`at: "pay"`), the payment option the component opens under, by its label; above the options without one. */
    option?: string;
    /**
     * Beside a supplement's label (`at: "label"`), the facts over the component's note, side by side: each a short
     * value ("10:1") over a line on it ("Cordyceps extract").
     */
    facts?: { value: string; line: string }[];
  };
  /**
   * The store's checkout, at its payment step, for a demo that goes there (`page.screen: "checkout"`): the delivery
   * address, already filled in (or, with `pickup`, the store the order is collected from); the payment options in
   * order, each with a line under it and its icon (`off` when the order can't use it, `due` when it takes less than the
   * total today, as a split plan's first payment does, which the Pay button then shows); and the order number and lines
   * its confirmation shows once the shopper pays.
   *
   * With `methods`, the checkout can show its shipping step first (`page.shipping`): the address, then the ways the
   * order can ship, each with when it arrives and its price (0 for free), and `packing`, the store's own line on how it
   * packs orders, as a pill under them, and the store's `protection`, if it sells any. The way picked (`page.ship`) sets
   * the shipping in the order summary, and the payment step shows it under the address.
   *
   * `offer` is the store's own line on paying over time, as a pill above the payment options, as its pay-later
   * provider has stores show it ("Orders over $100 split into 3 monthly payments, no interest").
   *
   * A `discount` (a reward the shopper won in a game, say) comes off the demo's product before the sales tax: the bag
   * and the order summary show the product's price struck beside its price after the discount, with the discount's
   * `label` and amount on a line under its name ("Game reward · $3 off").
   */
  checkout?: {
    address: string;
    pickup?: boolean;
    /** What shipping costs this order, in dollars, free when left out. The sales tax here is on the goods alone. */
    shipping?: number;
    discount?: { label: string; amount: number };
    methods?: { label: string; note: string; price: number }[];
    packing?: string;
    /** The packing pill's icon: a thermometer (`heat`, the default, for packing in the heat) or a box (`box`). */
    packingIcon?: "heat" | "box";
    /**
     * The store's own package protection on the shipping step, under the ways to ship: its name, a line on what it
     * covers and its price, with a switch that's off until a step sets `page.protect`. On, its price is a line of its
     * own in the order summary, and the total takes it in; the sales tax stays on the goods alone. With a globe for
     * its `icon`, it is the store's other switch there, on an order abroad: the duties and taxes paid at checkout, so
     * the person it goes to has nothing to pay at the door.
     */
    protection?: { label: string; note: string; price: number; icon?: "shield" | "globe" };
    offer?: string;
    options: { label: string; note: string; icon: PayIcon; off?: boolean; due?: number }[];
    placed: { order: string; lines: string[] };
  };
  /**
   * The store's page about its shops, for a demo that goes there (`page.screen: "stores"`): its heading, the line under
   * it, then each shop with its front.
   */
  stores?: { title: string; intro: string; list: StoreInfo[] };
  /**
   * A collection's page, for a demo that starts there (`page.screen: "collection"`): its heading and how many styles it
   * holds, the filters the shopper has set and its sort order; the rows in view at the start, four products each, the
   * page scrolled part way down (Crossword's note opens after the first row, and the phone shows each row's first
   * two); then, once Crossword sorts the page (`page.sorted`), its picks after the note, the products that follow them
   * and the sort order's new name (on desktop, two picks or fewer start beside the chat while it's open). `tags` puts a
   * word on a product's picture ("Just dropped"); a pick's tag reads "Picked for you".
   *
   * With `mood`, the page is a look's own page instead (an edit Crossword builds for a style search, at `path`): a band
   * at its top with the look's name, a line on what it means and a line under that, and a card for each shape the look
   * comes in, drawn with one of its pairs; the band, its contour lines and the cards' panels take the look's `tone`. The
   * page opens at its top, with Crossword's note first in the grid and the products beside and below it (`rows`, in
   * order), sorted in the edit's own order. A `filter` the note sets (`page.filtered`) leaves only its products; on the
   * phone, the page then scrolls down past the band.
   */
  collection?: {
    title: string;
    count: number;
    filters: string[];
    sort: string;
    /** The grid's rows, four across on desktop; the phone shows the first two of each, unless `phone` sets its own. */
    rows: string[][];
    /** The phone's rows, two across, where they aren't the first two of each of `rows` (a short collection fills the screen). */
    phone?: string[][];
    picks: string[];
    rest: string[];
    sorted: string;
    tags?: Record<string, string>;
    /** The page's address after the store's domain, where it isn't collections/<title> ("edit/gorpcore"). */
    path?: string;
    /** What the count counts, where it isn't "styles" ("products"). */
    unit?: string;
    /** The filters offered besides those the shopper has set, where they aren't a fashion store's (price, style, brand, color). */
    more?: string[];
    /**
     * The words on Storybook's Ask AI Button beside the heading ("Find my match"), the store's door to the chat, which
     * stays in view as the page scrolls; a step taps it by them.
     */
    door?: string;
    mood?: { title: string; line: string; meta: string; tone: string; styles: { name: string; product: string; line: string }[] };
    filter?: { label: string; products: string[]; count: number };
  };
  /**
   * The video the visitor came from, for a demo that starts with a link under it: a banner across the top of the
   * product page names the channel and the pair (on the phone, under the store's header, where it stays as the page
   * scrolls), and the gallery's last tile is the video, with its length. A creator's video names the look it shows
   * (`look`, "5-minute face"), and the banner names the creator (`channel`) with it, then the product in its shade. A
   * creator's stack of jewelry (`stack`) has more pieces than the page's, so its banner says the pieces are as the
   * creator stacked them, and on desktop names the video (`look`, its title) instead of the product.
   */
  video?: { channel: string; length: string; look?: string; stack?: boolean };
  /**
   * The store's stars under the product's name (`rating` out of five, from `count` reviews), and under them
   * Storybook's Review Line: one line of what buyers say (`line`), which Crossword reads from the reviews as the page
   * opens. A step's `page.review` reads them again for a new line (reviews from buyers who share the shopper's skin).
   */
  reviews?: { rating: number; count: number; line: string };
  /**
   * Crossword's filter for the buyers' photos and reviews (the board's "Look-Twin Filter"), set into the product page
   * under the delivery line: a white plate led by the Thinking Orb's mark, its title, a pill for each of `filters` (by
   * name until set), four of the buyers' photos and a line on how many there are. Once a step sets `page.twins`, the
   * pills show `set` in their place and the photos and line are `matched`'s, from buyers who share the shopper's skin;
   * the page scrolls down to it then (on the phone, once the chat closes).
   */
  twins?: { title: string; filters: string[]; set: string[]; all: TwinsView; matched: TwinsView };
  /**
   * A limited edition on sale now, for a demo set on its page: a banner across the top (on the phone, under the store's
   * header) names it and counts how many of the `made` are left (`left`, then `page.left`), with a bar along its foot
   * that empties as they sell, and how soon orders ship (`ships`, desktop only); at its right, the switch for restock
   * alerts, with its words (`alerts`, a bell on the phone), on once the shopper has asked for them (`page.alerts`). A
   * run that won't be made again leaves `alerts` out, and the banner has no switch.
   */
  edition?: { name: string; made: number; left: number; ships: string; alerts?: string };
  /**
   * The store's own builder for a piece made to order, in place of the sizes (Keepside's personalize page), in three
   * numbered steps: the bases, each with its price, the one the page's piece is drawn as picked (by its `art`); the
   * charms on the piece (the product's `charms`), a tile each with its drawing, name and price (`prices`, a letter's
   * under "letter"), then an empty tile while there are fewer than `max`; and the engraving, where the picked base
   * carries it (`where`), a line each as the shopper typed it (`engraving`) until a step sets `page.engraving`, with
   * how many of its `limit` characters each line uses, and the store's line under them (`fine`). The bag names the
   * engraving under the piece, with `tag` ("Final sale") under it.
   */
  builder?: {
    bases: { name: string; price: number; art: ArtKind; where: string }[];
    prices: Record<string, number>;
    max: number;
    engraving: string[];
    limit: number;
    fine: string;
    tag: string;
  };
  /**
   * A limited drop's line, for a demo that starts in it: a banner across the top of the product page (on the phone,
   * under the store's header) shows how many people are ahead of the shopper (`page.queue`), about how long that takes
   * at `perMinute`, and `badge`, which says what keeps the line fair; until their turn the buy button waits. At their
   * turn the banner counts down the `hold` on their size, in minutes (`page.held`), the button offers `buy`, and the
   * checkout keeps the banner until the order is placed.
   */
  queue?: { badge: string; perMinute: number; hold: number; buy: string };
  /**
   * The store's home page, for a demo that starts there (`page.screen: "home"`): its hero, a large tile and smaller ones
   * beside it (under it on the phone), each with a kicker, a title, a line and one of the brand's products drawn, the
   * first with a button (`cta`); then a row of products under its heading. With `edit`, once Crossword has the
   * visitor's answers (`page.edit`), their edit opens at the top of the page, over the hero: its heading, a line, and
   * its products, each tagged (`tag`, "US 10 in stock").
   */
  home?: {
    hero: { kicker: string; title: string; line: string; product: string; cta?: string }[];
    row: { title: string; products: string[] };
    edit?: { title: string; line: string; products: string[]; tag: string };
    /**
     * The disc behind the hero's product: the brand's second accent, lightened (the default), or its soft colour, for
     * a product drawn in that accent (Keepside's gold-tone pieces on its gold).
     */
    disc?: "soft";
  };
  /**
   * The store's ad and the page Crossword builds to match it, for a demo that starts in the ad (`page.screen: "ad"`,
   * full screen on the phone and in a browser on desktop) and goes on to the page (`page.screen: "landing"`); a demo
   * that starts on the page (a search ad's, or one a link from elsewhere opens) uses only the ad's kicker, title and
   * line, as the page's own words. The ad is an Instagram story: the store's handle, a kicker, its title and line over
   * the demo's product, and its button. With `video`, it is a video in a short-video feed instead (TikTok's): its
   * title over the product, the store's handle, the video's `caption` and `sound` at its foot over the button, and its
   * `counts` (likes, comments, saves and shares) down its side, at the feed's `site`; with `reels`, the feed is
   * Instagram's Reels, whose `counts` are likes, comments, reposts and shares. The page, as Storybook's adaptive
   * pages draw it, takes the ad's `palette` in place of the brand's, at `path` (its address after the store's domain,
   * with the ad's campaign tag): its hero repeats the ad (the kicker in a pill, the title, the line, then any `pills`,
   * the first in the ad's accent, and any `shades`), over the product, or for a page built from a search ad,
   * `compare`; under them, Crossword's chat is set into the page, where the shopper talks to it.
   */
  landing?: {
    ad: {
      handle: string;
      kicker: string;
      title: string;
      line: string;
      cta: string;
      video?: { site: string; caption: string; sound: string; counts: [string, string, string, string]; reels?: boolean };
    };
    palette: Brand["palette"];
    path: string;
    /** Short facts under the hero's line, as pills; the first, the ad's promise, in its accent. */
    pills?: string[];
    /**
     * The product's shades, as pills after `pills`, each with a dot of its colour; each shade is a product of its own
     * (an id from the brand's products). The one the page shows (`page.product`, else the demo's) is ringed. When a
     * step switches the product, the picture over the chat and the ring follow it, as Storybook's image-fluent
     * switching does, and so do the bag and the checkout.
     */
    shades?: { name: string; product: string; color: string }[];
    /**
     * The product beside what the shopper takes now, in place of the product's picture: a head for each fact, then a
     * row each for the product and the others, drawn by its name and a line on the serving (`art` is the product's own
     * drawing, a cup of coffee or a can), with its value for each fact, and a line under them on where the figures
     * come from. The row Crossword's answer points to (`page.proof`, by its name) is ringed.
     */
    compare?: {
      heads: string[];
      rows: { name: string; sub: string; art: "product" | "cup" | "can"; values: string[] }[];
      note: string;
    };
  };
  /**
   * A story in the store's journal, for a demo that starts there (`page.screen: "article"`): its address after the
   * store's domain, its section, its title and the line under it, its byline and reading time, then its paragraphs.
   * Under paragraph `after` (counted from 1), Crossword's card (`inline.at: "story"`), or its Ask Block where the demo
   * has one (`askBlock`); once it shows (`page.fit` past hidden), the story has scrolled down to it. A story with no
   * card has scrolled on once a proactive message rises (`nudge.at`), since the reader has read to what sets it off.
   * After the byline, a picture. A story that follows products (`products`, ids from the brand's products) shows them
   * on a football ground's terraces, on a bathroom shelf (`picture: "shelf"`) or on the bench where they're made
   * (`picture: "bench"`), and the card shows them too. A story about a symptom (`science`) shows a clock with the
   * slump's hours shaded.
   */
  article?: {
    path: string;
    section: string;
    title: string;
    dek: string;
    byline: string;
    read: string;
    paragraphs: string[];
    after?: number;
    products?: string[];
    /**
     * Where the products stand in the story's picture: on a bathroom shelf, for a skincare guide, or on a maker's
     * bench, for a story on how they're made (terraces if left out).
     */
    picture?: "shelf" | "bench";
    /**
     * A story about a symptom. Its picture: a clock at 3:00 with the slump's hours (`slump`, from and to on a 24-hour
     * clock) shaded, and those hours beside it over `figure`.
     */
    science?: { figure: string; slump: [number, number] };
    /**
     * How far the story scrolls once the card shows (or the proactive message rises), where it differs from the shoe
     * story's (desktop 626, phone 628).
     */
    scroll?: { desktop: number; phone: number };
  };
  /**
   * A supplement's label, for a demo that starts with the shopper reading it (`inline.at: "label"`): the product page
   * opens scrolled down to the section that holds it, under its heading and the line under that. The label is drawn as
   * the FDA's Supplement Facts panel (see SupplementFacts), or, for makeup or skincare, as the ingredient list the pack
   * prints (see IngredientList), or, for jewelry, as the list of what the piece is made of (see MaterialList). Beside
   * it, `side`, short notes under their titles (on desktop only). Crossword's component sits beside the label (under it
   * on the phone); a row or an ingredient its answer points to (`page.proof`, by its name) is ringed.
   */
  label?: (SupplementFacts | IngredientList | MaterialList) & { title: string; line: string; side: { title: string; text: string }[] };
  /**
   * Crossword's decoder for a cosmetic's ingredient list (a `label` with `inci`), in the look of Storybook's Dynamic
   * components: its title beside the mark, a line, the ingredients in groups by where they come from (`groups`, each
   * with its name and a row per ingredient on what it does), then what the formula leaves out (`out`). It opens once
   * the shopper asks for it (`page.fit` past hidden): on desktop in place of the label's notes, on the phone under the
   * list. The Ask Block (`askBlock`) waits until then.
   */
  decoder?: { title: string; line: string; groups: { name: string; rows: { name: string; does: string }[] }[]; out: string };
  /**
   * Crossword's impact card (the board's "Impact Card") for a demo whose section below the fold is about the store's
   * badges (`inline.at: "below"`, under the section's heading, `inline.title`), in the look of Storybook's dynamic
   * components: its title beside the mark, a line on where the figures come from, a tile per badge (its name, the
   * figure behind it and a line on that figure), then, under a rule, what the brand hasn't done yet (`yet`). It opens
   * once the shopper taps a badge beside the price (`page.fit` past hidden), as the page scrolls down to it, with the
   * Ask Block (`askBlock`) beside it, under it on the phone. With `trail`, the figures are the stops a piece passes on
   * its way to the shopper, in order, a dot each, joined by a line: across the card on desktop, down it on the phone.
   */
  impact?: { title: string; line: string; figures: { name: string; value: string; line: string }[]; yet: string; trail?: boolean };
  /**
   * A proactive message over the chat's orb, until the shopper opens the chat: its words (the first line a greeting,
   * "Hey!", the card's head line, and the rest the message under it, cut at two lines) and its two buttons, the first
   * opening the chat and the second, the primary, acting at once. The shopper taps a button by its words. It stands
   * from the start, or rises at step `at` (by its index in `steps`), once the shopper has done what sets it off.
   */
  nudge?: { text: string; ctas: [string, string]; at?: number };
  /**
   * A notice Crossword pins under the chat's head while the shopper asks about their health (`page.notice`): its title,
   * beside a shield, a line on what the chat can share and who decides what's safe, and the FDA's statement in small
   * type, word for word. It unfolds across the chat the first time.
   */
  notice?: { title: string; text: string; fine: string };
  /**
   * A person on the store's team who joins the chat (Storybook's Help Desk), at the steps that name them (`person`).
   * Their face is a photo of a made-up person (config/scene-photos.ts), or where they have none, drawn from `face`:
   * their skin, their hair and the colour of their top.
   * While the chat connects to them, its strip rolls from `connecting` to `replies`.
   */
  person?: Person;
  /**
   * The conversation starters on the roller over the chat's orb, one at a time, for a journey that begins there (where
   * the on-page component asks first, there are none, so the page doesn't ask twice). They go once the shopper does
   * something. A step taps one by its words, and the roller turns to it first.
   */
  starters?: string[];
  /**
   * The page's questions in Crossword's Ask Block (Storybook's Dynamic components › Ask Block), under the Ask AI door,
   * with Ask something else after them. It stands on the page from the start: beside a supplement's label (`inline.at:
   * "label"`), under the label's notes (under the label on the phone), or on the stores page, under its heading. In a
   * story in the store's journal (`inline.at: "story"`), it shows under paragraph `after` once the reader has read that
   * far (`page.fit: "ask"`). In a styling section below the fold (`inline.at: "below"`), it takes the stylist's note's
   * place beside the looks (under them on the phone), and a look a question names is ringed once it's tapped. A step
   * taps a question by its words, says it (`shopper`) and opens the chat (`page.panel`).
   */
  askBlock?: string[];
  /** The chat's first line when the on-page component or the proactive message opens it (what it passes along). */
  context?: string;
  /** The chat composer's placeholder. */
  placeholder: string;
  /** The delivery line under the add-to-bag button. */
  note: string;
  /** The add-to-bag button's words while it offers a waitlist for a sold-out size (`bag: "waitlist"`). */
  waitlist?: string;
  /**
   * Crossword's button under the waitlist (Dynamic components › Button), as long as the add-to-bag button offers it:
   * its words ("Find the closest shade"), which a step taps to open the chat.
   */
  waitlistDoor?: string;
  /**
   * The store's own link to its returns policy at the foot of the bag drawer, under the Checkout button ("Returns and
   * exchanges"), which a step's `page.hover` names while the shopper's pointer rests on it.
   */
  returnsLink?: string;
  /**
   * Crossword's button in the bag drawer (Dynamic components › Button), directly under the Checkout button and over the
   * store's returns link: the store's policy in short ("Wrong shade? Free swap, even opened"). It rises into place once
   * a step sets `page.fit` past hidden, a step taps it by its words to open the chat, and it folds away if a later step
   * sets `page.fit` back to hidden (once the bag no longer holds what it was about).
   */
  checkoutDoor?: string;
  /**
   * The store's own tags on lines in the bag drawer and the checkout's order summary, by product id ("Final sale" on
   * an engraved piece), under the line's details, as the store's builder tags the piece it builds (`builder.tag`).
   */
  bagTags?: Record<string, string>;
  /**
   * The store's gifts with purchase in the bag (ids from the brand's products, added as any other through
   * `page.added`): each line says Free, with the gift's value struck under it, and adds nothing to the subtotal.
   */
  gifts?: string[];
  /**
   * Crossword's line on paying in installments, above the bag's Checkout button, in the look of Storybook's Review
   * Line, as Storybook has no piece for it: `line` gives what each payment comes to, and `link`, dashed under, unfolds
   * it to `rows` (each a day and its amount) with `foot`, the terms, under them. It rises once a step sets
   * `page.payNote`, and a step taps the link by its words.
   */
  payNote?: { line: string; link: string; rows: [string, string][]; foot: string };
  /** The app the store's messages arrive in (`page.screen: "messages"`): texts unless it says WhatsApp. */
  app?: AppId;
  /** The words that change when the messages arrive by WhatsApp; see forApp. */
  whatsapp?: WhatsAppWords;
  steps: DemoStep[];
  /** The step a still frame shows where the demo can't play (reduced motion); see posterStep for the default. */
  poster?: number;
  /**
   * The hero's short loop (the issue asks for 10 to 15 seconds): the steps it plays, in order, and its pace against
   * the step-through's timing (0.75 plays each beat in three quarters of the time). Without it the hero plays every
   * step at full length.
   */
  loop?: { steps: number[]; pace: number };
};

export type JourneyDemo = PdpDemo;

export type JourneyPage = {
  slug: string;
  /** The <title> (under 60 characters, without the site suffix) and meta description (under 160). */
  seo: { title: string; description: string };
  /** The headline, as a brand would search for it. */
  h1: string;
  /** A 40 to 60 word answer that stands on its own, for readers and answer engines. */
  answer: string;
  moment: {
    /** What sets the journey off, as it happens on the page. */
    trigger: string;
    /** The shopper's state of mind, in one line. */
    state: string;
    /** The demo step that shows the moment. */
    step: number;
  };
  demo: JourneyDemo;
  value: { shopper: string[]; brand: string[] };
  /** How it works, in four steps. */
  steps: { title: string; body: string }[];
  agents: {
    /** The cluster the specialist works in (an id from config/agents). */
    cluster: string;
    specialist: string;
    role: string;
    /** The agents it hands to or works beside. */
    partners: { name: string; role: string }[];
  };
  /** One shopper question, and the same answer in each of the vertical's three brands' voices. */
  voices: { ask: string; replies: { brand: BrandId; text: string }[] };
  /** What the merchant sets up, as in Crossword's journey editor. */
  setup: {
    /** Where the journey runs and what starts it (the editor's audience and its triggers). */
    entry: { where: string; when: string[] };
    welcome: string;
    starters: string[];
    proactive: { when: string; says: string }[];
    goal: string;
    handoff: string;
    /** Where it runs. */
    platforms: string[];
    /** What Crossword needs from the brand. */
    data: string[];
    /** What the brand controls. */
    controls: string[];
  };
  /** Slugs of three related journeys. */
  related: string[];
  faq: { q: string; a: string }[];
};
