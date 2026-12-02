import type { JourneyPage } from "../../lib/types";

/**
 * Wellness BOFU-04, the evening half at checkout (the board's "Full 24-Hour Circadian Regimen Upsell", its "Circadian
 * Bundle & Routine Maximizer", run by its Circadian Wellness Concierge, AGENT-REGIMEN-01): on a Sunday evening in late
 * August, a high school teacher in Denver's Platt Park puts Daygrove's Rise Gummies in the bag for school mornings.
 * With one morning formula in the bag and nothing for the evening, a message rises over the chat button: Settle is the
 * evening half, and the two ship free. The chat shows the Settle Gummies, says what each holds and when its label says
 * to take it, with the doctor line and no promise of how either will feel, and adds Settle in one tap. Both pouches
 * ship in one box tomorrow; the checkout shows $68, shipping free, $74.22 with tax. Shown on Daygrove, a Denver brand;
 * every brand, product and person is made up.
 *
 * Kept from the board: the trigger (one morning formula in the bag as the shopper heads to checkout), the evening
 * formula offered beside it, its three chips (add it, why the evening one, and no thanks), the one-tap add that changes
 * the bag in place, the one box shipping tomorrow with no extra shipping, and the hand-off to the payment advisor at
 * the payment step. Its add-on module drawn in the bag ("Complete Your 24-Hour Cycle: Add Chill Night Gummies & Save
 * 25%") becomes Crossword's message over the chat button, over the bag, as on the apparel care page. Its 25% off goes:
 * Daygrove has no add-on price, as on the morning and evening page. The pull is the store's own: Rise alone pays $4.95
 * shipping, and with Settle the order passes $50 and ships free. Its welcome ("Are you supporting your evening rest to
 * ensure deep physical recovery?") becomes a plain offer. Its "Why Rest is Essential for Energy" becomes "Why the
 * evening one?", answered from the two labels; its pitch ("Sustained daytime stamina starts with deep nighttime
 * restoration", "calm your nervous system before bed") goes, as the wellness pages promise no feeling. Its morning
 * spray becomes the Rise Gummies, Daygrove's morning formula (Daygrove's spray, Pause, is for the afternoon), and its
 * Chill Gummies with reishi and ashwagandha become the Settle Gummies, with reishi and L-theanine: Daygrove sells no
 * ashwagandha. Its "single sustainable box" becomes one box, with no packaging claim. Its goal's "improving customer
 * health outcomes" and "balances morning stimulation" go too: the goal is a second product that fits the shopper's
 * day. Mine alone: the teacher, the Sunday before school, the doctor line and the checkout at the end.
 */
