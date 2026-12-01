import type { JourneyPage } from "../../lib/types";

/**
 * Apparel TOFU-05, a search for a look (the board's "Aesthetic Translator & Intent Clarifier", AGENT-STYLIST-01): a
 * shopper in Denver's Golden Triangle searches for "gorpcore sneakers Denver" and lands on Kite Club's page for that
 * look, which Crossword built for the search: a band on what the look means and the three shapes it comes in, then the
 * pairs, with a note beside them. The note's budget chip filters the page and splits the look two ways; a question on
 * how they'll wear the pair puts two waterproof pairs first; the fit specialist sets them side by side. Shown on Kite
 * Club, a made-up store; the Ridge Lite, Ridge Storm, Tarn Scree and 7K Cloud are made up for this page. The board's
 * moodboard banner and silhouette cards, its welcome (made Kite Club's own), its chips, its split of the look into two
 * directions, its question on how the pair will be worn and its hand-off to the fit specialist are kept. Its real
 * brands and shoes (Salomon, Asics, New Balance, Roa and their models) become made-up ones, "Gore-Tex" becomes
 * "waterproof", its line on Instagram resellers becomes a plain promise of the brands' own prices, and its split-pay
 * hand-off for pairs over $200 is in the setup, not the demo. Its monsoon becomes Denver's snow.
 */
