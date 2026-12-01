import type { JourneyPage } from "../../lib/types";

/**
 * Apparel MOFU-06, the waitlist for a sold-out size (the board's "Drop Allocation & Restock Specialist",
 * AGENT-WAITLIST-01): a shopper taps their sold-out size on a release, joins a waitlist on WhatsApp with one message,
 * and hears first when a pair comes back. Shown on Kite Club with the Rimside high-top; every brand, shoe, store and
 * time is made up. The board asks for the number in a form; here the shopper sends one WhatsApp message instead,
 * which gives the store the same number with their consent, and no phone number appears on screen.
 */
export const apparelSoldOutSizeWaitlist: JourneyPage = {
  slug: "apparel-sold-out-size-waitlist",
  seo: {
    title: "Back-in-stock alerts on WhatsApp for sold-out sizes",
    description:
      "When a shopper’s size sells out, Crossword puts them on a WhatsApp waitlist and messages them first, with a 15-minute hold, when a pair comes back.",
  },
  h1: "Turn a sold-out size into a WhatsApp waitlist",
  answer:
    "When a shopper taps a sold-out size on a hyped release, Crossword turns the add-to-bag button into a WhatsApp waitlist. The shopper joins with one message. When a pair comes back from a canceled order or a store hold, Crossword messages them first, with a link that holds the pair for 15 minutes.",
  moment: {
    trigger: "A shopper in Denver taps US 10 on the Aero 1 High OG, a $180 release, an hour after it drops. It’s sold out.",
    state: "Wants this pair, not another, and is one search away from paying a reseller’s markup.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "rimside-aero-1-high",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["8", "9", "10", "11"],
    },
    badges: ["Just dropped"],
    inline: {
      title: "US 10 is sold out",
      done: "**US 10** is held for you until 11:23 AM, ready for checkout.",
    },
    waitlist: "Join the WhatsApp waitlist",
    placeholder: "Ask about fit, delivery or drops",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the sold-out tap, the waitlist joined on WhatsApp, and the alert two days later.
    loop: { steps: [1, 2, 5], pace: 0.88 },
    steps: [
      {
        caption: "A shopper opens the Rimside Aero 1 High OG an hour after it drops. US 10, their size, is already sold out.",
        hold: 1800,
      },
      {
        caption: "They tap US 10 anyway. The add-to-bag button turns into a WhatsApp waitlist, and a note opens above the sizes.",
        tap: "10",
        agent: "Pairs come back from canceled orders and store holds, so don’t pay a reseller yet. Join the waitlist below and you’ll hear on WhatsApp first.",
        chips: ["Show pairs in US 10", "Check the stores"],
        page: { size: "10", fit: "ask", bag: "waitlist" },
      },
      {
        caption: "They tap the button. WhatsApp opens with the message written, and they send it.",
        tap: "Join the WhatsApp waitlist",
        shopper: "Add me to the waitlist: Aero 1 High OG, US 10",
        agent: "You’re on the list for the **Aero 1 High OG in US 10**. All four of our Denver stores are checking for unclaimed holds too. You’ll hear here first.",
        page: { screen: "whatsapp" },
        day: "Tuesday",
        time: "6:42 PM",
      },
      {
        caption: "While they wait, Kite Club offers the same colors in the low-top, in stock in US 10.",
        agent: "While you wait: the **Aero 1 Low** comes in the same Saffron / Midnight, and US 10 ships today.",
        card: { type: "product", product: "rimside-aero-1-low-saffron", note: "US 10 in stock" },
        chips: ["Show me the Low", "I’ll wait for the High"],
        time: "6:43 PM",
      },
      {
        caption: "They choose to wait for the high-top, and keep their place in line.",
        tap: "I’ll wait for the High",
        agent: "Got it, your spot is saved. We’ll message you here the moment a pair frees up.",
      },
      {
        caption: "Two days later, a canceled order frees a pair in US 10. Kite Club messages them before anyone else.",
        agent: "Good news: a pair of **Aero 1 High OG in US 10** came back from a canceled order. It’s held for you until **11:23 AM**, before it goes back on sale.",
        card: { type: "product", product: "rimside-aero-1-high" },
        link: "Buy now",
        day: "Thursday",
        time: "11:08 AM",
        hold: 3600,
      },
      {
        caption: "They tap Buy now and land on the product page with US 10 held for them. The checkout agent takes over from there.",
        tap: "Buy now",
        page: { screen: "site", fit: "done", bag: "ready" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A place in line for their size, in one WhatsApp message.",
      "First word when a pair frees up, with a link that holds it for 15 minutes.",
      "A pair in stock in their size, if they would rather not wait.",
    ],
    brand: [
      "Fewer shoppers lost to resellers when a release sells out.",
      "Pairs from canceled orders and unclaimed holds go to a shopper already waiting.",
      "A list of who wants which size, in your CRM before the next restock.",
    ],
  },
  steps: [
    {
      title: "It notices the sold-out tap",
      body: "Crossword sees the shopper tap a size that has sold out on a release, and turns the add-to-bag button into a WhatsApp waitlist.",
    },
    {
      title: "It signs them up in one message",
      body: "The button opens WhatsApp with the message written. The restock specialist confirms their place, asks your stores to look for unclaimed holds and logs the product and size in your CRM.",
    },
    {
      title: "It offers a pair in stock",
      body: "While they wait, it can suggest a pair in their size, such as the same colors in another cut. If they want it, the fit specialist takes over.",
    },
    {
      title: "It messages them first",
      body: "When a canceled order or an expired store hold frees a pair, it messages the next shopper in line with a link that holds it for 15 minutes. The checkout agent takes it from there.",
    },
  ],
  agents: {
    cluster: "drops",
    specialist: "Restock specialist",
    role: "Keeps the waitlist for sold-out sizes and tells the next shopper in line when a pair comes back.",
    partners: [
      {
        name: "Fit specialist",
        role: "Takes over when the shopper picks the pair in stock instead, and opens its page.",
      },
      {
        name: "Checkout agent",
        role: "Takes the held pair to payment before the hold runs out.",
      },
    ],
  },
  voices: {
    ask: "My size is sold out. Will it come back?",
    replies: [
      {
        brand: "kite-club",
        text: "Not gone for good. Pairs come back from canceled orders and store holds. Join the WhatsApp waitlist and you’re first in line, with 15 minutes to grab yours.",
      },
      {
        brand: "velvet-monsoon",
        text: "This pair is not available in your size at the moment, but pairs do return from canceled orders and boutique holds. If you join our WhatsApp waitlist, we will write to you first and hold the pair for fifteen minutes.",
      },
      {
        brand: "kestrel-run",
        text: "Sold out in your size for now. Pairs free up from canceled orders and store holds. Join the WhatsApp waitlist: one alert, a 15-minute hold, then it goes back on sale.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Releases and limited drops with sizes sold out",
      when: ["Taps a sold-out size", "Asks when a size is coming back"],
    },
    welcome: "US 10 is sold out. Pairs come back from canceled orders and store holds, so don’t pay a reseller yet. Join the waitlist below and you’ll hear on WhatsApp first.",
    starters: ["Show pairs in US 10", "Check the stores"],
    proactive: [
      {
        when: "The shopper sends the waitlist message on WhatsApp",
        says: "You’re on the list for the Aero 1 High OG in US 10. All four of our Denver stores are checking for unclaimed holds too. You’ll hear here first.",
      },
      {
        when: "A pair like it is in stock in their size",
        says: "While you wait: the Aero 1 Low comes in the same Saffron / Midnight, and US 10 ships today.",
      },
      {
        when: "A canceled order or an expired store hold frees their size",
        says: "Good news: a pair of Aero 1 High OG in US 10 came back from a canceled order. It’s held for you until 11:23 AM, before it goes back on sale.",
      },
    ],
    goal: "The shopper buys the pair from the store, not from a reseller.",
    handoff: "If the shopper picks the pair in stock, the fit specialist takes over. When they claim a held pair, the checkout agent takes it to payment.",
    platforms: ["The add-to-bag button and a note above the sizes", "WhatsApp, from your business number"],
    data: [
      "Live stock by size, with canceled orders and store holds as they happen",
      "Which products are releases or limited drops",
      "Your WhatsApp Business number, and an alert message WhatsApp has approved",
    ],
    controls: [
      "Which products offer the waitlist",
      "How long a freed pair is held, and who in line gets it first",
      "Whether it suggests pairs in stock while shoppers wait",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-drop-day-queue", "apparel-reserve-in-store", "apparel-cart-reminder-whatsapp"],
  faq: [
    {
      q: "Does the shopper have to type their number?",
      a: "No. The button opens WhatsApp with the message written, so joining takes one tap on send. That message gives you their number and their permission to write to them, and it can’t come from a mistyped number.",
    },
    {
      q: "Where do the freed pairs come from?",
      a: "From your own stock as it changes: canceled orders, and store holds that run out. Crossword watches stock by size and messages the next shopper in line as soon as a pair is free.",
    },
    {
      q: "Who gets the pair when several shoppers wait for the same size?",
      a: "The first to join, unless you set another order, such as your loyalty members first.",
    },
    {
      q: "What if the shopper misses the 15 minutes?",
      a: "The pair goes to the next shopper in line, or back on sale when no one is waiting. The shopper stays on the list for the next pair.",
    },
    {
      q: "Can shoppers leave the waitlist?",
      a: "Yes. They can ask to leave in the chat at any time, and Crossword takes them off the list.",
    },
    {
      q: "Does it work with our CRM?",
      a: "Crossword sends each sign-up to your CRM with the shopper’s WhatsApp number, the product and the size, so your team can see demand by size before the next restock.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your stock and your WhatsApp number, writes the alert message for WhatsApp to approve, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
