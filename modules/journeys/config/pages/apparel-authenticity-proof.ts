import type { JourneyPage } from "../../lib/types";

/**
 * Apparel MOFU-03, the authenticity badge (the board's "Provenance & Trust Specialist", AGENT-TRUST-01): a first-time
 * visitor lingers on an expensive pair, and a badge under the product name shows where the stock comes from. Shown
 * on Kite Club with a Rimside high-top; every brand, shoe, warranty and price is made up.
 */
export const apparelAuthenticityProof: JourneyPage = {
  slug: "apparel-authenticity-proof",
  seo: {
    title: "Show shoppers a sneaker is genuine before they buy",
    description:
      "When a first-time visitor lingers on an expensive pair, Crossword shows where the stock comes from, what is in the box and the maker’s warranty.",
  },
  h1: "Help shoppers trust that an expensive sneaker is genuine",
  answer:
    "When a first-time visitor lingers on an expensive pair, Crossword shows a badge under the product name: the store buys straight from the brand. Tapped, it explains the sealed box, the receipt and the maker’s warranty, answers questions about fakes and resellers, and passes the shopper on when they ask about fit.",
  moment: {
    trigger: "A first-time visitor in Denver spends half a minute on the Aero 1 High OG, a $180 pair, reading the details and the returns link.",
    state: "Wants the pair, has seen fakes sold online, and isn’t sure this store is any different.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "rimside-aero-1-high",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["7", "12"],
    },
    badges: ["New release"],
    inline: {
      title: "Authorized Rimside retailer",
      badge: true,
      done: "From Rimside, sealed, with its 6-month warranty. **US 10** is selected.",
    },
    context: "Authenticity · Aero 1 High OG",
    placeholder: "Ask about fit, delivery or drops",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the badge, the badge opened, the warranty in the chat, the size set.
    loop: { steps: [1, 2, 3, 7], pace: 0.8 },
    steps: [
      {
        caption: "A first-time visitor in Denver opens the Rimside Aero 1 High OG, a $180 pair.",
        hold: 1800,
      },
      {
        caption: "After half a minute on the photos, the details and the returns link, a badge appears under the name.",
        page: { fit: "badge" },
        hold: 2200,
      },
      {
        caption: "They tap it. It opens to say where the stock comes from, with the questions shoppers ask most.",
        tap: "Authorized Rimside retailer",
        agent: "Every pair here comes **straight from Rimside**, sealed in its original box. Any questions about it?",
        chips: ["How do you know it’s real?", "Is there a warranty?", "Why is it cheaper than resellers?"],
        page: { fit: "ask" },
      },
      {
        caption: "They ask about the warranty. The chat opens with the answer and what comes in the box.",
        tap: "Is there a warranty?",
        shopper: "Does it come with Rimside’s warranty?",
        agent: "Yes. We’re an authorized Rimside retailer, so your pair has **Rimside’s 6-month warranty**. Resellers can’t offer that.",
        card: {
          type: "note",
          title: "In the box",
          lines: ["The original box, sealed at the factory", "Factory tags and the size label", "An itemized receipt in your name", "Rimside’s 6-month warranty card"],
        },
        chips: ["Why is it cheaper than resellers?"],
        page: { panel: "open" },
        hold: 4000,
      },
      {
        caption: "They ask why resellers charge more, and get a straight answer.",
        tap: "Why is it cheaper than resellers?",
        agent: "We sell at Rimside’s own price. Resellers mark hyped pairs up, often well over retail. Here you pay **$180**, with no fee to check it’s real.",
        chips: ["Does it run true to size?"],
      },
      {
        caption: "Sure of the pair, they ask about fit, and the fit specialist answers.",
        shopper: "Does it run true to size? I wear US 10 in most pairs.",
        agent: "It does, so your usual **US 10** is right. Want me to select it?",
        chips: ["Yes, select US 10"],
      },
      {
        caption: "They say yes. Crossword selects US 10 on the page.",
        tap: "Yes, select US 10",
        agent: "Done. **US 10** is selected and ready for your bag.",
        page: { size: "10" },
      },
      {
        caption: "The chat steps aside with the size set. The checkout agent takes over, with the questions already answered.",
        page: { panel: "closed", fit: "done", bag: "ready" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Proof of where the pair comes from, on the page, before they have to ask.",
      "The warranty and what comes in the box, in plain words.",
      "A straight answer on why resellers charge more.",
    ],
    brand: [
      "Fewer first-time visitors leaving to check the store elsewhere.",
      "Fewer “is this real?” questions for the support team.",
      "Fit and checkout pick up where the questions ended, with nothing asked twice.",
    ],
  },
  steps: [
    {
      title: "It notices a careful first visit",
      body: "Crossword sees a new visitor stay on an expensive product page, reading the details and the returns link.",
    },
    {
      title: "It shows where the stock comes from",
      body: "A badge under the product name says the store buys straight from the brand. A tap opens it, with the questions shoppers ask most.",
    },
    {
      title: "It answers from your proof",
      body: "The authenticity specialist explains the sealed box, the receipt, the maker’s warranty and why resellers charge more, from facts your team gives it.",
    },
    {
      title: "It passes the shopper on",
      body: "Fit questions go to the fit specialist, who can set the size. When the shopper is ready to pay, the checkout agent takes over.",
    },
  ],
  agents: {
    cluster: "fit",
    specialist: "Authenticity specialist",
    role: "Shows where the stock comes from and answers questions about fakes, warranty and price, from the brand’s own records.",
    partners: [
      {
        name: "Fit specialist",
        role: "Answers fit questions once the shopper trusts the pair, and sets the size.",
      },
      {
        name: "Checkout agent",
        role: "Takes the pair to payment, with the questions already answered.",
      },
    ],
  },
  voices: {
    ask: "How do I know this pair isn’t fake?",
    replies: [
      {
        brand: "kite-club",
        text: "It comes straight from Rimside, sealed in its box with factory tags and an itemized receipt. Plus 6 months of Rimside warranty. Fakes don’t come with that.",
      },
      {
        brand: "velvet-monsoon",
        text: "Each pair comes to us directly from Rimside and reaches you sealed in its original box, with the factory tags, a receipt in your name and the maker’s six-month warranty.",
      },
      {
        brand: "kestrel-run",
        text: "Straight from Rimside, sealed at the factory. Check the tags, the size label inside the tongue and your receipt. You also get Rimside’s 6-month defect warranty, which no reseller can give.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Product pages over $120",
      when: ["First visit to the store", "Stays 30 seconds on the page", "Opens the returns or authenticity link"],
    },
    welcome: "Every pair here comes straight from Rimside, sealed in its original box. Any questions about it?",
    starters: ["How do you know it’s real?", "Is there a warranty?", "Why is it cheaper than resellers?"],
    proactive: [
      {
        when: "The visitor stays on the photos and details without adding to bag",
        says: "Hyped pairs come with a lot of fakes online. Every pair we sell ships in its original box, with factory tags and an itemized receipt.",
      },
      {
        when: "The shopper asks about the warranty",
        says: "We’re an authorized Rimside retailer, so your pair has Rimside’s 6-month warranty against manufacturing defects. Resellers can’t offer that.",
      },
      {
        when: "The shopper asks why resellers charge more",
        says: "We sell at the brand’s own price. Resellers mark hyped pairs up. Here you pay retail, with no fee to check it’s real.",
      },
    ],
    goal: "The shopper trusts the store enough to buy an expensive pair.",
    handoff: "Fit questions go to the fit specialist. When the shopper is ready to pay, the checkout agent takes the pair.",
    platforms: ["A badge under the product name on product pages", "Crossword’s chat on your site"],
    data: [
      "Your catalog, with prices and live stock",
      "Where each label’s stock comes from: the brand itself or its authorized distributor",
      "Each brand’s warranty terms, and what ships in the box",
    ],
    controls: [
      "Which products show the badge, and the price it starts at",
      "The badge’s words, and the proof it may quote",
      "What it may say about resellers and other stores",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-size-fit-advisor", "apparel-final-sale-explained", "apparel-first-visit-taste-finder"],
  faq: [
    {
      q: "Where does the proof come from?",
      a: "From records your team gives Crossword: which brands you buy from directly or through their authorized distributors, each brand’s warranty, and what ships in the box. Crossword quotes those and adds nothing they don’t say.",
    },
    {
      q: "Which products show the badge?",
      a: "The ones you choose, usually pairs above a price where fakes are common, such as $120. It appears for first-time visitors who stay on the page, so regular customers don’t see it on every visit.",
    },
    {
      q: "Can it tell whether a pair a shopper already owns is fake?",
      a: "No. It explains how your stock reaches you and what proves it, such as the sealed box, the tags and the receipt. It doesn’t inspect pairs from photos.",
    },
    {
      q: "Will it talk down resellers or other stores?",
      a: "Only as far as you allow. By default it explains why resale prices run higher and what a reseller can’t offer, such as the maker’s warranty, without naming anyone.",
    },
    {
      q: "What happens once the shopper is convinced?",
      a: "Fit questions go to the fit specialist, who can set the size on the page. When the shopper is ready, the checkout agent takes the pair, so nothing is asked twice.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team builds the journey from your catalog and sourcing records, tests it, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
