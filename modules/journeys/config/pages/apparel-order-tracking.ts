import type { JourneyPage } from "../../lib/types";

/**
 * Apparel POST-01, where is my order (the board's "Order Tracking Specialist", AGENT-WISMO-01): a shopper in Denver's
 * Uptown asks the chat on the site where their order is, gives the order number and sees each step from the carrier's
 * live updates; when the driver can't get into their building that afternoon, a message lets them leave instructions,
 * and the pair arrives. Shown on Kite Club with the Velo Nine 9K Cloud; every brand, shoe, order number and tracking
 * number is made up. The board's lookup by order number or phone number, its tracker card, the failed delivery (a
 * courier's failed call on the board, a locked building here), the two ways to fix it (new instructions or the team)
 * and the handoff after 48 hours are kept. The board names a real courier and shows its tracking number; the page names
 * no carrier. Its failed-call alert reaches the shopper by text (iMessage) or WhatsApp, since they have left the site
 * by then.
 */
export const apparelOrderTracking: JourneyPage = {
  slug: "apparel-order-tracking",
  seo: {
    title: "Order tracking by chat, text or WhatsApp, with no ticket",
    description:
      "Crossword answers “where is my order?” from your carrier’s live updates, shows each step in the chat and alerts shoppers by text or WhatsApp if delivery fails.",
  },
  h1: "Answer “where is my order?” before it becomes a ticket",
  answer:
    "When a shopper asks where an order is, in your site’s chat, by text or on WhatsApp, Crossword finds it from the order number and reads your carrier’s live updates. It shows each step from packed to delivered. If the driver can’t deliver, it sends the shopper a way to fix it.",
  moment: {
    trigger: "On a Wednesday morning, a shopper in Denver’s Uptown opens the chat on Kite Club’s site and asks where their order is.",
    state: "Ordered the $160 9K Cloud on Monday and hasn’t had an update since.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["8"],
    },
    badges: ["Bestseller"],
    // No on-page component in this journey: the shopper asks in the chat.
    inline: { title: "" },
    placeholder: "Type an order number or a question",
    starters: ["Where’s my order?", "Exchange a size", "Delivery times"],
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the order found with its steps, the failed delivery by text, the shopper's note passed on.
    loop: { steps: [2, 3, 4], pace: 0.9 },
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        3: { caption: "At 2:20 PM, the carrier logs that its driver couldn’t get into the building. Kite Club messages the shopper on WhatsApp." },
      },
    },
    steps: [
      {
        caption: "A shopper in Denver’s Uptown ordered the Velo Nine 9K Cloud on Monday. On Wednesday morning, with no update since, they open Kite Club’s site.",
        page: { items: 0 },
        time: "10:40 AM",
        hold: 1800,
      },
      {
        caption: "They tap Where’s my order? over the chat button. The chat opens, and the order tracking specialist asks which one.",
        tap: "Where’s my order?",
        shopper: "Where’s my order?",
        agent: "I can check that. What’s your order number, or the phone number you used at checkout?",
        page: { panel: "open" },
      },
      {
        caption: "They type the order number. The specialist finds the order and reads the carrier’s live updates.",
        shopper: "KC-20418",
        // The card names the order, the pair and the size, so the words don’t. No-break spaces keep names and times whole.
        agent: "Found it. Your **9K\u00a0Cloud** left our Denver warehouse yesterday and is out for delivery today.",
        card: {
          type: "track",
          title: "Order KC-20418",
          product: "velo-nine-9k",
          note: "US 10",
          steps: [
            ["Ordered", "Mon"],
            ["Packed", "Mon"],
            ["Shipped", "Tue"],
            ["Out for delivery", "Today, 9:10 AM"],
            ["Delivered", "By 7 PM"],
          ],
          at: 3,
          lines: ["Standard shipping, tracking number 84920194"],
        },
        time: "10:41 AM",
        hold: 3800,
      },
      {
        caption: "At 2:20 PM, the carrier logs that its driver couldn’t get into the building. Kite Club texts the shopper.",
        agent: "The driver came by at **2:15\u00a0PM** but couldn’t get into your building. Your **9K\u00a0Cloud** is still out for delivery today. Want to leave instructions for the driver? Just reply here.",
        page: { screen: "messages" },
        day: "Wednesday",
        time: "2:20 PM",
      },
      {
        caption: "They reply with a note for the driver. The specialist passes it on.",
        shopper: "Please leave it with the front desk.",
        agent: "Done. I’ve passed your note to the driver: leave it with the front desk. It’s still due before **7\u00a0PM** today.",
        time: "2:22 PM",
      },
      {
        caption: "At 5:42 PM the pair arrives, and Kite Club confirms where it was left.",
        agent: "Delivered at **5:42\u00a0PM** and left with the front desk. Enjoy the **9K\u00a0Cloud**!",
        time: "5:42 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Where the order is, from an order number, at any hour.",
      "Each step from packed to delivered, with the tracking number.",
      "A message when delivery goes wrong, with a way to fix it.",
    ],
    brand: [
      "Fewer “where is my order?” tickets for your team.",
      "Fewer packages sent back after a driver couldn’t deliver them.",
      "Your team brought in only when a delay runs past 48 hours.",
    ],
  },
  steps: [
    {
      title: "It finds the order",
      body: "A shopper asks in the chat, by text or on WhatsApp, and gives an order number or the phone number used at checkout.",
    },
    {
      title: "It reads the carrier",
      body: "It pulls the carrier’s live updates and shows each step, from packed to delivered, with the tracking number.",
    },
    {
      title: "It flags problems",
      body: "When the carrier logs a failed delivery or a delay, the shopper gets a text or WhatsApp message with a way to fix it.",
    },
    {
      title: "It hands off long delays",
      body: "When a delay runs past 48 hours, the case goes to your support team with the order and the carrier’s updates.",
    },
  ],
  agents: {
    cluster: "after",
    specialist: "Order tracking specialist",
    role: "Finds the order, reads the carrier’s updates and tells the shopper where it is, on your site, by text or on WhatsApp.",
    partners: [
      {
        name: "Delivery concierge",
        role: "Answers questions about delivery times by ZIP code, in the same chat.",
      },
      {
        name: "Returns specialist",
        role: "Takes over when the shopper wants to exchange or return the pair.",
      },
    ],
  },
  voices: {
    ask: "Where’s my order?",
    replies: [
      {
        brand: "kite-club",
        text: "It’s out for delivery! Your 9K Cloud is with the driver and due before 7 PM today. Want the tracking link?",
      },
      {
        brand: "velvet-monsoon",
        text: "Your order is out for delivery and should reach you before 7 PM today. May I send you the carrier’s tracking link?",
      },
      {
        brand: "kestrel-run",
        text: "Out for delivery, due before 7 PM today. Tracking number 84920194 if you want to follow it live.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your site, and messages to your number by iMessage or WhatsApp",
      when: ["Asks where an order is", "Types an order number"],
    },
    welcome: "Tracking an order? Share your order number or the phone number you used at checkout, and I’ll check with the carrier.",
    starters: ["Track my latest order", "Delivery times"],
    proactive: [
      {
        when: "The shopper gives an order number",
        says: "Found it. Your 9K Cloud left our Denver warehouse yesterday and is out for delivery today.",
      },
      {
        when: "The driver can’t deliver",
        says: "The driver came by at 2:15 PM but couldn’t get into your building. Your 9K Cloud is still out for delivery today. Want to leave instructions for the driver? Just reply here.",
      },
    ],
    goal: "The shopper knows where the order is, and it arrives, without a support ticket.",
    handoff:
      "When a delay runs past 48 hours, or the shopper asks for the delivery team, the case goes to your support team in your helpdesk, with the order and the carrier’s updates.",
    platforms: ["The chat on your site, on desktop and phone", "iMessage and WhatsApp, from your business number"],
    data: ["Orders, with the phone number and consent to texts or WhatsApp messages given at checkout", "Live tracking from your carriers", "Your warehouses and carrier times by ZIP code"],
    controls: [
      "Which carrier updates send a message",
      "How long a delay runs before your team takes over",
      "Whether shoppers can leave notes for the driver",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-delivery-date-by-zip-code", "apparel-size-exchange", "apparel-care-tips-and-drops"],
  faq: [
    {
      q: "How does it find the order?",
      a: "From the order number, or from the phone number used at checkout once the shopper enters a one-time code sent to it. By text or WhatsApp, the number they write from is enough. It shows where the order is, never the address or payment details.",
    },
    {
      q: "Where do the updates come from?",
      a: "From your carriers’ own tracking, read as the shopper asks, so each step shows when the carrier logged it. It works with the carriers you already use.",
    },
    {
      q: "What happens when a delivery goes wrong?",
      a: "When the carrier logs a failed delivery or a delay, the shopper gets a message that says what happened and offers a fix: a note for the driver, or a call from your team.",
    },
    {
      q: "Can the shopper change the address?",
      a: "Notes for the driver, such as where to leave the package or how to get in, go straight to the carrier. A new address goes to your team to approve.",
    },
    {
      q: "When does a person step in?",
      a: "When a delay runs past 48 hours, or when the shopper asks for the delivery team. The case reaches your helpdesk with the order and the carrier’s updates, so nobody asks the shopper twice.",
    },
    {
      q: "Who gets messages?",
      a: "Only shoppers who agreed at checkout to get texts or WhatsApp messages about their order. Others see the same steps when they ask in the chat.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your orders and carriers, writes the messages with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
