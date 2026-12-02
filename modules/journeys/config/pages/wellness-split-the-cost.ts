import type { JourneyPage } from "../../lib/types";

/**
 * Wellness BOFU-03, split the cost of a three-month supply (the board's "High-Value Regimen Hesitation & Split-Payment
 * Financing", its "Regimen Investment & Payment Flexibility Specialist", run by its Healthcare Financing Advisor,
 * AGENT-FINANCE-01): on a Wednesday in late May, a river guide in Denver's Ruby Hill reaches Daygrove's payment step
 * with three pouches of Rise Gummies, enough for a summer on the Arkansas River: $102, $111.33 with tax. Above the ways
 * to pay, the store's line says orders over $100 split into 3 monthly payments with no interest. They stay there for
 * 30 seconds without picking one, and a message rises over the chat button. The chat shows the three payments of
 * $37.11, works out what the pouches cost a day ($1.13, or $1.24 with tax, at two gummies a day for 90 days), says how
 * they can pay and that the payment page is encrypted, and picks the plan. They pay $37.11 today, and all three pouches
 * ship. Shown on Daygrove, a Denver brand; every brand, product, plan and person is made up.
 *
 * Kept from the board: the trigger (an order over $100, and 30 seconds on the payment step), the store's line above the
 * ways to pay (its "dynamic financing banner"), 3 monthly payments with no interest and no fees, its three questions
 * (the payments, the cost per day, and the ways to pay: in the setup's conversation starters and in the demo's chips),
 * the cost per day, the encrypted payment page, the order shipping once the first payment is made, and the hand-off to
 * payment recovery if the payment page fails. Its banner, "Invest in Your Health: 3 Interest-Free Monthly Installments
 * Available", becomes the store's own plain line, "Orders over $100 split into 3 monthly payments, no interest", as a
 * pay-later provider has stores show it; Crossword doesn't draw it. Its welcome ("an investment in your daily quality
 * of life") becomes the message's plain offer. Its cost per day ("just $5 per day, less than the price of a single
 * specialty coffee, but delivering clean cellular energy, sharper memory, and zero afternoon burnout") keeps the sum
 * and drops the coffee and the claims: $102 for 90 days, at two gummies a day. Its example (₹8,999 in 3 payments of
 * ₹2,999) becomes $111.33 in 3 of $37.11. The providers and gateways it names (Simpl, PayLater, UPI, net banking) go:
 * the plan is simply 3 monthly payments, the provider checks eligibility when it's picked, and the ways to pay are the
 * store's own (card, Apple Pay, PayPal). Its "256-bit bank-grade encryption" becomes an encrypted payment page, with no
 * figure the store can't stand behind. Mine alone: the river guide and the summer on the river, three pouches in place
 * of a bundle (Daygrove sells none), and the payment.
 */