export const wellnessEveningRoutineAddOn: JourneyPage = {
  slug: "wellness-evening-routine-add-on",
  seo: {
    title: "Suggest the evening supplement in the bag, before checkout",
    description:
      "When a shopper heads to checkout with a morning supplement alone, Crossword offers the evening one that pairs with it, says what it is and when to take it, and adds it in one tap.",
  },
  h1: "Offer the evening half of the routine before checkout",
  answer:
    "When a shopper heads to checkout with a morning formula and nothing for the evening, Crossword’s message over the chat button offers the evening one that pairs with it. The chat says what’s in each and when to take it, with the doctor line and no promise of how it will feel, and adds it in one tap, to ship in the same box.",
  moment: {
    trigger: "On a Sunday evening in late August, a high school teacher in Denver’s Platt Park has Rise Gummies in the bag and heads to checkout.",
    state: "Buying for early school mornings. Hasn’t thought about the evenings.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    plans: {
      label: "Buy once or subscribe",
      pick: "One-time purchase",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15, short: "Every 30 days" },
        { name: "One-time purchase", line: "Pay once. No subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    inline: { title: "" },
    // One morning formula in the bag and nothing for the evening: as the shopper heads to checkout, a message rises.
    nudge: { text: "Hi!\nRise is for mornings. Add Settle for evenings, and it all ships free.", ctas: ["Ask me anything", "Show me Settle"], at: 1 },
    // The payment step that Checkout opens, with both pouches; shipping is free over $50.
    checkout: {
      address: "Home · Platt Park, Denver 80210",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "DG-33418", lines: ["Paid $74.22 with Apple Pay", "Both pouches ship tomorrow", "Tracking by email once it ships"] },
    },
    context: "Your bag · Rise Gummies",
    placeholder: "Ask about Rise, Settle or shipping",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the message over the bag, the Settle Gummies in the chat, why the evening one, both in the bag.
    loop: { steps: [1, 2, 3, 5], pace: 0.75 },
    // The still frame: the Settle Gummies in the chat, beside the bag.
    poster: 2,
    steps: [
      {
        caption: "On a Sunday evening in late August, a high school teacher in Denver’s Platt Park puts Daygrove’s Rise Gummies in the bag, for school mornings.",
        tap: "Add to bag",
        page: { cart: "open", items: 1 },
        time: "8:10 PM",
        hold: 2400,
      },
      {
        caption: "One morning formula, nothing for the evening, and they’re heading to checkout. Crossword’s message rises over the chat button.",
        hold: 2600,
      },
      {
        caption: "They tap Show me Settle. The chat opens on the Settle Gummies: two after dinner, $34.",
        tap: "Show me Settle",
        agent: "**Settle** is the evening half: two gummies after dinner, with reishi and L\u2011theanine. Pregnant, nursing or on medication? Check with your doctor first.",
        card: { type: "product", product: "daygrove-settle-gummies", note: "Two gummies after dinner" },
        chips: ["Add it to my bag", "Why the evening one?", "No thanks, just Rise"],
        match: "Add it to my bag",
        page: { panel: "open" },
        time: "8:11 PM",
        hold: 3600,
      },
      {
        caption: "They ask why the evening one. The chat answers from the two labels, and promises nothing about how either will feel.",
        tap: "Why the evening one?",
        agent:
          "Rise holds cordyceps and lion’s mane, and its label says two with breakfast. Settle holds reishi and L\u2011theanine, with no caffeine, and its label says two after dinner. We can’t promise how either will feel.",
        chips: ["Add it to my bag", "No thanks, just Rise"],
        match: "Add it to my bag",
        hold: 4000,
      },
      {
        caption: "They add it. Settle joins Rise in the bag behind the chat, to ship in the same box.",
        tap: "Add it to my bag",
        agent: "Added! Both pouches ship in one box tomorrow, and your order now ships free.",
        page: { added: ["daygrove-settle-gummies"], items: 2 },
        time: "8:12 PM",
        hold: 2800,
      },
      {
        caption: "The chat steps aside. The bag shows Rise and Settle: $68, over the $50 for free shipping.",
        page: { panel: "closed" },
        hold: 2400,
      },
      {
        caption: "They tap Checkout. The payment step shows both pouches with shipping free: $74.22 with tax.",
        tap: "Checkout",
        page: { screen: "checkout" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The evening half of their routine, named before they pay.",
      "What’s in each and when to take it, with no promise of how it will feel.",
      "Both pouches in one box, with free shipping.",
    ],
    brand: [
      "A second pouch in more bags, without a discount.",
      "Your free-shipping line put to work as the shopper heads to checkout.",
      "A no that holds: a shopper who says no thanks isn’t asked again that visit.",
    ],
  },
  steps: [
    {
      title: "It reads the bag",
      body: "When a shopper heads to checkout with a product made for one time of day and nothing for the other, Crossword’s message rises over the chat button.",
    },
    {
      title: "It names the other half",
      body: "A tap opens the chat on the product that pairs with it, from your range: what’s in it, when to take it, its price and the doctor line.",
    },
    {
      title: "It answers from the labels",
      body: "Asked why, it says what each product holds and when its label says to take it. It claims nothing about how the two work together.",
    },
    {
      title: "It adds it in one tap",
      body: "The product joins the bag behind the chat, to ship in the same box. A no thanks closes the offer for the visit.",
    },
  ],
  agents: {
    cluster: "proof",
    specialist: "Add-on advisor",
    role: "Offers the product that completes what’s in the bag, says what it is and when to take it, and adds it in one tap.",
    partners: [
      {
        name: "Routine timing specialist",
        role: "Answers when to take each product, and what’s known about taking two together.",
      },
      {
        name: "Payment advisor",
        role: "Takes over at the payment step, with both products in the order.",
      },
    ],
  },
  voices: {
    ask: "Do you have something for the evening?",
    replies: [
      {
        brand: "daygrove",
        text: "Yes! The Settle Gummies are made for after dinner: reishi and L\u2011theanine, and no caffeine. Add them to your Rise, and both ship in one box, free.",
      },
      {
        brand: "tendloop",
        text: "Yes, the Rest Mask: ten warm minutes over your eyes before bed. Add it now and it ships in the same box as your Palm Mini.",
      },
      {
        brand: "alderday",
        text: "Nothing we make is meant for bedtime: it’s all food. Some people have a Plant Protein shake after a late workout, and it ships with your Daily Greens.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The bag drawer, as the shopper heads to checkout, on desktop and phone",
      when: ["Has a morning formula in the bag and nothing for the evening", "Asks about the evening in the chat"],
    },
    welcome: "Hi! Your Rise is for mornings. Ask me what pairs with it for the evenings, or when to take each.",
    starters: ["Add Settle · $34", "Why the evening one?", "No thanks, just Rise"],
    proactive: [
      {
        when: "The shopper heads to checkout with a morning formula and nothing for the evening",
        says: "Rise is for mornings. Add Settle for evenings, and it all ships free.",
      },
      {
        when: "The shopper asks why the evening one",
        says: "Rise holds cordyceps and lion’s mane, and its label says two with breakfast. Settle holds reishi and L\u2011theanine, with no caffeine, and its label says two after dinner. We can’t promise how either will feel.",
      },
      {
        when: "The shopper adds it",
        says: "Added! Both pouches ship in one box tomorrow, and your order now ships free.",
      },
      {
        when: "The shopper says no thanks",
        says: "No problem. Your Rise is all set, and I won’t bring it up again this visit.",
      },
    ],
    goal: "A second product that fits the shopper’s day, in the same order.",
    handoff:
      "At the payment step, the payment advisor takes over, with both products in the order. Questions about taking the two together go to the routine timing specialist.",
    platforms: ["A message over the chat button, over your bag drawer, on desktop and phone", "Crossword’s chat on your site"],
    data: [
      "What’s in the bag, and the time of day each product is for",
      "Which of your products pair, and what their labels say",
      "Your free-shipping line",
    ],
    controls: [
      "Which products it pairs, and when it offers them",
      "Whether it offers an add-on price, or only the free shipping",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-morning-and-evening-stack", "wellness-split-the-cost", "wellness-routine-builder"],
  faq: [
    {
      q: "Will it offer an add-on with every order?",
      a: "No. It offers one when the bag holds a product made for one time of day and nothing for the other, once a visit. A shopper who says no thanks isn’t asked again that visit.",
    },
    {
      q: "Can it offer a discount on the add-on?",
      a: "If you set one. Here Daygrove has no add-on price, so the message points to the free shipping over $50 that the second pouch brings.",
    },
    {
      q: "Does it claim the two work better together?",
      a: "No. It says what each product holds and when its label says to take it. No one has tested the pair, and it says so if asked.",
    },
    {
      q: "What does it say about safety?",
      a: "Every suggestion carries the doctor line: pregnant, nursing or on medication, check with a doctor first. Questions about taking the two together go to the routine timing specialist, who names the known cautions.",
    },
    {
      q: "Does the add-on ship on its own?",
      a: "No. It joins the same order, so both ship in one box.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your products and labels, sets which ones pair, writes the answers with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
