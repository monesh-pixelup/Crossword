import type { JourneyPage } from "../../lib/types";

/**
 * Apparel POST-02, a size exchange in the chat (the board's "Returns & Exchange Concierge", AGENT-EXCHANGE-01): a
 * shopper whose pair came a little tight asks the chat for a bigger size; it checks the order against the policy, sets
 * the new size aside, books the pickup and says how to pack the pair. Shown on Kite Club with the Velo Nine 9K Cloud
 * from the order tracking page (POST-01), order KC-20418; every brand, shoe and order is made up. The board's 7 days,
 * unworn with tags on, the order number, the stock check, the pickup in 24 to 48 hours, the new pair shipping once the
 * old one is checked at the hub, and the packing steps are kept. Its two other branches (a final-sale drop, and store
 * credit when the size has sold out) are in the setup and the FAQ, under Kite Club's policy: drops are never refunded
 * but can change size while stock lasts, as on the final-sale page (MOFU-08). The board's real courier goes unnamed.
 */
export const apparelSizeExchange: JourneyPage = {
  slug: "apparel-size-exchange",
  seo: {
    title: "Size exchanges in chat, with the new size held and pickup booked",
    description:
      "Crossword checks the order against your policy, sets the new size aside, books the courier pickup and offers store credit when the size has sold out.",
  },
  h1: "Turn a wrong size into an exchange, not a refund",
  answer:
    "When a shopper needs another size, Crossword checks the order against your exchange policy in the chat. If the new size is in stock, it sets a pair aside, books the courier pickup and sends packing steps. If the size has sold out, it offers store credit instead.",
  moment: {
    trigger: "On a Friday evening, a shopper in Mumbai asks Kite Club’s chat to swap the 9K Cloud that arrived on Wednesday for a bigger size.",
    state: "UK 9 is a little tight, and they expect the exchange to be a hassle.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k",
    sizes: {
      label: "Select size (UK)",
      options: ["6", "7", "8", "9", "10", "11", "12"],
      soldOut: ["7"],
    },
    badges: ["Bestseller"],
    // No on-page component in this journey: the shopper asks in the chat.
    inline: { title: "" },
    placeholder: "Type an order number or a question",
    starters: ["Where’s my order?", "Exchange a size", "Delivery times"],
    note: "Free express delivery in 2 to 4 days",
    // The hero's loop: the order checked, the new size set aside with the pickup booked, the packing steps.
    loop: { steps: [2, 3, 4], pace: 0.85 },
    steps: [
      {
        caption: "On Friday evening, two days after their 9K Cloud arrived, a shopper in Mumbai finds UK 9 a little tight. They open Kite Club’s site to swap it.",
        page: { items: 0 },
        time: "8:15 PM",
        hold: 1800,
      },
      {
        caption: "They tap Exchange a size over the chat button. The returns specialist says when a swap is possible and asks for the order.",
        tap: "Exchange a size",
        shopper: "Exchange a size",
        agent: "Happy to. A pair can be swapped if it arrived in the last **7 days** and is unworn with the tags on. What’s your order number?",
        page: { panel: "open" },
      },
      {
        caption: "They type the order number. The specialist checks it against the store’s policy and asks for the new size.",
        shopper: "KC-20418",
        agent: "Order **KC-20418** can be swapped: it arrived on Wednesday. Which size would you like?",
        card: { type: "product", product: "velo-nine-9k", note: "UK 9, delivered Wednesday" },
        chips: ["UK 10", "UK 11"],
        time: "8:16 PM",
      },
      {
        caption: "They pick UK 10. It’s in stock, so the specialist sets a pair aside and books the pickup.",
        tap: "UK 10",
        agent: "**UK 10** is in stock, and I’ve set a pair aside for you. Here’s your swap:",
        card: {
          type: "fit",
          title: "Exchange for KC-20418",
          rows: [
            ["Send back", "9K Cloud, UK 9"],
            ["Get", "9K Cloud, UK 10"],
            ["Pickup", "Within 24 to 48 hours"],
          ],
          verdict: "UK 10 ships when your UK 9 reaches us",
        },
        chips: ["How do I pack it?"],
        hold: 3600,
      },
      {
        caption: "They ask how to pack it. The answer comes from the store’s returns guide.",
        tap: "How do I pack it?",
        agent: "Put the pair back in its Velo Nine box with the tags on, then the box in an outer carton. The courier brings the return label.",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A size swap from the chat, in a few taps.",
      "The new size set aside before the old pair leaves.",
      "A courier at the door, and plain packing steps.",
    ],
    brand: [
      "Exchanges that keep the sale.",
      "Your policy applied the same way to every order.",
      "Money kept as store credit when a size has sold out.",
    ],
  },
  steps: [
    {
      title: "It checks the order",
      body: "The shopper gives the order number. Crossword checks the delivery date, the product and your policy for it.",
    },
    {
      title: "It sets the size aside",
      body: "It checks stock in the size the shopper wants and sets a pair aside, so it can’t sell out during the swap.",
    },
    {
      title: "It books the pickup",
      body: "It books your courier to collect the old pair and sends packing steps. The new pair ships once the old one is checked in.",
    },
    {
      title: "It offers credit when sold out",
      body: "If the size has sold out, it offers store credit for the full price, or a place on the waitlist for that size.",
    },
  ],
  agents: {
    cluster: "after",
    specialist: "Returns specialist",
    role: "Checks each exchange against your policy, sets the new size aside and books the pickup.",
    partners: [
      {
        name: "Fit specialist",
        role: "Helps pick the new size from how the first pair fit.",
      },
      {
        name: "Order tracking specialist",
        role: "Tracks the pickup and the new pair on their way.",
      },
    ],
  },
  voices: {
    ask: "Can I swap these for a bigger size?",
    replies: [
      {
        brand: "kite-club",
        text: "Yes, if they’re unworn and arrived in the last 7 days. UK 10 is in stock. Want me to set one aside and book the pickup?",
      },
      {
        brand: "velvet-monsoon",
        text: "Certainly, within seven days of delivery and unworn. Your next size is available, and I can reserve it and arrange the collection.",
      },
      {
        brand: "kestrel-run",
        text: "Yes: unworn, within 7 days. The next size up is in stock. I’ll hold it and book a pickup for the next 24 to 48 hours.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your site, on the returns page and product pages",
      when: ["Visits the returns page within 7 days of delivery", "Asks to swap a size"],
    },
    welcome: "Need another size? If your pair arrived in the last 7 days and is unworn with the tags on, I can swap it. What’s your order number?",
    starters: ["Check if my order can be swapped", "Read the exchange policy"],
    proactive: [
      {
        when: "The new size is in stock",
        says: "UK 10 is in stock, and I’ve set a pair aside for you. A courier will collect your UK 9 within 24 to 48 hours.",
      },
      {
        when: "The new size has sold out",
        says: "UK 10 has sold out, so I can’t swap it right now. I can give you store credit for the full ₹15,999, or add you to the waitlist for UK 10.",
      },
      {
        when: "The order is a final-sale drop",
        says: "Drops can’t be refunded, but you can still swap the size while stock lasts. If the pair has a fault, send a photo and our team will look at it.",
      },
    ],
    goal: "The shopper swaps the size and keeps the order.",
    handoff:
      "Once the swap is set, the pickup goes to your courier and the return to your warehouse; the new pair ships when the old one is checked in. A pair with a fault goes to your team to inspect.",
    platforms: ["The chat on your site, on desktop and phone"],
    data: ["Orders, with delivery dates", "Your exchange policy for each product", "Live stock by size", "Pickup booking with your couriers"],
    controls: [
      "How many days after delivery a swap is open",
      "Which products can be swapped, and which are final sale",
      "Whether it offers store credit or a waitlist when a size sells out",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-order-tracking", "apparel-final-sale-explained", "apparel-size-fit-advisor"],
  faq: [
    {
      q: "Which orders can be swapped?",
      a: "Only those your policy allows. At Kite Club, that’s unworn pairs with the tags on, within 7 days of delivery. Crossword checks the delivery date and the product’s rules before it offers anything.",
    },
    {
      q: "What if the new size has sold out?",
      a: "It says so and offers what your policy allows instead, such as store credit for the full price or a place on the waitlist for that size.",
    },
    {
      q: "When does the new pair ship?",
      a: "Once the old pair reaches your hub and passes its check. The new size stays set aside until then, so it can’t sell out.",
    },
    {
      q: "Can it give refunds?",
      a: "Only where your policy gives one. It never offers a refund, or anything else, that your policy doesn’t.",
    },
    {
      q: "What about limited drops?",
      a: "It follows your final-sale rules. At Kite Club, drops are never refunded but can change size while stock lasts, as the product page said at purchase.",
    },
    {
      q: "What if the pair has a fault?",
      a: "That isn’t a size swap. It asks for a photo and passes the case to your team to inspect, with the order attached.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your orders, stock and couriers, writes the exchange rules with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
