import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-01, the delivery date in the bag (the board's "Logistics & Fulfillment Concierge", AGENT-LOGISTICS-01): a
 * shopper who needs a pair by Saturday stops in the bag without checking out; a note asks for their pin code, checks
 * the hubs and the courier's times, and gives a delivery day with the time left to order for it. Shown on Kite Club
 * with the Rimside Aero 1 Low; every brand, shoe and price is made up. The board's pin code field and its two chips,
 * the pause that sets it off, the hub check, the 2 PM same-day cut-off and the handoff to checkout are kept. The board
 * names two real couriers; the page says express courier instead. Its welcome line and its message after the pause
 * are one line here, since the note shows only after the pause.
 */
export const apparelDeliveryDateByPinCode: JourneyPage = {
  slug: "apparel-delivery-date-by-pin-code",
  seo: {
    title: "Delivery date by pin code in the cart, before checkout",
    description:
      "When a shopper stops in the bag, Crossword asks for a pin code, checks your hubs and couriers, and gives the delivery day and the time to order by.",
  },
  h1: "Show the delivery date by pin code, before checkout",
  answer:
    "When a shopper stays in the bag without checking out, Crossword asks for their pin code. It checks which of your hubs ships the order and how fast the courier reaches that area, then gives a delivery day and the time to order by. The pin code goes on to checkout.",
  moment: {
    trigger: "On a Thursday, a shopper in Mumbai adds the Rimside Aero 1 Low to the bag, a gift for a friend’s birthday on Saturday, and stops there.",
    state: "Needs it by Saturday, but the site only promises 2 to 4 days.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "rimside-aero-1-low",
    sizes: {
      label: "Select size (UK)",
      options: ["6", "7", "8", "9", "10", "11", "12"],
      soldOut: ["11"],
    },
    badges: ["Bestseller"],
    inline: {
      title: "Delivery check",
      at: "cart",
      pin: { placeholder: "6-digit pin code", button: "Check" },
      done: "You’re set for **Friday** delivery to **400050**. Your pin code is filled in at checkout.",
    },
    placeholder: "Ask about delivery, sizes or returns",
    note: "Free express delivery in 2 to 4 days",
    // The hero's loop: the size picked, the bag with the note, the pin code checked, checkout.
    loop: { steps: [0, 1, 2, 3], pace: 0.8 },
    steps: [
      {
        caption: "On a Thursday morning, a shopper in Mumbai opens the Rimside Aero 1 Low, an ₹11,499 birthday gift for a friend, and picks UK 9.",
        page: { size: "9", bag: "ready", items: 0 },
        time: "11:40 AM",
        hold: 1200,
      },
      {
        caption: "They add it to the bag and stay there without checking out. After 15 seconds, a note asks for their pin code.",
        tap: "Add to bag",
        agent: "Need it by the weekend? Enter your pin code and I’ll check which of our hubs ships it, and when it reaches you.",
        chips: ["Delivery times", "Same-day store pickup?"],
        page: { cart: "open", items: 1, fit: "ask" },
      },
      {
        caption: "They enter their pin code. The delivery concierge checks which hubs have the pair and how long the courier takes from each.",
        tap: "Check",
        shopper: "400050",
        // No-break spaces keep "2 h 20 min" on one line.
        agent: "Express delivery covers **400050**. Order in the next **2\u00a0h\u00a020\u00a0min** and it ships today.",
        card: {
          type: "fit",
          title: "Delivery to 400050",
          rows: [
            ["Area", "Bandra West, Mumbai"],
            ["Ships from", "Mumbai hub"],
            ["Courier", "Express, next day"],
          ],
          verdict: "Arrives Friday",
        },
        hold: 3600,
      },
      {
        caption: "They tap Checkout before 2 PM. The checkout agent takes the order with the pin code filled in.",
        tap: "Checkout",
        page: { fit: "done" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A delivery day for their pin code, in place of a range.",
      "How long they have to order to get it that day.",
      "Their pin code filled in at checkout.",
    ],
    brand: [
      "Fewer bags left behind over delivery doubts.",
      "Your hubs and courier times, shown as the shopper decides.",
      "A reason to order now: the cut-off for the earlier day.",
    ],
  },
  steps: [
    {
      title: "It notices the pause",
      body: "When a shopper stays in the bag for about 15 seconds without checking out, Crossword asks for their pin code.",
    },
    {
      title: "It checks the route",
      body: "It finds the hubs that have the pair in stock, and how long your couriers take from each to that pin code.",
    },
    {
      title: "It gives a day",
      body: "The shopper sees the delivery day, the hub it ships from, and how long they have to order for that day.",
    },
    {
      title: "It hands over to checkout",
      body: "When the shopper taps Checkout, the checkout agent takes the order with the pin code filled in.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Delivery concierge",
    role: "Gives each shopper a delivery day for their pin code, and how long they have to order for it.",
    partners: [
      {
        name: "Checkout agent",
        role: "Takes the order with the pin code filled in.",
      },
      {
        name: "Reservations specialist",
        role: "Holds the pair at a nearby store when the shopper asks about same-day pickup.",
      },
    ],
  },
  voices: {
    ask: "When will these get to me?",
    replies: [
      {
        brand: "kite-club",
        text: "Pop your pin code in and I’ll check. Order before 2 PM and most of Mumbai has them the next day.",
      },
      {
        brand: "velvet-monsoon",
        text: "May I have your pin code? I’ll confirm the day your order arrives, and the time to place it by, before you check out.",
      },
      {
        brand: "kestrel-run",
        text: "Give me your pin code and I’ll give you the exact day, and the order-by time to hit it. No guessing before race day.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The bag, under the pairs in it",
      when: ["Stays in the bag for 15 seconds without checking out", "Asks when the order will arrive"],
    },
    welcome: "Need it by the weekend? Enter your pin code and I’ll check which of our hubs ships it, and when it reaches you.",
    starters: ["Delivery times", "Same-day store pickup?"],
    proactive: [
      {
        when: "The shopper enters a pin code before the day’s cut-off",
        says: "Express delivery covers 400050. Order in the next 2 h 20 min and it ships today.",
      },
      {
        when: "The shopper taps Checkout",
        says: "You’re set for Friday delivery to 400050. Your pin code is filled in at checkout.",
      },
    ],
    goal: "The shopper checks out knowing the day the order arrives.",
    handoff: "When the shopper taps Checkout, the checkout agent takes the order with the pin code filled in. Questions about same-day pickup go to the reservations specialist.",
    platforms: ["A note in the bag on your site, on desktop and phone"],
    data: ["Stock at each hub or warehouse", "Your couriers’ delivery times for each pin code", "Each hub’s daily dispatch cut-off"],
    controls: [
      "How long a shopper stays in the bag before the note shows",
      "Which hubs and couriers it quotes",
      "Whether it shows the time left to order",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-four-hour-store-hold", "apparel-sneaker-care-add-on", "apparel-order-tracking"],
  faq: [
    {
      q: "Where do the delivery dates come from?",
      a: "From your couriers’ delivery times for each pin code and the hubs that have the pair in stock. Crossword reads them as the shopper asks, so a courier holiday or a delay changes the day it gives.",
    },
    {
      q: "Does it ask every shopper for a pin code?",
      a: "No. It asks only when a shopper stays in the bag without checking out, after a wait you set. A shopper who already gave a pin code isn’t asked again.",
    },
    {
      q: "What if express delivery doesn’t reach a pin code?",
      a: "It says so and gives the standard delivery day instead. Where a store nearby has the pair, it offers same-day pickup there.",
    },
    {
      q: "Is the delivery day a promise?",
      a: "It’s the courier’s expected day, given as an estimate. You choose how it words dates, and whether it adds a day to be safe.",
    },
    {
      q: "Does the shopper type the pin code again at checkout?",
      a: "No. The checkout agent takes the pin code with the order, so the address form starts with it filled in.",
    },
    {
      q: "Which couriers does it work with?",
      a: "The ones you already use. Crossword reads their delivery times for each pin code, from the courier’s own service or from a table your team keeps.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your stock by hub and your couriers’ times, sets the cut-offs with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
