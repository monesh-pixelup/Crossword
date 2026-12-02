import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-08, the closest shade to one that sold out (the board's "Variant Recovery & Substitute Specialist",
 * AGENT-WAITLIST-01): at 7:42 AM on a Friday, a florist in Denver’s Jefferson Park opens Melloa’s Soft Glaze to buy
 * another Amber pink, the lip oil they wear every day. It sold out on Tuesday. They tap its struck-through swatch
 * anyway, and the add-to-bag button turns into a text when it’s back, with Crossword’s button under it. They tap that,
 * and the chat compares Amber pink’s color in Melloa’s photos with every shade in stock: Peach is the closest, a touch
 * lighter with less pink, and it ships today. Asked how close it looks on lips, the chat says both are sheer, and a
 * wrong shade swaps free. They add Peach, then sign up by text for Amber pink, and Melloa confirms their place: a new
 * batch is due in about three weeks, and a bottle is held for them for 30 minutes when it’s back. Every brand, shade,
 * date and person is made up.
 *
 * Kept from the board: its trigger (a tap on a sold-out swatch), its two buttons in the add-to-bag button’s place (a
 * restock alert, and the closest match in stock), the match made from the shade’s color in the product photos, the
 * stock checked before the shopper buys, so no false rush, and the restock list. Changed: the board’s examples name
 * products Melloa doesn’t sell (a full-size shade, a makeup kit and brush colors), so the demo uses Soft Glaze’s own
 * five shades; Peach is the closest of the four in stock to Amber pink by the swatches’ colors (CIEDE2000 7.3, Honey
 * next at 18.4). The board’s number-or-email form becomes one text or WhatsApp message, as on the apparel waitlist
 * page. Melloa sells no Soft Glaze mini or set, so its chip on mini and kit stock sits in the setup, for the Winter
 * Edit Minis. Mine alone: the sell-out, the restock date, the shopper and the story.
 */
