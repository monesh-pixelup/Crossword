import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-02, a landing page that keeps the ad's promise (the board's "Paid Social Campaign Inbound", its
 * "Campaign Promise Continuity & Proof Engine", run by its Campaign Continuity Specialist, AGENT-CAMP-WELLNESS): on a
 * Wednesday morning, a shopper in Denver's Mayfair, on their second coffee, taps Shop now on Daygrove's Instagram story
 * for the Rise Gummies ("Energy, no jitters"). Crossword opens a page built from the ad, as Storybook's adaptive page
 * from a Meta ad draws it: a hero that repeats the ad in its colors, over the pouch, then Daygrove's chat set into the
 * page, which greets them. They tap Caffeine or sugar?; the chat answers with the batch's lab test, which found no
 * caffeine, and the grams of sugar. They tap Subscribe and save 15% and pay with Apple Pay. Shown on Daygrove, a Denver
 * brand; every brand, product, ad, lab result and order is made up.
 *
 * The board's trigger (a visit from a Meta ad), its page in the ad's colors, its extract strengths (10:1 cordyceps and
 * 20:1 lion's mane, from the fruiting body, now in the setup's answers), its sweeteners (monk fruit and honey) and both
 * hand-offs are kept. Its three chips become two and a filled chip to buy, as Storybook's welcome has; How fast does
 * it work? is answered when asked. Its "low sugar" becomes the grams (the FDA has not defined "low sugar"). Its NSF and
 * GMP badges become the batch's lab results: NSF is a real certifier, whose seal a made-up brand can't carry. Its two
 * promises of effect go, since a promise like that needs scientific evidence: the message as the page loads (vitality
 * and focus without jitters, sugar spikes or a crash), which the welcome replaces by naming the pouch from the ad, and
 * what the shopper will feel in week 1 and week 4, which the board shows after 15 seconds on the buy button; the page
 * has no buy button, so the answer to the filled chip gives the plans and the routine instead. The demo ends at the
 * checkout, which the board leaves to the routine builder.
 */
