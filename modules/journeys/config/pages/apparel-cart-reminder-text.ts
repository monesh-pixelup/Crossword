import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-06, the cart reminder by text or WhatsApp (the board's "WhatsApp Lifecycle Cart Concierge",
 * AGENT-WA-RECOVERY): a shopper leaves a pair in the bag after entering a phone number; 45 minutes later, one message,
 * by text (iMessage) or WhatsApp, names the pair and the size, answers the fit question that stopped them, holds the
 * pair and sends a link back to checkout. Shown on Stillblock with the Rimside Aero 1 Low in Saffron / Midnight; every
 * brand, shoe and price is made up. The board's 45 minutes, its three buttons (confirm the size, complete the order,
 * talk to the store team; in texts, which have no buttons, a numbered list), the fit answer, the 30-minute hold, the
 * checkout link with details filled in and the dispatch line are kept. The board's WhatsApp plays beside texts, as on
 * every Stillblock page that messages shoppers; its "inventory is moving quickly" becomes a count of pairs left, from
 * live stock; and the shopper says yes to the hold in their own words.
 */
export const apparelCartReminderText: JourneyPage = {
  slug: "apparel-cart-reminder-text",
  seo: {
    title: "Cart reminders by text or WhatsApp that answer the doubt",
    description:
      "When a shopper leaves a pair in the bag, Crossword messages them the pair and size by text or WhatsApp, answers fit questions and links back to checkout.",
  },
  h1: "Bring back left bags with one message",
  answer:
    "When a shopper leaves a pair in the bag after entering a phone number, Crossword sends one message 45 minutes later, by text or WhatsApp. It names the pair and size, answers the fit question that stopped them, holds the pair for 30 minutes and links back to checkout with their details filled in.",
  moment: {
    trigger: "45 minutes ago, a shopper in Denver’s Sloan Lake entered their phone number at checkout, then left the Rimside Aero 1 Low in US 10 in the bag.",
    state: "Wasn’t sure US 10 was right, and closed the tab to think.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "rimside-aero-1-low-saffron",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["9"],
    },
    badges: ["Low stock"],
    inline: { title: "" },
    // Back in the bag from the link, Storybook's Idle Cart message: the size is still held.
    nudge: { text: "Hi!\nYour US 10 is still held, until 8:40\u00a0PM.", ctas: ["Ask me anything", "Check out"], at: 4 },
    placeholder: "Ask about fit, delivery or returns",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the reminder, the size answer, then the hold and the link to checkout.
    loop: { steps: [1, 2, 3], pace: 0.88 },
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        1: { caption: "45 minutes later, Stillblock messages them on WhatsApp: the pair, the size and three buttons." },
        2: { caption: "They tap Confirm my size. The answer comes from the store’s fit notes, with an offer to hold the pair." },
        3: { caption: "They say yes. The pair is held, and a button opens checkout with their details filled in." },
        4: { caption: "They tap Complete checkout. Stillblock opens with the pair in the bag, and Crossword’s message over the chat button says their US 10 is still held." },
      },
    },
    steps: [
      {
        caption: "On a Sunday evening, a shopper in Denver’s Sloan Lake puts the Rimside Aero 1 Low in US 10 in the bag, enters their phone number at checkout, then closes the tab.",
        page: { size: "10", bag: "ready", items: 1, cart: "open" },
        time: "7:20 PM",
        hold: 1800,
      },
      {
        caption: "45 minutes later, Stillblock texts them: the pair, the size and three choices.",
        // No-break spaces keep the pair's name whole in the texts.
        agent: "Hi! You left the **Aero\u00a01\u00a0Low** in **US 10** in your bag, and only **4 pairs** are left in that size. Any questions on fit or exchanges before you check out?",
        card: { type: "product", product: "rimside-aero-1-low-saffron", note: "US 10, in your bag" },
        chips: ["Confirm my size", "Complete my order", "Talk to the store team"],
        page: { screen: "messages", cart: "closed" },
        day: "Sunday",
        time: "8:05 PM",
      },
      {
        caption: "They reply 1 to check the size. The answer comes from the store’s fit notes, with an offer to hold the pair.",
        shopper: "1",
        agent: "The Aero\u00a01\u00a0Low runs true to size. If you wear US 10 in most sneakers, it’s your size here too. Want me to hold it for 30 minutes?",
        time: "8:09 PM",
      },
      {
        caption: "They say yes. The pair is held, and a link opens checkout with their details filled in.",
        shopper: "Yes, please",
        // A no-break space keeps "8:40 PM" on one line.
        agent: "Done: your **US 10** is held until **8:40\u00a0PM**. Your details are filled in, so it’s one step to pay. Order tonight and it ships tomorrow.",
        link: { title: "Your bag: Aero 1 Low, US 10", product: "rimside-aero-1-low-saffron", button: "Complete checkout" },
        time: "8:10 PM",
      },
      {
        caption: "They tap the link. Stillblock opens with the pair in the bag, and Crossword’s message over the chat button says their US 10 is still held.",
        tap: "Your bag: Aero 1 Low, US 10",
        page: { screen: "site", cart: "open" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A reminder that names the pair and size they left.",
      "A plain answer on fit, in the app they already use.",
      "One tap back to a checkout with their details filled in.",
    ],
    brand: [
      "Orders won back from bags shoppers left, with one message.",
      "The size question that stalled the order, answered.",
      "A short hold that gives a reason to finish now.",
    ],
  },
  steps: [
    {
      title: "It sees the left bag",
      body: "When a shopper enters a phone number and leaves the bag for 45 minutes, Crossword sends one message, by text or WhatsApp.",
    },
    {
      title: "It names the pair",
      body: "The message shows the pair, the size and how many are left, with three choices: the fit, checkout or the store team.",
    },
    {
      title: "It answers the doubt",
      body: "A size question gets an answer from your fit notes, with an offer to hold the pair for 30 minutes.",
    },
    {
      title: "It opens checkout",
      body: "A link opens checkout with the shopper’s details filled in, and the checkout agent takes it from there.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Cart concierge",
    role: "Writes to shoppers who left a bag, answers what stopped them and brings them back to checkout.",
    partners: [
      {
        name: "Fit specialist",
        role: "Answers size questions from your fit notes, in the same conversation.",
      },
      {
        name: "Checkout agent",
        role: "Takes the order when the shopper opens the link.",
      },
    ],
  },
  voices: {
    ask: "Is my bag still there?",
    replies: [
      {
        brand: "stillblock",
        text: "It is: the Aero 1 Low in US 10, and 4 pairs are left. Want me to hold it for 30 minutes while you check out?",
      },
      {
        brand: "sera-vale",
        text: "It is, and I can set your piece aside for 30 minutes. Shall I send a link to complete your order?",
      },
      {
        brand: "mileward",
        text: "Still there, your size included. Want them held for 30 minutes while you check out? I’ll send the link.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, by iMessage or WhatsApp",
      when: ["Leaves a bag for 45 minutes after entering a phone number", "Has agreed to get texts or WhatsApp messages from you"],
    },
    welcome: "Hi! You left the Aero 1 Low in US 10 in your bag, and only 4 pairs are left in that size. Any questions on fit or exchanges before you check out?",
    starters: ["Confirm my size", "Complete my order", "Talk to the store team"],
    proactive: [
      {
        when: "The shopper asks about the size",
        says: "The Aero 1 Low runs true to size. If you wear US 10 in most sneakers, it’s your size here too. Want me to hold it for 30 minutes?",
      },
      {
        when: "The shopper wants the pair held, or asks to complete the order",
        says: "Done: your US 10 is held until 8:40 PM. Your details are filled in, so it’s one step to pay. Order tonight and it ships tomorrow.",
      },
    ],
    goal: "The shopper comes back and checks out.",
    handoff:
      "When the shopper opens the link, the checkout agent takes the order. Asking for the store team passes the conversation, with the bag, to a person in your team’s inbox.",
    platforms: ["iMessage and WhatsApp, from your business number", "Your site’s bag, opened from the link, with a message over the chat button"],
    data: ["Bags left with a phone number, and the shopper’s consent to texts or WhatsApp messages", "Live stock by size", "Fit notes for each product"],
    controls: [
      "How long after a shopper leaves the message goes out",
      "How long a hold lasts, or no hold at all",
      "Whether it says how many pairs are left",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-size-fit-advisor", "apparel-sold-out-size-waitlist", "apparel-delivery-date-by-zip-code"],
  faq: [
    {
      q: "Who gets the message?",
      a: "Only shoppers who entered a phone number and agreed to get texts or WhatsApp messages from you. Each bag gets one reminder, and a shopper who checks out first gets none.",
    },
    {
      q: "Why 45 minutes?",
      a: "It’s long enough that the shopper has left, and soon enough that they still remember the pair. You can change it.",
    },
    {
      q: "Does it say how many pairs are left?",
      a: "Only from live stock, so the count is true when the message goes out. You can turn the count off.",
    },
    {
      q: "What does the hold do?",
      a: "It keeps that size aside for 30 minutes, so it can’t sell out while the shopper pays. You choose how long, or turn holds off.",
    },
    {
      q: "Can the shopper talk to a person?",
      a: "Yes. Choosing the store team (a button in WhatsApp, a reply of 3 in a text), or asking in their own words, passes the conversation, with the bag attached, to your team’s inbox.",
    },
    {
      q: "Does the shopper sign in to check out?",
      a: "No. The link opens your checkout with the bag and the details they already gave, so all that’s left is to pay.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store and your number for iMessage and WhatsApp, writes the message with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
