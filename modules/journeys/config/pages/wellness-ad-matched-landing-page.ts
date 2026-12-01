import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-02, a landing page that keeps the ad's promise (the board's "Paid Social Campaign Inbound", its
 * "Campaign Promise Continuity & Proof Engine", run by its Campaign Continuity Specialist, AGENT-CAMP-WELLNESS): on a
 * Wednesday morning, a shopper in Denver's Mayfair, on their second coffee, taps Shop now on Daygrove's Instagram story
 * for the Rise Gummies ("Energy, no jitters"). Crossword opens a page built from the ad, in its colors and words, with
 * what two gummies hold, the strength of each extract and the batch's lab results, and a note that asks what they'd
 * like to check. They tap Caffeine or sugar?; the note answers with the numbers and rings the lab's caffeine test,
 * which found none. They subscribe and pay with Apple Pay. Shown on Daygrove, a Denver brand; every brand, product, ad,
 * lab result and order is made up.
 *
 * The board's trigger (a visit from a Meta ad), its page in the ad's colors, its three chips, its extract strengths
 * (10:1 cordyceps and 20:1 lion's mane, from the fruiting body), its sweeteners (monk fruit and honey) and both
 * hand-offs are kept. Its welcome asks what they'd like to check, since all three chips are about proof, in place of
 * which part of the day to sharpen. Its "low sugar" becomes the grams (the FDA has not defined "low sugar"). Its NSF
 * and GMP badges become the batch's lab results: NSF is a real certifier, whose seal a made-up brand can't carry. Its
 * two promises of effect go, since a promise like that needs scientific evidence: the message as the page loads
 * (vitality and focus without jitters, sugar spikes or a crash), which the welcome replaces by naming the pouch from
 * the ad, and, after 15 seconds on the buy button, what the shopper will feel in week 1 and week 4; that message, in
 * the setup, gives the routine instead. The demo ends at the checkout, which the board leaves to the routine builder.
 */
export const wellnessAdMatchedLandingPage: JourneyPage = {
  slug: "wellness-ad-matched-landing-page",
  seo: {
    title: "Landing pages that back up your supplement ads",
    description:
      "When a shopper taps your supplement ad, Crossword opens a page in the ad’s colors and words, with each extract’s strength and the batch’s lab results.",
  },
  h1: "Send ad clicks to a page that backs up the ad’s claims",
  answer:
    "When a shopper taps one of your Meta or Instagram ads, Crossword reads its campaign tags and opens a page that matches it: the same colors, words and product, with each extract’s strength and the batch’s lab results. A note answers on caffeine, sugar and timing, and points to the proof on the page.",
  moment: {
    trigger: "On a Wednesday morning, a shopper in Denver’s Mayfair, on their second coffee, taps Shop now on Daygrove’s Instagram story, which promises energy with no jitters.",
    state: "Tired of coffee jitters, and wary of supplement ads that promise too much.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    plans: {
      label: "Buy once or subscribe",
      pick: "Subscribe and save 15%",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15, short: "Every 30 days" },
        { name: "One-time purchase", line: "One pouch, no subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    inline: {
      title: "Check the claims",
      at: "landing",
    },
    landing: {
      ad: {
        handle: "daygrove",
        kicker: "Cordyceps + lion’s mane",
        // The no-break space keeps "no jitters" together, so the title breaks after "Energy,".
        title: "Energy, no\u00a0jitters",
        line: "No caffeine. An outside lab tests every batch.",
        cta: "Shop now",
      },
      // The ad's colors, from the pouch: its apricot, its sun's gold and the cobalt of its hills.
      palette: { ink: "#26367a", accent: "#e7663b", accent2: "#f5b938", paper: "#fff6ea", soft: "#fde2c9" },
      path: "energy-without-jitters?utm_campaign=no_jitters",
      formula: {
        title: "In two gummies",
        tag: "60 gummies · 30 days",
        items: [
          { name: "Cordyceps", part: "Fruiting body extract", ratio: "10:1", amount: "500 mg" },
          { name: "Lion’s mane", part: "Fruiting body extract", ratio: "20:1", amount: "250 mg" },
        ],
        note: "The fruiting body is the mushroom itself. 10:1 means 10 pounds of it go into each pound of extract.",
      },
      lab: {
        title: "Lab results",
        batch: "Batch 2611-B · tested Nov 12 by an outside lab",
        rows: [
          { test: "Caffeine", result: "None found" },
          { test: "Mushroom species", result: "Confirmed" },
          { test: "Heavy metals", result: "Within limits" },
          { test: "Microbes", result: "Within limits" },
        ],
        link: "Full report",
      },
    },
    checkout: {
      address: "Home · Mayfair, Denver 80220",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "DG-31207", lines: ["Paid $36.49 with Apple Pay", "Next pouch in 30 days. Skip or cancel any time.", "Ships in 2 to 4 business days"] },
    },
    context: "Energy, no jitters · Rise Gummies",
    placeholder: "Ask about caffeine, sugar or lab tests",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the ad, the page built from it with the note, the answer with its proof, the checkout.
    loop: { steps: [0, 1, 2, 3], pace: 0.85 },
    // The still frame: the answer, with the lab's caffeine test ringed.
    poster: 2,
    steps: [
      {
        caption: "On a Wednesday morning, a shopper in Denver’s Mayfair, on their second coffee, sees Daygrove’s Instagram story promising energy with no jitters.",
        page: { screen: "ad", items: 0 },
        time: "7:48 AM",
        hold: 2200,
      },
      {
        caption:
          "They tap Shop now. Daygrove’s site opens on a page built from the ad: its colors, its words and the same pouch, with what’s in it and the lab results below. A note asks what they’d like to check.",
        tap: "Shop now",
        agent: "Saw us on Instagram? These are the **Rise Gummies** from the ad. What would you like to check first?",
        chips: ["How fast does it work?", "Caffeine or sugar?", "Lab results"],
        page: { screen: "landing", fit: "ask" },
      },
      {
        caption: "They tap Caffeine or sugar? The note answers with the numbers and points to the lab’s caffeine test below, which found none.",
        tap: "Caffeine or sugar?",
        agent: "**No caffeine**: this batch’s lab test found none. Two gummies have **2 g of sugar**, from honey, with monk fruit for the rest. Take them with breakfast.",
        chips: ["Subscribe and save 15%", "Buy one pouch"],
        page: { proof: "Caffeine" },
      },
      {
        caption: "They tap Subscribe and save 15%. The checkout opens at payment, with a pouch every 30 days at $28.90.",
        tap: "Subscribe and save 15%",
        page: { screen: "checkout", pay: "Apple Pay", fit: "hidden" },
        hold: 2400,
      },
      {
        caption: "They pay with Apple Pay. Three minutes after they tapped the ad, the order is placed.",
        tap: "Pay $36.49",
        page: { placed: true },
        time: "7:51 AM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "The page they expected: the pouch, colors and words from the ad, with nothing to search for.",
      "What a serving holds and how strong each extract is, with the batch’s lab results on the same page.",
      "Straight answers on caffeine and sugar, with the numbers.",
    ],
    brand: [
      "More ad clicks that end in an order, not a bounce.",
      "Claims backed up on the page the ad leads to, so shoppers trust your next ad too.",
      "Sales you can trace to each campaign, since every visit carries its tags.",
    ],
  },
  steps: [
    {
      title: "It reads the ad",
      body: "Each link in your Meta ads carries campaign tags. When a shopper taps one, Crossword reads them and knows which ad they saw and which product it showed.",
    },
    {
      title: "It builds the page",
      body: "The page opens in the ad’s colors and words, on the same product, with what a serving holds, the strength of each extract and the lab results for the batch you’re shipping. Your team approves each page before it goes live.",
    },
    {
      title: "It answers with proof",
      body: "A note beside the product (a drawer on phones) answers on caffeine, sugar, timing and lab tests, from your label and your approved claims, and points to the result on the page.",
    },
    {
      title: "It hands over",
      body: "Once the shopper picks how to buy, the routine builder takes over with the pouch in the bag and what they asked. A question about sprays and gummies goes to the ingredient and lab specialist.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Campaign specialist",
    role: "Builds the page each ad leads to, in the ad’s colors and words, and backs each claim with your label and lab results before the shopper has to ask.",
    partners: [
      {
        name: "Ingredient and lab specialist",
        role: "Explains how a spray and a gummy differ when the shopper asks about the format.",
      },
      {
        name: "Routine builder",
        role: "Takes over once the pouch is in the bag, with what the shopper asked, and fits it into their day.",
      },
    ],
  },
  voices: {
    ask: "Is this the one from the ad?",
    replies: [
      {
        brand: "daygrove",
        text: "Same pouch! The Rise Gummies from our story: cordyceps and lion’s mane, with no caffeine. This batch’s lab results are just below.",
      },
      {
        brand: "softcue",
        text: "Yes, that’s the band from our ad. It buzzes gently when your hand moves toward a habit, so you notice in time. Want to see how it works?",
      },
      {
        brand: "wrenfold",
        text: "Yes, that’s the program from our ad. A licensed clinician reviews your health history and lab results before anything is prescribed.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each of your Meta ads, on desktop and phone",
      when: ["A shopper taps one of your Meta or Instagram ads, read from its campaign tags", "The ad shows products from your catalog"],
    },
    welcome: "Saw us on Instagram? These are the Rise Gummies from the ad. What would you like to check first?",
    starters: ["How fast does it work?", "Caffeine or sugar?", "Lab results"],
    proactive: [
      {
        when: "The shopper taps Caffeine or sugar?",
        says: "No caffeine: this batch’s lab test found none. Two gummies have 2 g of sugar, from honey, with monk fruit for the rest. Take them with breakfast.",
      },
      {
        when: "The shopper taps How fast does it work?",
        says: "There’s no caffeine, so there’s no jolt like coffee’s. Daygrove suggests two with breakfast for four weeks, then see how your mornings feel.",
      },
      {
        when: "The shopper rests on the buy button for 15 seconds",
        says: "What to expect: two gummies with breakfast, and a pouch lasts 30 days. Daygrove suggests four weeks before you decide, and you can skip or cancel a subscription any time.",
      },
    ],
    goal: "The shopper goes from the ad to checkout, with each claim checked on the way.",
    handoff:
      "Once the shopper picks how to buy, the routine builder takes over with the pouch in the bag and what they asked. A question about sprays and gummies goes to the ingredient and lab specialist, and one about medication or pregnancy to the safety guardrail.",
    platforms: ["A page for each ad, built from your catalog, on desktop and phone", "A note on that page, in a drawer on phones", "Your site’s checkout"],
    data: [
      "Your Meta ad campaigns: their tags, pictures and words",
      "Each product’s label: what a serving holds, each extract’s strength and the directions",
      "The lab results for each batch",
      "Your approved claims, and the warnings each product needs",
    ],
    controls: [
      "Which campaigns get a page, and what it shows",
      "The colors and words it takes from each ad",
      "Which lab results it shows, and how it explains them",
      "The claims it may make, word for word",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-ingredient-proof", "wellness-coffee-alternative", "wellness-subscribe-without-the-trap"],
  faq: [
    {
      q: "How does it know which ad a shopper came from?",
      a: "From the campaign tags in the ad’s link, such as utm_campaign. Crossword matches them to your campaign in Meta and to the products the ad shows.",
    },
    {
      q: "Where do the lab results come from?",
      a: "From the report your outside lab sends for each batch. The page shows the batch you’re shipping now and links to its full report, so it never shows an old test.",
    },
    {
      q: "Will it promise how fast the product works?",
      a: "No. It says only what your label and your approved claims say, such as how many to take and when. It never promises what a shopper will feel.",
    },
    {
      q: "Does it build a new page for every ad?",
      a: "One page per campaign or ad set, from your catalog, in that ad’s colors and words. Your team reviews each page before it goes live and can change any part of it.",
    },
    {
      q: "What if the shopper asks about medication or pregnancy?",
      a: "The note gives the product’s safety line, like ‘Pregnant, nursing or on medication? Check with your doctor first.’, and the safety guardrail takes the question from there.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your Meta ad account, your catalog and your lab reports, builds the first pages and writes the note with you, checks each claim against your approved list, tests the journey, then turns it on for a share of your ad traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
