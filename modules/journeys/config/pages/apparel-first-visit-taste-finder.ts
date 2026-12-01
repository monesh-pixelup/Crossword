import type { JourneyPage } from "../../lib/types";

/**
 * Apparel TOFU-01, a first visit to the home page (the board's "Cold Homepage Arrival & Culture Discovery", its "Broad
 * Catalog Explorer & Taste Profiler"): on a Wednesday afternoon, a visitor in Denver's Whittier opens Stillblock's home
 * page from a search, not an ad, and with no past visits. Crossword fills the hero with what's new this week (Friday's
 * drop, Sunday's run club, Stillblock's own Court 01), and a message over the chat button asks what they're after. They
 * tap it, then Build my style; the guide shows four looks, they pick Clean court and US 10, and it answers with the
 * four clean court pairs that ship today in US 10, which also open as their edit at the top of the home page. They open
 * the Baseline, whose page has US 10 set, and Storybook's AI summary under the price says how it fits, from their
 * answers (in place of the drawn note from the fit specialist). Shown on Stillblock; every brand and shoe is made up
 * (the Baseline, the Set Point and the Court Low ’07 in Sail / Gum for this page). The board's hero of new arrivals and
 * culture, its message and its words, its greeting (made Stillblock's own), its three starters, its four looks, its
 * size question, its row of pairs in the chat and its hand-off to the fit specialist are kept. Its real brands and
 * models (Jordan, New Balance, Samba, Salomon and the rest) become made-up ones; its 12-second prompt and its hand-off
 * to the store concierge are in the setup (the hand-off in How it works too), not the demo, which shows only the store
 * chip.
 */
