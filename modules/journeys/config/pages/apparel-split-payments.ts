import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-03, split payments on big carts (the board's "Checkout & Payment Advisory Concierge", AGENT-CHK-FINANCE):
 * a shopper with a ₹15,999 order waits on the payment step without picking an option, and a note above the options
 * offers three interest-free payments or card EMI. The chat shows the plan and the EMI terms, then selects the split
 * plan, and the shopper pays the first part. Shown on Kite Club with the Velo Nine 9K Cloud; every brand, shoe and plan
 * is made up. The board's note above the options, its three chips, its example (₹15,999 in three payments of ₹5,333),
 * its card EMI and its UPI question are kept. The real pay-later provider, gateways and UPI apps it names are left out;
 * the plan is simply "Split in 3", and the chat says the provider checks eligibility first. Cash on delivery isn't
 * listed, since Kite Club doesn't offer it over ₹15,000 (see the cash on delivery page, BOFU-05).
 */
export const apparelSplitPayments: JourneyPage = {
  slug: "apparel-split-payments",
  seo: {
    title: "Offer split payments and EMI on big carts at checkout",
    description:
      "When a shopper pauses on the payment step of a large order, Crossword offers three interest-free payments or card EMI, and selects the plan they pick.",
  },
  h1: "Help shoppers pay for a big order over time",
  answer:
    "When a shopper waits on the payment step of a large order, Crossword opens a note above the payment options. It offers the store’s own plans, such as three interest-free payments or card EMI, shows what each costs a month, and selects the one the shopper picks, so the order goes through.",
  moment: {
    trigger: "A shopper in Kolkata has spent a minute on the payment step for the 9K Cloud, ₹15,999, without picking an option.",
    state: "Wants the pair, but would rather not pay ₹15,999 in one go.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k",
    sizes: {
      label: "Select size (UK)",
      options: ["6", "7", "8", "9", "10", "11", "12"],
    },
    badges: ["Best seller"],
    inline: {
      title: "Pay over time",
      at: "pay",
      done: "Paying with **Split in 3**: **₹5,333** today, then two more 30 days apart.",
    },
    checkout: {
      address: "Home · Ballygunge Place, Kolkata 700019",
      options: [
        { label: "UPI", note: "From any UPI app", icon: "upi" },
        { label: "Card", note: "Credit or debit, EMI available", icon: "card" },
        { label: "Split in 3", note: "₹5,333 today, no interest", icon: "later", due: 5333 },
        { label: "Net banking", note: "Through your bank’s site", icon: "bank" },
      ],
      placed: { order: "KC-20561", lines: ["Paid ₹5,333 today", "₹5,333 due in 30 days, and again in 60", "Tracking on WhatsApp within 24 hours"] },
    },
    context: "Paying over time · 9K Cloud",
    placeholder: "Ask about payment or delivery",
    note: "Free express delivery in 2 to 4 days",
    // The hero's loop: the note above the options, the 3-month plan, the plan selected, the first payment made.
    loop: { steps: [1, 2, 5, 6], pace: 0.86 },
    steps: [
      {
        caption: "A shopper in Kolkata reaches the payment step for the 9K Cloud, ₹15,999, and stops to think.",
        page: { screen: "checkout", size: "10" },
        hold: 1800,
      },
      {
        caption: "A minute passes with no option picked. A note opens above the payment options.",
        agent: "Prefer not to pay **₹15,999** at once? Split it into **3 payments** with no interest, or pay by card EMI.",
        chips: ["The 3-month plan", "Card EMI", "Which UPI apps work?"],
        page: { fit: "ask" },
      },
      {
        caption: "They tap The 3-month plan. The chat opens with what they’d pay, and when.",
        tap: "The 3-month plan",
        agent: "Here’s how **₹15,999** splits, with no interest:",
        card: {
          type: "fit",
          title: "Split in 3",
          rows: [
            ["Today", "₹5,333"],
            ["In 30 days", "₹5,333"],
            ["In 60 days", "₹5,333"],
          ],
          verdict: "₹15,999 in all, no interest",
        },
        chips: ["Split in 3", "Card EMI"],
        page: { panel: "open" },
        hold: 3400,
      },
      {
        caption: "They ask about card EMI, and hear what a credit card can do.",
        tap: "Card EMI",
        agent: "With many credit cards, you can pay by **no-cost EMI** over 3 or 6 months: about **₹5,333** or **₹2,667** a month. Your bank may add a small fee. Split in 3 needs no credit card.",
        chips: ["Split in 3"],
      },
      {
        caption: "They tap Split in 3, and Crossword selects it on the checkout behind the chat.",
        tap: "Split in 3",
        agent: "Done, I’ve selected **Split in 3**. You’ll pay **₹5,333** today, after a quick eligibility check.",
        page: { pay: "Split in 3" },
      },
      {
        caption: "The chat steps aside. The Pay button now asks for ₹5,333, the first of three payments.",
        page: { panel: "closed", fit: "done" },
        hold: 2000,
      },
      {
        caption: "They tap Pay ₹5,333 and pass the eligibility check. The order goes through, with two payments to come.",
        tap: "Pay ₹5,333",
        page: { placed: true },
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "The ways to pay over time, shown before they give up on the order.",
      "What each plan costs a month, worked out for their order.",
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
      body: "The note names the plans your checkout has, such as three interest-free payments or card EMI, for this order’s total.",
    },
    {
      title: "It works out the amounts",
      body: "Asked about a plan, it shows each payment and when it’s due, and says when a bank or provider may add a fee or check eligibility.",
    },
    {
      title: "It selects the plan",
      body: "One tap selects the plan on the checkout. The shopper pays the first part, and the order goes through.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Payment advisor",
    role: "Shows the ways to pay that suit a large order, such as split payments and card EMI, and selects the one the shopper picks.",
    partners: [
      {
        name: "Payment recovery specialist",
        role: "Takes over if a payment fails or times out, and holds the pair while the shopper tries again.",
      },
      {
        name: "Payment policy advisor",
        role: "Explains why cash on delivery is off for large orders and limited drops.",
      },
    ],
  },
  voices: {
    ask: "Can I pay for these in parts?",
    replies: [
      {
        brand: "kite-club",
        text: "Yep. Split in 3 means ₹5,333 today and the same in 30 and 60 days, no interest. Or use no-cost EMI on a credit card.",
      },
      {
        brand: "velvet-monsoon",
        text: "Certainly. You may pay in three parts, a month apart, with no interest, or spread the amount over three or six months on your credit card.",
      },
      {
        brand: "kestrel-run",
        text: "Yes. Three payments of ₹5,333, 30 days apart, zero interest. Or 6 months of card EMI at about ₹2,667 a month.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The checkout’s payment step, above the payment options",
      when: ["A minute on the payment step, on an order over ₹12,000, with no option picked", "Asks about EMI or paying later in the chat"],
    },
    welcome: "Prefer not to pay ₹15,999 at once? Split it into 3 payments with no interest, or pay by card EMI.",
    starters: ["The 3-month plan", "Card EMI", "Which UPI apps work?"],
    proactive: [
      {
        when: "The shopper asks which UPI apps work",
        says: "Any UPI app works. You’ll get a request for ₹15,999 to approve, and it goes through in seconds.",
      },
      {
        when: "The shopper asks if paying online is safe",
        says: "Every payment goes through an encrypted payment gateway. We never see your card details or your UPI PIN.",
      },
      {
        when: "The shopper taps Split in 3",
        says: "Done, I’ve selected Split in 3. You’ll pay ₹5,333 today, after a quick eligibility check.",
      },
    ],
    goal: "The shopper completes a large order, paying over time if they prefer.",
    handoff:
      "If a payment fails or times out, the payment recovery specialist takes over with the pair held. Questions about cash on delivery go to the payment policy advisor.",
    platforms: ["A note on your checkout’s payment step, on desktop and phone", "Your site’s chat"],
    data: [
      "The order total, and how long the shopper has been on the payment step",
      "The split payment and EMI plans your checkout offers",
      "Your payment options at checkout",
    ],
    controls: [
      "The order total, and the wait, before the note shows",
      "Which plans it offers, and in what order",
      "Whether it shows the monthly amounts",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-cash-on-delivery", "apparel-failed-payment-recovery", "apparel-delivery-date-by-pin-code"],
  faq: [
    {
      q: "Where do the plans come from?",
      a: "From your checkout. Crossword offers only the split payment and EMI plans your payment provider already gives your shoppers, with the amounts worked out for each order.",
    },
    {
      q: "When does the note show?",
      a: "On orders over an amount you choose, such as ₹12,000, when the shopper spends a minute on the payment step without picking an option. A shopper who picks an option right away never sees it.",
    },
    {
      q: "Does it work out the monthly amounts?",
      a: "Yes. It splits the order total over the plan’s length, the way your provider shows it, and says when a bank may add a fee.",
    },
    {
      q: "Is there a credit check?",
      a: "Your provider checks eligibility when the shopper picks a split plan, usually in seconds. Crossword says so before the shopper taps Pay.",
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