export const wellnessAdMatchedLandingPage: JourneyPage = {
  slug: "wellness-ad-matched-landing-page",
  seo: {
    title: "Landing pages that back up your supplement ads",
    description:
      "When a shopper taps your supplement ad, Crossword opens a page in the ad’s colors and words, with your chat set into it to answer on caffeine, sugar and lab tests.",
  },
  h1: "Send ad clicks to a page that backs up the ad’s claims",
  answer:
    "When a shopper taps one of your Meta or Instagram ads, Crossword reads its campaign tags and opens a page that matches it: the same colors, words and product, with your chat set into the page below them. The chat answers on caffeine, sugar and lab tests with the numbers, then takes the shopper to checkout.",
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
    inline: { title: "" },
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
      pills: ["No caffeine", "Two with breakfast", "60 gummies · 30 days"],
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
    // The hero's loop: the ad, the page built from it with the chat, the answer, the checkout.
    loop: { steps: [0, 1, 2, 3], pace: 0.85 },
    // The still frame: the answer on caffeine and sugar, in the chat set into the page.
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
          "They tap Shop now. Daygrove’s site opens on a page built from the ad, in its colors and words, over the same pouch. Under it, Daygrove’s chat is set into the page and greets them.",
        tap: "Shop now",
        agent: "Hi! Saw us on Instagram? These are the **Rise Gummies** from the ad. Ask me anything, or pick your plan.",
        chips: ["Caffeine or sugar?", "Lab results", "Pick my plan"],
        match: "Pick my plan",
        page: { screen: "landing", panel: "open" },
      },
      {
        caption: "They tap Caffeine or sugar? The page brings the chat up, and it answers with the batch’s lab test, which found no caffeine, and the grams of sugar.",
        tap: "Caffeine or sugar?",
        agent: "**No caffeine**: this batch’s lab test found none. Two gummies have **2 g of sugar**, from honey, with monk fruit for the rest.",
        chips: ["Lab results", "Buy one pouch", "Subscribe and save 15%"],
        match: "Subscribe and save 15%",
      },
      {
        caption: "They tap Subscribe and save 15%. The checkout opens at payment, with a pouch every 30 days at $28.90.",
        tap: "Subscribe and save 15%",
        page: { screen: "checkout", pay: "Apple Pay", panel: "closed" },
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
      "A chat right on the page, there before they have to look for it.",
      "Straight answers on caffeine and sugar, with the numbers from the batch’s lab test.",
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
      body: "The page opens in the ad’s colors and words, on the same product, with your chat set into the page under it. Your team approves each page before it goes live.",
    },
    {
      title: "It answers with proof",
      body: "The chat greets the shopper with the product from the ad, then answers on caffeine, sugar, timing and lab tests, from your label, your approved claims and the lab results for the batch you’re shipping.",
    },
    {
      title: "It hands over",
      body: "Once the shopper picks how to buy, the routine builder takes over with the pouch in the bag and what they asked. A question about sprays and gummies goes to the ingredient and lab specialist.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Campaign specialist",
    role: "Builds the page each ad leads to, in the ad’s colors and words, and backs each claim in the chat with your label and lab results.",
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
        text: "Same pouch! The Rise Gummies from our story: cordyceps and lion’s mane, with no caffeine. Want this batch’s lab results?",
      },
      {
        brand: "tendloop",
        text: "Yes, that’s the Palm Mini from our ad, the massager that fits in one hand. Want to see where it helps most?",
      },
      {
        brand: "alderday",
        text: "Yes, that’s our Daily Greens from the ad: one scoop in water or a smoothie. Want to see everything that goes into it first?",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each of your Meta ads, on desktop and phone",
      when: ["A shopper taps one of your Meta or Instagram ads, read from its campaign tags", "The ad shows products from your catalog"],
    },
    welcome: "Hi! Saw us on Instagram? These are the Rise Gummies from the ad. Ask me anything, or pick your plan.",
    starters: ["Caffeine or sugar?", "Lab results", "Pick my plan"],
    proactive: [
      {
        when: "The shopper taps Caffeine or sugar?",
        says: "No caffeine: this batch’s lab test found none. Two gummies have 2 g of sugar, from honey, with monk fruit for the rest.",
      },
      {
        when: "The shopper taps Lab results",
        says: "This batch, 2611-B, was tested on Nov 12 by an outside lab: no caffeine found, both mushroom species confirmed, and heavy metals and microbes within limits. Want the full report?",
      },
      {
        when: "The shopper taps Pick my plan",
        says: "A pouch every 30 days is $28.90, 15% off, and you can skip or cancel any time; one pouch is $34. Take two with breakfast. Daygrove suggests four weeks before you decide.",
      },
      {
        when: "The shopper asks what two gummies hold",
        says: "500 mg of cordyceps extract (10:1) and 250 mg of lion’s mane extract (20:1), both from the fruiting body: the mushroom itself. 10:1 means 10 pounds of mushroom go into each pound of extract.",
      },
      {
        when: "The shopper asks how fast it works",
        says: "There’s no caffeine, so there’s no jolt like coffee’s. Daygrove suggests two with breakfast for four weeks, then see how your mornings feel.",
      },
    ],
    goal: "The shopper goes from the ad to checkout, with each claim checked on the way.",
    handoff:
      "Once the shopper picks how to buy, the routine builder takes over with the pouch in the bag and what they asked. A question about sprays and gummies goes to the ingredient and lab specialist, and one about medication or pregnancy to the safety guardrail.",
    platforms: ["A page for each ad, built from your catalog, on desktop and phone", "Your chat, set into that page", "Your site’s checkout"],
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
      a: "From the report your outside lab sends for each batch. The chat quotes the batch you’re shipping now and links to its full report, so it never cites an old test.",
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
      a: "The chat gives the product’s safety line, like ‘Pregnant, nursing or on medication? Check with your doctor first.’, and the safety guardrail takes the question from there.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your Meta ad account, your catalog and your lab reports, builds the first pages and writes the chat’s words with you, checks each claim against your approved list, tests the journey, then turns it on for a share of your ad traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