export const apparelFirstVisitTasteFinder: JourneyPage = {
  slug: "apparel-first-visit-taste-finder",
  seo: {
    title: "Help first-time visitors find their style",
    description:
      "When someone opens your home page for the first time, Crossword shows what’s new, learns their style and size in a few taps, and lists the pairs in stock.",
  },
  h1: "Help first-time visitors find their style on your home page",
  answer:
    "When a first-time visitor lands on your home page, Crossword fills the top with what’s new and what’s on this week. A message over the chat button asks what they’re after. In a few taps, it learns the look they like and their size, then shows the pairs in stock that can ship today.",
  moment: {
    trigger: "On a Wednesday afternoon, a visitor in Denver’s Whittier opens Stillblock’s home page for the first time, from a search, not an ad.",
    state: "Curious, but with no idea yet what the store is about or where to start.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "loma-baseline",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
    },
    badges: ["New in"],
    // On the product page at the end, Storybook's AI summary under the price, from their answers.
    inline: { title: "Your size", kind: "summary" },
    home: {
      hero: [
        { kicker: "The drop · Friday 8 PM", title: "Aero 1 High OG", line: "Saffron / Midnight, one pair each", product: "rimside-aero-1-high", cta: "Set a reminder" },
        { kicker: "Run club · Sunday 6:30 AM", title: "A 5K, then coffee", line: "From our RiNo store", product: "velo-nine-9k" },
        { kicker: "Stillblock", title: "Court 01", line: "Cream leather, forest suede, $135", product: "stillblock-court-01" },
      ],
      row: { title: "New this week", products: ["halcyon-terrace-78-black", "northpaw-ridge-storm", "stillblock-heavyweight-hoodie", "stillblock-everyday-cap", "stillblock-studio-cargo"] },
      edit: {
        // No-break spaces keep "in US 10" together, so a narrow column breaks the line after the look's name.
        title: "Clean court, in\u00a0US\u00a010",
        line: "Four pairs in your size, all ready to ship today.",
        products: ["courtside-low-07", "loma-baseline", "halcyon-set-point", "courtside-low-07-sail"],
        tag: "US 10 in stock",
      },
    },
    nudge: { text: "Hey!\nLooking for the latest drops, or building your collection?", ctas: ["Ask me anything", "Show me the drop"] },
    placeholder: "Try ‘white sneakers in US 10’",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The still frame where the demo can't play: the pairs in the chat, and the edit at the top of the page behind it.
    poster: 4,
    // The hero's loop: the four looks, the size question, then the pairs in stock and the edit on the page.
    loop: { steps: [2, 3, 4], pace: 0.8 },
    steps: [
      {
        caption:
          "On a Wednesday afternoon, a visitor in Denver’s Whittier opens Stillblock’s home page for the first time, from a search. Crossword fills the top of the page with what’s new this week, and a message over the chat button asks what they’re after.",
        page: { screen: "home", items: 0 },
        time: "4:15 PM",
        hold: 2800,
      },
      {
        caption: "They tap Ask me anything. The chat opens with a welcome and three places to start.",
        tap: "Ask me anything",
        agent: "Welcome to Stillblock! Sneakers and streetwear from around the world, plus our own label. Where do you want to start?",
        chips: ["Latest drops", "Build my style", "Stillblock"],
        page: { panel: "open" },
      },
      {
        caption: "They tap Build my style. The guide shows four looks to choose from.",
        tap: "Build my style",
        agent: "Which look is most you? Tap one and I’ll build your edit.",
        card: {
          type: "styles",
          options: [
            { name: "Terrace", product: "halcyon-terrace-78", line: "Low and slim, on gum soles" },
            { name: "Trail", product: "northpaw-ridge-xt", line: "Grippy soles, tough uppers" },
            { name: "2000s runner", product: "velo-nine-9k", line: "Mesh on a thick, soft sole" },
            { name: "Clean court", product: "courtside-low-07", line: "White leather, flat soles" },
          ],
        },
      },
      {
        caption: "They pick Clean court. The guide asks their size, so it shows only pairs that can ship today.",
        tap: "Clean court",
        shopper: "Clean court",
        agent: "Good pick. What size do you wear? I’ll only show pairs in your size that ship today.",
        chips: ["US 8", "US 9", "US 10", "US 11", "US 12"],
      },
      {
        caption: "They tap US 10. The guide shows the four clean court pairs that ship today in US 10, and the home page opens with the same four at its top, as their edit.",
        tap: "US 10",
        agent: "Here’s your clean court edit in **US 10**: four pairs, all ready to ship today.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: { type: "picks", title: "Clean court · US 10 · Ships today", products: ["courtside-low-07", "loma-baseline", "halcyon-set-point", "courtside-low-07-sail"] },
        chips: ["See all 4", "Find a store near me"],
        page: { edit: true },
      },
      {
        caption: "They tap See all 4. The chat closes, and their edit sits at the top of the home page.",
        tap: "See all 4",
        page: { panel: "closed" },
        hold: 2400,
      },
      {
        caption: "They tap the Baseline. Its page opens with US 10 already set, and the AI summary under the price says how it fits, from their answers.",
        tap: "Baseline",
        agent: "A clean court pair in soft leather, set in **US 10** from your answer. It runs true to size, and the leather gives a little after a few wears.",
        page: { screen: "site", size: "10", fit: "ask", bag: "ready" },
        hold: 3200,
      },
    ],
  },
  value: {
    shopper: [
      "A home page that shows what’s new and what’s on, before they’ve searched for anything.",
      "Their look and size in two taps, with no long quiz.",
      "Only pairs in their size that can ship today.",
    ],
    brand: [
      "First-time visitors who find a style they like, instead of leaving.",
      "Your drops, events and own label in front of every new visitor.",
      "Their answers, saved, so you can see which looks new visitors pick, and in which sizes.",
    ],
  },
  steps: [
    {
      title: "It sets the home page",
      body: "When a first-time visitor lands on your home page, and not from one of your ads, Crossword fills your hero with what’s new this week: your next drop, your events and your own label.",
    },
    {
      title: "It asks what they’re after",
      body: "A message over the chat button asks if they want the latest drops or to build a collection. A tap opens the chat, with three places to start.",
    },
    {
      title: "It finds their style",
      body: "The visitor taps one of your looks, then their size. Crossword shows only the pairs in that look and size that can ship today, in the chat and at the top of the home page.",
    },
    {
      title: "It hands over",
      body: "When the visitor opens a pair, the fit specialist takes over on its page, with their size already set. When they ask for a store near them, the store concierge takes over.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Catalog guide",
    role: "Shows a first-time visitor what’s new, learns the look and size they want in a few taps, and builds them an edit of the pairs in stock.",
    partners: [
      {
        name: "Fit specialist",
        role: "Takes over when the visitor opens a pair: sets their size and says how the pair fits.",
      },
      {
        name: "Store concierge",
        role: "Takes over when the visitor asks for a store near them, with its address, hours and what’s on there.",
      },
    ],
  },
  voices: {
    ask: "I’m new here. Where should I start?",
    replies: [
      {
        brand: "stillblock",
        text: "Tap Build my style: pick a look you like, then your size, and I’ll show you the pairs that ship today. Or see what drops on Friday.",
      },
      {
        brand: "sera-vale",
        text: "Tell me the occasion, a wedding or the office, and the colors you like to wear. I will show you the silks and tailoring that suit it, and we can talk about fit after.",
      },
      {
        brand: "mileward",
        text: "Start with your longest run this month and the ground it was on. Add your shoe size, and I’ll show you the two pairs built for that, and how each feels at mile 10.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your home page, for first-time visitors",
      when: ["Lands on the home page for the first time, and not from one of your ads", "Taps the message over the chat button"],
    },
    welcome: "Welcome to Stillblock! Sneakers and streetwear from around the world, plus our own label. Where do you want to start?",
    starters: ["Latest drops", "Build my style", "Stillblock"],
    proactive: [
      {
        when: "The visitor stays 12 seconds without a scroll or a click",
        says: "Not sure where to begin? This week there’s a new drop, fresh pairs from Halcyon and Northpaw, and our own Court 01. Tap and I’ll show you around.",
      },
      {
        when: "The visitor picks a look",
        says: "Good pick. What size do you wear? I’ll only show pairs in your size that ship today.",
      },
    ],
    goal: "The visitor finds a look they like, and pairs in their size, in a few taps instead of leaving.",
    handoff:
      "When the visitor opens a pair, the fit specialist takes over on its page, with their size already set. When they ask for a store near them, the store concierge takes over.",
    platforms: ["Your home page’s hero, and a section for the visitor’s edit", "A message over the chat button, on desktop and phone", "Your site’s chat", "An AI summary under each product’s price"],
    data: ["Your catalog, with the look each pair belongs to", "Live stock by size, and what can ship today", "Your drops, events and new arrivals, for the hero"],
    controls: ["The looks it offers, and the pair that shows each", "What the hero shows first-time visitors", "The message’s words, and how long it waits before it shows", "Its tone, and the words it uses and avoids"],
  },
  related: ["apparel-shop-by-aesthetic", "apparel-narrow-the-collection", "apparel-size-fit-advisor"],
  faq: [
    {
      q: "How does Crossword know it’s a first visit?",
      a: "The visit has no campaign tag in its address, and the browser has no record of an earlier visit. A visitor who comes from one of your ads gets the journey made for that ad instead.",
    },
    {
      q: "Who picks the looks?",
      a: "You do. You name the looks you want to offer, like terrace or clean court, and the pair that shows each. Crossword tags your catalog with them, and your team can change any tag.",
    },
    {
      q: "What if their size has run out?",
      a: "Only pairs in their size that can ship today make the edit. If a look has none left, the guide says so, offers a look close to it, and can message them, by text or WhatsApp, when their size is back.",
    },
    {
      q: "Does the home page change for everyone?",
      a: "No. Only this visitor sees their edit at the top of the page. Everyone else sees your home page as you set it.",
    },
    {
      q: "Can visitors type instead of tapping?",
      a: "Yes. They can type what they want, like ‘white sneakers in US 10 under $80’, and the guide answers the same way.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team picks the looks and writes the hero, the message and the welcome with you, tests the journey, then turns it on for a share of your first-time visitors. Your part is about 30 minutes a week.",
    },
  ],
};
