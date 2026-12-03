import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry TOFU-03, a gift found by what it means (the board's "Intention, Birthstone & Material Search Inbound", its
 * "Symbol, Birthstone & Material Search Educator", run by its Symbol & Material Educator, AGENT-SYMBOL-01; its table
 * calls it "Gifting, Occasion & Symbolism Search Inbound"): on a Wednesday evening in Denver's Marston, a firefighter
 * cooking dinner asks their phone for March birthstone gifts and taps Keepside's page for March birthdays. Crossword
 * builds the page on that topic: a band on aquamarine, one of March's two birthstones, and what Keepside's pieces hold,
 * with the pieces that carry a meaning under it. A message over the chat button offers to help them pick. One tap
 * leaves the pieces that need no size; told the gift is for their mom's 60th, before her first cruise, the chat says
 * what sailors once said of aquamarine and puts the two March pieces first. They put the necklace in the bag. Shown on
 * Keepside; every brand, product, person and story is made up.
 *
 * Kept from the board: its trigger (a search, or an AI assistant's link, about a birthstone or a symbol), its page of
 * the month's pieces with what the stone means, its chip on the birthstone, its one-tap filter of the grid and its
 * hand-offs on metals and on warranty. The table's example, "March birthstone gift", replaces the card's September, and
 * the table's match of a meaning to pieces that need no size leads, as on the hub's card; the table's "voice query" is
 * the trigger. The card's questions on materials (water, tarnish, nickel) go to the setup and to the metals and stones
 * page (MOFU-03), as all of Keepside's pieces are the same steel. Its three September stones, "all fair-trade natural
 * stones", go: Keepside's are crystals in the stone's colour, so the page names aquamarine only for its lore, and the
 * pieces are named for the month, not called birthstones (FTC, 16 CFR 23.25(b)). Its zodiac browsing and the table's
 * Ganesha go, as Keepside makes neither. Crossword can't hear or see what was asked, only the page the link opened.
 * Sources, read 3 Dec 2026: GIA's pages on March, June and April birthstones.
 */
export const jewelryGiftByMeaning: JourneyPage = {
  slug: "jewelry-gift-by-meaning",
  seo: {
    title: "Turn a birthstone search into a gift that fits",
    description:
      "When a shopper searches for a birthstone or a gift that means something, Crossword opens a page on what it means, puts the pieces that need no size first, and helps them pick.",
  },
  h1: "Turn a birthstone search into a gift that means something and fits",
  answer:
    "When a shopper taps through from a search for a birthstone or a meaningful gift, Crossword builds your page on it: what the stone or symbol means, and the pieces that carry it. A message over the chat button offers help. One tap leaves only the pieces that need no size, and when the shopper says who the gift is for, the chat matches the meaning to them.",
  moment: {
    trigger:
      "On a Wednesday evening in Denver’s Marston, a firefighter cooking dinner asks their phone for March birthstone gifts and taps Keepside’s page for March birthdays.",
    state: "Wants a gift that means something to their mom, and has no idea of her size.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "keepside-birth-month-drop-march",
    badges: ["Adjustable chain"],
    inline: { title: "" },
    // A shopper from a search: Crossword's message stands over the chat's orb from the start, as on the look's page.
    nudge: { text: "Hi!\nShopping for a March birthday? I’ll help you pick a gift that fits.", ctas: ["Ask me anything", "Help me pick"] },
    collection: {
      title: "Birth months",
      count: 6,
      unit: "pieces",
      filters: [],
      sort: "March edit",
      // The edit, with the two pieces that come in sizes or hang on another first: once the chat leaves the pieces
      // that need no size, the products beside it change.
      rows: [
        [
          "keepside-message-cuff",
          "keepside-letter-charm",
          "keepside-birth-month-bangle-march",
          "keepside-birth-month-drop-march",
          "keepside-clover-bangle",
          "keepside-story-bangle",
        ],
      ],
      more: ["Price", "Finish", "Type"],
      picks: ["keepside-birth-month-drop-march", "keepside-birth-month-bangle-march"],
      rest: ["keepside-clover-bangle", "keepside-story-bangle"],
      sorted: "Picked for you",
      // What each piece means, on its tile.
      tags: {
        "keepside-birth-month-bangle-march": "March",
        "keepside-birth-month-drop-march": "March",
        "keepside-letter-charm": "Initials",
        "keepside-clover-bangle": "Luck",
        "keepside-story-bangle": "Your story",
        "keepside-message-cuff": "Your words",
      },
      path: "birth-months/march",
      // The page Crossword builds on the topic of the one the search opened: what aquamarine, one of March's two
      // birthstones (GIA's list adds bloodstone), means as GIA tells its lore, and what Keepside's pieces hold. A sea
      // blue for the band, after the stone.
      mood: {
        title: "March birthdays",
        line: "Aquamarine, a March birthstone, is named for seawater. Ours are crystals in its pale sea blue.",
        meta: "Every bangle slides to fit, and every chain adjusts.",
        tone: "#3f8ea5",
        styles: [
          { name: "March’s blue", product: "keepside-birth-month-drop-march", line: "A crystal on a chain that adjusts" },
          { name: "Luck", product: "keepside-clover-bangle", line: "A four-leaf clover in green enamel" },
          { name: "Initials", product: "keepside-letter-charm", line: "Her first letter, A to Z" },
        ],
      },
      // The pieces that need no size: the bangles that slide to fit and the chain that adjusts.
      filter: {
        label: "No size needed",
        products: ["keepside-birth-month-bangle-march", "keepside-birth-month-drop-march", "keepside-clover-bangle", "keepside-story-bangle"],
        count: 4,
      },
    },
    context: "March birthdays",
    placeholder: "Tell me who it’s for",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The still frame where the demo can't play: the chat on the meaning, the two March pieces first beside it.
    poster: 3,
    // The hero's loop: the chat opening, the tap that leaves the pieces that need no size, the meaning and the picks.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    steps: [
      {
        caption:
          "On a Wednesday evening in Denver’s Marston, a firefighter cooking dinner asks their phone for March birthstone gifts. They tap Keepside’s page for March birthdays, and Crossword’s message over the chat button offers to help them pick.",
        page: { screen: "collection" },
        time: "6:40 PM",
        hold: 3000,
      },
      {
        caption: "They tap Help me pick. The chat opens on what matters most to them.",
        tap: "Help me pick",
        agent: "Happy to! Every piece here means something: March’s blue, a symbol or an initial. What matters most?",
        chips: ["No size needed", "Under $40", "What does it mean?"],
        page: { panel: "open" },
      },
      {
        caption: "They tap No size needed. The page drops to four pieces, and the chat says how each one adjusts.",
        tap: "No size needed",
        agent: "These four need no size: the bangles slide to fit wrists 6 to 8 inches around, and the chain adjusts from 16 to 18 inches. Who’s it for?",
        chips: ["My mom", "A friend", "My partner"],
        page: { filtered: true },
      },
      {
        caption:
          "They type that it’s for their mom, who turns 60 in March and is taking her first cruise. The chat says what sailors once said of aquamarine, and the two March pieces move to the top.",
        shopper: "My mom. She turns 60 in March and is taking her first cruise.",
        agent: "Then aquamarine suits the trip: it’s named for seawater, and sailors once said it kept them safe at sea. These two carry a crystal in its blue.",
        chips: ["Add her initial", "Add the bangle · $36", "Add the drop · $42"],
        match: "Add the drop · $42",
        page: { sorted: true },
        hold: 3000,
      },
      {
        caption: "They tap Add the drop. The bag opens over the page with the Birth Month Drop, $42.",
        tap: "Add the drop · $42",
        page: { cart: "open", panel: "closed", items: 1 },
        time: "6:43 PM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "A page on what they searched for: what the stone or symbol means, and the pieces that carry it.",
      "Only the pieces that need no size, in one tap.",
      "A gift matched to who it’s for, with the reason it suits them.",
    ],
    brand: [
      "More search visits that end with a gift in the bag.",
      "Fewer exchanges for size, as adjustable pieces come first.",
      "Which months, symbols and occasions bring shoppers in, so you know what to stock.",
    ],
  },
  steps: [
    {
      title: "It reads where they came from",
      body: "When a shopper arrives from a search engine or an AI assistant, Crossword sees which one sent them and the page its link opened, such as your page for March birthdays. It can’t see what they typed or said.",
    },
    {
      title: "It explains the meaning",
      body: "A band at the top says what the month’s stone or the symbol stands for, as tradition tells it, and what your pieces hold: a crystal in the stone’s color, say.",
    },
    {
      title: "It puts pieces that need no size first",
      body: "A message over the chat button offers help. One tap leaves only the pieces that need no size: bangles that slide to fit and chains that adjust.",
    },
    {
      title: "It matches the meaning",
      body: "When the shopper says who the gift is for, the chat matches a meaning to them and sets those pieces first. Questions about metals and crystals go to the metals and stones specialist, and questions about the guarantee to the trust and warranty specialist.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Symbol and birthstone guide",
    role: "Says what a month’s stone or a symbol means, as tradition tells it, and matches it to the pieces that carry it, those that need no size first.",
    partners: [
      {
        name: "Metals and stones specialist",
        role: "Takes over for questions about what a piece is made of: the steel, the crystals, or an allergy to a metal.",
      },
      {
        name: "Trust and warranty specialist",
        role: "Takes over for questions about how a piece wears and what the plating guarantee covers.",
      },
    ],
  },
  voices: {
    ask: "What would mean something to her?",
    replies: [
      {
        brand: "keepside",
        text: "Tell me who she is and what’s coming up. A March birthday gets a crystal in aquamarine’s blue, a fresh start gets the four-leaf clover, and her initial suits anyone.",
      },
      {
        brand: "orewild",
        text: "Tell me her month or the moment. For June, our Moonstone Ring holds a natural moonstone, one of June’s three birthstones, set by hand in sterling silver.",
      },
      {
        brand: "arvell",
        text: "Start with the date. A diamond is April’s stone, a symbol of strength, and our Oval Solitaire holds a 0.75-carat diamond in 14k yellow gold, with its grading report.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each birth month, symbol and occasion, on desktop and phone",
      when: ["A shopper arrives from a search engine or an AI assistant", "The page its link opened is about a birth month, a symbol or an occasion"],
    },
    welcome: "Hi! Shopping for a March birthday? I’ll help you pick a gift that fits.",
    starters: ["No size needed", "Under $40", "What does it mean?"],
    proactive: [
      {
        when: "The shopper says who the gift is for, and the occasion",
        says: "Then aquamarine suits the trip: it’s named for seawater, and sailors once said it kept them safe at sea. These two carry a crystal in its blue.",
      },
      {
        when: "The shopper taps What does it mean?",
        says: "Aquamarine, one of March’s two birthstones, is named for seawater. Sailors once said it calmed the waves and kept them safe. Ours are crystals in its blue, not mined stones.",
      },
      {
        when: "The shopper taps Under $40",
        says: "Here’s everything under $40, with the pieces that need no size first.",
      },
      {
        when: "The shopper asks what a piece is made of",
        says: "Every piece is stainless steel, in gold tone or silver tone, and our birth month pieces hold crystals. Water won’t hurt the steel: rinse it and dry it after a swim.",
      },
    ],
    goal: "The shopper picks a gift that means something and will fit.",
    handoff:
      "Questions about metals, crystals and allergies go to the metals and stones specialist, and questions about wear and the plating guarantee to the trust and warranty specialist.",
    platforms: ["A page for each birth month, symbol and occasion, built from your catalog, on desktop and phone", "A message over your chat button, and your chat", "Your bag and checkout"],
    data: [
      "Where each visit comes from: the search engine or AI assistant, and the page its link opened",
      "Your catalog: what each piece is made of, and which ones adjust",
      "What each birth month, symbol and charm means, in your words",
      "Live stock",
    ],
    controls: [
      "Which months, symbols and occasions get a page",
      "What each one is said to mean, and where that comes from",
      "Which pieces need no size",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-gift-finder-quiz", "jewelry-metals-and-stones-explained", "apparel-shop-by-aesthetic"],
  faq: [
    {
      q: "Does it see what the shopper searched for?",
      a: "No. Search engines and AI assistants don’t pass the words on, typed or spoken. Crossword sees which one sent the shopper and the page its link opened, such as your page for March birthdays, and builds on that page’s topic.",
    },
    {
      q: "Where do the meanings come from?",
      a: "From your notes on each month, symbol and charm, which your team writes or approves, with their sources. The chat tells a meaning as tradition, such as what sailors once said of aquamarine, never as something a piece will do.",
    },
    {
      q: "How does it talk about crystals and lab-grown stones?",
      a: "As your catalog lists them. A crystal in a birthstone’s color is a crystal, and a lab-grown stone is named lab-grown. It never calls a crystal a birthstone, which the FTC’s jewelry guides count as deceptive.",
    },
    {
      q: "Which pieces count as needing no size?",
      a: "The ones your catalog marks as adjustable: bangles that slide to fit and chains that adjust. Rings and bracelets sold in sizes come after them, with how to check a size at home.",
    },
    {
      q: "Can shoppers filter by price too?",
      a: "Yes. A tap on a price, such as Under $40, filters the page to it, with the pieces that need no size first.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your catalog, writes what each month and symbol means with you, builds the first pages, tests the journey, then turns it on for a share of your search visits first. Your part is about 30 minutes a week.",
    },
  ],
};
