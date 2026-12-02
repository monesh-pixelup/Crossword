import type { JourneyPage } from "../../lib/types";

/**
 * Beauty TOFU-01, a first visit to the home page (the board's "Cold Homepage Arrival & Goal Triage", its "Beauty Catalog
 * Explorer & Voice Triage", run by its Beauty Concierge, AGENT-DISCOVER-01): on a Saturday morning, a high school
 * teacher in Denver's Speer types melloa.com, which a coworker recommended, with no campaign tag and no past visits. The
 * hero leads with makeup that looks like skin, and after 12 seconds without a click, a message over the chat button
 * offers to help. They tap Ask me anything, skip the three starters and type what they're after, as the board's
 * example asks: a blush that won't look like makeup, for fair skin that gets oily by lunch. The guide answers with two
 * picks in stock, each with why: Petal Flush in Rose, a sheer liquid blush, and Skin Veil, a translucent powder to help
 * it last. They open Petal Flush, where Rose is picked and the AI summary under the price, from the shade specialist,
 * says how to wear it, and that a wrong shade swaps free. Shown on Melloa; every brand, product and person is made up.
 *
 * The board's trigger, its hero, its pill (the message's button, "Find my routine"), its welcome (made Melloa's own),
 * its 12-second message, its reading of a typed request ("no-makeup blush for oily skin"), its two or three picks with
 * reasons, its "not-a-makeup-person" angle and its hand-offs are kept. Melloa sells makeup only, so its starters across
 * makeup, skincare, hair and minis become three goals, as its own note asks; the message promises picks, not three, and
 * the answer shows the two that fit. Its voice input, its quiz for a shopper still unsure (the match advisor's) and its
 * welcome perk for a short profile are in the setup, not the demo, whose chat, like Storybook's, has no mic. Its
 * Detangling Brush example, its "3,000+ banned-toxin purity" and its hair-tool hand-off go.
 */
