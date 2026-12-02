import type { JourneyPage } from "../../lib/types";

/**
 * Beauty BOFU-05, travel minis and split payment (the board's "Travel-Mini Cross-Sell & Flexible Split-Pay", its
 * "Mini-Trial & Payment Flexibility Advisor", AGENT-MINI-PAY-01): at 8:20 PM on a Sunday, a first-year teacher in
 * Denver's Montbello, signed in to Melloa, puts Cloud Tint in Shade 3 in the bag, $34, to replace a bottle that's
 * nearly empty. They fly home for winter break on Saturday, and payday isn't until Friday. With one product in the bag,
 * Crossword's shelf rises under it: Cloud Tint in a 10 ml travel size, $15, and Petal Flush in Terracotta, the blush
 * Melloa pairs with Shade 3, as a 3 ml mini, $11. They add the travel size in one tap. The bag comes to $49, over
 * Melloa's $35 for paying in parts, so Crossword's line rises above Checkout: 4 payments of $13.37 with tax, no
 * interest. See the dates unfolds them, $13.37 today and every 2 weeks after. At checkout they pick 4 payments and pay
 * $13.37. Every brand, product and person is made up.
 *
 * Kept from the board: its trigger (one product in the bag, and a bag in its range for paying in parts), its two
 * surfaces (a shelf in the bag that adds a mini in one tap, and a note on paying in parts near the checkout button, in
 * the look of Storybook's dynamic components, since Storybook has neither), its two kinds of mini (a travel size of the
 * same product, and a small size of something new to try), its payment check (cards, wallets and paying in parts, in
 * the setup), its kit compared with buying each (Doseline's set, in the setup), its three chips, plainer, and its
 * hand-offs: the cart value concierge (its AGENT-THRESHOLD-01) as a mini goes in, the shipping concierge
 * (AGENT-SHIP-01) at checkout, and the order concierge (AGENT-WISMO-01) once paid. Changed: its tools brand's full-size
 * and mini brushes are Swayloom's voice; the demo's minis are Melloa's. Mine alone: the shopper and the trip, the
 * travel size and the mini, their sizes and prices, Melloa's 4 payments every 2 weeks from $35, and the checkout at the
 * end.
 */
