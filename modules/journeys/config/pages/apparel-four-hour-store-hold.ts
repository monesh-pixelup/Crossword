import type { JourneyPage } from "../../lib/types";

/**
 * Apparel OMNI-01, hold a pair at the store for four hours (the board's "In-Store Reservation & Concierge Specialist",
 * AGENT-STORE-HOLD): a shopper in Denver's Jefferson Park who needs a pair sooner than delivery allows gets it held at
 * Stillblock's LoHi store nearby, has the pass sent to their phone, and extends the hold from the reminder an hour
 * before it ends. Shown on Stillblock with the Northpaw Ridge XT; every brand, shoe, store, pass and time is made up.
 * The board's card sends the pass on WhatsApp and its table says "Store SMS"; this page sends it by text (iMessage) or
 * on WhatsApp, with a switch on the demo. The shopper sends the first message, as on the waitlist page, so no phone
 * number is typed or shown; the reminder's choices are buttons in WhatsApp, and in a text a numbered list, answered
 * with a number.
 */
export const apparelFourHourStoreHold: JourneyPage = {
  slug: "apparel-four-hour-store-hold",
  seo: {
    title: "Same-day pickup in store, with the pass by text or WhatsApp",
    description:
      "If delivery is too slow, Crossword holds the pair at a nearby store for four hours, sends the pass by text or WhatsApp and reminds the shopper before it ends.",
  },
  h1: "Hold a pair at your store for same-day pickup",
  answer:
    "When delivery can’t arrive in time, Crossword holds the pair at a store near the shopper for four hours. The shopper gets a pass in the chat and, with one tap, by text or WhatsApp with directions. An hour before the hold ends, Crossword reminds them and offers two more hours.",
  moment: {
    trigger: "A shopper in Denver’s Jefferson Park picks US 10 on the Northpaw Ridge XT, a $170 trail shoe, and asks if it can arrive by Friday.",
    state: "Leaves for a hike in the mountains early on Saturday, and delivery takes 2 to 4 days.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "northpaw-ridge-xt",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["7"],
    },
    badges: ["New season"],
    // No on-page component in this journey: the shopper asks in the chat.
    inline: { title: "" },
    context: "Delivery and pickup · Ridge XT",
    placeholder: "Ask about delivery, sizes or stores",
    starters: ["When will it arrive?", "Is it at a store near me?", "How does it fit?"],
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the pass by text, the reminder, the extra two hours.
    loop: { steps: [3, 4, 5], pace: 0.9 },
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        2: { chips: ["Send the pass to WhatsApp", "Directions"] },
        3: {
          caption: "They tap Send the pass to WhatsApp. WhatsApp opens with the message written; they send it, and the pass comes back.",
          tap: "Send the pass to WhatsApp",
        },
        // WhatsApp allows 20 characters on a reply button.
        4: { chips: ["Keep until 7:40 PM", "Cancel my hold"] },
        5: { caption: "They tap Keep until 7:40 PM. The store team gets the new time too." },
      },
    },
    steps: [
      {
        caption: "A shopper in Denver’s Jefferson Park opens the Northpaw Ridge XT, a $170 trail shoe, and picks US 10.",
        page: { size: "10", bag: "ready" },
        time: "1:40 PM",
        hold: 1800,
      },
      {
        caption: "Before adding it to the bag, they tap the chat button and ask if the pair can arrive by Friday.",
        tap: "launcher",
        shopper: "Can these get to me by Friday? I’m going hiking on Saturday.",
        agent: "Delivery to you takes 2 to 4 days, so Friday isn’t certain. But our **LoHi** store has **US 10** on the shelf. Shall I hold it for **4 hours**?",
        chips: ["Hold US 10 for 4 hours", "Deliver it anyway"],
        page: { panel: "open" },
      },
      {
        caption: "They ask for the hold. The reservations specialist holds the pair and shows the pass in the chat.",
        tap: "Hold US 10 for 4 hours",
        agent: "Done. **US 10** is on hold at Stillblock LoHi until **5:40 PM** today. Show this pass at the counter.",
        card: {
          type: "pass",
          title: "Store pass",
          code: "KC7316",
          lines: ["Ridge XT in Moss / Signal Orange, US 10", "Stillblock LoHi, until 5:40 PM today", "Pay at the store when you collect"],
        },
        chips: ["Text me the pass", "Directions"],
        hold: 3600,
      },
      {
        caption: "They tap Text me the pass. Messages opens with the text written; they send it, and the pass comes back.",
        tap: "Text me the pass",
        shopper: "Send my store pass: KC7316",
        agent: "Here’s your pass. Show it at the counter at **Stillblock LoHi**, 15th & Central, and your pair will be ready.",
        card: {
          type: "pass",
          title: "Store pass",
          code: "KC7316",
          lines: ["Ridge XT, US 10", "Until 5:40 PM today"],
        },
        link: { title: "Stillblock LoHi, 15th & Central", site: "maps.apple.com", map: true, button: "Directions" },
        page: { screen: "messages" },
        day: "Wednesday",
        time: "1:42 PM",
        hold: 3200,
      },
      {
        caption: "At 4:40 PM, an hour before the hold ends, Stillblock checks in.",
        agent: "Your hold at LoHi ends in 1 hour, at **5:40 PM**. Running late? I can keep your pair for 2 more hours.",
        chips: ["Keep it until 7:40 PM", "Cancel my hold"],
        time: "4:40 PM",
      },
      {
        caption: "They reply 1 for the two more hours. The store team gets the new time too.",
        shopper: "1",
        agent: "Done. Your pair is held until **7:40 PM**. See you at LoHi.",
        time: "4:41 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A pair today, when delivery would come too late.",
      "The pass and directions by text or WhatsApp.",
      "Two more hours, with one reply, when they run late.",
    ],
    brand: [
      "Sales that a slow delivery date would have lost.",
      "Fewer no-shows, with a reminder an hour before each hold ends.",
      "Pairs back on the shelf on time when nobody collects them.",
    ],
  },
  steps: [
    {
      title: "It checks the stores",
      body: "When delivery can’t arrive in time, Crossword checks stock in the shopper’s size at your stores nearby.",
    },
    {
      title: "It holds the pair",
      body: "The reservations specialist holds the pair for four hours and shows the pass in the chat. The store team gets the hold and sets the pair aside.",
    },
    {
      title: "It sends the pass",
      body: "One tap sends the pass to the shopper’s phone by text or WhatsApp, with directions to the store.",
    },
    {
      title: "It keeps the hold on time",
      body: "An hour before the hold ends, it reminds the shopper and offers two more hours. A pair nobody collects goes back on the shelf.",
    },
  ],
  agents: {
    cluster: "drops",
    specialist: "Reservations specialist",
    role: "Holds a pair at a store for the shopper, sends the pass and keeps the hold on time.",
    partners: [
      {
        name: "Store concierge",
        role: "Tells shoppers near a store what is in stock there, and offers a try-on.",
      },
      {
        name: "Checkout agent",
        role: "Takes the order for delivery when the shopper would rather wait.",
      },
    ],
  },
  voices: {
    ask: "Can I pick these up today instead?",
    replies: [
      {
        brand: "stillblock",
        text: "Yep. Our LoHi store has your size. I can hold it for 4 hours and text you the pass.",
      },
      {
        brand: "sera-vale",
        text: "Certainly. Our Larimer Square atelier has your size, and we would be happy to set it aside for four hours. We will text you the pass.",
      },
      {
        brand: "mileward",
        text: "Yes. Our Boulder store has your size. We’ll hold it for 4 hours and text you the pass. Need longer? Just ask.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on product pages, for shoppers near one of your stores",
      when: ["Asks if a pair can arrive sooner than delivery allows", "Asks to collect a pair at a store"],
    },
    welcome: "Delivery to you takes 2 to 4 days, so Friday isn’t certain. But our LoHi store has US 10 on the shelf. Shall I hold it for 4 hours?",
    starters: ["Hold US 10 for 4 hours", "Deliver it anyway"],
    proactive: [
      {
        when: "The hold is placed",
        says: "Done. US 10 is on hold at Stillblock LoHi until 5:40 PM today. Show this pass at the counter.",
      },
      {
        when: "An hour before the hold ends",
        says: "Your hold at LoHi ends in 1 hour, at 5:40 PM. Running late? I can keep your pair for 2 more hours.",
      },
      {
        when: "Nobody collects the pair",
        says: "Your hold at LoHi has ended, and the pair is back on the shelf. Want me to hold it again, or deliver it instead?",
      },
    ],
    goal: "The shopper collects the pair at the store the same day.",
    handoff: "The store team gets each hold, and each new end time, as it happens. If the shopper would rather wait for delivery, the checkout agent takes the order.",
    platforms: ["Crossword’s chat on your site", "iMessage and WhatsApp, from your business number"],
    data: [
      "Live stock by size in each store",
      "Your stores, with addresses, opening hours and map links",
      "Where each store’s team should get its holds",
      "Your business number for iMessage and WhatsApp",
    ],
    controls: [
      "How long a hold lasts, and how much time an extension adds",
      "How far a store can be from the shopper",
      "When the reminder goes out",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-reserve-in-store", "apparel-delivery-date-by-zip-code", "apparel-store-events-and-cafe"],
  faq: [
    {
      q: "Does the shopper pay to hold a pair?",
      a: "No. They pay at the store when they collect it.",
    },
    {
      q: "Which stores can hold a pair?",
      a: "Any store within the distance you set that has the pair in the shopper’s size. Crossword checks stock size by size before it offers a hold.",
    },
    {
      q: "How does the store team know?",
      a: "Crossword sends each hold to the store as it’s placed, with the pass number, the pair, the size and the end time, and sends the new time when a hold is extended.",
    },
    {
      q: "How does the pass reach the shopper’s phone?",
      a: "Tapping “Text me the pass” opens Messages with a text to your number already written, and “Send the pass to WhatsApp” does the same in WhatsApp. When the shopper sends it, the pass comes back with directions, and the reminder can reach them there.",
    },
    {
      q: "Can a hold be extended more than once?",
      a: "By default, once, by two hours, from the reminder. You set how long a hold lasts and how much time an extension adds.",
    },
    {
      q: "What if the shopper doesn’t come?",
      a: "When the hold ends, the pair goes back on the shelf and the shopper gets a message. They can hold it again or order it for delivery.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store stock and your number for iMessage and WhatsApp, writes the reminder with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