export const beautySoldOutShade: JourneyPage = {
  slug: "beauty-sold-out-shade",
  seo: {
    title: "Offer the closest shade in stock when a shade sells out",
    description:
      "When a shopper taps a sold-out shade, Crossword finds the closest one in stock by its color, says how it differs, and texts them when theirs is back.",
  },
  h1: "Match a sold-out shade to the closest one in stock",
  answer:
    "When a shopper taps a shade that has sold out, Crossword turns the add-to-bag button into a text sign-up for when it’s back, with its own button under it. That button opens the chat on the closest shade in stock: Crossword compares colors in your product photos, says how the closest one differs, and checks it’s in stock before the shopper buys.",
  moment: {
    trigger:
      "At 7:42 AM on a Friday, a florist in Denver’s Jefferson Park taps Amber pink on Melloa’s Soft Glaze, the lip oil they wear every day. It sold out on Tuesday.",
    state: "Down to the last of their tube, and about to try another brand.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-soft-glaze",
    sizes: {
      label: "Shade",
      options: ["Amber pink", "Honey", "Peach", "Berry", "Cocoa"],
      swatches: { "Amber pink": "#df7a62", Honey: "#c88a3f", Peach: "#e8916c", Berry: "#9c3550", Cocoa: "#7d4535" },
      soldOut: ["Amber pink"],
      guide: "Find your shade",
      stock: { "Amber pink": 0 },
    },
    badges: ["Bestseller", "Vegan"],
    inline: { title: "" },
    waitlist: "Text me when it’s back",
    // Under the waitlist, Crossword’s button opens the chat on the closest shade in stock.
    waitlistDoor: "Find the closest shade",
    context: "Soft Glaze · Amber pink",
    placeholder: "Ask about shades or restocks",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero’s loop: the sold-out swatch tapped and the two buttons, then the closest shade in the chat.
    loop: { steps: [1, 2], pace: 1 },
    // The still frame: Amber pink beside Peach in the chat, the waitlist on the page.
    poster: 2,
    // The words that change when the messages come by WhatsApp (see forApp).
    whatsapp: {
      waitlist: "Message me when it’s back",
      steps: {
        1: {
          caption:
            "They tap Amber pink anyway. The add-to-bag button turns into a WhatsApp message when it’s back, and under it Crossword’s button offers the closest shade in stock.",
        },
        2: { chips: ["How close on lips?", "Message me when it’s back"] },
        3: { chips: ["Add Peach · $20", "Message me when it’s back"] },
        4: {
          caption:
            "They tap Add Peach · $20. Peach goes in the bag, and the page behind the chat switches to it. The chat asks if they’d still like a WhatsApp message when Amber pink is back.",
          agent: "**Peach** is in your bag. Want a WhatsApp message when Amber pink is back, too?",
          chips: ["Message me when it’s back", "Check out"],
        },
        5: {
          caption:
            "They tap Message me when it’s back. WhatsApp opens with the message written, and they send it. Melloa answers at once: a new batch is due in about three weeks, and they’ll hear first, with a bottle held for 30 minutes.",
          tap: "Message me when it’s back",
        },
      },
    },
    steps: [
      {
        caption:
          "At 7:42 AM on a Friday, a florist in Denver’s Jefferson Park opens Melloa’s Soft Glaze to buy another Amber pink, the lip oil they wear every day. Its swatch is struck through: it sold out on Tuesday.",
        page: { items: 0 },
        time: "7:42 AM",
        hold: 2600,
      },
      {
        caption:
          "They tap Amber pink anyway. The add-to-bag button turns into a text when it’s back, and under it Crossword’s button offers the closest shade in stock.",
        tap: "Amber pink",
        page: { size: "Amber pink", bag: "waitlist" },
        hold: 3000,
      },
      {
        caption:
          "They tap Find the closest shade. Crossword compares Amber pink’s color in Melloa’s photos with every shade in stock, and the chat opens on the closest beside it: Peach, a touch lighter with less pink, which ships today.",
        tap: "Find the closest shade",
        agent:
          "**Amber pink** sold out on Tuesday, sorry. I compared its color in our photos with every shade in stock: **Peach** is the closest, a touch lighter with less pink. Honey comes next, but it’s more golden.",
        card: {
          type: "compare",
          products: ["melloa-soft-glaze", "melloa-soft-glaze-peach"],
          rows: [
            { label: "Color", values: ["Warm pink", "A touch lighter, less pink"] },
            { label: "Finish", values: ["Sheer, glossy", "Sheer, glossy"] },
            { label: "Stock", values: ["Sold out", "In stock, ships today"] },
          ],
        },
        chips: ["How close on lips?", "Text me when it’s back"],
        page: { panel: "open" },
        time: "7:43 AM",
      },
      {
        caption:
          "They tap How close on lips? Both shades are sheer, so on lips they look closer than in the bottle, and if Peach isn’t right, Melloa swaps it free within 30 days.",
        tap: "How close on lips?",
        agent:
          "Closer than in the bottle. Both are sheer, so on lips Peach gives the same warm color, a little lighter. If it’s not right, swap it free within 30 days, even opened.",
        chips: ["Add Peach · $20", "Text me when it’s back"],
        match: "Add Peach · $20",
        time: "7:44 AM",
      },
      {
        caption:
          "They tap Add Peach · $20. Peach goes in the bag, and the page behind the chat switches to it. The chat asks if they’d still like a text when Amber pink is back.",
        tap: "Add Peach · $20",
        agent: "**Peach** is in your bag. Want a text when Amber pink is back, too?",
        chips: ["Text me when it’s back", "Check out"],
        page: { product: "melloa-soft-glaze-peach", size: "Peach", bag: "idle", items: 1 },
        time: "7:45 AM",
      },
      {
        caption:
          "They tap Text me when it’s back. Messages opens with the text written, and they send it. Melloa answers at once: a new batch is due in about three weeks, and they’ll hear first, with a bottle held for 30 minutes.",
        tap: "Text me when it’s back",
        shopper: "Add me to the list: Soft Glaze, Amber pink",
        agent:
          "You’re on the list for **Soft Glaze in Amber pink**. A new batch is due in about three weeks. You’ll hear here first, with a bottle held for you for 30 minutes.",
        page: { screen: "messages" },
        day: "Friday",
        time: "7:46 AM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "The closest shade in stock, and how it differs from theirs.",
      "A text when their own shade is back, with a bottle held for them.",
      "A free swap if the new shade isn’t right.",
    ],
    brand: [
      "A sale that would have gone to another brand.",
      "A list of who wants which shade, before you reorder.",
      "No false rush: the stock it states is live.",
    ],
  },
  steps: [
    {
      title: "It notices the sold-out tap",
      body: "When a shopper taps a shade that has sold out, the add-to-bag button offers a text or WhatsApp message when it’s back, and Crossword’s button under it offers the closest shade in stock.",
    },
    {
      title: "It finds the closest shade",
      body: "The substitute specialist compares the shade’s color in your product photos with every shade in stock, then names the closest and says how it differs: lighter, warmer or more golden.",
    },
    {
      title: "It checks before they buy",
      body: "It offers only shades in stock right now, and says when they ship. It says a shade is running low only when your stock says so.",
    },
    {
      title: "It keeps their place",
      body: "One message puts them on your restock list. When the shade is back, they hear first, with a bottle held for them. A question on how a shade suits their skin goes to the shade specialist.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Substitute specialist",
    role: "Finds the closest shade in stock when one sells out, by its color in your photos, and says plainly how it differs.",
    partners: [
      {
        name: "Restock specialist",
        role: "Keeps the restock list: takes a sign-up in one message, and tells the shopper first when the shade is back, with a bottle held.",
      },
      {
        name: "Shade specialist",
        role: "Takes over when a shopper wants a shade matched to their skin rather than to the one that sold out.",
      },
    ],
  },
  voices: {
    ask: "My shade is sold out. What now?",
    replies: [
      {
        brand: "melloa",
        text: "I’ll show you the closest shade we have in stock and how it differs from yours, or text you the day yours is back. If the new one isn’t right, swap it free.",
      },
      {
        brand: "doseline",
        text: "We don’t make shades, but if a serum sells out, I’ll message you the day it’s back. I won’t offer a stronger one in its place: a new strength needs its own slow start.",
      },
      {
        brand: "swayloom",
        text: "If the Easy Brush is out in your color, I’ll show you the colors in stock. It’s the same brush in each, so only the color changes.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages, on any shade, size or color that can sell out, and the chat, on desktop and phone",
      when: ["Taps a sold-out shade, size or color", "Taps Crossword’s button under the waitlist", "Asks in the chat when a shade is back"],
    },
    welcome: "That shade just sold out, sorry. Want a text when it’s back, or the closest shade in stock?",
    starters: ["Text me when it’s back", "Find the closest shade", "Is it in a mini or a set?"],
    proactive: [
      {
        when: "The shopper taps Find the closest shade",
        says: "Amber pink sold out on Tuesday, sorry. I compared its color in our photos with every shade in stock: Peach is the closest, a touch lighter with less pink. Honey comes next, but it’s more golden.",
      },
      {
        when: "On Petal Flush in Fig, the shopper taps Is it in a mini or a set?",
        says: "Fig is sold out in full size, but it’s still in the Winter Edit Minis, with Ember and Frost: $30 for all three, 3 ml each.",
      },
      {
        when: "Amber pink is back, and the shopper is first on the list",
        says: "Good news: Soft Glaze in Amber pink is back. A bottle is held for you until 10:15 AM, before it goes back on sale.",
      },
    ],
    goal: "The shopper buys the closest shade in stock, or waits for their own with a place on the list, and doesn’t leave for another brand.",
    handoff:
      "Each sign-up goes to your restock list, with the shade, their number and the time they joined. A question on how a shade suits the shopper’s skin goes to the shade specialist. The bag’s agent takes over at checkout.",
    platforms: [
      "The waitlist on your product page, with Crossword’s button under it",
      "The chat on your product pages",
      "Texts (iMessage) and WhatsApp, for the sign-up and the restock message",
    ],
    data: [
      "Live stock for each shade",
      "Your product photos, to compare colors",
      "Restock dates from your inventory",
      "Your swap and return policy",
    ],
    controls: [
      "Which shades it may offer for another",
      "How long a restocked bottle is held",
      "Whether it gives a restock date",
    ],
  },
  related: ["apparel-sold-out-size-waitlist", "beauty-limited-shade-launch", "beauty-shade-and-undertone-match"],
  faq: [
    {
      q: "How does it pick the closest shade?",
      a: "It compares the shade’s color in your product photos with every shade in stock, and offers the nearest, saying how it differs. You can also set the swaps yourself, one shade for another.",
    },
    {
      q: "What if no shade is close enough?",
      a: "Then it says so and offers the restock text instead. It doesn’t call a shade a match when it isn’t one.",
    },
    {
      q: "Will it rush shoppers to buy?",
      a: "No. It offers only shades in stock right now and says when they ship. It says a shade is running low only when your stock says so.",
    },
    {
      q: "Does it promise a restock date?",
      a: "Only when your inventory has one. Otherwise it says the shopper will hear first if the shade comes back.",
    },
    {
      q: "Can shoppers sign up by email?",
      a: "Yes, if you collect emails. By text or WhatsApp, one message signs them up and gives you their number with their consent.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your stock and product photos, sets the swaps and the hold with your team, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
