import type { JourneyPage } from "../../lib/types";

/**
 * Beauty TOFU-03, answers for an ingredient search (the board's "Concern, Ingredient & AI-Search Inbound", its
 * "Concern, Ingredient & AI-Discovery Educator", run by its Ingredient & Concern Educator, AGENT-CONCERN-01): on a
 * Wednesday night in Denver's Berkeley, a physical therapist whose cheeks went red on a 10% niacinamide serum asks an
 * AI assistant whether 10% is too strong, and taps its link to Doseline. The page Crossword builds on that topic, as
 * Storybook's adaptive page from a search draws it, sets out the serum's strength, its pH and that it has no fragrance,
 * over the bottle, with Doseline's chat set into the page. Asked why 5%, the chat says it knows of no study showing 10%
 * does more than 5%, and what two studies of 5% or less found; asked what's in it, it lists all six ingredients in
 * order and asks for a patch test first. They put a bottle in the bag. Shown on Doseline; every brand, product, person
 * and formula is made up, and the two studies are real.
 *
 * The board's trigger (a click from Google or an AI assistant on an ingredient or concern), its page on that concern
 * with the active's specs and a way to buy, its welcome (the question named, then the brand's answer), its chips on how
 * the formula works and on what's left out, and its hand-offs to the formula and safety agents are kept. Its example, a
 * mineral sunscreen with no white cast, becomes a question about niacinamide's strength, since Doseline sells no
 * sunscreen. Its "3,000 potentially harmful ingredients" and Leaping Bunny certificate go, as on the goal finder: a
 * made-up brand can't back the first or hold the second. Its 3-tube and 6-tube packs go, since Doseline sells one size,
 * and so do its brush lines (27 mm steel pins) and its hardware hand-off. Crossword can't see what the shopper typed
 * into a search engine or an AI assistant, so the page builds on the topic of the page the link opened, and the chat
 * says nothing about the shopper's words.
 */
