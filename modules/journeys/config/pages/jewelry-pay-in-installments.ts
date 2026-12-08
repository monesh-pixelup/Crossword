import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry BOFU-04, pay in installments (the board's "Installments / Split-Pay & Gift-With-Purchase Rules", its
 * "Installments & Checkout Finance Advisor", AGENT-FINANCE-01): at 9:50 PM on a Friday, a veterinarian in Denver's Park
 * Hill reaches Arvell's payment step with the Diamond Line Bracelet in 7 inches, $2,400, for their mother's 60th
 * birthday in January. Arvell's December gift, diamond studs worth $395, is in the bag for free, and with Denver's tax
 * the order comes to $2,619.60. They stay on the ways to pay without picking one, and Crossword's note rises over them:
 * 12 monthly payments of $218.30, at 0% APR, on approval. In the chat, a card sets out the plans this order can use (12
 * or 6 monthly payments) and the one it can't (4 payments, for orders up to $1,000). They type that the studs are for
 * their sister: what if Mom needs a longer bracelet? An exchange is free and the studs stay with their sister, the chat
 * says; only a refund brings the studs back too, or takes their $395 off it. They pick 12 months, and pay $218.30
 * today. Every brand, product, plan and person is made up.
 *
 * Kept from the board: its trigger (a pause of 20 seconds or more on the payment step of a large order, and a gift with
 * purchase in the bag), its note on paying over time (its banner, here Crossword's note over the ways to pay), 4
 * payments with no interest and monthly plans at 0% APR, the ways to pay (card, Apple Pay and PayPal on the checkout),
 * its rule on a free gift (it comes back with a return, or its price comes off the refund), its welcome and three chips
 * (in the setup), and its hand-offs: a failed payment to the cart reminder concierge, with a link to try again (its
 * AGENT-WA-CART-01), and a paid order to the order tracking concierge (its AGENT-WISMO-01). Changed: its example, a $28
 * bangle and a $12 charm at about $10 a payment, is Keepside's answer in the voices; the payment platform and card
 * brands it names are left out, while card, Apple Pay and PayPal stay as the checkout's options. Mine alone: the
 * shopper and the birthday, Arvell's December gift (studs worth $395 on orders over $2,000), its plans (6 or 12 monthly
 * payments from $1,000, the first today; 4 payments up to $1,000), the exchange that keeps the gift, and the checkout
 * at the end.
 */
