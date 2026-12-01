import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-05, paying at pickup explained (the board's "Payment Policy Advisor", AGENT-PAY-ADVISOR, on cash on
 * delivery): a shopper in Denver's Sunnyside, collecting at Kite Club's LoHi store, taps pay at pickup on a limited drop
 * over $150, and a note under the option says why it's off. The chat answers whether paying first is safe and why drops
 * are prepaid, then selects Apple Pay, and the shopper pays. Shown on Kite Club with the 9K Cloud Nightfall, the collab
 * from the final-sale page (MOFU-08); every brand, shoe and policy is made up. The board's cash on delivery becomes pay
 * at pickup, which US shoppers meet far more often, and its UPI becomes Apple Pay. Its limit (limited drops and large
 * orders), its note under the option, its three chips, the reason and the move to another way to pay are kept. Its
 * welcome line (a failed payment) belongs to BOFU-04, so the note opens with the limit instead; its "Tier-Zero retail
 * partner" becomes the store's own rule that every pair comes from the brand or its distributor.
 */
export const apparelPayAtPickup: JourneyPage = {
  slug: "apparel-pay-at-pickup",
  seo: {
    title: "Explain pay-at-pickup limits at checkout",
    description:
      "When a shopper picks pay at pickup on a limited drop, Crossword explains the limit, shows what covers a prepaid order, and selects Apple Pay for them.",
  },
  h1: "Keep the order when pay at pickup isn’t an option",
  answer:
    "When a shopper picks pay at pickup on a limited drop or a large order, Crossword opens a short note under the option. It explains the limit and shows what covers a prepaid order: a receipt at once, a message when the pair is ready, and a size swap at the store if one is in stock. One tap selects Apple Pay, so the shopper pays instead of leaving.",
  moment: {
    trigger: "A shopper in Denver’s Sunnyside taps Pay at pickup at checkout for the 9K Cloud Nightfall, a $175 limited collab.",
    state: "Would rather pay at the store, and isn’t sure paying first is safe.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k-nightfall",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["8", "13"],
    },
    badges: ["Limited drop", "Final sale"],
    inline: {
      title: "About pay at pickup",
      at: "pay",
      option: "Pay at pickup",
      done: "Paying with **Apple Pay**. Tap Pay, then confirm **$191.01** with Face ID or Touch ID.",
    },
    checkout: {
      address: "Kite Club LoHi, 15th & Central",
      pickup: true,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
        { label: "Pay at pickup", note: "Not available for this order", icon: "store", off: true },
      ],
      placed: { order: "KC-20537", lines: ["Paid $191.01 with Apple Pay", "Receipt sent to your email", "A text when it’s ready at LoHi"] },
    },
    context: "Pay at pickup · 9K Cloud Nightfall",
    placeholder: "Ask about payment or pickup",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the note under pay at pickup, what covers a prepaid order, Apple Pay selected, the order placed.
    loop: { steps: [1, 2, 5, 6], pace: 0.78 },
    steps: [
      {
        caption: "A shopper in Denver’s Sunnyside reaches the payment step for the 9K Cloud Nightfall, a $175 limited collab, to pick up at the LoHi store.",
        page: { screen: "checkout", size: "10" },
        hold: 1800,
      },
      {
        caption: "They tap Pay at pickup, which is grayed out. A note opens under it to say why.",
        tap: "Pay at pickup",
        agent: "Pay at pickup isn’t available on limited drops or orders over **$150**. This pair is both, so it’s prepaid only.",
        chips: ["Is paying first safe?", "Why prepaid only?", "Pay with Apple Pay"],
        page: { fit: "ask" },
      },
      {
        caption: "They ask if paying first is safe. The chat opens with what covers every prepaid order.",
        tap: "Is paying first safe?",
        agent: "Yes, it’s safe. Here’s what you get when you pay first:",
        card: {
          type: "note",
          title: "Every prepaid order",
          lines: [
            "Your receipt the moment you pay",
            "A text when your pair is ready to pick up",
            "Try them on at the store, and swap the size if one’s in stock",
            "Every pair from the brand or its authorized distributor",
          ],
        },
        chips: ["Why prepaid only?", "Pay with Apple Pay"],
        page: { panel: "open" },
        hold: 4000,
      },
      {
        caption: "They ask why drops are prepaid only, and hear the reason.",
        tap: "Why prepaid only?",
        agent: "Drops sell out in minutes. With pay at pickup, bots and resellers could hold pairs without paying, then never show up. Paying first keeps the pairs for real buyers.",
        chips: ["Pay with Apple Pay"],
      },
      {
        caption: "They tap Pay with Apple Pay, and Crossword selects Apple Pay on the checkout behind the chat.",
        tap: "Pay with Apple Pay",
        agent: "Done, I’ve selected **Apple Pay**. I’ll step aside so you can pay.",
        page: { pay: "Apple Pay" },
      },
      {
        caption: "The chat steps aside, with Apple Pay selected and the Pay button ready.",
        page: { panel: "closed", fit: "done" },
        hold: 2000,
      },
      {
        caption: "They tap Pay and confirm with Face ID. The order goes through, and a text will say when the pair is ready at LoHi.",
        tap: "Pay $191.01",
        page: { placed: true },
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "The reason pay at pickup is off, under the option itself.",
      "What covers a prepaid order: the receipt, the message at pickup time and a size swap at the store.",
      "Apple Pay selected in one tap, without starting checkout again.",
    ],
    brand: [
      "Fewer checkouts lost at the pay-at-pickup limit.",
      "A prepaid rule shoppers understand, in your own words.",
      "Payment doubts settled at checkout, not by your support team later.",
    ],
  },
  steps: [
    {
      title: "It notices the tap",
      body: "When a shopper taps pay at pickup on an order that doesn’t qualify, or asks about it in the chat, Crossword opens a note under the option.",
    },
    {
      title: "It explains the limit",
      body: "The note gives your rule in a line, such as no pay at pickup on drops or over $150, and says which part this order meets.",
    },
    {
      title: "It answers the doubt",
      body: "Asked if paying first is safe, it lists what covers a prepaid order, from your own policies: the receipt, the pickup and who helps if something goes wrong.",
    },
    {
      title: "It switches the payment",
      body: "One tap selects Apple Pay, or another option, on the checkout. The shopper pays, and the order tracking specialist takes over from there.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Payment policy advisor",
    role: "Explains your payment rules at checkout, such as when pay at pickup is off, and moves the shopper to a way they can pay.",
    partners: [
      {
        name: "Payment recovery specialist",
        role: "Takes over if the payment fails, and holds the pair while the shopper tries again.",
      },
      {
        name: "Order tracking specialist",
        role: "Tells the shopper by text or WhatsApp when the order is ready to pick up, or sends tracking once it ships.",
      },
    ],
  },
  voices: {
    ask: "Why can’t I pay at pickup?",
    replies: [
      {
        brand: "kite-club",
        text: "Drops and orders over $150 are prepaid, so bots can’t hold pairs they never pay for. Apple Pay takes a few seconds, and we’ll text you when it’s ready.",
      },
      {
        brand: "velvet-monsoon",
        text: "Orders above $150 are paid online, so that we never set a piece aside at the atelier for someone who may not come for it. You may pay by card, Apple Pay or PayPal, and the receipt reaches you at once.",
      },
      {
        brand: "kestrel-run",
        text: "Pay at pickup stops at $150, and your cart is $175. Apple Pay takes under a minute, and we’ll text you when it’s ready at our Boulder store.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The checkout’s payment step, under the pay-at-pickup option",
      when: ["Taps pay at pickup on an order that doesn’t qualify", "Asks about paying at pickup in the chat"],
    },
    welcome: "Pay at pickup isn’t available on limited drops or orders over $150. This pair is both, so it’s prepaid only.",
    starters: ["Is paying first safe?", "Why prepaid only?", "Pay with Apple Pay"],
    proactive: [
      {
        when: "The order is over $150 but not a drop",
        says: "Pay at pickup covers orders up to $150, so this one is prepaid. Cards, Apple Pay and PayPal all work.",
      },
      {
        when: "The shopper asks if paying first is safe",
        says: "Yes, it’s safe. Every prepaid order gets the receipt the moment you pay, a text when it’s ready, and a size swap at the store if one’s in stock.",
      },
      {
        when: "The shopper taps Pay with Apple Pay",
        says: "Done, I’ve selected Apple Pay. I’ll step aside so you can pay.",
      },
    ],
    goal: "The shopper pays by card, Apple Pay or PayPal instead of leaving the checkout.",
    handoff:
      "Once the shopper pays, the order tracking specialist tells them by text or WhatsApp when the order is ready to pick up. If the payment fails, the payment recovery specialist takes over and holds the pair while the shopper tries again.",
    platforms: ["A note on your checkout’s payment step, on desktop and phone", "Your site’s chat"],
    data: [
      "Your pay-at-pickup rules: the order limit, and the products it doesn’t cover",
      "Which products are limited drops or collaborations",
      "The payment options on your checkout",
      "Your policies on receipts, pickup and support",
    ],
    controls: [
      "The order limit, and which products are prepaid only",
      "Which payment option it offers first",
      "What it says about paying first, from your own policies",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-failed-payment-recovery", "apparel-split-payments", "apparel-final-sale-explained"],
  faq: [
    {
      q: "Does Crossword decide when pay at pickup is off?",
      a: "No. Your rules decide, such as an order limit or a list of products. Crossword reads them, explains them to the shopper, and never offers pay at pickup where your checkout doesn’t.",
    },
    {
      q: "When does the note show?",
      a: "When a shopper taps pay at pickup on an order that doesn’t qualify, or asks about it in the chat. A shopper whose order can be paid at pickup never sees it.",
    },
    {
      q: "Does it cover large orders that aren’t drops?",
      a: "Yes. The note names the rule the order meets, such as an order over $150, and offers the same ways to pay first.",
    },
    {
      q: "What does it say about paying first?",
      a: "Only what your policies say, such as when the receipt arrives, how pickup works and who helps if something goes wrong. You write those lines, and it promises nothing beyond them.",
    },
    {
      q: "Can it select Apple Pay for the shopper?",
      a: "Yes, or any other option on your checkout. When the shopper taps Pay with Apple Pay, Crossword selects it. The shopper still taps Pay and confirms with Face ID or Touch ID.",
    },
    {
      q: "What if the payment fails?",
      a: "The payment recovery specialist takes over. It explains what happened, holds the pair for 10 minutes and sends a link to try again.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team reads your pay-at-pickup rules and payment options, writes the note and replies with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
