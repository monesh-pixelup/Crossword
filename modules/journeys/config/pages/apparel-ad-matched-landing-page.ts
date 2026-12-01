import type { JourneyPage } from "../../lib/types";

/**
 * Apparel TOFU-02, a landing page that matches the ad (the board's "Campaign-Specific Magic Landing Page", run by its
 * Campaign Continuity Specialist, AGENT-DROP-FASTTRACK): on a Thursday evening a shopper in Denver's LoDo taps Shop now
 * on Stillblock's Instagram story for the Halcyon Terrace 78. Crossword opens a page built from the ad, in its colors
 * and words, with live stock of the three Halcyon terrace models in it and a note that asks their size; a tap on a size
 * answers on stock, fit and where the pair comes from, and the next tap takes them to the checkout. Shown on
 * Stillblock; every brand, shoe, ad and order is made up.
 *
 * The board's welcome, its size chips with their stock, its "Are these original?" chip, its four messages (a size in
 * stock, few pairs left, a sold-out size, authenticity), its drawer on phones and its hand-off to checkout with the
 * size filled in are kept. The table row's terrace stock grid (Samba, Gazelle and Spezial) and the card's Air Jordan 1
 * Low become three made-up Halcyon models, with the Terrace 78 as the ad's exact pair; UK sizes become US sizes; the
 * pin-code chip becomes a ZIP code starter; the WhatsApp waitlist becomes a waitlist by text or WhatsApp; the Delhi and
 * Mumbai stores become Stillblock's Denver stores; the expandable trust pill becomes the note's answer to "Are these
 * original?"; and VegNonVeg's authorized-partner line becomes Stillblock's own sourcing. The board's shoe runs true to
 * size, but the Terrace 78 runs narrow, as on the fit advisor page (MOFU-02), so the note says so.
 */
