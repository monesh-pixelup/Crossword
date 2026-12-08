import type { JourneyPage } from "../../lib/types";

/**
 * Wellness POST-02, the refill message before the charge (the board's "Proactive WhatsApp Subscription & Refill
 * Management", its "WhatsApp Refill & Subscription Concierge", AGENT-REFILL-01): on a Friday morning in late January,
 * five days before their next Pause Spray ships, Daygrove messages a baker in Denver's Cole on WhatsApp with the
 * charge, line by line, and three buttons. They've moved to the 4 AM shift and finish at noon, so they type back asking
 * whether to cancel. The refill concierge says they can, at once and with no fee, then offers Rise Gummies, Daygrove's
 * morning formula, with the doctor line. They swap: the plan changes in Daygrove's subscription app, and the new charge
 * comes back line by line. On Wednesday the first pouch ships, and the charge is the one the message gave. Shown on
 * Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: the message 5 days before the charge, on WhatsApp, the charge shown up front, its question about
 * the supply, its three buttons (ship as planned, push back 15 days, swap), a cancel with no fee and no hurdles, the
 * swap to another formula, and the change made in the store's subscription app. Its customer's name and its price in
 * rupees go; the message names the spray, the day it ships and the charge in dollars, line by line. Its 20% subscriber
 * discount is Daygrove's 15%, as on every Daygrove page. Its buttons are cut to WhatsApp's 20 characters: "Looks Good,
 * Ship as Scheduled" becomes "Ship it as planned", "I Need More Time (Delay 15 Days)" becomes "Push back 15 days", and
 * "Swap Flavor or Formula" becomes "Swap the formula", since Daygrove makes one flavor of each. The subscriber answers
 * its question in their own words, asking whether to cancel, so the chat offers the cancel first and the swap second.
 * Its swap to a "Lion's Mane Focus Spray" or a "Daily Immunity formula" becomes Rise Gummies, which hold lion's mane;
 * Daygrove sells nothing for immunity. The swap holds from then on, not for one month, since the baker's day has
 * changed for good. Its "Subscription Engine API Action" and its webhook to named subscription apps become the store's
 * own subscription app. Its agent, the Subscription Adherence Concierge, is the Refill concierge here, in the cluster
 * for habits and care. The messages play by text too, from the App switch; WhatsApp comes first here, as on the board.
 * Mine alone: the baker, the 4 AM shift, the typed question and the charge on Wednesday.
 */
