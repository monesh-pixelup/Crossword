import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-03, split payments on big carts (the board's "Checkout & Payment Advisory Concierge",
 * AGENT-CHK-FINANCE): a shopper in Denver's Capitol Hill with a $174.64 order (the $160 9K Cloud with Denver's sales
 * tax) waits on the payment step without picking an option, and a note above the options offers four interest-free
 * payments or monthly payments. The chat shows the plan and the monthly terms, then selects the split plan, and the
 * shopper pays the first part. Shown on Kite Club with the Velo Nine 9K Cloud; every brand, shoe and plan is made up.
 * The board's note above the options, its three chips and its example (₹15,999 in three payments of ₹5,333, here
 * $174.64 in four of $43.66, as US pay-later plans split it) are kept; its card EMI becomes monthly payments, and its
 * UPI question becomes the one US shoppers ask, whether the plan checks their credit. The real pay-later providers and
 * gateways it names are left out; the plan is simply "Pay in 4", and the chat says the provider checks eligibility
 * first. Pay at pickup isn't listed, since the order ships to the shopper's home.
 */
export const apparelSplitPayments: JourneyPage = {
  slug: "apparel-split-payments",
  seo: {
    title: "Offer Pay in 4 and monthly payments on big carts at checkout",
    description:
      "When a shopper pauses on the payment step of a large order, Crossword offers four interest-free payments or monthly payments, and selects the plan they pick.",
  },
  h1: "Help shoppers pay for a big order over time",
  answer:
    "When a shopper waits on the payment step of a large order, Crossword opens a note above the payment options. It offers the store’s own plans, such as four interest-free payments or monthly payments, shows what each payment comes to, and selects the one the shopper picks, so the order goes through.",
  moment: {
    trigger: "A shopper in Denver’s Capitol Hill has spent a minute on the payment step for the 9K Cloud, $174.64 with tax, without picking an option.",
    state: "Wants the pair, but would rather not pay $174.64 in one go.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
    },
    badges: ["Bestseller"],
    inline: {
      title: "Pay over time",
      at: "pay",
      done: "Paying with **Pay in 4**: **$43.66** today, then three more, 2 weeks apart.",
    },
    checkout: {
      address: "Home · Capitol Hill, Denver 80218",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "Pay in 4", note: "$43.66 today, no interest", icon: "later", due: 43.66 },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "KC-20561", lines: ["Paid $43.66 today", "$43.66 due every 2 weeks, three more times", "Tracking by text within 24 hours"] },
    },
    context: "Paying over time · 9K Cloud",
    placeholder: "Ask about payment or delivery",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the note above the options, the Pay in 4 plan, the plan selected, the first payment made.
    loop: { steps: [1, 2, 5, 6], pace: 0.86 },
    steps: [
      {
        caption: "A shopper in Denver’s Capitol Hill reaches the payment step for the 9K Cloud, $174.64 with tax, and stops to think.",
        page: { screen: "checkout", size: "11" },
        hold: 1800,
      },
      {
        caption: "A minute passes with no option picked. A note opens above the payment options.",
        agent: "Prefer not to pay **$174.64** at once? Split it into **4 payments** with no interest, or pay monthly.",
        chips: ["How Pay in 4 works", "Monthly payments", "Does it check my credit?"],
        page: { fit: "ask" },
      },
      {
        caption: "They tap How Pay in 4 works. The chat opens with what they’d pay, and when.",
        tap: "How Pay in 4 works",
        agent: "Here’s how **$174.64** splits, with no interest:",
        card: {
          type: "fit",
          title: "Pay in 4",
          rows: [
            ["Today", "$43.66"],
            ["In 2 weeks", "$43.66"],
            ["In 4 weeks", "$43.66"],
            ["In 6 weeks", "$43.66"],
          ],
          verdict: "$174.64 in all, no interest",
        },
        chips: ["Pay in 4", "Monthly payments"],
        page: { panel: "open" },
        hold: 3400,
      },
      {
        caption: "They ask about monthly payments, and hear what those cost.",
        tap: "Monthly payments",
        agent: "Monthly payments spread it over **6 or 12 months**, about **$29** or **$15** a month. Depending on your credit, the provider may add interest. Pay in 4 never does.",
        chips: ["Pay in 4"],
      },
      {
        caption: "They tap Pay in 4, and Crossword selects it on the checkout behind the chat.",
        tap: "Pay in 4",
        agent: "Done, I’ve selected **Pay in 4**. You’ll pay **$43.66** today, after a quick eligibility check.",
        page: { pay: "Pay in 4" },
      },
      {
        caption: "The chat steps aside. The Pay button now asks for $43.66, the first of four payments.",
        page: { panel: "closed", fit: "done" },
        hold: 2000,
      },
      {
        caption: "They tap Pay $43.66 and pass the eligibility check. The order goes through, with three payments to come.",
        tap: "Pay $43.66",
        page: { placed: true },
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "The ways to pay over time, shown before they give up on the order.",
      "What each payment comes to, worked out for their order.",
      "The plan selected in one tap, without leaving the checkout.",
    ],
    brand: [
      "Fewer large orders left on the payment step.",
      "The plans your checkout already has, seen by the shoppers who need them.",
      "Large orders completed without offering a discount.",
    ],
  },
  steps: [
    {
      title: "It notices the pause",
      body: "When a shopper with a large order stays on the payment step for a minute without picking an option, Crossword opens a note above the options.",
    },
    {
      title: "It offers ways to pay over time",
      body: "The note names the plans your checkout has, such as four interest-free payments or monthly payments, for this order’s total.",
    },
    {
      title: "It works out the amounts",
      body: "Asked about a plan, it shows each payment and when it’s due, and says when the provider may add interest or check eligibility.",
    },
    {
      title: "It selects the plan",
      body: "One tap selects the plan on the checkout. The shopper pays the first part, and the order goes through.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Payment advisor",
    role: "Shows the ways to pay that suit a large order, such as Pay in 4 and monthly payments, and selects the one the shopper picks.",
    partners: [
      {
        name: "Payment recovery specialist",
        role: "Takes over if a payment fails, and holds the pair while the shopper tries again.",
      },
      {
        name: "Payment policy advisor",
        role: "Explains why pay at pickup is off for large orders and limited drops.",
      },
    ],
  },
  voices: {
    ask: "Can I pay for these in parts?",
    replies: [
      {
        brand: "kite-club",
        text: "Yep. Pay in 4 means $43.66 today and the same every 2 weeks after, no interest. Or spread it monthly over 6 or 12 months.",
      },
      {
        brand: "velvet-monsoon",
        text: "Certainly. You may pay in four parts, two weeks apart, with no interest, or spread the amount over six or twelve months.",
      },
      {
        brand: "kestrel-run",
        text: "Yes. Four payments of $43.66, 2 weeks apart, zero interest. Or 12 monthly payments of about $15.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The checkout’s payment step, above the payment options",
      when: ["A minute on the payment step, on an order over $120, with no option picked", "Asks about paying later in the chat"],
    },
    welcome: "Prefer not to pay $174.64 at once? Split it into 4 payments with no interest, or pay monthly.",
    starters: ["How Pay in 4 works", "Monthly payments", "Does it check my credit?"],
    proactive: [
      {
        when: "The shopper asks if it checks their credit",
        says: "Pay in 4 runs a soft check when you pick it, which doesn’t affect your credit score. It takes a few seconds.",
      },
      {
        when: "The shopper asks if paying online is safe",
        says: "Every payment goes through an encrypted payment gateway. We never see your full card number.",
      },
      {
        when: "The shopper taps Pay in 4",
        says: "Done, I’ve selected Pay in 4. You’ll pay $43.66 today, after a quick eligibility check.",
      },
    ],
    goal: "The shopper completes a large order, paying over time if they prefer.",
    handoff:
      "If a payment fails, the payment recovery specialist takes over with the pair held. Questions about paying at pickup go to the payment policy advisor.",
    platforms: ["A note on your checkout’s payment step, on desktop and phone", "Your site’s chat"],
    data: [
      "The order total, and how long the shopper has been on the payment step",
      "The pay-over-time plans your checkout offers",
      "Your payment options at checkout",
    ],
    controls: [
      "The order total, and the wait, before the note shows",
      "Which plans it offers, and in what order",
      "Whether it shows the amounts of each payment",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-pay-at-pickup", "apparel-failed-payment-recovery", "apparel-delivery-date-by-zip-code"],
  faq: [
    {
      q: "Where do the plans come from?",
      a: "From your checkout. Crossword offers only the pay-over-time plans your payment provider already gives your shoppers, with the amounts worked out for each order.",
    },
    {
      q: "When does the note show?",
      a: "On orders over an amount you choose, such as $120, when the shopper spends a minute on the payment step without picking an option. A shopper who picks an option right away never sees it.",
    },
    {
      q: "Does it work out the amounts?",
      a: "Yes. It splits the order total over the plan’s length, the way your provider shows it, and says when the provider may add interest.",
    },
    {
      q: "Is there a credit check?",
      a: "Your provider checks eligibility when the shopper picks a plan, usually in seconds. Crossword says so before the shopper taps Pay.",
    },
    {
      q: "Can it select the plan for the shopper?",
      a: "Yes. One tap selects it on the checkout. The shopper still pays the first part and passes the provider’s check.",
    },
    {
      q: "What if the payment fails?",
      a: "The payment recovery specialist takes over. It explains what happened, holds the pair for 10 minutes and sends a link to try again.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team reads your payment options and plans, writes the note and replies with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
