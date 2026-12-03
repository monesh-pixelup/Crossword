import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry TOFU-01, a first visit to the home page (the board's "Jewelry Discovery & Voice Goal Triage", run by its
 * Jewelry Discovery Concierge, AGENT-WELCOME-01): on a Tuesday evening, an electrician in Denver's Barnum types
 * shopkeepside.com, the shop a friend's charm bangle came from, with no campaign tag and no past visits. The hero asks
 * whether it's for them or for someone special, and after 12 seconds without a click, a message over the chat button
 * offers to help. They tap Ask me anything, skip the three starters and type the board's own example: their sister's
 * birthday is next week, they'd like something gold for her wrist, under $40, and she never takes anything off, even
 * to swim. Three pieces fit, so the guide asks one question before any picks: a charm bangle with a symbol, or a slim
 * cuff with words? They tap A charm bangle, and the guide answers with the two in stock under $40, each with why: the
 * Story Bangle (a star, a heart and a flower) and the Four-Leaf Clover Bangle. They open the Story Bangle, where Gold
 * tone is picked and the AI summary under the price, from the sizing specialist, says how it fits, how to care for it
 * after a swim, and that it comes in a gift box. Every brand, product and person is made up.
 *
 * Kept from the board: its trigger, its hero and its pill (the message's button, "Find a gift"), its welcome (made
 * Keepside's own), its three starters, its 12-second message, its one question in place of a page of results, its two
 * or three picks in stock with reasons, its lead with gift price tiers, charm bangles and stainless steel, and its
 * hand-offs: a bangle or ring to the sizing specialist (AGENT-SIZING-01), Find a gift to the gift matchmaker's quiz
 * (AGENT-QUIZ-01), and a charm or engraving to the charm and engraving builder (AGENT-CUSTOM-01, in the FAQ). Its voice
 * input and its first-visit offer are in the setup and the FAQ, not the demo, whose chat, like Storybook's, has no mic.
 * Changed: its everyday chain bracelet becomes Keepside's Message Cuff, as the pack sells no chain bracelet; its
 * "waterproof" becomes what the sister needs to know (she can swim in it, and a rinse after the pool keeps the gold
 * tone bright); and the guide says gold tone, not gold, as the pieces are stainless steel (the FTC's jewelry guides,
 * 16 CFR 23.3 and 23.5, warn against an unqualified "gold" or "silver" for a piece that isn't). Its named brands,
 * sister sets and rewards club go, as the site names no real brands, and so does its second brand's lead (intention,
 * recycled silver, vermeil, Balinese craft): the nearest, studio-made silver and vermeil, is Orewild's, in the voices
 * section. Mine alone: the electrician, the sister, the prices, the fit and the words.
 */
export const jewelryGiftOrSelfFinder: JourneyPage = {
  slug: "jewelry-gift-or-self-finder",
  seo: {
    title: "Help first-time visitors find a gift, or a piece for themselves",
    description:
      "When someone opens your home page for the first time, Crossword asks who they’re shopping for, takes the answer in their own words and shows the pieces in stock that fit, each with why.",
  },
  h1: "Help first-time visitors find a gift, or a piece for themselves",
  answer:
    "When a first-time visitor lands on your home page, a message over the chat button offers to help. They can tap a starter, or type or say who they’re shopping for and what they’d like to spend. If several pieces fit, Crossword asks one question to narrow them, then answers with the pieces in stock that fit, each with why.",
  moment: {
    trigger: "On a Tuesday evening, an electrician in Denver’s Barnum types shopkeepside.com, the shop a friend’s charm bangle came from. It’s their first visit.",
    state: "Their sister’s birthday is next week. They’d like something gold for her wrist, under $40, that she can swim in.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "keepside-story-bangle",
    sizes: {
      label: "Finish",
      options: ["Gold tone", "Silver tone"],
      swatches: { "Gold tone": "#d9ad3c", "Silver tone": "#c3c7cc" },
      guide: "Will it fit?",
    },
    badges: ["Best seller", "Expandable"],
    // On the product page at the end, Storybook's AI summary under the price, from their answers.
    inline: { title: "How it fits", kind: "summary" },
    home: {
      hero: [
        {
          kicker: "New to Keepside?",
          title: "For you, or for someone special",
          // A no-break space keeps "birth month" on one line.
          line: "Bangles, charms and birth month crystals.",
          product: "keepside-story-bangle",
          cta: "Find a gift",
        },
        { kicker: "Best seller", title: "Four-Leaf Clover Bangle", line: "One charm, for luck, $34", product: "keepside-clover-bangle" },
        { kicker: "New", title: "Message Cuff", line: "Engraved with your words, $36", product: "keepside-message-cuff" },
      ],
      row: {
        title: "Best sellers",
        products: ["keepside-story-bangle", "keepside-clover-bangle", "keepside-birth-month-drop-may", "keepside-letter-charm", "keepside-message-cuff"],
      },
      // Blush, as on the brand's board: its gold would hide the gold-tone bangle.
      disc: "soft",
    },
    nudge: { text: "Hi!\nNot sure where to start? Tell me who it’s for, and I’ll pull up picks.", ctas: ["Ask me anything", "Find a gift"] },
    placeholder: "Tell me who it’s for…",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: the request in their words, the one question, the two picks, then the bangle's page.
    loop: { steps: [2, 3, 4], pace: 0.75 },
    steps: [
      {
        caption:
          "On a Tuesday evening, an electrician in Denver’s Barnum types shopkeepside.com, the shop a friend’s charm bangle came from. It’s their first visit, so the home page asks if it’s for them or for someone special, and after 12 seconds without a click, a message over the chat button offers to help.",
        page: { screen: "home", items: 0 },
        time: "8:40 PM",
        hold: 3000,
      },
      {
        caption: "They tap Ask me anything. The chat opens with a welcome and three places to start.",
        tap: "Ask me anything",
        agent: "Welcome to Keepside! Whether it’s a gift that means something or a piece to wear every day, I can narrow it down fast. Shopping for yourself or someone special today?",
        chips: ["Find a gift", "Everyday pieces", "Birthstones and symbols"],
        page: { panel: "open" },
      },
      {
        caption:
          "They type what they’re after instead: something gold for their sister’s wrist, for her birthday next week, under $40, that she can swim in. Three pieces fit, so the guide asks one question to narrow them.",
        shopper: "It’s my sister’s birthday next week. Something gold for her wrist, under $40? She never takes anything off, even to swim.",
        agent: "Happy early birthday to her! One question first: does she like a charm bangle with a symbol on it, or a slim cuff with a few words engraved?",
        chips: ["A charm bangle", "A slim cuff"],
      },
      {
        caption:
          "They tap A charm bangle. The guide answers with the two in stock under $40, and why each one fits: both are gold-tone stainless steel she can swim in, and both slide to fit her wrist.",
        tap: "A charm bangle",
        agent:
          "Two in stock under $40: the **Story Bangle**, with a star, a heart and a flower, and the **Four-Leaf Clover Bangle**, for luck. Both are gold-tone stainless steel she can swim in, and both slide to fit.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "picks",
          title: "Gold tone, under $40 · In stock",
          products: ["keepside-story-bangle", "keepside-clover-bangle"],
          lines: ["Star, heart, flower", "Clover, for luck"],
        },
      },
      {
        caption:
          "They tap Story Bangle. Its page opens with Gold tone picked, and the AI summary under the price, from the sizing specialist, says how it fits, how to care for it after a swim, and that it comes in a gift box.",
        tap: "Story Bangle",
        agent:
          "It slides open to go over her hand, then back to fit wrists from 6 to 8 inches around, so there’s no size to guess. She can swim in it, and a rinse after the pool keeps the gold tone bright. It comes in our gift box, ready to give.",
        page: { screen: "site", panel: "closed", fit: "ask", size: "Gold tone" },
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "A place to start, whether it’s a gift or for themselves.",
      "Their own words, typed or spoken, and one question at most.",
      "Two or three pieces in stock, in their budget, each with why it fits.",
    ],
    brand: [
      "First-time visitors who find a gift, instead of leaving to think about it.",
      "Fewer returns for size: the sizing specialist takes over on every bangle and ring they open.",
      "Their words, saved, so you can see who new visitors shop for, and what they spend.",
    ],
  },
  steps: [
    {
      title: "It offers to help",
      body: "When a first-time visitor lands on your home page, and not from one of your ads, Crossword sets your hero for them. If they stay 12 seconds without a click, a message over the chat button offers to help.",
    },
    {
      title: "It asks who it’s for",
      body: "The welcome asks if they’re shopping for themselves or someone else. They can tap one of three starters, or type or say what they’re after. Crossword reads who it’s for, the occasion, the metal and the budget in it.",
    },
    {
      title: "It narrows, then shows picks",
      body: "If more than two or three pieces fit, it asks one question to narrow them, like a charm bangle or a slim cuff. Then it answers with the pieces in stock that fit, each with a line on why.",
    },
    {
      title: "It hands over",
      body: "When they open a bangle or a ring, the sizing specialist takes over on its page, with their answers. If they’d rather answer a few questions about who it’s for, the gift matchmaker asks them, starting from what they’ve said.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Gift and style guide",
    role: "Welcomes a first-time visitor, asks who they’re shopping for, and shows the pieces in stock that fit, each with why.",
    partners: [
      {
        name: "Sizing specialist",
        role: "Takes over when the visitor opens a bangle or a ring: says how it fits the wrist or finger it’s for.",
      },
      {
        name: "Gift matchmaker",
        role: "Takes over when the visitor taps Find a gift: asks a few quick questions on who it’s for and the occasion, starting from what they’ve said.",
      },
    ],
  },
  voices: {
    ask: "It’s my first time here. Can you help me find a gift?",
    replies: [
      {
        brand: "keepside",
        text: "Happily! Tell me who it’s for and one thing they love, like the stars or their birth month. I’ll find a charm that says it, in your budget, and every order comes in our gift box.",
      },
      {
        brand: "orewild",
        text: "Of course. Tell me a little about them, like the colors they wear or a stone they love. Each piece is made by hand in our studio, in sterling silver or gold vermeil, and no two natural stones look quite alike.",
      },
      {
        brand: "arvell",
        text: "Of course. Is it for a milestone, like an anniversary? Tell me your budget, and I’ll show you pieces in solid gold, each diamond with its grading report, and free resizing within 60 days.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your home page, for first-time visitors",
      when: ["Lands on the home page for the first time, and not from one of your ads", "Stays 12 seconds without a click, or taps the chat button"],
    },
    welcome: "Welcome to Keepside! Whether it’s a gift that means something or a piece to wear every day, I can narrow it down fast. Shopping for yourself or someone special today?",
    starters: ["Find a gift", "Everyday pieces", "Birthstones and symbols"],
    proactive: [
      {
        when: "The visitor stays 12 seconds without a click",
        says: "Not sure where to start? Tell me who it’s for, and I’ll pull up picks.",
      },
      {
        when: "The visitor taps Find a gift",
        says: "Who’s it for, and what’s the occasion? A few quick questions, and I’ll match a piece to them.",
      },
    ],
    goal: "The visitor reaches a piece that fits who it’s for and their budget, in three steps or fewer.",
    handoff:
      "When the visitor opens a bangle or a ring, the sizing specialist takes over on its page, with their answers. If they tap Find a gift, or one question isn’t enough to narrow it down, the gift matchmaker asks a few quick questions, starting from what they’ve said.",
    platforms: ["Your home page’s hero", "A message over the chat button, on desktop and phone", "Your site’s chat, typed or spoken", "An AI summary under each product’s price"],
    data: [
      "Your catalog, with each piece’s metal, finish, size range and charms",
      "Live stock, by finish",
      "What each charm, symbol and birthstone means, in your words",
      "Your gift box, engraving and final-sale rules",
    ],
    controls: [
      "The welcome, the three starters and the pieces each one leads to",
      "The message’s words, and how long it waits before it shows",
      "The price tiers it shops by for gifts, like under $25, $40 and $60",
      "Whether joining your rewards unlocks a first-visit offer, and which",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-gift-finder-quiz", "jewelry-gift-by-meaning", "beauty-goal-finder"],
  faq: [
    {
      q: "How does Crossword know it’s a first visit?",
      a: "The visit has no campaign tag in its address, and the browser has no record of an earlier visit. A visitor who comes from one of your ads gets the journey made for that ad instead.",
    },
    {
      q: "Can visitors say what they want, not type it?",
      a: "Yes, if you turn voice on: they say what they’re after, and Crossword reads it as it would typed words.",
    },
    {
      q: "Why does it ask a question before it shows picks?",
      a: "When more than two or three pieces fit, one question narrows them faster than a page of results. It asks only one, built from what the visitor has said, and skips it when the answer is already clear.",
    },
    {
      q: "Will it suggest a piece that’s sold out?",
      a: "No. It checks live stock by finish and shows only what can ship. If the best match has sold out, it offers the closest one in stock, and can message the visitor when it’s back.",
    },
    {
      q: "Can visitors add an initial or engrave a piece?",
      a: "Yes. On a piece that takes charms or engraving, the charm and engraving builder takes over: it shows the letters, symbols and words the piece can take, and says before they add it that engraved pieces are final sale.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes the welcome, the starters and the message with you, notes what each charm and birthstone means, links each piece to your live stock, tests the journey, then turns it on for a share of your first-time visitors. Your part is about 30 minutes a week.",
    },
  ],
};