export const wellnessRefillReminder: JourneyPage = {
  slug: "wellness-refill-reminder",
  seo: {
    title: "Subscription refill reminders on WhatsApp, with the charge",
    description:
      "Five days before a refill, Crossword messages subscribers on WhatsApp or by text with the charge, line by line, and lets them ship it, push it back, swap the formula or cancel.",
  },
  h1: "Show subscribers the charge five days before each refill",
  answer:
    "Five days before a subscription refill ships, Crossword messages the subscriber on WhatsApp or by text with what it will charge, line by line. One tap ships it as planned, pushes it back 15 days or swaps the formula, and a subscriber who asks to cancel can, with no fee. Every change goes straight into your subscription app.",
  moment: {
    trigger: "Five days before their next Pause Spray ships, Daygrove messages a baker in Denver’s Cole on WhatsApp with the charge.",
    state: "Has moved to the 4 AM shift and finishes at noon, so an afternoon spray no longer fits their day.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-pause-spray",
    badges: ["No caffeine", "Lab tested"],
    // No on-page component in this journey: it all happens in WhatsApp, or in Messages.
    inline: { title: "" },
    // The subscriber agreed to messages when they subscribed; the board's journey runs on WhatsApp.
    app: "whatsapp",
    placeholder: "Ask about your plan, a refill or shipping",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "On a Friday morning in late January, five days before their next Pause Spray ships, Daygrove messages a baker in Denver’s Cole on WhatsApp: the charge, line by line, and three buttons.",
        },
        2: { caption: "They tap Swap to Rise. Their plan changes in Daygrove’s subscription app, and the new charge comes back line by line." },
      },
    },
    // The hero's loop: the charge five days ahead, the honest answer about cancelling, the swap and its new charge.
    loop: { steps: [0, 1, 2], pace: 0.75 },
    steps: [
      {
        caption:
          "On a Friday morning in late January, five days before their next Pause Spray ships, Daygrove texts a baker in Denver’s Cole: the charge, line by line, and three choices.",
        // A Pause Spray every 30 days at 15% off: $24.65, $4.95 shipping under $50, and Denver's 9.15% on the spray.
        agent: "Hi! Your next **Pause\u00a0Spray** ships Wednesday. How’s the bottle holding up? Here’s what we’ll charge, so nothing comes as a surprise:",
        card: {
          type: "note",
          title: "Your refill on Wed, Jan\u00a027",
          lines: ["Pause Spray: $29.00", "15% off: \u2212$4.35", "Shipping: $4.95", "Tax: $2.26", "Total: $31.86"],
        },
        chips: ["Ship it as planned", "Push back 15 days", "Swap the formula"],
        page: { screen: "messages" },
        day: "Friday",
        time: "10:00 AM",
        hold: 4200,
      },
      {
        caption:
          "They’ve moved to the 4 AM shift and finish at noon, so they ask if they should cancel. The chat says they can, with no fee, then offers the morning formula.",
        shopper: "I’ve moved to the 4 AM shift and I’m done by noon, so I don’t need an afternoon spray anymore. Should I just cancel?",
        // The cancel comes first and plainly; the swap is offered once, with the doctor line, as with every suggestion.
        agent:
          "You can cancel now, with no fee, and nothing more is charged. Or swap to **Rise\u00a0Gummies**, our morning formula: two with breakfast, at $28.90 a pouch on your plan. Pregnant, nursing or on medication? Check with your doctor first.",
        chips: ["Swap to Rise", "Cancel"],
        time: "10:12 AM",
        hold: 4600,
      },
      {
        caption: "They reply 1 to swap. Their plan changes in Daygrove’s subscription app, and the new charge comes back line by line.",
        shopper: "1",
        // Rise every 30 days at 15% off: $28.90, the same shipping, and $2.64 in tax.
        agent: "Done: your plan is now **Rise\u00a0Gummies**, every 30 days. Here’s Wednesday’s charge:",
        card: {
          type: "note",
          title: "Your refill on Wed, Jan\u00a027",
          lines: ["Rise Gummies: $34.00", "15% off: \u2212$5.10", "Shipping: $4.95", "Tax: $2.64", "Total: $36.49"],
        },
        time: "10:13 AM",
        hold: 3800,
      },
      {
        caption: "On Wednesday, the first pouch of Rise Gummies ships, and Daygrove charges what it said it would: $36.49.",
        agent: "Your first **Rise\u00a0Gummies** pouch shipped today, and we charged **$36.49**, as we said. Take two with breakfast, whenever that is on the early shift.",
        day: "Wednesday",
        time: "11:20 AM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The charge, line by line, five days before it’s made.",
      "One tap to ship it, push it back or swap the formula.",
      "A plain way to cancel, with no fee.",
    ],
    brand: [
      "Fewer disputed charges from refills nobody saw coming.",
      "Subscribers kept with a product that fits, instead of lost to a cancel.",
      "Every change made in your subscription app, with nothing for your team to do.",
    ],
  },
  steps: [
    {
      title: "It writes before the charge",
      body: "Five days before each refill ships, the subscriber gets a message on WhatsApp or by text with the charge, line by line.",
    },
    {
      title: "It takes one tap",
      body: "Buttons ship the refill as planned, push it back 15 days or swap the formula. A reply in their own words works too.",
    },
    {
      title: "It never blocks a cancel",
      body: "A subscriber who asks to cancel can, at once and with no fee. If another product fits their day better, the chat says so once.",
    },
    {
      title: "It updates your subscription app",
      body: "Every change goes straight into your subscription app, and the new charge comes back in the same thread.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Refill concierge",
    role: "Messages subscribers before each refill with the charge, and ships, pushes back, swaps or cancels it in one reply.",
    partners: [
      {
        name: "Safety guardrail",
        role: "Takes any question about medication, pregnancy or a health condition when a subscriber swaps formulas.",
      },
      {
        name: "Order tracking specialist",
        role: "Takes over once the refill ships, with the carrier’s updates.",
      },
    ],
  },
  voices: {
    ask: "Can I swap what comes in my next refill?",
    replies: [
      {
        brand: "daygrove",
        text: "Of course! Swap it for either of our gummies or the spray before it ships, and I’ll send you the new charge right away.",
      },
      {
        brand: "tendloop",
        text: "There’s no refill to swap: our devices are one-time buys. If the Palm Mini doesn’t suit your sore spot, you can exchange it for the Warm Wrap within 30 days.",
      },
      {
        brand: "alderday",
        text: "Yes. Swap this month’s Daily Greens for Plant Protein or a box of Hydration sticks, any time before it ships.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: ["Five days before a refill ships and is charged", "Has agreed to get WhatsApp messages or texts from you"],
    },
    welcome: "Hi! Your next Pause Spray ships Wednesday. How’s the bottle holding up? Here’s what we’ll charge, so nothing comes as a surprise:",
    starters: ["Ship it as planned", "Push back 15 days", "Swap the formula"],
    proactive: [
      {
        when: "The subscriber asks to cancel",
        says: "You can cancel now, with no fee, and nothing more is charged. Or swap to Rise Gummies, our morning formula: two with breakfast, at $28.90 a pouch on your plan. Pregnant, nursing or on medication? Check with your doctor first.",
      },
      {
        when: "The subscriber pushes the refill back",
        says: "Done: your next Pause Spray ships 15 days later, and nothing is charged until then. We’ll message you 5 days before.",
      },
      {
        when: "The refill ships",
        says: "Your first Rise Gummies pouch shipped today, and we charged $36.49, as we said. Take two with breakfast, whenever that is on the early shift.",
      },
    ],
    goal: "No charge the subscriber didn’t see coming, and fewer cancellations over a product that stopped fitting.",
    handoff:
      "Questions about medication, pregnancy or a health condition go to the safety guardrail. A reply it can’t read goes to your customer care team, with the thread so far.",
    platforms: ["WhatsApp and iMessage, from your business number", "Your subscription app, where each change is made"],
    data: [
      "Subscriptions from your subscription app: what ships next, when, and for how much",
      "Your labels: what each product holds and when to take it",
      "The shipping and tax each refill pays",
    ],
    controls: [
      "How many days before a refill the message goes out",
      "How far Push back moves a refill",
      "Which products it offers as a swap",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-subscribe-without-the-trap", "wellness-order-tracking", "wellness-spray-or-gummies"],
  faq: [
    {
      q: "When does the message go out?",
      a: "Five days before each refill ships and is charged, at a time you choose. You can change the five days.",
    },
    {
      q: "What does Push back 15 days do?",
      a: "It moves the next shipment and charge 15 days later in your subscription app, and the message comes again five days before the new date. You set how far it moves.",
    },
    {
      q: "Can subscribers cancel in the chat?",
      a: "Yes, at once and with no fee. If another product fits them better, the chat mentions it once, beside the cancel, never in its place.",
    },
    {
      q: "How does a swap work?",
      a: "The chat offers the products that fit what the subscriber says, with the price on their plan and the doctor line. Once they pick, it changes the plan in your subscription app and sends the new charge, line by line.",
    },
    {
      q: "Which subscription apps does it work with?",
      a: "It connects to the subscription app your store already uses and makes each change there, so your records stay in one place.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your subscription app, writes the messages with you, tests the journey, then turns it on for a share of your subscribers first. Your part is about 30 minutes a week.",
    },
  ],
};