export const wellnessSplitTheCost: JourneyPage = {
  slug: "wellness-split-the-cost",
  seo: {
    title: "Split a big wellness order into monthly payments at checkout",
    description:
      "When a shopper stops on the payment step of a large order, Crossword shows what it costs a day and splits it into your interest-free monthly payments.",
  },
  h1: "Split the cost of a three-month supply into monthly payments",
  answer:
    "When a shopper stops on the payment step of an order over $100, Crossword’s message over the chat button offers to split it. The chat shows your interest-free monthly payments for that total, works out what the order costs a day, and picks the plan in one tap, so the order ships today.",
  moment: {
    trigger: "A river guide in Denver’s Ruby Hill has spent 30 seconds on the payment step for three pouches of Rise Gummies, $111.33 with tax.",
    state: "Wants three months’ worth before a summer on the river, but not $111.33 in one go.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    badges: ["No caffeine", "Lab tested"],
    qty: 3,
    inline: { title: "" },
    // 30 seconds on the payment step of an order over $100, with no way to pay picked: a message rises over the orb.
    nudge: { text: "Hi!\nRather not pay $111.33 at once? Split it into 3 payments, no interest.", ctas: ["Ask me anything", "See the split"], at: 1 },
    checkout: {
      address: "Home · Ruby Hill, Denver 80223",
      offer: "Orders over $100 split into 3 monthly payments, no interest",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
        { label: "3 monthly payments", note: "$37.11 today, no interest", icon: "later", due: 37.11 },
      ],
      placed: {
        order: "DG-33027",
        lines: ["Paid $37.11 today", "$37.11 due in a month and in 2 months", "All three pouches ship today"],
      },
    },
    context: "Checkout · Payment",
    placeholder: "Ask about payment or delivery",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the message over the orb, the three payments, the cost per day, then the plan picked behind.
    loop: { steps: [1, 2, 3, 6], pace: 0.8 },
    // The still frame: the three payments, beside the payment step.
    poster: 2,
    steps: [
      {
        caption:
          "On a Wednesday in late May, a river guide in Denver’s Ruby Hill reaches Daygrove’s payment step with three pouches of Rise Gummies, enough for a summer on the Arkansas River: $111.33 with tax. Above the ways to pay, the store’s line says orders over $100 split into 3 monthly payments.",
        page: { screen: "checkout" },
        time: "12:40 PM",
        hold: 3200,
      },
      {
        caption: "They stay on the payment step for 30 seconds without picking a way to pay. Crossword’s message rises over the chat button.",
        hold: 2400,
      },
      {
        caption: "They tap See the split. The chat opens with what they’d pay, and when.",
        tap: "See the split",
        agent: "Here’s how **$111.33** splits, with no interest and no fees:",
        card: {
          type: "fit",
          title: "3 monthly payments",
          rows: [
            ["Today", "$37.11"],
            ["In a month", "$37.11"],
            ["In 2 months", "$37.11"],
          ],
          verdict: "All three pouches ship today",
        },
        chips: ["Cost per day", "Ways to pay", "3 monthly payments"],
        match: "3 monthly payments",
        page: { panel: "open" },
        time: "12:41 PM",
        hold: 3400,
      },
      {
        caption: "They ask what it costs a day. Three pouches last 90 days at two gummies a day: about $1.13 a day.",
        tap: "Cost per day",
        agent: "Three pouches last **90 days** at two gummies a day:",
        card: {
          type: "fit",
          title: "Cost per day",
          rows: [
            ["3 pouches", "$102"],
            ["At 2 gummies a day", "90 days"],
            ["A day", "$1.13"],
          ],
          verdict: "$1.24 a day with tax",
        },
        chips: ["Ways to pay", "3 monthly payments"],
        match: "3 monthly payments",
        hold: 3400,
      },
      {
        caption: "They ask how they can pay. The chat names the store’s ways, and says the payment page is encrypted.",
        tap: "Ways to pay",
        agent:
          "Card, Apple Pay or PayPal, or **3 monthly payments** with no interest. Every payment goes through an encrypted payment page, and we never see your full card number.",
        chips: ["3 monthly payments"],
        match: "3 monthly payments",
        hold: 3200,
      },
      {
        caption: "They tap 3 monthly payments, and Crossword picks it on the checkout behind the chat.",
        tap: "3 monthly payments",
        agent: "Done, I’ve picked **3 monthly payments**. You’ll pay **$37.11** today, after a quick check by the payment provider, and all three pouches ship today.",
        page: { pay: "3 monthly payments" },
        time: "12:42 PM",
        hold: 3000,
      },
      {
        caption: "The chat steps aside. The Pay button now asks for $37.11, the first of three payments.",
        page: { panel: "closed" },
        hold: 2200,
      },
      {
        caption: "They pay $37.11 and pass the provider’s check. The order goes through, with two payments to come and all three pouches on their way.",
        tap: "Pay $37.11",
        page: { placed: true },
        time: "12:43 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "What three months cost a day, worked out for their order.",
      "Three payments with no interest, shown before they give up on the order.",
      "The plan picked in one tap, and the whole order on its way today.",
    ],
    brand: [
      "Fewer large orders left on the payment step.",
      "Your payment plans, seen by the shoppers who need them.",
      "Bigger orders completed without a discount.",
    ],
  },
  steps: [
    {
      title: "It notices the pause",
      body: "When a shopper with an order over $100 stays on the payment step for 30 seconds without picking a way to pay, Crossword’s message rises over the chat button.",
    },
    {
      title: "It shows the payments",
      body: "The chat lays out your monthly payments for this order’s total: what’s due today, what’s due later, and that the order ships once the first is paid.",
    },
    {
      title: "It works out the cost per day",
      body: "From how long each product lasts at its daily serving, it says what the order costs a day, with and without tax, and makes no other claim.",
    },
    {
      title: "It picks the plan",
      body: "One tap picks the plan on the checkout. The shopper pays the first part after the provider’s check, and the order goes through.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Payment advisor",
    role: "Shows what a large order costs a day and how your payment plans split it, and picks the plan the shopper wants on the checkout.",
    partners: [
      {
        name: "Payment recovery specialist",
        role: "Takes over if a payment fails or the payment page times out, with the order saved.",
      },
      {
        name: "Subscription advisor",
        role: "Takes a shopper who asks about subscribing instead, and what it saves.",
      },
    ],
  },
  voices: {
    ask: "Can I pay for this over time?",
    replies: [
      {
        brand: "daygrove",
        text: "Yes! Orders over $100 split into 3 monthly payments with no interest. For three pouches of Rise, that’s $37.11 today, and all three ship today.",
      },
      {
        brand: "tendloop",
        text: "Yes. Any order over $100 can be paid in 3 monthly payments, no interest. The first is due today, and your order ships once it goes through.",
      },
      {
        brand: "alderday",
        text: "You can. Over $100, it splits into 3 monthly payments with no interest, and I can work out what your order comes to a day, too.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The checkout’s payment step, beside the ways to pay, on desktop and phone",
      when: ["Stays on the payment step for 30 seconds, on an order over $100, without picking a way to pay", "Asks about paying over time in the chat"],
    },
    welcome: "Hi! Rather not pay it all at once? Ask me how our 3 monthly payments work, or what your order costs a day.",
    starters: ["Show the 3 payments", "Cost per day", "Ways to pay"],
    proactive: [
      {
        when: "The shopper stays on the payment step for 30 seconds, on an order over $100",
        says: "Rather not pay $111.33 at once? Split it into 3 payments, no interest.",
      },
      {
        when: "The shopper asks what it costs a day",
        says: "Three pouches last 90 days at two gummies a day, so $102 comes to about $1.13 a day, or $1.24 with tax.",
      },
      {
        when: "The shopper asks how they can pay",
        says: "Card, Apple Pay or PayPal, or 3 monthly payments with no interest. Every payment goes through an encrypted payment page, and we never see your full card number.",
      },
      {
        when: "The shopper picks 3 monthly payments",
        says: "Done, I’ve picked 3 monthly payments. You’ll pay $37.11 today, after a quick check by the payment provider, and all three pouches ship today.",
      },
    ],
    goal: "The shopper completes a large order, paying over time if they prefer.",
    handoff:
      "If a payment fails or the payment page times out, the payment recovery specialist takes over with the order saved. A shopper who asks about subscribing instead goes to the subscription advisor.",
    platforms: ["A message over the chat button, on your checkout’s payment step, on desktop and phone", "Crossword’s chat on your site"],
    data: [
      "The order total, and how long the shopper has been on the payment step",
      "Your payment plans: how many payments, how far apart, and from what total",
      "How long each product lasts at its daily serving",
    ],
    controls: [
      "The total and the pause that bring up the message",
      "Which plans it offers, and the words it uses for them",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-subscribe-without-the-trap", "wellness-heat-safe-shipping", "wellness-routine-builder"],
  faq: [
    {
      q: "Which payment plans can it offer?",
      a: "The ones your checkout already has through your pay-later provider: here, 3 monthly payments with no interest on orders over $100. It never makes up a plan or a rate.",
    },
    {
      q: "Does it check the shopper’s credit?",
      a: "Crossword doesn’t. Your pay-later provider runs its own quick check when the shopper picks the plan, as it would without the chat.",
    },
    {
      q: "How does it work out the cost per day?",
      a: "From how long each product lasts at its daily serving, which you give it: three pouches of 60 gummies, at two a day, last 90 days. It says what that comes to a day, with and without tax.",
    },
    {
      q: "Will it offer the plan to everyone?",
      a: "No. The message shows on orders over the total you set, after the shopper stops on the payment step, and the chat picks a plan only when the shopper asks for it.",
    },
    {
      q: "Does the order wait until it’s paid off?",
      a: "No. It ships once the first payment goes through, as your provider’s plan works.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your checkout and your payment plans, loads how long each product lasts, writes the answers with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
