import type { JourneyPage } from "../../lib/types";

/**
 * Wellness POST-01, where is my refill (the board's "Real-Time Regimen Order Tracking & Cold-Chain WISMO", its "Regimen
 * Order Tracking Specialist", AGENT-WISMO-01): on a Thursday evening in early November, a ski patroller in Denver's
 * West Colfax has four Rise Gummies left and messages Daygrove on WhatsApp to ask where the pouch they reordered on
 * Monday is. The order tracking specialist finds the order from the number they write from, shows the carrier's steps
 * and does the sum: it's due tomorrow by 8 PM, and four gummies cover two more breakfasts, so they won't miss one even
 * if it comes a day late. They ask for updates: on Friday morning it's out for delivery, and at 1:45 PM it's at their
 * door, with how to keep the pouch. Shown on Daygrove, a Denver brand; every brand, product, person, order number and
 * tracking number is made up.
 *
 * Kept from the board: the question on WhatsApp, the lookup by phone number, the card with the carrier's steps, the
 * delivery estimate and the tip for when it arrives. Its welcome asks for an order ID or a mobile number; on WhatsApp
 * the number they write from finds the order, so the chat asks for nothing (the site's chat still asks for either). Its
 * packing "in our insulated facility" and its "temperature-controlled dispatch verification" go: the pouch ships in
 * November, and Daygrove's insulated mailer is for summer, as on the heat-safe shipping page. Its real courier and
 * tracking number go, as on the apparel order tracking page: the page names no carrier, and the number is made up. Its
 * times in Delhi become Denver's. Its tip "to preserve botanical potency" becomes how to keep the pouch, with no claim
 * about potency. Its chips, "Track My Most Recent Order" and "Courier Transit Guidelines", become buttons after the
 * answer: updates, or the team. Its handoff to AGENT-CALIBRATE-01, which passes on "patient context" for "diagnostic
 * tracking", goes, since Daygrove has no patients: delays past 48 hours go to Daygrove's team, as on the apparel page.
 * The messages play by text too, from the App switch, as on every page that messages shoppers; WhatsApp comes first
 * here, as on the board. Mine alone: the ski patroller, the sum of what's left, the updates they ask for and the
 * delivery at 1:45 PM.
 */