export const apparelAdMatchedLandingPage: JourneyPage = {
  slug: "apparel-ad-matched-landing-page",
  seo: {
    title: "Landing pages that match your Instagram ads",
    description:
      "When a shopper taps your Instagram ad, Crossword opens a page in the ad’s colors and words, with the exact pair, live stock by size and fit help.",
  },
  h1: "Send ad clicks to a page that matches the ad",
  answer:
    "When a shopper taps one of your Meta or Instagram ads, Crossword reads its campaign tags and opens a page built to match it: the same colors, words and pair, live stock by size and a short piece on the style. A note asks their size, then answers on fit and authenticity.",
  moment: {
    trigger: "On a Thursday evening, a shopper in Denver’s LoDo taps Shop now on Stillblock’s Instagram story for the Halcyon Terrace 78.",
    state: "Taken with the pair in the ad, and expecting to land right on it.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "halcyon-terrace-78",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "8.5", "9", "9.5", "10", "11"],
      soldOut: ["11"],
    },
    badges: ["Limited drop", "Final sale"],
    inline: {
      title: "Fit and stock",
      at: "landing",
    },
    landing: {
      ad: {
        handle: "stillblock",
        kicker: "Halcyon at Stillblock",
        title: "Terrace season",
        line: "The Terrace 78 in Chalk\u00a0/\u00a0Gum: slim, low, on a gum sole.",
        cta: "Shop now",
      },
      // The ad's colors, from the pair: its forest-green suede, chalk leather and gum sole.
      palette: { ink: "#173b2e", accent: "#b97a43", accent2: "#d6b25e", paper: "#f6f0e4", soft: "#ebe2cf" },
      path: "terrace-season?utm_campaign=terrace_season",
      story: {
        kicker: "The story",
        title: "Born on the terraces",
        body: "Terrace style started in late-’70s Britain, when football fans came home from away games in Europe with slim, low sneakers. Gum soles and suede in team colors have stayed on the terraces and the streets ever since.",
      },
      stock: {
        title: "The terrace range",
        sizes: ["8", "9", "10", "11"],
        models: [
          { product: "halcyon-terrace-78", left: { "8": 2, "9": 9, "10": 4, "11": 0 } },
          { product: "halcyon-matchday", left: { "8": 6, "9": 1, "10": 5, "11": 3 } },
          { product: "halcyon-handball-79", left: { "8": 0, "9": 4, "10": 2, "11": 7 } },
        ],
      },
    },
    checkout: {
      address: "Home · LoDo, Denver 80202",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "SB-20596", lines: ["Paid $120.07 with Apple Pay", "Receipt sent to your email", "Ships in 2 to 4 business days"] },
    },
    context: "Terrace season · Terrace 78",
    placeholder: "Ask about sizes, stock or delivery",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the ad, the page built from it with the note, the size in stock, the checkout.
    loop: { steps: [0, 1, 2, 3], pace: 0.75 },
    // The still frame: the size in stock, with each model's stock in it.
    poster: 2,
    steps: [
      {
        caption: "On a Thursday evening, a shopper in Denver’s LoDo watches Stillblock’s Instagram story for the Halcyon Terrace 78.",
        page: { screen: "ad" },
        time: "7:41 PM",
        hold: 2200,
      },
      {
        caption: "They tap Shop now. Stillblock’s site opens on a page built from the ad: its colors, its words and the same pair, with live stock below. A note asks their size.",
        tap: "Shop now",
        agent: "Caught this pair on Instagram? Here’s the exact **Terrace 78** from the ad. Which US size are you after?",
        chips: ["US 8 · 2 left", "US 9 · In stock", "US 10 · 4 left", "US 11 · Sold out", "Are these original?"],
        page: { screen: "landing", fit: "ask" },
      },
      {
        caption: "They tap US 9. The note says it’s in stock and comes straight from Halcyon, and that the shoe runs narrow. Each model below shows its stock in US 9.",
        tap: "US 9 · In stock",
        agent:
          "**US 9** is in stock at our Denver warehouse, and every pair comes straight from Halcyon. It runs narrow through the midfoot, so if your feet are wide, take **US 9.5**. Either ships free in 2 to 4 business days.",
        chips: ["Secure my US 9", "Switch to US 9.5"],
        page: { size: "9" },
      },
      {
        caption: "They tap Secure my US 9. The checkout opens at payment, with the pair in their size.",
        tap: "Secure my US 9",
        page: { screen: "checkout", pay: "Apple Pay", fit: "hidden" },
        hold: 2400,
      },
      {
        caption: "They pay with Apple Pay. Two minutes after they tapped the ad, the order is placed.",
        tap: "Pay $120.07",
        page: { placed: true },
        time: "7:43 PM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "The page they expected: the pair, colors and words from the ad, with nothing to search for.",
      "Stock in their size before they get attached to a pair that’s gone.",
      "Fit, and where the pair comes from, answered in one note.",
    ],
    brand: [
      "More ad clicks that end in an order, not a bounce.",
      "Fewer shoppers lost between the ad and the product page.",
      "Sales you can trace to each campaign, since every visit carries its tags.",
    ],
  },
  steps: [
    {
      title: "It reads the ad",
      body: "Each link in your Meta ads carries campaign tags. When a shopper taps one, Crossword reads them and knows which ad they saw and which pairs it showed.",
    },
    {
      title: "It builds the page",
      body: "The page opens in the ad’s colors and words, on the same pair, with live stock of every model in the ad and a short piece on the style. Your team approves each page before it goes live.",
    },
    {
      title: "It asks the size",
      body: "A note beside the pair (a drawer on phones) asks the shopper’s size, with each size’s stock on its chip. One tap answers on stock, fit and where the pair comes from.",
    },
    {
      title: "It hands over",
      body: "When the shopper picks a size, the checkout agent takes over with the pair and size in the bag. A sold-out size gets a waitlist by text or WhatsApp instead.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Campaign specialist",
    role: "Builds the page each ad leads to, in the ad’s colors and words, and answers on size, stock and authenticity before the shopper has to ask.",
    partners: [
      {
        name: "Checkout agent",
        role: "Takes the order with the pair and size already in the bag.",
      },
      {
        name: "Comparison specialist",
        role: "Sets the pair beside another one when the shopper asks how they differ.",
      },
    ],
  },
  voices: {
    ask: "Is this the pair from the ad?",
    replies: [
      {
        brand: "stillblock",
        text: "Same pair! The Terrace 78 in Chalk / Gum, straight from Halcyon. US 9 is in stock. What size are you after?",
      },
      {
        brand: "sera-vale",
        text: "It is the very pair from our advertisement: the Terrace 78 in chalk and gum, sourced directly from Halcyon. May I check your size?",
      },
      {
        brand: "mileward",
        text: "Yes. Terrace 78, Chalk / Gum, direct from Halcyon. It runs narrow through the midfoot. Tell me your size and I’ll check stock.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each of your Meta ads, on desktop and phone",
      when: ["A shopper taps one of your Meta or Instagram ads, read from its campaign tags", "The ad shows pairs from your catalog"],
    },
    welcome: "Caught this pair on Instagram? Here’s the exact Terrace 78 from the ad. Which US size are you after?",
    starters: ["US 9 · In stock", "Are these original?", "Delivery to my ZIP code"],
    proactive: [
      {
        when: "The shopper taps a size that’s in stock",
        says: "US 9 is in stock at our Denver warehouse, and every pair comes straight from Halcyon. It runs narrow through the midfoot, so if your feet are wide, take US 9.5. Either ships free in 2 to 4 business days.",
      },
      {
        when: "Fewer than 3 pairs are left in the shopper’s size",
        says: "Heads up: just 2 pairs left in US 8 across our stores and warehouse. It’s a limited drop, so once they’re gone, they won’t be back.",
      },
      {
        when: "The shopper taps a sold-out size",
        says: "US 11 has sold out online, but pairs held at our Denver stores sometimes come back. Want a text if one frees up?",
      },
      {
        when: "The shopper asks if the pairs are genuine",
        says: "We’re an authorized Halcyon retailer. Every pair comes straight from Halcyon, sealed in its box, with the maker’s warranty.",
      },
    ],
    goal: "The shopper goes from the ad to checkout in their size, without hunting for the pair.",
    handoff:
      "Once the shopper picks a size, the checkout agent takes over with the pair and size in the bag. A question about how the pair compares with another goes to the comparison specialist.",
    platforms: ["A page for each ad, built from your catalog, on desktop and phone", "A note on that page, in a drawer on phones", "Texts or WhatsApp, for a waitlist on a sold-out size"],
    data: [
      "Your Meta ad campaigns: their tags, pictures and words",
      "Live stock by size, across your warehouse and stores",
      "Fit notes for each model",
      "Where your stock comes from, for questions about authenticity",
    ],
    controls: [
      "Which campaigns get a page, and what it shows",
      "The colors and words it takes from each ad",
      "When it warns that few pairs are left",
      "Whether a sold-out size offers a waitlist by text or WhatsApp",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-shop-by-aesthetic", "apparel-size-fit-advisor", "apparel-sold-out-size-waitlist"],
  faq: [
    {
      q: "How does it know which ad a shopper came from?",
      a: "From the campaign tags in the ad’s link, such as utm_campaign. Crossword matches them to your campaign in Meta and to the pairs the ad shows.",
    },
    {
      q: "Does it build a new page for every ad?",
      a: "One page per campaign or ad set, from your catalog, in that ad’s colors and words. Your team reviews each page before it goes live and can change any part of it.",
    },
    {
      q: "Is the stock on the page live?",
      a: "Yes. The size chips and the stock below read your inventory, across your warehouse and stores, each time the page opens, so what they show matches what you can ship.",
    },
    {
      q: "What happens when the shopper’s size has sold out?",
      a: "The note says so and offers a message, by text or WhatsApp, when a pair frees up, from a canceled order or a store hold. It can also point to a model from the same ad that has their size.",
    },
    {
      q: "What does it say about authenticity?",
      a: "Only what you give it: where your stock comes from, what comes in the box and the maker’s warranty. You approve the words first.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your Meta ad account and your catalog, builds the first pages and writes the note with you, tests the journey, then turns it on for a share of your ad traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