export const beautyMinisAndSplitPay: JourneyPage = {
  slug: "beauty-minis-and-split-pay",
  seo: {
    title: "Offer a travel mini and show split payments in the bag",
    description:
      "When one product sits in the bag, Crossword offers a travel size or a mini that pairs with it, and shows each split payment with tax above the Checkout button.",
  },
  h1: "Offer a mini in the bag, and show what each payment comes to",
  answer:
    "When a shopper has one product in the bag, Crossword’s shelf offers a small size that pairs with it: a travel size of the same, or a mini of something new to try, added in one tap. Once the bag passes your minimum for paying in parts, a line above the Checkout button gives each payment with tax, and unfolds to the dates, so the shopper knows what’s due today before they pay.",
  moment: {
    trigger: "At 8:20 PM on a Sunday, a teacher in Denver’s Montbello puts Cloud Tint in Melloa’s bag, the only thing in it.",
    state: "They fly home on Saturday, and payday isn’t until Friday.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-3",
    sizes: {
      label: "Shade",
      options: ["1", "2", "3", "4", "5", "6"],
      swatches: { "1": "#f3d7c0", "2": "#e9bf9b", "3": "#dda77e", "4": "#c98a5a", "5": "#a8693c", "6": "#6e3b22" },
      guide: "Find your shade",
    },
    badges: ["Best seller", "Vegan"],
    // Crossword's shelf in the bag, under the one product in it: the travel size of the same, and a mini to try.
    inline: {
      title: "Travel sizes and minis",
      at: "cart",
      addons: ["melloa-cloud-tint-3-travel", "melloa-petal-flush-terracotta-mini"],
      // What the shelf folds to once the travel size goes in, so the bag keeps room for the line above Checkout.
      done: "Cloud Tint’s 10 ml travel size is in your bag.",
    },
    // Crossword's line above Checkout once the bag passes Melloa's $35 for paying in parts: $49 and $4.48 of Denver's
    // tax (shipping is free over $40) make $53.48, four payments of $13.37 exactly.
    payNote: {
      line: "Or 4 payments of $13.37 with tax, no interest.",
      link: "See the dates",
      rows: [
        ["Today", "$13.37"],
        ["In 2 weeks", "$13.37"],
        ["In 4 weeks", "$13.37"],
        ["In 6 weeks", "$13.37"],
      ],
      foot: "$53.48 in all, with tax. No interest or fees.",
    },
    // The payment step that Checkout opens: both bottles, shipping free over $40, and Melloa's 4 payments, the first
    // due today.
    checkout: {
      address: "Home · Montbello, Denver 80239",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
        { label: "4 payments", note: "Every 2 weeks, no interest", icon: "later", due: 13.37 },
      ],
      placed: {
        order: "ML-53502",
        lines: ["Paid $13.37 today", "Then $13.37 every 2 weeks, 3 more times", "Ships free in 2 to 4 business days"],
      },
    },
    context: "Your bag · Cloud Tint",
    placeholder: "Ask about minis or paying",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the shelf rising under the one product, the travel size added with the line above Checkout, then
    // the line unfolded to the dates.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: the bag with both bottles, the shelf, and the payments unfolded.
    poster: 3,
    steps: [
      {
        caption:
          "At 8:20 PM on a Sunday, a first-year teacher in Denver’s Montbello, signed in to Melloa, puts Cloud Tint in Shade 3 in the bag, $34, to replace a bottle that’s nearly empty. They fly home for winter break on Saturday.",
        tap: "Add to bag",
        page: { size: "3", cart: "open", items: 1 },
        time: "8:20 PM",
        hold: 2600,
      },
      {
        caption:
          "With one product in the bag, Crossword’s shelf rises under it: Cloud Tint in a 10 ml travel size, $15, and a 3 ml mini of Petal Flush in Terracotta, the blush Melloa pairs with Shade 3, $11.",
        agent:
          "Cloud Tint also comes in a 10 ml travel size, for a carry-on or a desk drawer. New to blush? Petal Flush in Terracotta suits Shade 3, and its 3 ml mini lets you try it first.",
        page: { fit: "ask" },
        hold: 3600,
      },
      {
        caption:
          "They add the travel size for the plane. The bag comes to $49, past Melloa’s $35 for paying in parts, so Crossword’s line rises above Checkout: 4 payments of $13.37 with tax.",
        tap: "Cloud Tint",
        page: { added: ["melloa-cloud-tint-3-travel"], items: 2, payNote: "shown", fit: "done" },
        time: "8:21 PM",
        hold: 3400,
      },
      {
        caption: "Payday isn’t until Friday, so they tap See the dates: $13.37 today, then the same every 2 weeks, three more times, with no interest or fees.",
        tap: "See the dates",
        page: { payNote: "open" },
        hold: 4000,
      },
      {
        caption: "They tap Checkout. Shipping is free over $40, and with Denver’s tax the order comes to $53.48.",
        tap: "Checkout",
        page: { screen: "checkout", cart: "closed" },
        time: "8:22 PM",
        hold: 2800,
      },
      {
        caption: "They pick 4 payments, and the Pay button changes to $13.37, the first of the four.",
        tap: "4 payments",
        page: { pay: "4 payments" },
        hold: 3000,
      },
      {
        caption: "They pay $13.37. The confirmation says when the other three payments come, and both bottles ship free.",
        tap: "Pay $13.37",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A small size to travel with or to try, added in one tap.",
      "What each payment comes to, with tax, before checkout.",
      "No surprise at the last step.",
    ],
    brand: [
      "Bigger bags from a low-risk extra.",
      "Fewer bags left at the total.",
      "Minis that lead to full sizes later.",
    ],
  },
  steps: [
    {
      title: "It reads the bag",
      body: "With one product in the bag, Crossword picks the small sizes that pair with it: a travel size of the same product, or a mini of something new to try.",
    },
    {
      title: "One tap adds it",
      body: "The shelf in the bag adds a mini in one tap, and the subtotal follows.",
    },
    {
      title: "It shows the payments",
      body: "Once the bag passes your minimum for paying in parts, a line above Checkout gives each payment with tax, and unfolds to the dates.",
    },
    {
      title: "It takes them to pay",
      body: "At checkout, the shopper picks the payments, and pays only what’s due today.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Minis and payment advisor",
    role: "Offers a small size that pairs with what’s in the bag, shows what each payment comes to with tax, and answers how the shopper can pay.",
    partners: [
      {
        name: "Cart value concierge",
        role: "Keeps the bag’s free-shipping line in view as a mini goes in.",
      },
      {
        name: "Shipping concierge",
        role: "Takes over once the shopper goes on to pay.",
      },
    ],
  },
  voices: {
    ask: "Is there a smaller size?",
    replies: [
      {
        brand: "melloa",
        text: "Cloud Tint comes in a 10 ml travel size for $15, and Petal Flush in a 3 ml mini for $11, to try a shade first.",
      },
      {
        brand: "doseline",
        text: "Niacinamide 5% comes in 10 ml for $9: about a month of nightly use, enough to see how your skin takes it.",
      },
      {
        brand: "swayloom",
        text: "The Easy Brush comes as a mini for $26, made for gym bags and carry-ons.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your bag drawer, under what’s in it and above the Checkout button, on desktop and phone",
      when: [
        "One product in the bag",
        "A bag past your minimum for paying in parts",
        "A pause of 20 seconds on the ways to pay",
        "A question about sizes or ways to pay in the chat",
      ],
    },
    welcome: "Want a mini to try a new shade, or to see how you can pay for a bigger order?",
    starters: ["Add a mini", "Mini or full size?", "Ways to pay"],
    proactive: [
      {
        when: "One product in the bag",
        says: "Cloud Tint also comes in a 10 ml travel size, for a carry-on or a desk drawer. New to blush? Petal Flush in Terracotta suits Shade 3, and its 3 ml mini lets you try it first.",
      },
      {
        when: "A bag past your minimum for paying in parts",
        says: "Or 4 payments of $13.37 with tax, no interest. The first is today, then one every 2 weeks.",
      },
      {
        when: "On a store with sets, one of them nearly in the bag",
        says: "The Retinal starter set saves you $14 over buying each, and it ships free.",
      },
      {
        when: "A pause of 20 seconds on the ways to pay",
        says: "You can pay by card, Apple Pay or PayPal, or in 4 payments every 2 weeks, with no interest.",
      },
    ],
    goal: "A bigger bag the shopper is glad of, and a payment that fits their month.",
    handoff:
      "As a mini goes in, the cart value concierge keeps the free-shipping line in view. Once the shopper goes on to pay, the shipping concierge takes over, and once the order is paid, the order concierge.",
    platforms: ["Your bag drawer, with the shelf and the line above Checkout", "Your checkout", "The chat on every page"],
    data: [
      "Your travel sizes and minis, and what each pairs with",
      "Your rules for paying in parts: the minimum, how many payments and how often",
      "Your tax by address, and your free-shipping line",
      "Your sets, and what each saves",
    ],
    controls: [
      "Which small sizes it offers, and for which products",
      "Whether it shows payments in parts, and from what amount",
      "The words on the shelf and the line",
      "How often a shopper sees the shelf",
    ],
  },
  related: ["beauty-free-shipping-and-rewards", "wellness-split-the-cost", "apparel-split-payments"],
  faq: [
    {
      q: "Does it put a mini in front of every bag?",
      a: "No. It offers small sizes when one product is in the bag, and only ones that pair with it. The shopper adds one with a tap, or leaves the shelf alone.",
    },
    {
      q: "Where do the payment amounts come from?",
      a: "From your rules for paying in parts and the bag itself, with tax for the shopper’s address and shipping counted. The line gives what’s due today and on each date, so the total at checkout matches.",
    },
    {
      q: "Which pay-later service does it work with?",
      a: "The one your checkout already offers. Crossword reads its terms (the minimum, how many payments, how often) and says them in your words; the service itself does the lending.",
    },
    {
      q: "Can it compare a set with buying each product?",
      a: "Yes. On a store that sells sets, it shows what a set saves over buying each product, and whether it ships free.",
    },
    {
      q: "Can the shopper ask about it?",
      a: "Yes. The chat answers which ways to pay you take, how the payments work, and how a mini compares with the full size.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes your small sizes, pairings and payment rules into it with you, places the shelf and the line in your bag, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