export const wellnessOrderTracking: JourneyPage = {
  slug: "wellness-order-tracking",
  seo: {
    title: "WhatsApp order tracking for supplement refills",
    description:
      "Crossword answers “where is my refill?” on WhatsApp, by text or in your site’s chat, from your carrier’s live updates, and works out if it comes before the customer runs out.",
  },
  h1: "Answer “where is my refill?” before the routine runs out",
  answer:
    "When a customer asks where an order is, on WhatsApp, by text or in your site’s chat, Crossword finds it from the number they write from or the order number, and reads your carrier’s live updates. It shows each step with the delivery estimate, works out whether it comes before they run out, and messages them when it’s out for delivery and when it arrives, if they ask.",
  moment: {
    trigger: "On a Thursday evening in early November, a ski patroller in Denver’s West Colfax messages Daygrove on WhatsApp to ask where their refill is.",
    state: "Reordered Rise Gummies on Monday, and has four gummies left.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    badges: ["No caffeine", "Lab tested"],
    // No on-page component in this journey: it all happens in WhatsApp, or in Messages.
    inline: { title: "" },
    // The customer writes from the number they ordered with; the board's journey runs on WhatsApp.
    app: "whatsapp",
    placeholder: "Type an order number or a question",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "On a Thursday evening in early November, a ski patroller in Denver’s West Colfax has four Rise Gummies left. They message Daygrove on WhatsApp to ask where their refill is, and the chat finds the order from their number.",
        },
        1: { caption: "They tap Message me updates. The specialist will message them when it’s out for delivery, and when it arrives." },
        2: { caption: "On Friday at 9:12 AM, the carrier scans the pouch out for delivery, and Daygrove messages them on WhatsApp." },
        3: { caption: "At 1:45 PM, the carrier logs the pouch at their front door. Daygrove messages them, with how to keep it." },
      },
    },
    // The hero's loop: the answer with the carrier's steps, the updates they ask for, out for delivery, delivered.
    loop: { steps: [0, 1, 2, 3], pace: 0.75 },
    steps: [
      {
        caption:
          "On a Thursday evening in early November, a ski patroller in Denver’s West Colfax has four Rise Gummies left. They text Daygrove to ask where their refill is, and the chat finds the order from their number.",
        shopper: "Hi! Where’s my Rise order? I’m down to my last four gummies.",
        // Four gummies at two a day is Friday's and Saturday's breakfasts, so a Saturday delivery still leaves no gap.
        // No-break spaces keep times and the product's name whole in the messages.
        agent:
          "Found it from your number. It’s due tomorrow by **8\u00a0PM**, and your four gummies cover two more breakfasts, so you won’t miss one even if it comes a day late.",
        card: {
          type: "track",
          title: "Order DG-33790",
          product: "daygrove-rise-gummies",
          steps: [
            ["Ordered", "Mon"],
            ["Packed", "Tue"],
            ["Shipped", "Wed"],
            ["At the local depot", "Today, 6:52\u00a0PM"],
            ["Delivered", "By 8\u00a0PM tomorrow"],
          ],
          at: 3,
          lines: ["Tracking number 61047283"],
        },
        chips: ["Message me updates", "Talk to the team"],
        page: { screen: "messages" },
        day: "Thursday",
        time: "7:40 PM",
        hold: 4800,
      },
      {
        caption: "They reply 1 to get updates. The specialist will message them when it’s out for delivery, and when it arrives.",
        shopper: "1",
        agent: "Will do. I’ll message you here when it’s out for delivery, and again when it arrives.",
        time: "7:41 PM",
      },
      {
        caption: "On Friday at 9:12 AM, the carrier scans the pouch out for delivery, and Daygrove texts them.",
        agent: "Good morning! Your **Rise\u00a0Gummies** are out for delivery, due by **8\u00a0PM** today.",
        day: "Friday",
        time: "9:12 AM",
      },
      {
        caption: "At 1:45 PM, the carrier logs the pouch at their front door. Daygrove texts them, with how to keep it.",
        agent: "Delivered at **1:45\u00a0PM**, at your front door. Once it’s inside, keep the pouch sealed, somewhere cool and dry, out of the sun.",
        time: "1:47 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Where the order is, from the number they write from, at any hour.",
      "Whether it comes before they run out, worked out from what they have left.",
      "A message when it’s out for delivery and when it arrives, if they ask.",
    ],
    brand: [
      "Fewer “where is my order?” tickets for your team.",
      "Updates sent only to customers who ask for them.",
      "Your team brought in only when a delay runs past 48 hours.",
    ],
  },
  steps: [
    {
      title: "It finds the order",
      body: "A customer asks on WhatsApp, by text or in your site’s chat. The number they write from finds the order, or they give the order number.",
    },
    {
      title: "It reads the carrier",
      body: "It pulls the carrier’s latest updates and shows each step, with the delivery estimate and the tracking number.",
    },
    {
      title: "It does the sum",
      body: "If the customer says how much they have left, it works out from the dose on your label whether the order comes before they run out.",
    },
    {
      title: "It keeps them posted",
      body: "If they ask, it messages them when the order is out for delivery and when it arrives, with how to keep it.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Order tracking specialist",
    role: "Finds the order from the customer’s number, reads the carrier’s updates and works out whether it comes before they run out.",
    partners: [
      {
        name: "Refill concierge",
        role: "Moves the next refill earlier or later, in the same chat, when the routine runs ahead of the orders.",
      },
      {
        name: "Shipping assurance",
        role: "Takes a pouch that arrives soft or damaged, or doesn’t arrive, and passes it to your team to replace.",
      },
    ],
  },
  voices: {
    ask: "Where’s my order?",
    replies: [
      {
        brand: "daygrove",
        text: "It’s at the carrier’s depot in Denver and due tomorrow by 8 PM! Want me to message you when it’s out for delivery?",
      },
      {
        brand: "tendloop",
        text: "Your Palm Mini shipped on Wednesday and should reach you tomorrow by 8 PM. I can send the tracking link if you’d like to follow it.",
      },
      {
        brand: "alderday",
        text: "Your Daily Greens is on its way and due tomorrow by 8 PM. Reply here any time for the carrier’s latest update.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages to your business number on WhatsApp or by iMessage, and the chat on your site",
      when: ["Asks where an order is", "Gives an order number"],
    },
    welcome: "Waiting on an order? Share your order number, or the phone number you ordered with, and I’ll check with the carrier.",
    starters: ["Track my latest order", "Shipping times"],
    proactive: [
      {
        when: "The customer asks where an order is",
        says: "Found it from your number. It’s due tomorrow by 8 PM, and your four gummies cover two more breakfasts, so you won’t miss one even if it comes a day late.",
      },
      {
        when: "The carrier scans it out for delivery, for a customer who asked for updates",
        says: "Good morning! Your Rise Gummies are out for delivery, due by 8 PM today.",
      },
      {
        when: "The carrier logs it delivered",
        says: "Delivered at 1:45 PM, at your front door. Once it’s inside, keep the pouch sealed, somewhere cool and dry, out of the sun.",
      },
    ],
    goal: "The customer knows when the refill comes, and the routine goes on, without a support ticket.",
    handoff:
      "When a delay runs past 48 hours, or the customer asks for the team, the case goes to your customer care team in your helpdesk, with the order and the carrier’s updates.",
    platforms: ["WhatsApp and iMessage, from your business number", "The chat on your site, on desktop and phone"],
    data: [
      "Orders, with the phone number and consent to WhatsApp messages or texts given at checkout",
      "Live tracking from your carriers",
      "Each product’s daily dose and how long a pack lasts",
    ],
    controls: [
      "Which carrier updates send a message",
      "How long a delay runs before your team takes over",
      "Whether it works out how long the customer’s supply lasts",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-subscribe-without-the-trap", "wellness-heat-safe-shipping", "wellness-cart-reminder-whatsapp"],
  faq: [
    {
      q: "How does it find the order?",
      a: "On WhatsApp or by text, from the number the customer writes from. In your site’s chat, from the order number, or from the phone number once they enter a one-time code sent to it. It shows where the order is, never the address or payment details.",
    },
    {
      q: "How does it know the refill comes in time?",
      a: "From what the customer says they have left and the dose on your label: four gummies at two a day is two days. It doesn’t guess how much is left. If the order won’t make it, it says so and offers your team.",
    },
    {
      q: "Where do the updates come from?",
      a: "From your carriers’ own tracking, read as the customer asks, so each step shows when the carrier logged it. It works with the carriers you already use.",
    },
    {
      q: "Who gets messages?",
      a: "Only customers who ask for updates in the chat, or who agreed at checkout to get WhatsApp messages or texts about their order.",
    },
    {
      q: "What if the order is late?",
      a: "When the carrier logs a delay, the customer gets a message with the new day. When a delay runs past 48 hours, the case goes to your team with the order and the carrier’s updates, so nobody asks the customer twice.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your orders and carriers, writes the messages with you, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