export const apparelShopByAesthetic: JourneyPage = {
  slug: "apparel-shop-by-aesthetic",
  seo: {
    title: "Turn a style search into the right pairs",
    description:
      "When a shopper searches for a look like gorpcore, Crossword opens a page for it, says what it means, and narrows it to the pairs that suit them.",
  },
  h1: "Help shoppers who search by look find their pair",
  answer:
    "When a shopper searches for a look, like gorpcore sneakers, Crossword turns your collection into a page for that look. A band says what the look means and shows the shapes it comes in. A note asks about budget and how they’ll wear the pair, then puts the pairs that fit first.",
  moment: {
    trigger: "On a snowy evening, a shopper in Denver’s Golden Triangle searches for ‘gorpcore sneakers Denver’ and lands on Kite Club.",
    state: "Knows the look they want, but not which shoes have it.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "northpaw-ridge-storm",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
    },
    badges: ["Waterproof"],
    inline: {
      title: "Narrow it down",
      at: "grid",
    },
    collection: {
      title: "Sneakers",
      count: 16,
      filters: [],
      sort: "Gorpcore edit",
      rows: [["northpaw-ridge-xt", "velo-nine-9k", "tarn-scree", "northpaw-ridge-lite", "velo-nine-7k", "northpaw-ridge-storm"]],
      picks: ["northpaw-ridge-storm", "tarn-scree"],
      rest: ["northpaw-ridge-lite", "velo-nine-7k"],
      sorted: "Picked for you",
      tags: {
        "northpaw-ridge-xt": "Trail runner",
        "velo-nine-9k": "Tech runner",
        "tarn-scree": "Hiker",
        "northpaw-ridge-lite": "Trail runner",
        "velo-nine-7k": "Tech runner",
        "northpaw-ridge-storm": "Trail runner",
      },
      path: "edit/gorpcore",
      mood: {
        title: "Gorpcore sneakers",
        line: "Trail shoes worn in town: grippy soles, tough uppers and earthy colors with one loud accent.",
        meta: "Every pair at the brand’s own price, with its warranty.",
        tone: "#5f6c3b",
        styles: [
          { name: "Trail runner", product: "northpaw-ridge-xt", line: "Grippy lugs, quick laces, a toe bumper" },
          { name: "2000s tech runner", product: "velo-nine-9k", line: "Silver mesh on a thick, soft sole" },
          { name: "Hiker", product: "tarn-scree", line: "Leather, lace hooks and deep lugs" },
        ],
      },
      filter: { label: "Under $125", products: ["northpaw-ridge-lite", "velo-nine-7k", "tarn-scree", "northpaw-ridge-storm"], count: 4 },
    },
    context: "Gorpcore edit · Under $125 · Snowy commutes",
    placeholder: "Tell me how you’ll style them",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The still frame where the demo can't play: the page under $125, the note splitting the look two ways.
    poster: 1,
    // The hero's loop: the budget tap, the question on how they'll wear the pair, then the two waterproof pairs first.
    loop: { steps: [1, 2, 3], pace: 0.9 },
    steps: [
      {
        caption: "On a snowy evening, a shopper in Denver’s Golden Triangle searches for ‘gorpcore sneakers Denver’. Kite Club’s page for the look opens, with a note beside its first pairs.",
        agent: "Here for the trail look? These are the best trail and tech runners we stock, all at the brands’ own prices.",
        chips: ["Under $125", "Waterproof", "All-day comfort"],
        page: { screen: "collection", fit: "ask" },
        time: "7:05 PM",
      },
      {
        caption: "They tap Under $125. The page drops to four pairs, and the note splits the look two ways.",
        tap: "Under $125",
        agent: "Under $125, the look goes two ways: rugged, like the **Ridge Lite**, or a 2000s tech runner, like the **7K Cloud**. Which way are you leaning?",
        chips: ["Rugged trail", "2000s tech runner"],
        page: { filtered: true },
      },
      {
        caption: "They tap Rugged trail. The note asks how they’ll wear the pair.",
        tap: "Rugged trail",
        agent: "Good call. How will you wear them most?",
        chips: ["City walks", "Snowy commutes", "With baggy fits"],
      },
      {
        caption: "They tap Snowy commutes. Two waterproof pairs under $125 move to the top.",
        tap: "Snowy commutes",
        agent: "Then go waterproof. The **Ridge Storm** and the **Tarn Scree** keep the snow out and grip icy sidewalks, both under $125.",
        chips: ["How do they fit?", "Start over"],
        page: { sorted: true },
        hold: 3000,
      },
      {
        caption: "They ask how the two fit. The chat opens, and the fit specialist sets them side by side.",
        tap: "How do they fit?",
        agent: "The Storm runs narrow through the middle of the foot, so go a size up if yours are wide. The Scree is true to size.",
        card: {
          type: "compare",
          products: ["northpaw-ridge-storm", "tarn-scree"],
          rows: [
            { label: "Fit", values: ["Narrow in the middle", "True to size"] },
            { label: "Toe room", values: ["Snug", "Roomy"] },
            { label: "Upper", values: ["Sealed mesh", "Waxed leather"] },
          ],
        },
        chips: ["Open the Ridge Storm", "Open the Scree"],
        page: { panel: "open" },
      },
    ],
  },
  value: {
    shopper: [
      "The look they searched for, explained in plain words, with the shoes that have it.",
      "A short list in their budget, for how they’ll wear the pair.",
      "Each pair at the brand’s own price, with its warranty.",
    ],
    brand: [
      "Search visitors who land on a page made for the words they typed.",
      "Fewer visitors leaving because they can’t tell which of your models have the look.",
      "Their answers, saved, so you can see which looks shoppers search for and what they pick.",
    ],
  },
  steps: [
    {
      title: "It opens a page for the search",
      body: "When a shopper arrives from a search for a look, like gorpcore sneakers, Crossword turns your collection into a page for that look, with the pairs that have it first.",
    },
    {
      title: "It explains the look",
      body: "A band at the top says what the look means in plain words and shows each shape it comes in, so the shopper can match the look to your model names.",
    },
    {
      title: "It asks two questions",
      body: "A note beside the pairs asks about budget, then how they’ll wear them. Each answer is one tap, and the page narrows with it.",
    },
    {
      title: "It hands over",
      body: "When the shopper asks how a pair fits, the fit specialist answers for each one. When a pair costs more than they planned, the payment advisor shows ways to split it.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Style translator",
    role: "Explains a look in plain words, names the shoes that have it, and narrows them to the shopper’s budget and plans.",
    partners: [
      {
        name: "Fit specialist",
        role: "Tells the shopper how each pick fits, such as a shoe that runs narrow, and which size to take.",
      },
      {
        name: "Payment advisor",
        role: "Shows ways to split the payment when a pair costs more than the shopper planned.",
      },
    ],
  },
  voices: {
    ask: "I know the look I want, but not what it’s called here. Where do I start?",
    replies: [
      {
        brand: "kite-club",
        text: "Name the look, like gorpcore or terrace, and I’ll show you the pairs that have it, from trail runners to hikers. One or two questions after that, and you’ll have a short list.",
      },
      {
        brand: "velvet-monsoon",
        text: "Describe it in your own words: the color, the weave or the occasion. I will bring you the pieces that match, and we can narrow them by drape and budget after.",
      },
      {
        brand: "kestrel-run",
        text: "Tell me where you run, road or trail, and how far in a week. I’ll name the three shoes built for that, and how each feels at mile 10.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page for each look you choose, opened from search",
      when: ["Lands from a search for a look, like ‘gorpcore sneakers’", "Asks the chat which shoes have a look"],
    },
    welcome: "Here for the trail look? These are the best trail and tech runners we stock, all at the brands’ own prices.",
    starters: ["Under $125", "Waterproof", "All-day comfort", "Describe how you’ll style them"],
    proactive: [
      {
        when: "The shopper filters the page without opening a pair",
        says: "Under $125, the look goes two ways: rugged, like the Ridge Lite, or a 2000s tech runner, like the 7K Cloud. Which way are you leaning?",
      },
      {
        when: "The shopper points at a price",
        says: "Every pair here is at the brand’s own price, with the brand’s warranty.",
      },
      {
        when: "The shopper picks a way to wear the look",
        says: "How will you wear them most: on city walks, on snowy commutes or with baggy fits?",
      },
    ],
    goal: "The shopper learns which models have the look and shortlists the ones that suit them.",
    handoff:
      "When the shopper asks how a pick fits, the fit specialist answers for each pair. When a pair costs more than they planned, the payment advisor shows how to split it into three monthly payments.",
    platforms: ["A page for each look, built from your catalog", "A note in its grid, on desktop and phone", "Your site’s chat"],
    data: ["Your catalog, with each product’s style, materials and price", "The looks shoppers search for, and the words for them", "Live stock by size"],
    controls: ["Which looks get a page, and the words on it", "The shapes each look shows", "The questions and their answers", "Its tone, and the words it uses and avoids"],
  },
  related: ["apparel-narrow-the-collection", "apparel-size-fit-advisor", "apparel-split-payments"],
  faq: [
    {
      q: "Which searches does it open a page for?",
      a: "The looks you choose, like gorpcore, terrace or chunky retro runners. Crossword builds a page for each from your catalog, so a shopper who searches for that look can land on it.",
    },
    {
      q: "Does it make up shoes or claims?",
      a: "No. It names only products in your catalog, and describes them from your product details. If no pair has the look, it says so.",
    },
    {
      q: "Where do the prices come from?",
      a: "From your catalog, so they match your product pages. If every pair you sell is at the brand’s own price, with its warranty, the note can say so.",
    },
    {
      q: "What if a pair costs more than the shopper planned?",
      a: "Above an amount you set, $200 say, the payment advisor shows how to split the price into four payments.",
    },
    {
      q: "Can shoppers type instead of tapping?",
      a: "Yes. They can describe the look, or how they’ll style it, in their own words, and Crossword answers the same way.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team picks the looks with you, writes each page and the note’s questions with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
