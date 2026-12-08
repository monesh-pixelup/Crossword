import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-01, a find-my-match quiz on a page of products (the board's "Consultative Diagnostic & Shade/Hair Quiz",
 * its "Consultative Diagnostic Advisor", AGENT-QUIZ-01): on a Monday night, a librarian in Denver's University Hills
 * scrolls Melloa's shop past 15 of its 16 products without opening one. Beside the page's heading, Storybook's Ask AI
 * Button reads Find my match and stays in view as the page scrolls. They tap it, and the chat asks three questions, one
 * at a time, as Storybook's quiz does (Interaction › Quiz): what they're shopping for (a little color), how their skin
 * feels by midday (dry), and, picked from those answers, which flush they like (warm and bronzy). Their match is Petal
 * Flush in Terracotta and Soft Glaze in Amber pink, each with why, and behind the chat the page puts the two first.
 * One tap puts both in the bag: $44, which ships free. Shown on Melloa; every brand, product and person is made up.
 *
 * The board's three triggers (a tap on Find my match, 15 products scrolled past without a click, a question in the chat
 * about what suits them), its welcome (made Melloa's own), its four skin types, its follow-up picked from the answers
 * (warm bronze or cool pink), its two picks with why, its fingers-only wear and its matched cart are kept; its 40
 * products narrowed to two or three are the chat's match, with the page putting the two first and keeping the rest
 * below. Its sticky bar on the page ("Overwhelmed? Answer 3 quick questions...") becomes Storybook's Ask AI Button
 * beside the heading, and its message after 15 products, with the mic, is in the setup (the chat has no mic). Melloa
 * sells makeup only, so its first question's skincare and hair answers, its hair types and its mascara question go; its
 * 40 products become Melloa's 16 shades, each listed on its own; and its Rosewood Cream Blush and Blossom Lip Gloss,
 * "specifically tested for oily and combination skin", become Petal Flush and Soft Glaze for dry skin, with reasons
 * from what's in them. Its hand-off to a subscription agent when the shopper picks a format becomes one tap that fills
 * the bag; its points for a finished quiz are in the questions.
 */
export const beautyFindMyMatchQuiz: JourneyPage = {
  slug: "beauty-find-my-match-quiz",
  seo: {
    title: "A three-question makeup quiz for a page full of shades",
    description:
      "When a shopper can’t choose from a page full of shades, Crossword asks three quick questions, shows the two or three that suit them with why, and puts them in the bag in one tap.",
  },
  h1: "Narrow a wall of shades to the two or three that suit each shopper",
  answer:
    "When a shopper taps Find my match, or scrolls past 15 products without opening one, Crossword asks three quick questions in the chat, one tap each: what they’re shopping for, how their skin feels by midday, and one picked from those answers, such as the flush they like. It answers with the products in stock that suit them, each with why, puts them first on the page, and one tap puts them in the bag.",
  moment: {
    trigger: "On a Monday night, a librarian in Denver’s University Hills scrolls past 15 of the 16 products in Melloa’s shop without opening one.",
    state: "Wants a little color for work, has dry skin, and can’t tell which of the shades would suit them.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "melloa-petal-flush-terracotta",
    badges: [],
    inline: { title: "" },
    collection: {
      title: "Shop all",
      count: 16,
      unit: "products",
      path: "collections/all",
      filters: [],
      more: ["Category", "Shade", "Price"],
      sort: "Best sellers",
      door: "Find my match",
      // The last three rows of the shop, in its own order: the shopper has scrolled nearly to its foot.
      rows: [
        ["melloa-cloud-tint-2", "melloa-petal-flush-terracotta", "melloa-cloud-tint-4", "melloa-soft-glaze-peach"],
        ["melloa-cloud-tint-1", "melloa-soft-glaze-berry", "melloa-skin-veil-medium", "melloa-cloud-tint-5"],
        ["melloa-soft-glaze-honey", "melloa-skin-veil-deep", "melloa-cloud-tint-6", "melloa-soft-glaze-cocoa"],
      ],
      phone: [
        ["melloa-skin-veil-medium", "melloa-cloud-tint-5"],
        ["melloa-soft-glaze-honey", "melloa-skin-veil-deep"],
        ["melloa-cloud-tint-6", "melloa-soft-glaze-cocoa"],
      ],
      picks: ["melloa-petal-flush-terracotta", "melloa-soft-glaze"],
      rest: [
        "melloa-petal-flush-rose",
        "melloa-cloud-tint-3",
        "melloa-skin-veil",
        "melloa-cloud-tint-2",
        "melloa-cloud-tint-4",
        "melloa-soft-glaze-peach",
        "melloa-cloud-tint-1",
        "melloa-soft-glaze-berry",
        "melloa-skin-veil-medium",
        "melloa-cloud-tint-5",
        "melloa-soft-glaze-honey",
        "melloa-skin-veil-deep",
        "melloa-cloud-tint-6",
        "melloa-soft-glaze-cocoa",
      ],
      sorted: "Your match",
    },
    context: "Shop all · Find my match",
    // Storybook's quiz asks for an answer in the shopper's own words, too.
    placeholder: "Or tell us in your own words…",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the last question, answered, then the match.
    loop: { steps: [3, 4], pace: 1 },
    // The still frame: the match in the chat, with the page behind it putting the two first.
    poster: 4,
    steps: [
      {
        caption:
          "On a Monday night, a librarian in Denver’s University Hills scrolls Melloa’s shop past 15 of its 16 products without opening one. Beside the page’s heading, a Find my match button stays in view.",
        page: { screen: "collection", items: 0 },
        time: "9:14 PM",
        hold: 2400,
      },
      {
        caption: "They tap Find my match. The chat opens on the first of three quick questions, with its answers lettered under it.",
        tap: "Find my match",
        agent: "Browsing the whole lineup? Answer three quick questions, and I’ll narrow it down to your best two or three.",
        ask: "What are you shopping for?",
        chips: ["A sheer base", "A little color", "Both, for every day"],
        page: { panel: "open" },
      },
      {
        caption: "They tap A little color. The chat asks how their skin feels by midday.",
        tap: "A little color",
        agent: "Color it is.",
        ask: "How does your skin feel by midday?",
        chips: ["Oily", "Combination", "Dry", "Sensitive"],
      },
      {
        caption: "They tap Dry. The chat says what that rules out, then asks the last question, picked from their answers: which flush they like.",
        tap: "Dry",
        agent: "Then I’ll stick to liquids and oils, since powder can cling to dry patches. Last one.",
        ask: "Which flush do you like?",
        chips: ["Warm and bronzy", "Soft and pink", "Barely there"],
      },
      {
        caption:
          "They tap Warm and bronzy. The chat shows their match, Petal Flush in Terracotta and Soft Glaze in Amber pink, with why each suits them. Behind the chat, the page puts the two first.",
        tap: "Warm and bronzy",
        agent:
          "Your match: **Petal Flush in Terracotta**, a liquid blush that sinks in instead of sitting on dry patches, and **Soft Glaze in Amber pink**, a lip oil that keeps lips soft as it tints them. Both go on with your fingers.",
        card: { type: "look", title: "Your match · dry skin, warm flush", products: ["melloa-petal-flush-terracotta", "melloa-soft-glaze"] },
        chips: ["Add both · $44", "Why these two?"],
        match: "Add both · $44",
        page: { sorted: true },
        time: "9:15 PM",
        hold: 3600,
      },
      {
        caption: "They tap Add both. The chat steps aside, and the bag opens with the pair: $44, which ships free.",
        tap: "Add both · $44",
        page: { panel: "closed", cart: "open", items: 2, added: ["melloa-soft-glaze"] },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The two or three products that suit them, out of a page of shades, in three taps.",
      "Why each one suits them, in plain words, and what was left out.",
      "Their match in the bag in one tap, with nothing to search for.",
    ],
    brand: [
      "Shoppers who stall on a page of shades, turned into a first order.",
      "Fewer wrong-shade swaps, since each pick follows from the shopper’s own answers.",
      "Their answers, saved, so you can see what shoppers look for and which questions lose them.",
    ],
  },
  steps: [
    {
      title: "It waits by the heading",
      body: "A Find my match button sits beside your collection’s heading and stays in view as the shopper scrolls. When a shopper scrolls past 15 products without opening one, Crossword’s message over the chat button offers the same quiz.",
    },
    {
      title: "It asks three questions",
      body: "What they’re shopping for, how their skin feels by midday, then one question picked from those answers, such as the flush they like. Each is numbered, with its answers lettered under it: one tap answers it, or they can type.",
    },
    {
      title: "It explains the match",
      body: "Two or three products in stock that suit the shopper, each with why, and what it left out and why. Behind the chat, the page puts them first.",
    },
    {
      title: "It fills the bag",
      body: "One tap puts the match in the bag. If you choose, the answers are saved to the shopper’s profile, for a cart reminder or one of your makeup artists later.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Match advisor",
    role: "Asks shoppers three quick questions on what they want, their skin and the color they like, and answers with the products that suit them, each with why.",
    partners: [
      {
        name: "Shade specialist",
        role: "Takes what the quiz can’t settle, such as a shopper between two shades, or a photo of their skin in daylight.",
      },
      {
        name: "Checkout agent",
        role: "Takes the bag with the match to payment.",
      },
    ],
  },
  voices: {
    ask: "There are so many. Which would suit me?",
    replies: [
      {
        brand: "melloa",
        text: "Three quick questions, and I’ll narrow it down: what you’re after, how your skin feels by midday, and the flush you like.",
      },
      {
        brand: "doseline",
        text: "Tell me your skin type and what you’d like to change. I’ll suggest one active to start with, at a strength your skin can take.",
      },
      {
        brand: "swayloom",
        text: "Tell me your hair type, and whether you detangle wet in the shower or dry between washes. I’ll pick the brush that fits.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your collection pages, on desktop and phone",
      when: [
        "Taps Find my match beside the page’s heading",
        "Scrolls past 15 products without opening one",
        "Asks the chat what would suit their skin",
      ],
    },
    welcome: "Browsing the whole lineup? Answer three quick questions, and I’ll narrow it down to your best two or three.",
    starters: ["A sheer base", "A little color", "Both, for every day"],
    proactive: [
      {
        when: "The shopper scrolls past 15 products without opening one",
        says: "Scrolling through everything? Three quick questions, and I’ll narrow this page down to your best two or three.",
      },
      {
        when: "The shopper says their skin is dry",
        says: "Then I’ll stick to liquids and oils, since powder can cling to dry patches.",
      },
      {
        when: "The shopper wants a sheer base",
        says: "Which is closest to your skin? Fair and pink, light and golden, medium and olive, or deep and warm.",
      },
      {
        when: "The shopper asks why these two",
        says: "You said your skin’s dry by midday and you like a warm flush. Petal Flush is mostly water and glycerin, so it sinks in, and Terracotta is our warm, bronzy shade. Soft Glaze tints your lips while its oil keeps them soft.",
      },
    ],
    goal: "The shopper puts the products that suit them in the bag.",
    handoff:
      "What the quiz can’t settle, or a photo of the shopper’s skin, goes to the shade specialist. The checkout agent takes the bag to payment. If you choose, the answers are saved to the shopper’s profile, so a cart reminder or one of your makeup artists can start from them.",
    platforms: ["Your collection pages, with Find my match beside the heading, on desktop and phone", "Your chat", "Your site’s bag"],
    data: [
      "Your catalog, with each product’s finish, texture and shades",
      "Which products suit which skin types, as your team sets them",
      "Live stock for each shade",
    ],
    controls: [
      "The questions, their answers, and which question follows which",
      "How far a shopper scrolls before the message rises",
      "How many products it picks, and which it never pairs",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-goal-finder", "wellness-routine-builder", "apparel-narrow-the-collection"],
  faq: [
    {
      q: "What starts the quiz?",
      a: "A tap on Find my match, which sits beside your collection’s heading and stays in view as the page scrolls. If a shopper scrolls past 15 products without opening one, Crossword’s message over the chat button offers the quiz too (you choose the number), and a shopper who asks the chat what would suit their skin starts it as well.",
    },
    {
      q: "Is every shopper asked the same questions?",
      a: "The first two, yes. The third follows from the answers: a shopper after color is asked which flush they like, and one after a base is asked which shade is closest to their skin.",
    },
    {
      q: "Where do the picks come from?",
      a: "From your catalog and live stock. Your team says which products suit which skin types and finishes, and Crossword picks only shades that are in stock.",
    },
    {
      q: "Does it hide the rest of the page?",
      a: "No. It puts the match first and keeps every other product below it, in your order.",
    },
    {
      q: "Can a finished quiz earn loyalty points?",
      a: "Yes, if you run a rewards program. Crossword can credit points when a shopper finishes the quiz, and save their answers to their profile.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes the questions and answers with you, maps them to your products, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
