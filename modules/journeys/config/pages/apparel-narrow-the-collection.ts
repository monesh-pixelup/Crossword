import type { JourneyPage } from "../../lib/types";

/**
 * Apparel MOFU-01, narrowing a long collection (the board's "Catalog Navigator & Intent Filter", AGENT-PLP-01): a
 * shopper in Denver's Platt Park scrolls Stillblock's sneakers in US 10 past 18 pairs without opening one. A message
 * over the chat button offers to narrow the page, as Storybook's Collection Quiz message does, in place of the drawn
 * note in the grid; the chat asks what the pair is for, then how it should feel, and sorts the page with three light
 * runners under $100 first. They open the first, and its page opens in US 10. Shown on Stillblock, a made-up store; the
 * three runners are made up for this page. The board's trigger (18 products scrolled past, none opened), its welcome
 * (made Stillblock's own), its four chips, its two questions and its sorted page with three picks first are kept, as is
 * the hand-off to the fit specialist with the shopper's size. Its real shoes (the "New Balance 327" and "Nike Dunk Low"
 * in the second question) become the kinds of shoe they stand for, its "sizes US 8 to US 11" becomes the shopper's own
 * size filter, and its badge in the filter bar and its photo upload are left out.
 */
export const apparelNarrowTheCollection: JourneyPage = {
  slug: "apparel-narrow-the-collection",
  seo: {
    title: "Narrow a long collection page in two questions",
    description:
      "When a shopper scrolls past 18 products without opening one, Crossword asks two questions and puts the three best pairs in their size at the top.",
  },
  h1: "Help shoppers choose from a long collection",
  answer:
    "When a shopper scrolls past 18 products without opening one, Crossword’s message over the chat button offers to narrow the page. The chat asks what the shoes are for and how they should feel, one tap each. Then it puts the three best matches in the shopper’s size and budget at the top of the page, and keeps the rest below.",
  moment: {
    trigger: "On a Sunday afternoon, a shopper in Denver’s Platt Park scrolls Stillblock’s sneakers in US 10 past 18 pairs without opening one.",
    state: "Likes a lot of what they see, and can’t tell the styles apart.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-day-runner",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
    },
    badges: ["New in"],
    inline: { title: "" },
    // After the 18th pair, Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nTwo quick questions, and I’ll narrow this page down.", ctas: ["Ask me anything", "Narrow it down"], at: 1 },
    collection: {
      title: "Sneakers",
      count: 64,
      filters: ["US 10"],
      sort: "Newest",
      rows: [
        ["rimside-aero-1-high-clay", "halcyon-terrace-78-black", "northpaw-ridge-xt", "velo-nine-9k"],
        ["stillblock-court-01", "velo-nine-9k-nightfall", "halcyon-trainer-82", "rimside-aero-1-low"],
        ["rimside-aero-1-high", "loma-breeze-5", "halcyon-terrace-78", "velo-nine-day-runner"],
      ],
      picks: ["velo-nine-day-runner", "halcyon-trainer-82", "loma-breeze-5"],
      rest: ["stillblock-court-01", "courtside-low-07", "halcyon-terrace-78", "rimside-aero-1-low", "northpaw-ridge-xt"],
      sorted: "Picked for you",
      tags: { "rimside-aero-1-high-clay": "Just dropped", "velo-nine-9k-nightfall": "Collab", "halcyon-terrace-78": "Bestseller" },
    },
    context: "Sneakers · US 10",
    placeholder: "Ask about a style, fit or delivery",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The still frame where the demo can't play: the sorted page, the three picks first.
    poster: 5,
    // The hero's loop: the first answer, the second question answered, the sorted page, then the pick opened.
    loop: { steps: [3, 4, 5, 6], pace: 0.95 },
    steps: [
      {
        caption: "On a Sunday afternoon, a shopper in Denver’s Platt Park scrolls Stillblock’s sneakers in US 10. They pass 18 pairs without opening one.",
        page: { screen: "collection" },
        time: "4:12 PM",
        hold: 1800,
      },
      {
        caption: "After the 18th pair, Crossword’s message rises over the chat button, offering to narrow the page down in two questions.",
        hold: 3000,
      },
      {
        caption: "They tap Narrow it down. The chat opens and asks what the pair is for.",
        tap: "Narrow it down",
        agent: "Lots to choose from. Tell me what they’re for, and I’ll narrow this page down in two questions.",
        chips: ["Everyday comfort, under $100", "Classic court", "Chunky retro runner", "Drops and collabs"],
        page: { panel: "open" },
      },
      {
        caption: "They tap Everyday comfort. The chat asks how the pair should feel.",
        tap: "Everyday comfort, under $100",
        agent: "Light and breathable, like a runner, or sturdier leather, like a court shoe?",
        chips: ["Light runner", "Leather court shoe"],
      },
      {
        caption: "They tap Light runner. Behind the chat, the page goes back to its top, with three light runners under $100 in US 10 first.",
        tap: "Light runner",
        agent: "Done. These three are light runners under $100, all in stock in your **US\u00a010**, first on the page.",
        chips: ["See them", "Start over"],
        page: { sorted: true },
        hold: 3000,
      },
      {
        caption: "They tap See them. The chat steps aside, and the three are first on the page.",
        tap: "See them",
        page: { panel: "closed" },
        hold: 2400,
      },
      {
        caption: "They open the Day Runner. Its page opens with their US 10 already picked.",
        tap: "Day Runner",
        page: { screen: "site", product: "velo-nine-day-runner", size: "10", bag: "ready", fit: "hidden" },
        hold: 2400,
      },
    ],
  },
  value: {
    shopper: [
      "A short list in their size and budget, in two taps.",
      "Help telling styles apart, in words they use: a light runner or a leather court shoe.",
      "The page they were on, sorted, with nothing taken away.",
    ],
    brand: [
      "Fewer shoppers leaving a long collection without opening a product.",
      "Shoppers who reach a product page with their size already picked.",
      "Their answers, saved, so you can see what shoppers look for in each collection.",
    ],
  },
  steps: [
    {
      title: "It notices the scrolling",
      body: "When a shopper scrolls past 18 products without opening one, a message rises over the chat button, offering to narrow the page. You choose the number.",
    },
    {
      title: "It asks two questions",
      body: "What the shoes are for, with a budget, then how they should feel. Each answer is one tap, and the shopper can type instead.",
    },
    {
      title: "It sorts the page",
      body: "Crossword puts the three best matches in the shopper’s size first, from your catalog and live stock, and keeps the rest of the collection below them.",
    },
    {
      title: "It hands over",
      body: "When the shopper opens a pick, its page opens in their size, and the fit specialist takes any questions about how it fits.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Collection guide",
    role: "Asks shoppers on a long collection page what they need, and puts the pairs that fit it first.",
    partners: [
      {
        name: "Fit specialist",
        role: "Gets the pair and the shopper’s size when they open a pick, and answers how it fits.",
      },
      {
        name: "Comparison specialist",
        role: "Sets the picks side by side when the shopper asks to compare them.",
      },
    ],
  },
  voices: {
    ask: "There are too many. Can you help me choose?",
    replies: [
      {
        brand: "stillblock",
        text: "Sure. Are they for every day, a court classic, a chunky runner or a drop? One more question after that, and I’ll sort the page.",
      },
      {
        brand: "sera-vale",
        text: "Of course. Is it for a wedding, the office or every day? Tell me, and I’ll bring the right silks to the top.",
      },
      {
        brand: "mileward",
        text: "Happy to. Do you run on roads or trails, and how far in a week? I’ll put the three shoes that suit you first.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your collection pages, on desktop and phone",
      when: ["Scrolls past 18 products without opening one", "Taps the message over the chat button, or asks the chat for help choosing"],
    },
    welcome: "Hi! Lots to choose from. Tell me what they’re for, and I’ll narrow this page down in two questions.",
    starters: ["Everyday comfort, under $100", "Classic court", "Chunky retro runner", "Drops and collabs"],
    proactive: [
      {
        when: "The shopper scrolls past 18 products without opening one",
        says: "Two quick questions, and I’ll narrow this page down.",
      },
      {
        when: "The shopper taps Everyday comfort, under $100",
        says: "Light and breathable, like a runner, or sturdier leather, like a court shoe?",
      },
      {
        when: "The shopper hasn’t set a size",
        says: "Which size do you wear? I’ll put pairs you can get in it first.",
      },
      {
        when: "The shopper answers the second question",
        says: "Done. These three are light runners under $100, all in stock in your US 10.",
      },
    ],
    goal: "The shopper opens a pair that suits them.",
    handoff:
      "When the shopper opens a pick, the fit specialist gets the pair and their size. When they ask to compare the picks, the comparison specialist sets them side by side.",
    platforms: ["A message over the chat button, on your collection pages", "Your site’s chat"],
    data: ["Your catalog, with each product’s style, feel and price", "Live stock by size", "The filters the shopper has set"],
    controls: ["How far a shopper scrolls before the message rises", "The questions and their answers", "How many picks it puts first", "Its tone, and the words it uses and avoids"],
  },
  related: ["apparel-size-fit-advisor", "apparel-compare-two-sneakers", "apparel-complete-the-look"],
  faq: [
    {
      q: "When does the message rise?",
      a: "When a shopper scrolls past 18 products on a collection page without opening one. You choose the number, and which collections it opens on.",
    },
    {
      q: "Does it hide the rest of the collection?",
      a: "No. It puts its picks first and keeps every other product below them, in your order. The shopper can still filter and sort as usual.",
    },
    {
      q: "Where do the picks come from?",
      a: "From your catalog and live stock: each product’s style, feel and price, and which sizes are in stock. It only puts a pair first if it’s in the shopper’s size.",
    },
    {
      q: "What if the shopper hasn’t set a size?",
      a: "It asks for one before it sorts the page, so the pairs it puts first are ones the shopper can buy.",
    },
    {
      q: "Can I change the questions?",
      a: "Yes. You choose the questions and answers for each collection, and the words the chat uses.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team reads your catalog, writes the questions and the message with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
