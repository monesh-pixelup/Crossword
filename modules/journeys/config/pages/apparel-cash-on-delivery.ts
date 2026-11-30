import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-05, cash on delivery explained (the board's "Payment Policy Advisor", AGENT-PAY-ADVISOR): a shopper taps
 * cash on delivery at checkout on a limited drop over ₹15,000, and a note under the option says why it's off. The chat
 * answers whether paying first is safe and why drops are prepaid, then selects UPI, and the shopper pays. Shown on Kite
 * Club with the 9K Cloud Nightfall, the collab from the final-sale page (MOFU-08); every brand, shoe and policy is made
 * up. The board's limit (limited drops and orders over ₹15,000), its note under the option, its three chips, the
 * reason, the four things that cover a prepaid order and the move to UPI are kept. Its welcome line (a failed payment)
 * belongs to BOFU-04, so the note opens with the limit instead; its "Tier-Zero retail partner" becomes the store's own
 * rule that every pair comes from the brand or its distributor; and the real UPI apps it names are left out.
 */
export const apparelCashOnDelivery: JourneyPage = {
  slug: "apparel-cash-on-delivery",
  seo: {
    title: "Explain cash on delivery (COD) limits at checkout",
    description:
      "When a shopper picks cash on delivery on a limited drop, Crossword explains the limit, shows what covers a prepaid order, and selects UPI for them.",
  },
  h1: "Keep the order when cash on delivery isn’t an option",
  answer:
    "When a shopper picks cash on delivery on a limited drop or a large order, Crossword opens a short note under the option. It explains the limit and shows what covers a prepaid order: an invoice at once, tracking on WhatsApp and the store’s own support. One tap selects UPI, so the shopper pays instead of leaving.",
  moment: {
    trigger: "A shopper in Ahmedabad taps Cash on delivery at checkout for the 9K Cloud Nightfall, a ₹17,499 limited collab.",
    state: "Trusts cash on delivery more than paying online, and isn’t sure paying first is safe.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k-nightfall",
    sizes: {
      label: "Select size (UK)",
      options: ["6", "7", "8", "9", "10", "11", "12"],
      soldOut: ["7", "12"],
    },
    badges: ["Limited drop", "Final sale"],
    inline: {
      title: "About cash on delivery",
      at: "pay",
      option: "Cash on delivery",
      done: "Paying by **UPI**. After you tap Pay, approve **₹17,499** in your UPI app.",
    },
    checkout: {
      address: "Home · 12 Satellite Road, Ahmedabad 380015",
      options: [
        { label: "UPI", note: "From any UPI app", icon: "upi" },
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Net banking", note: "Through your bank’s site", icon: "bank" },
        { label: "Cash on delivery", note: "Not available for this order", icon: "cash", off: true },
      ],
      placed: { order: "KC-20537", lines: ["Paid ₹17,499 by UPI", "Invoice sent to your email", "Tracking on WhatsApp within 24 hours"] },
    },
    context: "Cash on delivery · 9K Cloud Nightfall",
    placeholder: "Ask about payment or delivery",
    note: "Free express delivery in 2 to 4 days",
    // The hero's loop: the note under cash on delivery, what covers a prepaid order, UPI selected, the order placed.
    loop: { steps: [1, 2, 5, 6], pace: 0.78 },
    steps: [
      {
        caption: "A shopper in Ahmedabad reaches the payment step for the 9K Cloud Nightfall, a limited collab at ₹17,499.",
        page: { screen: "checkout", size: "9" },
        hold: 1800,
      },
      {
        caption: "They tap Cash on delivery, which is greyed out. A note opens under it to say why.",
        tap: "Cash on delivery",
        agent: "Cash on delivery isn’t available on limited drops or orders over **₹15,000**. This pair is both, so it’s prepaid only.",
        chips: ["Is paying first safe?", "Why prepaid only?", "Pay by UPI"],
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
            "Your invoice the moment you pay",
            "Tracking on WhatsApp within 24 hours",
            "Help from our own team, not a marketplace",
            "Every pair from the brand or its authorized distributor",
          ],
        },
        chips: ["Why prepaid only?", "Pay by UPI"],
        page: { panel: "open" },
        hold: 4000,
      },
      {
        caption: "They ask why drops are prepaid only, and hear the reason.",
        tap: "Why prepaid only?",
        agent: "Drops sell out in minutes. With cash on delivery, bots and resellers could hold pairs without paying, then refuse them at the door. Paying first keeps the pairs for real buyers.",
        chips: ["Pay by UPI"],
      },
      {
        caption: "They tap Pay by UPI, and Crossword selects UPI on the checkout behind the chat.",
        tap: "Pay by UPI",
        agent: "Done, I’ve selected **UPI**. I’ll step aside so you can pay.",
        page: { pay: "UPI" },
      },
      {
        caption: "The chat steps aside, with UPI selected and the Pay button ready.",
        page: { panel: "closed", fit: "done" },
        hold: 2000,
      },
      {
        caption: "They tap Pay and approve the payment in their UPI app. The order goes through, and tracking will follow on WhatsApp.",
        tap: "Pay ₹17,499",
        page: { placed: true },
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "The reason cash on delivery is off, under the option itself.",
      "What covers a prepaid order: the invoice, tracking and the store’s own help.",
      "UPI selected in one tap, without starting checkout again.",
    ],
    brand: [
      "Fewer checkouts lost at the cash-on-delivery limit.",
      "A prepaid rule shoppers understand, in your own words.",
      "Payment doubts settled at checkout, not by your support team later.",
    ],
  },
  steps: [
    {
      title: "It notices the tap",
      body: "When a shopper taps cash on delivery on an order that doesn’t qualify, or asks about it in the chat, Crossword opens a note under the option.",
    },
    {
      title: "It explains the limit",
      body: "The note gives your rule in a line, such as no cash on delivery on drops or over ₹15,000, and says which part this order meets.",
    },
    {
      title: "It answers the doubt",
      body: "Asked if paying first is safe, it lists what covers a prepaid order, from your own policies: the invoice, tracking and who helps if something goes wrong.",
    },
    {
      title: "It switches the payment",
      body: "One tap selects UPI on the checkout. The shopper pays, and the order tracking specialist takes over from there.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Payment policy advisor",
    role: "Explains your payment rules at checkout, such as when cash on delivery is off, and moves the shopper to a way they can pay.",
    partners: [
      {
        name: "Payment recovery specialist",
        role: "Takes over if the payment fails, and holds the pair while the shopper tries again.",
      },
      {
        name: "Order tracking specialist",
        role: "Sends tracking on WhatsApp once the shopper has paid.",
      },
    ],
  },
  voices: {
    ask: "Why can’t I pay cash on delivery?",
    replies: [
      {
        brand: "kite-club",
        text: "Drops and orders over ₹15,000 are prepaid, so bots can’t hold pairs they never pay for. UPI takes a few seconds, and your tracking comes on WhatsApp.",
      },
      {
        brand: "velvet-monsoon",
        text: "Orders above ₹15,000 are prepaid, so that we never set a handwoven piece aside for a parcel someone may refuse at the door. You may pay by UPI, card or net banking, and the invoice reaches you at once.",
      },
      {
        brand: "kestrel-run",
        text: "Cash on delivery stops at ₹15,000, and your cart is ₹17,499. Pay by UPI and it’s done in under a minute, with tracking on WhatsApp within 24 hours.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The checkout’s payment step, under the cash-on-delivery option",
      when: ["Taps cash on delivery on an order that doesn’t qualify", "Asks about cash on delivery in the chat"],
    },
    welcome: "Cash on delivery isn’t available on limited drops or orders over ₹15,000. This pair is both, so it’s prepaid only.",
    starters: ["Is paying first safe?", "Why prepaid only?", "Pay by UPI"],
    proactive: [
      {
        when: "The order is over ₹15,000 but not a drop",
        says: "Cash on delivery covers orders up to ₹15,000, so this one is prepaid. UPI, cards and net banking all work.",
      },
      {
        when: "The shopper asks if paying first is safe",
        says: "Yes, it’s safe. Every prepaid order gets the invoice the moment you pay, tracking on WhatsApp within 24 hours and help from our own team.",
      },
      {
        when: "The shopper taps Pay by UPI",
        says: "Done, I’ve selected UPI. I’ll step aside so you can pay.",
      },
    ],
    goal: "The shopper pays by UPI, card or net banking instead of leaving the checkout.",
    handoff:
      "Once the shopper pays, the order tracking specialist sends tracking on WhatsApp. If the payment fails, the payment recovery specialist takes over and holds the pair while the shopper tries again.",
    platforms: ["A note on your checkout’s payment step, on desktop and phone", "Your site’s chat"],
    data: [
      "Your cash-on-delivery rules: the order limit, and the products it doesn’t cover",
      "Which products are limited drops or collaborations",
      "The payment options on your checkout",
      "Your policies on invoices, tracking and support",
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
      q: "Does Crossword decide when cash on delivery is off?",
      a: "No. Your rules decide, such as an order limit or a list of products. Crossword reads them, explains them to the shopper, and never offers cash on delivery where your checkout doesn’t.",
    },
    {
      q: "When does the note show?",
      a: "When a shopper taps cash on delivery on an order that doesn’t qualify, or asks about it in the chat. A shopper whose order can use cash on delivery never sees it.",
    },
    {
      q: "Does it cover large orders that aren’t drops?",
      a: "Yes. The note names the rule the order meets, such as an order over ₹15,000, and offers the same ways to pay first.",
    },
    {
      q: "What does it say about paying first?",
      a: "Only what your policies say, such as when the invoice arrives, how tracking works and who helps if something goes wrong. You write those lines, and it promises nothing beyond them.",
    },
    {
      q: "Can it select UPI for the shopper?",
      a: "Yes. When the shopper taps Pay by UPI, Crossword selects it on the checkout. The shopper still taps Pay and approves the payment in their UPI app.",
    },
    {
      q: "What if the UPI payment fails?",
      a: "The payment recovery specialist takes over. It explains what happened, holds the pair for 10 minutes and sends a link to try again.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team reads your cash-on-delivery rules and payment options, writes the note and replies with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
