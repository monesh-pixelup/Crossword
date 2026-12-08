import type { JourneyPage } from "../../lib/types";

/**
 * Apparel MOFU-04, try it on at the nearest store (the board's "Flagship Boutique Concierge & Counter Reserve",
 * AGENT-OMNI-01): a shopper in Denver's Baker, near Stillblock's South Broadway store, sees the pair is in stock there,
 * and holds their size for a four-hour try-on. The board's badge under the add-to-bag button stays as the store's own
 * line, which neither opens nor speaks; Crossword speaks first in a message over the chat button, as Storybook does for
 * its triggers. Shown on Stillblock with the Velo Nine 9K Cloud; every brand, shoe, store, pass and time is made up.
 * The hold ends this journey; sending the pass by text (iMessage) or WhatsApp, the reminder and the extension belong to
 * the four-hour hold (OMNI-01). The shopper gives no number here, so the hold carries a pass number for the counter.
 * Holding two sizes for a shopper between sizes is ours, from the board's note on shoppers who switch between two.
 */
export const apparelReserveInStore: JourneyPage = {
  slug: "apparel-reserve-in-store",
  seo: {
    title: "Reserve a pair to try on in store, from the product page",
    description:
      "When a shopper near one of your stores opens a product page, Crossword shows the pair is in stock there and holds their size for a four-hour try-on.",
  },
  h1: "Let shoppers try the pair on at your nearest store",
  answer:
    "When a shopper near one of your stores opens a product page, Crossword’s message over the chat button says the pair is on the shelf there. Two taps hold their size for four hours, or two sizes when they are between them, and they pay at the store for the pair they keep.",
  moment: {
    trigger: "A shopper in Denver’s Baker opens the Velo Nine 9K Cloud, a $160 runner. Stillblock’s South Broadway store has the pair in stock.",
    state: "Likes the pair, but wants to feel the cushioning and try the size before paying that much online.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["13"],
    },
    badges: ["Bestseller"],
    storeLine: { text: "In stock at Stillblock South Broadway", icon: "pin", at: "bag" },
    inline: { title: "" },
    // Once Crossword sees the shopper is near the store, its message rises over the chat's orb.
    nudge: { text: "Hi!\nThis pair is on the shelf at South Broadway, near you.", ctas: ["Ask me anything", "Hold my size"], at: 1 },
    context: "Try on in store · 9K Cloud",
    placeholder: "Ask about fit, delivery or stores",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the message over the orb, the size question, both sizes held.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    steps: [
      {
        caption: "A shopper in Denver’s Baker opens the Velo Nine 9K Cloud. Under the add-to-bag button, the store says the pair is in stock at its South Broadway store.",
        time: "2:30 PM",
        hold: 2200,
      },
      {
        caption: "Crossword sees they’re a few blocks from South Broadway, which has the pair on its shelf. Its message rises over the chat button, offering a try-on.",
        hold: 3000,
      },
      {
        caption: "They tap Hold my size. The chat opens, and the store concierge asks which size.",
        tap: "Hold my size",
        agent: "Happy to: we can hold it for **4 hours**. Which size? If you’re between two, we can hold both, and you pay only for the pair you keep.",
        chips: ["US 10", "Between 9 and 10"],
        page: { panel: "open" },
      },
      {
        caption: "They’re between sizes, so the concierge holds both.",
        tap: "Between 9 and 10",
        shopper: "I’m between 9 and 10",
        agent: "Done. **US 10 and US 11** are on hold at Stillblock South Broadway until **6:30 PM** today.",
        card: {
          type: "pass",
          title: "Store pass",
          code: "KC4821",
          lines: ["9K Cloud in Rain Cloud, US 10 and US 11", "Stillblock South Broadway, until 6:30\u00a0PM today", "Pay at the store for the pair you keep"],
        },
        chips: ["Address and hours", "Text me the pass"],
        hold: 4000,
      },
      {
        caption: "They ask where the store is, and get the address and hours.",
        tap: "Address and hours",
        agent: "We’re at **Broadway & Bayaud**, open 11 AM to 9 PM every day. Show pass **KC4821** at the counter and both pairs will be ready.",
      },
      {
        caption: "The chat steps aside with both sizes on hold. Crossword sends the hold to the store, and the team sets the pairs aside.",
        page: { panel: "closed" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Proof the pair is in stock nearby, on the product page.",
      "A four-hour hold on their size, or on two sizes when they are between them.",
      "One payment at the store, for the pair they keep.",
    ],
    brand: [
      "Same-day store visits from shoppers who came to browse online.",
      "Fewer wrong-size orders sent out and sent back.",
      "Store teams who know which pairs to set aside, in which sizes, before the shopper walks in.",
    ],
  },
  steps: [
    {
      title: "It sees a shopper near a store",
      body: "Crossword matches the visitor’s city to your stores and checks the pair’s stock there, size by size.",
    },
    {
      title: "It offers the try-on",
      body: "A message over the chat button says the pair is on the shelf at the nearest store, and offers to hold the shopper’s size.",
    },
    {
      title: "It holds the size",
      body: "The store concierge asks which size to hold, and holds two when the shopper is between sizes. The pairs come out of the store’s stock for four hours.",
    },
    {
      title: "It hands over to the store",
      body: "Crossword sends the hold to the store, and the team sets the pairs aside. If the store runs out, the checkout agent offers delivery instead.",
    },
  ],
  agents: {
    cluster: "drops",
    specialist: "Store concierge",
    role: "Tells shoppers near a store what is in stock there, and holds their size for a try-on.",
    partners: [
      {
        name: "Reservations specialist",
        role: "Sends the pass to the shopper by text or WhatsApp when they ask, reminds them before the hold ends and can extend it.",
      },
      {
        name: "Checkout agent",
        role: "Takes the order for delivery instead when the store has run out.",
      },
    ],
  },
  voices: {
    ask: "Can I try these on before I buy?",
    replies: [
      {
        brand: "stillblock",
        text: "For sure. Our South Broadway store has them on the floor. We can hold your size for 4 hours, or two sizes if you’re between them.",
      },
      {
        brand: "sera-vale",
        text: "Of course. Our Larimer Square atelier has this pair, and we would be glad to keep your size aside for four hours, or two sizes if you are between them.",
      },
      {
        brand: "mileward",
        text: "Yes. Our Boulder store has them on the shelf. We’ll hold your size for 4 hours, two sizes if you’re between them. Jog a lap in them before you decide.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Product pages, for visitors in a city with one of your stores",
      when: ["Opens a product page that a nearby store has in stock", "Taps the message over the chat button, or asks about trying a pair on"],
    },
    welcome: "Hi! Want to feel the cushioning first? This pair is on the floor at our South Broadway store, and we can hold your size for 4 hours.",
    starters: ["Hold my size for 4 hours", "Address and hours", "Check another store"],
    proactive: [
      {
        when: "A shopper near a store that has the pair opens its page",
        says: "This pair is on the shelf at South Broadway, near you.",
      },
      {
        when: "The shopper asks for a hold",
        says: "Happy to. Which size should we hold? If you’re between two, we can hold both, and you pay only for the pair you keep.",
      },
      {
        when: "The hold is placed",
        says: "Done. US 10 and US 11 are on hold at Stillblock South Broadway until 6:30 PM today.",
      },
      {
        when: "The store has run out of their size",
        says: "South Broadway is out of US 10 today. We can deliver a pair in 2 to 4 days instead. Shall I set that up?",
      },
    ],
    goal: "The shopper visits the store the same day and buys the pair.",
    handoff: "Crossword sends the hold to the store. The reservations specialist sends the pass by text or WhatsApp when the shopper asks, and looks after the hold. If the store runs out, the checkout agent takes the order for delivery.",
    platforms: ["A message over the chat button, on product pages", "Crossword’s chat on your site"],
    data: [
      "Your stores, with addresses and opening hours",
      "Live stock by size in each store",
      "The city each visit comes from",
      "Where each store’s team should get its holds",
    ],
    controls: [
      "Which stores and products offer a try-on",
      "How long a hold lasts, and how many sizes one shopper can hold",
      "The message’s words",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-four-hour-store-hold", "apparel-size-fit-advisor", "apparel-store-events-and-cafe"],
  faq: [
    {
      q: "How does it know which store is nearest?",
      a: "From the city the visit comes from, matched to your list of stores. It only offers a try-on where a store has the pair, and the shopper can pick another store in the chat.",
    },
    {
      q: "Does the shopper pay to hold a pair?",
      a: "No. They pay at the store, for the pair they keep.",
    },
    {
      q: "What happens when the four hours run out?",
      a: "The pairs go back on the shelf for other shoppers. If the shopper had the pass sent to their phone, the reservations specialist reminds them an hour before and can extend the hold.",
    },
    {
      q: "How does the store team find out?",
      a: "Crossword sends each hold to the store as it’s placed, with the pass number, the pair and the sizes, so the team can set them aside at the counter.",
    },
    {
      q: "Can the shopper keep the pass on their phone?",
      a: "Yes. Tapping “Text me the pass” opens Messages with a text written, and “Send the pass to WhatsApp” opens WhatsApp the same way. Once they send it, the reservations specialist replies with the pass, and the store has their number for the reminder.",
    },
    {
      q: "What if the store sells out of the shopper’s size?",
      a: "The message rises only while the store has the pair. If the shopper’s size has gone, the concierge offers delivery or another store.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store stock and addresses, builds the journey, tests it, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