export const jewelryPayInInstallments: JourneyPage = {
  slug: "jewelry-pay-in-installments",
  seo: {
    title: "Show payment plans and the rule on a free gift at checkout",
    description:
      "When a shopper pauses on the payment step of a large order, Crossword shows the plans it can use and what each payment comes to, and explains the rule on a free gift before they pay.",
  },
  h1: "Show what each payment comes to, and the rule on a free gift",
  answer:
    "When a shopper stops on your payment step without picking a way to pay, Crossword’s note over your options says what the order comes to each month. In the chat, a card sets out the plans the order can use, and the specialist gives your rule on a gift with purchase: what an exchange keeps, and what a refund takes back. A tap picks the plan, and the Pay button shows what’s due today.",
  moment: {
    trigger: "At 9:50 PM on a Friday, a veterinarian in Denver’s Park Hill has spent 25 seconds on Arvell’s ways to pay without picking one.",
    state: "The bracelet for their mother comes to $2,619.60 with tax, and they’d rather not pay it all at once.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "arvell-line-bracelet",
    sizes: { label: "Select length (in)", options: ["6.5", "7", "7.5"] },
    badges: ["Natural diamonds"],
    // Arvell's December gift with orders over $2,000, in the bag at no charge, with its tag.
    gifts: ["arvell-diamond-studs"],
    bagTags: { "arvell-diamond-studs": "Gift with purchase" },
    // Crossword's note over the ways to pay, once the shopper has stayed on them without picking one; its closing line
    // once they pick a plan in the chat.
    inline: {
      title: "Pay over time",
      at: "pay",
      done: "12 monthly payments of $218.30 picked, the first due today.",
    },
    // Arvell's payment step: $2,400 and Denver's tax, $219.60, make $2,619.60, which is 12 payments of $218.30 or 6 of
    // $436.60. Its 4 payments stop at $1,000, so the option is greyed.
    checkout: {
      address: "Home · Park Hill, Denver",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
        { label: "Monthly payments", note: "6 or 12 months at 0% APR", icon: "later", due: 218.3 },
        { label: "4 payments", note: "For orders up to $1,000", icon: "later", off: true },
      ],
      placed: {
        order: "AV-20417",
        lines: ["Paid $218.30 today, the first of 12", "Then $218.30 a month, 11 more times", "Insured delivery, with your free studs"],
      },
    },
    context: "Checkout · Payment",
    placeholder: "Ask about paying or your gift",
    note: "Free insured delivery, signature required",
    // The hero's loop: the note over the ways to pay, the card of plans in the chat, then the answer on the free gift.
    loop: { steps: [1, 2, 3], pace: 0.72 },
    // The still frame: the card of plans in the chat, beside the order summary.
    poster: 2,
    steps: [
      {
        caption:
          "At 9:50 PM on a Friday, a veterinarian in Denver’s Park Hill reaches Arvell’s payment step with the Diamond Line Bracelet in 7 inches, $2,400, for their mother’s 60th birthday in January. Arvell’s December gift, diamond studs worth $395, is in the bag for free, and with tax the order comes to $2,619.60.",
        page: { screen: "checkout", size: "7", added: ["arvell-diamond-studs"], items: 2 },
        time: "9:50 PM",
        hold: 3200,
      },
      {
        caption:
          "They stay on the ways to pay for 25 seconds without picking one. Crossword’s note rises over them: rather not pay $2,619.60 at once? Arvell can split it into 12 monthly payments of $218.30, at 0% APR, on approval.",
        agent: "Rather not pay $2,619.60 at once? We can split it into 12 monthly payments of $218.30, at 0% APR, on approval.",
        chips: ["See the payments", "About the studs"],
        page: { fit: "ask" },
        hold: 3600,
      },
      {
        caption:
          "They tap See the payments, and the chat opens with a card: 12 monthly payments of $218.30 or 6 of $436.60, with no interest and the first one due today. Arvell’s 4 payments are only for orders up to $1,000.",
        tap: "See the payments",
        agent: "Here’s what $2,619.60 comes to. The first payment is due today, once the plan is approved:",
        card: {
          type: "fit",
          title: "Paying over time",
          rows: [
            ["12 monthly payments", "$218.30 a month"],
            ["6 monthly payments", "$436.60 a month"],
            ["4 payments", "Orders up to $1,000"],
          ],
          verdict: "0% APR: no interest or fees",
        },
        chips: ["Pick 12 months · $218.30", "About the studs"],
        page: { panel: "open" },
        time: "9:51 PM",
        hold: 4600,
      },
      {
        caption:
          "They type that the studs are for their sister: what if Mom needs a longer bracelet? An exchange for 7.5 inches is free and the studs stay with their sister, the chat says. Only a refund brings the studs back too, unworn, or takes their $395 off it.",
        shopper: "The studs are for my sister. What if Mom needs a longer bracelet?",
        agent:
          "Then exchange it for 7.5 inches, free, and the studs stay your sister’s. Only a refund changes that: the studs come back with the bracelet, unworn, or their $395 comes off your refund.",
        chips: ["Pick 12 months · $218.30"],
        match: "Pick 12 months · $218.30",
        time: "9:52 PM",
        hold: 4800,
      },
      {
        caption: "They pick 12 months. The chat closes on the payment step, with Monthly payments picked and the Pay button at $218.30, the first of twelve.",
        tap: "Pick 12 months · $218.30",
        page: { pay: "Monthly payments", panel: "closed", fit: "done" },
        hold: 3200,
      },
      {
        caption: "They pay $218.30. The confirmation says 11 more payments of $218.30 follow, one a month, and that the free studs ship with the bracelet, insured.",
        tap: "Pay $218.30",
        page: { placed: true },
        time: "9:53 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "What each payment comes to, before they pay.",
      "Which plans the order can use, and why one can’t.",
      "The rule on a free gift, before they give it away.",
    ],
    brand: [
      "Fewer large orders left at the payment step.",
      "Fewer disputes over a gift kept after a refund.",
      "Plans offered only where your rules allow them.",
    ],
  },
  steps: [
    {
      title: "It notices the pause",
      body: "When a shopper stays on your payment step without picking a way to pay, Crossword’s note rises over the options with what the order comes to each month.",
    },
    {
      title: "It shows the plans",
      body: "In the chat, a card sets out each plan the order can use and what each payment comes to, and says why another plan can’t take it.",
    },
    {
      title: "It explains the gift",
      body: "With a gift with purchase in the bag, it gives your rule before the shopper pays: what an exchange keeps, and what a refund takes back.",
    },
    {
      title: "It picks the plan",
      body: "A tap picks the plan on your checkout, and the Pay button shows what’s due today.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Payment options advisor",
    role: "Shows the plans an order can use and what each payment comes to, names the ways to pay, and explains your rules on gifts with purchase.",
    partners: [
      {
        name: "Cart reminder concierge",
        role: "Sends a link to try again by WhatsApp or text if a payment fails.",
      },
      {
        name: "Order tracking concierge",
        role: "Takes the order once it’s paid, with its insured delivery.",
      },
    ],
  },
  voices: {
    ask: "Can I pay for this over time?",
    replies: [
      {
        brand: "arvell",
        text: "Yes, on orders over $1,000: 6 or 12 monthly payments at 0% APR, on approval, with the first one due today.",
      },
      {
        brand: "orewild",
        text: "Yes, on orders from $50 to $1,000: 4 payments, one every 2 weeks, with no interest or fees.",
      },
      {
        brand: "keepside",
        text: "Yes, on bags over $35: 4 payments, every 2 weeks, with no interest. A $40 bag is 4 payments of $10, before tax and shipping.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your checkout’s payment step, over the ways to pay, and the chat, on desktop and phone",
      when: [
        "The shopper stays 20 seconds on the payment step without picking a way to pay",
        "The order passes the minimum for one of your plans",
        "A gift with purchase is in the bag",
        "Asks about plans, cards or a gift in the chat",
      ],
    },
    welcome: "Finishing your order? I can split it into payments, list the cards and wallets we take, or explain how a free gift works with a return.",
    starters: ["Show me monthly payments", "Which cards and wallets do you take?", "What if I return an order with a free gift?"],
    proactive: [
      {
        when: "20 seconds on the payment step, on an order over $1,000",
        says: "Rather not pay $2,619.60 at once? We can split it into 12 monthly payments of $218.30, at 0% APR, on approval.",
      },
      {
        when: "20 seconds on the payment step, on an order up to $1,000",
        says: "Rather not pay $780 at once? Split it into 4 payments of $195, one every 2 weeks, with no interest.",
      },
      {
        when: "A gift with purchase in the bag, before payment",
        says: "Your diamond studs are free with this order. If it comes back for a refund, they come back too, unworn, or their $395 comes off it.",
      },
      {
        when: "A payment fails",
        says: "That payment didn’t go through. I’ll send you a link to try again, with your bag saved.",
      },
    ],
    goal: "The shopper pays in a way that works for them, knows the rule on their gift, and finishes the order.",
    handoff:
      "If a payment fails, the cart reminder concierge sends a link to try again by WhatsApp or text. Once the order is paid, the order tracking concierge takes it. A shopper whose plan isn’t approved is offered your other ways to pay, and questions about the decision go to your financing partner.",
    platforms: ["Your checkout’s payment step, with the note over the ways to pay", "The chat on every page", "Your checkout"],
    data: [
      "Your plans, with their minimums, limits and terms",
      "The ways to pay your checkout takes",
      "Your gifts with purchase, what each is worth and when they run",
      "Your rules on returns, exchanges and gifts",
    ],
    controls: [
      "The words in the note over your ways to pay",
      "Which plans it offers, and from what total",
      "How long a pause comes before the note",
      "What it says about gifts with purchase",
    ],
  },
  related: ["apparel-split-payments", "wellness-split-the-cost", "jewelry-final-sale-rules"],
  faq: [
    {
      q: "Which plans can it offer?",
      a: "Only the ones your checkout offers, with their minimums and limits. It works out each payment from the order’s total with tax, and says why a plan can’t take an order, such as 4 payments on an order over its limit.",
    },
    {
      q: "Does it say the plan needs approval?",
      a: "Yes, each time it names a plan that does. Your financing partner decides once the shopper picks the plan, and Crossword never says they’ll be approved.",
    },
    {
      q: "How does it explain a gift with purchase?",
      a: "With your rule, before the shopper pays: what the gift is worth, what an exchange keeps, and that a refund takes the gift back or its value off the refund.",
    },
    {
      q: "Will it push payment plans on every shopper?",
      a: "No. The note rises only after a pause on the payment step, on an order your plans can take, and the chat names plans when the shopper asks.",
    },
    {
      q: "What happens if a payment fails?",
      a: "The cart reminder concierge sends a link to try again by WhatsApp or text, with the bag saved, to shoppers who agreed to messages.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes your plans, ways to pay and gift rules into it with you, places the note over your payment options, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