export const beautyGoalFinder: JourneyPage = {
  slug: "beauty-goal-finder",
  seo: {
    title: "Help first-time visitors find makeup that suits them",
    description:
      "When someone opens your home page for the first time, Crossword takes their question in their own words and shows the products in stock that fit, each with why.",
  },
  h1: "Help first-time visitors find makeup that suits them",
  answer:
    "When a first-time visitor lands on your home page, a message over the chat button offers to help. They can tap a starter, or type or say what they’re after, like a blush that won’t look like makeup. Crossword answers with the products in stock that fit, each with why, and the shade specialist takes over on the one they open.",
  moment: {
    trigger: "On a Saturday morning, a high school teacher in Denver’s Speer types melloa.com, which a coworker recommended. It’s their first visit.",
    state: "Would like a little color, but never wears more than mascara, and their skin gets oily by lunch.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "melloa-petal-flush-rose",
    sizes: {
      label: "Shade",
      options: ["Rose", "Terracotta"],
      swatches: { Rose: "#d9706d", Terracotta: "#c55a3c" },
      guide: "Find your shade",
    },
    badges: ["Best seller", "Vegan"],
    // On the product page at the end, Storybook's AI summary under the price, from their answers.
    inline: { title: "How to wear it", kind: "summary" },
    home: {
      hero: [
        {
          kicker: "New to Melloa?",
          title: "Makeup that looks like skin",
          line: "Sheer tint, blush, lip oil and powder.",
          product: "melloa-cloud-tint",
          cta: "Find my routine",
        },
        { kicker: "Best seller", title: "Petal Flush", line: "Liquid blush in Rose and Terracotta, $24", product: "melloa-petal-flush-rose" },
        { kicker: "New", title: "Soft Glaze", line: "A tinted lip oil, $20", product: "melloa-soft-glaze" },
      ],
      row: {
        title: "Best sellers",
        products: ["melloa-petal-flush-rose", "melloa-cloud-tint", "melloa-skin-veil", "melloa-soft-glaze", "melloa-petal-flush-terracotta"],
      },
    },
    nudge: { text: "Hi!\nNot sure where to start? Tell me what you wear, and I’ll pull up picks that fit.", ctas: ["Ask me anything", "Find my routine"] },
    placeholder: "Tell me what you’re after…",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the question in their words, the two picks, then the blush's page with the summary.
    loop: { steps: [2, 3], pace: 0.8 },
    steps: [
      {
        caption:
          "On a Saturday morning, a high school teacher in Denver’s Speer types melloa.com, which a coworker recommended. It’s their first visit, so the home page leads with makeup that looks like skin, and after 12 seconds without a click, a message over the chat button offers to help.",
        page: { screen: "home", items: 0 },
        time: "10:20 AM",
        hold: 3000,
      },
      {
        caption: "They tap Ask me anything. The chat opens with a welcome and three places to start.",
        tap: "Ask me anything",
        agent: "Welcome to Melloa! Whether you’re after a shade match or a little color that looks like skin, I can narrow it down fast. What brings you in today?",
        chips: ["Find my shade", "A 5-minute face", "A look for tonight"],
        page: { panel: "open" },
      },
      {
        caption:
          "They type what they’re after instead: a blush that won’t look like makeup, for fair skin that gets oily by lunch. The guide answers with two picks in stock, and why each one fits.",
        shopper: "I only wear mascara. Is there a blush that won’t look like makeup? I’m fair, and I get oily by lunch.",
        agent:
          "Two picks, both in stock: **Petal Flush** in Rose, a sheer liquid blush that gives fair skin a soft flush, and **Skin Veil**, a translucent powder to help it last on oily skin.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: { type: "picks", title: "For fair skin that gets oily · In stock", products: ["melloa-petal-flush-rose", "melloa-skin-veil"], lines: ["Rose", "Translucent"] },
      },
      {
        caption: "They tap Petal Flush. Its page opens with Rose picked, and the AI summary under the price, from the shade specialist, says how to wear it, from their answers.",
        tap: "Petal Flush",
        agent:
          "For a soft flush on fair skin: one dot of **Rose** on each cheek, tapped in with a fingertip, then a light press of Skin Veil to help it last. If Rose looks too pink on you, swap it free within 30 days, even opened.",
        page: { screen: "site", panel: "closed", fit: "ask", size: "Rose" },
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "A place to start, even if they never wear makeup.",
      "Their own words, typed or spoken, in place of menus and filters.",
      "Two or three picks in stock, each with why it fits.",
    ],
    brand: [
      "First-time visitors who find what suits them, instead of leaving.",
      "Fewer wrong shades: the shade specialist takes over on every product they open.",
      "Their words, saved, so you can see what new visitors ask for, and which shades they pick.",
    ],
  },
  steps: [
    {
      title: "It offers to help",
      body: "When a first-time visitor lands on your home page, and not from one of your ads, Crossword sets your hero for them. If they stay 12 seconds without a click, a message over the chat button offers to help.",
    },
    {
      title: "It takes their words",
      body: "They can tap one of three starters, or type or say what they’re after, like ‘a blush that won’t look like makeup’. Crossword reads the skin type, tone and finish in it.",
    },
    {
      title: "It shows picks in stock, with why",
      body: "In place of a page of results, it answers with two or three products in stock that fit, in the shade that suits them, and a line on why each one does.",
    },
    {
      title: "It hands over",
      body: "When they open a product, the shade specialist takes over on its page, with their answers. If they’d like a closer match, the match advisor asks a few quick questions, starting from what they’ve said.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Beauty guide",
    role: "Welcomes a first-time visitor, reads what they want from their own words and shows the products in stock that fit, each with why.",
    partners: [
      {
        name: "Shade specialist",
        role: "Takes over when the visitor opens a product: picks the shade with them and says how to wear it.",
      },
      {
        name: "Match advisor",
        role: "Takes over when the visitor wants a closer match: asks a few quick questions on skin and undertone, starting from their first answer.",
      },
    ],
  },
  voices: {
    ask: "I’m new here. Where should I start?",
    replies: [
      {
        brand: "melloa",
        text: "Start with one thing you’d actually wear. If you skip makeup most days, that’s a sheer blush: one dot of Petal Flush, tapped in. Tell me your skin tone, and I’ll pick the shade.",
      },
      {
        brand: "doseline",
        text: "Start with the one thing you’d most like to change, like dark spots or redness. I’ll show you the active for it, at the strength on the label, and how to patch-test it first.",
      },
      {
        brand: "swayloom",
        text: "Tell me your hair type and what bugs you most, like frizz, knots or a sensitive scalp. I’ll show you a wash and a brush that suit it.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your home page, for first-time visitors",
      when: ["Lands on the home page for the first time, and not from one of your ads", "Stays 12 seconds without a click, or taps the chat button"],
    },
    welcome: "Welcome to Melloa! Whether you’re after a shade match or a little color that looks like skin, I can narrow it down fast. What brings you in today?",
    starters: ["Find my shade", "A 5-minute face", "A look for tonight"],
    proactive: [
      {
        when: "The visitor stays 12 seconds without a click",
        says: "Not sure where to start? Tell me what you wear, and I’ll pull up picks that fit.",
      },
      {
        when: "The visitor taps Find my shade",
        says: "Three quick questions on your skin, and I’ll match your Cloud Tint shade.",
      },
    ],
    goal: "The visitor reaches the right product, in the right shade, in under three taps.",
    handoff:
      "When the visitor opens a product, the shade specialist takes over on its page, with their answers. If they tap Find my shade, or need more than two answers to narrow it down, the match advisor asks a few quick questions, starting from what they’ve said.",
    platforms: ["Your home page’s hero", "A message over the chat button, on desktop and phone", "Your site’s chat, typed or spoken", "An AI summary under each product’s price"],
    data: ["Your catalog, with each product’s shades, finish and the skin it suits", "Live stock, by shade", "Your shade-swap and return rules"],
    controls: [
      "The welcome, the three starters and the products each one leads to",
      "The message’s words, and how long it waits before it shows",
      "Whether a short beauty profile unlocks a welcome offer, and which",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-find-my-match-quiz", "beauty-shade-and-undertone-match", "wellness-goal-finder"],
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
      q: "Will it suggest a shade that’s sold out?",
      a: "No. It checks live stock by shade and shows only what can ship. If the best match has run out, it offers the closest one in stock, and can message the visitor when it’s back.",
    },
    {
      q: "How does it choose a shade?",
      a: "From what the visitor tells it, like their skin tone or undertone, and the shade notes you give it for each product. For a closer match, the match advisor asks a few quick questions, and the shade specialist takes over on the product’s page.",
    },
    {
      q: "Who writes the welcome and the starters?",
      a: "You do, or Crossword’s team with you. You set the welcome, the three starters, the products each one leads to and the words it uses and avoids.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes the welcome, the starters and the message with you, links each shade to your live stock, tests the journey, then turns it on for a share of your first-time visitors. Your part is about 30 minutes a week.",
    },
  ],
};