export const beautyIngredientSearch: JourneyPage = {
  slug: "beauty-ingredient-search",
  seo: {
    title: "Pages that answer the skincare question a shopper searched",
    description:
      "When a shopper arrives from a search or an AI answer with an ingredient question, Crossword opens a page with the strength, the studies and every ingredient.",
  },
  h1: "Answer the ingredient question a shopper searched, with proof",
  answer:
    "When a shopper taps through from Google or an AI assistant with an ingredient question, such as whether 10% niacinamide is too strong, Crossword opens a page on that question: the active, its strength and its pH, with your chat set into the page. The chat says what the studies found, lists every ingredient, and asks for a patch test first.",
  moment: {
    trigger:
      "On a Wednesday night in Denver’s Berkeley, a physical therapist whose cheeks went red on a 10% niacinamide serum asks an AI assistant if 10% is too strong, and taps its link to Doseline.",
    state: "Still wants niacinamide to work, but trusts no bottle’s claims after the last one.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "doseline-niacinamide-5",
    badges: ["Fragrance-free", "Vegan"],
    inline: { title: "" },
    landing: {
      // The page's words, from Doseline's page on niacinamide's strength, which the AI assistant's answer linked to. No
      // ad brought them, so the handle and the button go unused.
      ad: {
        handle: "doseline",
        kicker: "Niacinamide 5%",
        title: "Why we stop at 5%",
        line: "Most studies on niacinamide used 2% to 5%. Ours is 5%, with no fragrance.",
        cta: "Shop now",
      },
      // Doseline's own colors: its navy, its sage and its pale blue-grey.
      palette: { ink: "#263f75", accent: "#263f75", accent2: "#c4d9c8", paper: "#f5f7f9", soft: "#e7ebee" },
      path: "niacinamide/why-5-percent",
      pills: ["Niacinamide 5%", "pH 6", "No fragrance"],
    },
    context: "Why we stop at 5% · Niacinamide 5%",
    placeholder: "Ask about strengths, ingredients or use",
    note: "Free shipping over $45, in 2 to 4 business days",
    // The hero's loop: the chat's welcome, the studies, the ingredient list.
    loop: { steps: [1, 2, 3], pace: 0.78 },
    // The still frame: the answer with the studies, in the chat set into the page.
    poster: 2,
    steps: [
      {
        caption:
          "On a Wednesday night in Denver’s Berkeley, a physical therapist whose cheeks went red on a 10% niacinamide serum asks an AI assistant if 10% is too strong. They tap its link to Doseline, and a page on that question opens: the 5% serum, with its strength and its pH.",
        page: { screen: "landing", items: 0 },
        time: "9:40 PM",
        hold: 2600,
      },
      {
        caption: "Doseline’s chat, set into the page under the serum, picks up the question and offers the studies, the ingredient list and the bag.",
        agent: "Hi! Here from an AI answer about niacinamide? Ours is **Niacinamide 5%**, the top of the range the studies used, with no fragrance. Ask me anything.",
        chips: ["Why 5%, not 10%?", "What’s in it?", "Add to bag · $22"],
        match: "Add to bag · $22",
        page: { panel: "open" },
        time: "9:40 PM",
      },
      {
        caption:
          "They tap Why 5%, not 10%? The chat says it knows of no study showing 10% does more than 5%, and what two studies of 5% or less found.",
        tap: "Why 5%, not 10%?",
        agent: "No study we’ve found shows 10% does more than 5%. Two that tested 5% or less:",
        card: {
          type: "studies",
          title: "What the studies found",
          rows: [
            { name: "5% for 12 weeks", studied: "aging skin, 50 women", found: "Fewer fine lines and dark spots" },
            { name: "2% for 4 weeks", studied: "facial oil, 100 adults", found: "Skin made less oil" },
          ],
          note: "Each compared with the same cream, minus niacinamide.",
          warning: "A cosmetic, not a medicine. Results vary.",
        },
        chips: ["What’s in it?", "Add to bag · $22"],
        match: "Add to bag · $22",
        rating: false,
        time: "9:41 PM",
      },
      {
        caption:
          "They tap What’s in it? The chat lists all six ingredients, in order, with what each one does and what’s left out, and asks them to patch-test it first.",
        tap: "What’s in it?",
        agent: "Six ingredients, in the order on the label. Patch-test it first, like any new active.",
        card: {
          type: "fit",
          title: "Niacinamide 5%, in order",
          rows: [
            ["Water", "The base"],
            ["Niacinamide", "5%, the active"],
            ["Glycerin", "Draws in water"],
            ["Panthenol", "Soothes"],
            ["Phenoxyethanol", "Keeps it from spoiling"],
            ["Citric acid", "Keeps it at pH 6"],
          ],
          verdict: "No fragrance or alcohol",
        },
        chips: ["How do I patch-test?", "Add to bag · $22"],
        match: "Add to bag · $22",
        rating: false,
        time: "9:42 PM",
      },
      {
        caption: "They tap Add to bag. The bag opens over the page with one bottle, $22.",
        tap: "Add to bag · $22",
        page: { cart: "open", panel: "closed", items: 1 },
        time: "9:43 PM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "An answer to the question they searched, on the page they land on.",
      "What the studies found, and every ingredient, in plain words.",
      "A careful way to try it: a patch test before it goes on their face.",
    ],
    brand: [
      "More visits from searches and AI answers that end in an order, not the back button.",
      "Fewer returns and reactions, since shoppers know what’s in it and test it first.",
      "One set of facts on every page, from the strength on the label to the studies you cite.",
    ],
  },
  steps: [
    {
      title: "It reads where they came from",
      body: "When a shopper arrives from Google or an AI assistant, Crossword reads which one sent them and the page its link opened, so it knows the ingredient or concern they asked about.",
    },
    {
      title: "It builds the page",
      body: "The page opens on that question, with the active, its strength and its pH, and your chat set into the page. Your team approves each page before it goes live.",
    },
    {
      title: "It shows the proof",
      body: "Asked why, the chat says what the studies found, with how many people and for how long, and says plainly what no study has shown.",
    },
    {
      title: "It lists everything",
      body: "Asked what’s in it, the chat lists every ingredient in order, with what each does and what’s left out, and asks the shopper to patch-test first.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Ingredient educator",
    role: "Answers the ingredient question a shopper brings from a search or an AI answer, with the strength, the studies and every ingredient.",
    partners: [
      {
        name: "Safety guardrail",
        role: "Takes any question about a reaction, a skin condition or pregnancy. It never diagnoses, and says when to see a doctor.",
      },
      {
        name: "Formula specialist",
        role: "Takes a question about one line of the ingredient list: what it does, and how much of it is in there.",
      },
    ],
  },
  voices: {
    ask: "What’s actually in it?",
    replies: [
      {
        brand: "doseline",
        text: "Six ingredients: water, 5% niacinamide, glycerin, panthenol, a preservative and citric acid, which keeps it at pH 6. No fragrance or alcohol.",
      },
      {
        brand: "melloa",
        text: "Petal Flush is mostly water and glycerin, with the pigment for its shade. Want the full list, in order?",
      },
      {
        brand: "swayloom",
        text: "Our daily shampoo is water, mild cleansers and glycerin, with a light scent. Want the full list, with what each one does for your hair?",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each ingredient question your shoppers bring from Google and AI assistants, on desktop and phone",
      when: ["A shopper arrives from a search engine or an AI assistant", "The page its link opened is about an ingredient or a concern"],
    },
    welcome: "Hi! Here from an AI answer about niacinamide? Ours is Niacinamide 5%, the top of the range the studies used, with no fragrance. Ask me anything.",
    starters: ["Why 5%, not 10%?", "What’s in it?", "Add to bag · $22"],
    proactive: [
      {
        when: "The shopper taps Why 5%, not 10%?",
        says: "No study we’ve found shows 10% does more than 5%. Here’s what two studies of 5% or less found.",
      },
      {
        when: "The shopper taps What’s in it?",
        says: "Six ingredients, in the order on the label, with no fragrance or alcohol. Patch-test it first, like any new active.",
      },
      {
        when: "The shopper says a product made their skin red or sore",
        says: "Sorry it did that. Stop using it and let your skin settle; if it’s severe or doesn’t settle, see a dermatologist. Once it’s calm, test anything new on your inner arm first.",
      },
      {
        when: "The shopper asks if it’s safe while pregnant or nursing",
        says: "Please ask your doctor before starting any new active while pregnant or nursing. I can show you the full ingredient list to take with you.",
      },
    ],
    goal: "The shopper finds the proof behind the claim, and the product that fits.",
    handoff:
      "A question about a reaction, a skin condition or pregnancy goes to the safety guardrail, which never diagnoses. A question about one line of the ingredient list goes to the formula specialist.",
    platforms: ["A page for each ingredient question, built from your catalog, on desktop and phone", "Your chat, set into that page", "Your site’s bag and checkout"],
    data: [
      "Your product pages, with each ingredient list and the strength of each active",
      "The studies you cite, with their sources",
      "Where each visit comes from: the search engine or AI assistant, and the page its link opened",
      "Your patch-test and safety rules",
    ],
    controls: [
      "Which questions get a page, and what it shows",
      "The studies it may cite, and how it words what they found",
      "The safety lines it always adds, and the questions it hands to a person",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-layering-actives-safely", "beauty-ingredient-list-decoder", "wellness-symptom-search"],
  faq: [
    {
      q: "Does it see what the shopper typed into Google or an AI assistant?",
      a: "No, neither passes the words on. Crossword sees which one sent the shopper and the page its link opened, and builds on that page’s topic. From a paid search ad, it can also read the keyword the ad matched, from the ad’s campaign tags.",
    },
    {
      q: "Where do the studies come from?",
      a: "From the sources you give it. It cites only those, says how many people took part and for how long, and never claims more than a study found.",
    },
    {
      q: "Will it tell a shopper a product is safe for their skin condition?",
      a: "No. It never diagnoses. Questions about a reaction, a skin condition or pregnancy go to the safety guardrail, which gives your safety lines and says when to see a doctor.",
    },
    {
      q: "Can it list every ingredient?",
      a: "Yes. It lists them in the order on your label, says what each one does, and names what you leave out, such as fragrance.",
    },
    {
      q: "What if a shopper says a product made their skin red?",
      a: "It says to stop using it and let the skin settle, and to see a dermatologist if the reaction is severe or doesn’t settle. Once it has, it suggests testing anything new on a small patch of skin first.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your catalog, your ingredient lists and the studies you cite, builds the first pages and writes the chat’s words with you, tests the journey, then turns it on for a share of your traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
