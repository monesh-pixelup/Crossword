import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-04, a failed card payment rescued (the board's "Payment Recovery & Cart Locker Specialist",
 * AGENT-CHK-RECOVERY): minutes after a drop opens, a shopper in Denver's Park Hill pays by card and their bank declines
 * it, and a note in the checkout's failure message says their size is held for 10 minutes and that any pending charge
 * drops off. They ask for the link by text or WhatsApp and pay from there. Shown on Kite Club with the Rimside Aero 1
 * High OG; every brand, shoe and order is made up. The board's failure message, its 10-minute hold, its three chips,
 * the two worries its welcome line answers (the money and the size), its tip to switch to another way to pay, and its
 * message with a link to pay are kept. Its UPI timeout becomes a card the bank declines, as US shoppers mostly pay by
 * card, and the UPI apps it names are left out; its WhatsApp message plays beside a text (iMessage), as on every Kite
 * Club page that messages shoppers, and holds the pair for the same 10 minutes as the note, not 15; and its "fresh,
 * direct payment gateway" is dropped.
 */
export const apparelFailedPaymentRecovery: JourneyPage = {
  slug: "apparel-failed-payment-recovery",
  seo: {
    title: "Recover declined card payments by text or WhatsApp",
    description:
      "When a card payment fails, Crossword tells the shopper their size is held and any charge drops off, and sends a link to pay by text or WhatsApp.",
  },
  h1: "Save the order when a payment fails",
  answer:
    "When a payment fails at checkout, Crossword adds a note to the failure message. It tells the shopper their size is held for 10 minutes and that any pending charge drops off on its own. It offers a retry, Apple Pay or a link by text or WhatsApp, and sends the link anyway if they leave.",
  moment: {
    trigger: "Minutes after a drop opens, a shopper in Denver’s Park Hill pays $196.47 by card for the Aero 1 High OG, and their bank declines it.",
    state: "Afraid the pair will sell out, and unsure whether they were charged.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "rimside-aero-1-high",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
    },
    badges: ["Just dropped"],
    inline: {
      title: "What happens now",
      at: "failed",
      // A no-break space keeps "8:14 PM" on one line.
      done: "Link texted to your phone. Your **US 10** is held until **8:14\u00a0PM**.",
    },
    checkout: {
      address: "Home · Park Hill, Denver 80207",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "KC-20588", lines: ["Paid $196.47 with Apple Pay", "Receipt sent to your email", "Tracking by text within 24 hours"] },
    },
    context: "Payment help · Aero 1 High OG",
    placeholder: "Ask about payment or delivery",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the failure with the note, the link asked for, the link by text, the order placed.
    loop: { steps: [2, 3, 4, 5], pace: 0.9 },
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      done: "Link sent to your WhatsApp. Your **US 10** is held until **8:14\u00a0PM**.",
      placed: ["Paid $196.47 with Apple Pay", "Receipt sent to your email", "Tracking on WhatsApp within 24 hours"],
      steps: {
        2: { chips: ["Try the card again", "Pay with Apple Pay", "Send a link on WhatsApp"] },
        3: { caption: "They tap Send a link on WhatsApp. The note says the link is on its way, and when the hold ends.", tap: "Send a link on WhatsApp" },
        4: { caption: "The link arrives on WhatsApp at once, with a picture of the pair." },
        5: { caption: "They tap the button and pay with Apple Pay. The order goes through, in their size." },
      },
    },
    steps: [
      {
        caption: "Minutes after a drop opens, a shopper in Denver’s Park Hill reaches the payment step for the Aero 1 High OG in US 10, $196.47 with tax, paying by card.",
        page: { screen: "checkout", size: "10", pay: "Card" },
        time: "8:03 PM",
        hold: 1800,
      },
      {
        caption: "They tap Pay, and the checkout waits while their bank approves the payment.",
        tap: "Pay $196.47",
        page: { payment: "waiting" },
        hold: 1800,
      },
      {
        caption: "The bank declines it. In the failure message, a note says their size is held and what happens to any charge.",
        agent: "We’re holding your **US 10** for **10 minutes**. If a charge shows on your card, it drops off on its own.",
        chips: ["Try the card again", "Pay with Apple Pay", "Text me a link to pay"],
        page: { payment: "failed", fit: "ask" },
        time: "8:04 PM",
      },
      {
        caption: "They tap Text me a link to pay. The note says the link is on its way, and when the hold ends.",
        tap: "Text me a link to pay",
        page: { fit: "done" },
        hold: 2200,
      },
      {
        caption: "The link arrives by text at once, with a picture of the pair.",
        agent: "Here’s your link to pay. We’re holding your **US 10** until **8:14\u00a0PM**.",
        link: { title: "Pay $196.47 for your order", product: "rimside-aero-1-high", button: "Pay $196.47" },
        page: { screen: "messages" },
        day: "Friday",
        hold: 2400,
      },
      {
        caption: "They tap the link and pay with Apple Pay. The order goes through, in their size.",
        tap: "Pay $196.47 for your order",
        page: { screen: "checkout", payment: "none", placed: true },
        time: "8:06 PM",
        hold: 2200,
      },
    ],
  },
  value: {
    shopper: [
      "Their size held while they sort out the payment.",
      "A plain answer on what happens to any money taken.",
      "Three ways to finish: try the card again, use Apple Pay, or pay from a link sent by text or WhatsApp.",
    ],
    brand: [
      "Fewer orders lost to declined cards and bank errors.",
      "Shoppers who leave after a failed payment, brought back by text or WhatsApp.",
      "Fewer calls to your team asking whether money was taken.",
    ],
  },
  steps: [
    {
      title: "It sees the failure",
      body: "When your payment provider reports a failed or declined payment, Crossword adds a note to the checkout’s failure message within seconds.",
    },
    {
      title: "It holds the size",
      body: "Crossword keeps the shopper’s size aside for a time you choose, such as 10 minutes. The note says so, and what happens to any money taken, from your provider’s rules.",
    },
    {
      title: "It offers a way to finish",
      body: "Its chips offer to try the payment again, switch to Apple Pay, or send a link to pay by text or WhatsApp. After a bank declines a card, it can say why banks do that.",
    },
    {
      title: "It follows up by text or WhatsApp",
      body: "If the shopper asks for the link, or leaves while the size is held, one message shows the pair, the size and a link to pay.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Payment recovery specialist",
    role: "Steps in when a payment fails: holds the size, says what happens to the money, then helps the shopper pay.",
    partners: [
      {
        name: "Order tracking specialist",
        role: "Sends the shopper tracking once they have paid.",
      },
      {
        name: "Payment policy advisor",
        role: "Explains why pay at pickup is off, if the shopper asks to pay at the store instead.",
      },
    ],
  },
  voices: {
    ask: "My payment failed. Did I lose the pair?",
    replies: [
      {
        brand: "kite-club",
        text: "Nope! Your US 10 is held for 10 minutes, and if a charge shows on your card, it drops off on its own. Want the link by text?",
      },
      {
        brand: "velvet-monsoon",
        text: "Not at all. We are holding your piece for ten minutes, and any pending charge on your card will drop off on its own. You may try again, or pay with Apple Pay.",
      },
      {
        brand: "kestrel-run",
        text: "No. Your US 10 is held for 10 minutes. Any pending charge drops off by itself. Retry the card, or switch to Apple Pay.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The checkout’s message when a payment fails, then texts or WhatsApp",
      when: ["Your payment provider reports a failed or declined payment", "The shopper leaves the checkout while their size is held"],
    },
    welcome: "We’re holding your US 10 for 10 minutes. If a charge shows on your card, it drops off on its own.",
    starters: ["Try the card again", "Pay with Apple Pay", "Text me a link to pay"],
    proactive: [
      {
        when: "The shopper’s bank declined the card",
        says: "Banks sometimes decline a big purchase as a fraud check. If yours sent you an alert, approve it and try again, or pay with Apple Pay.",
      },
      {
        when: "The shopper leaves the checkout while their size is held",
        says: "Hey! Your payment for the Aero 1 High OG didn’t go through. We’re holding your US 10 until 8:14 PM. Tap below to pay.",
      },
      {
        when: "The shopper taps Text me a link to pay",
        says: "Here’s your link to pay. We’re holding your US 10 until 8:14 PM.",
      },
    ],
    goal: "The shopper pays for the pair they chose, on the second try.",
    handoff: "Once the shopper pays, the order tracking specialist sends them tracking. Questions about paying at pickup go to the payment policy advisor.",
    platforms: ["A note in your checkout’s failure message, on desktop and phone", "iMessage and WhatsApp, from your business number"],
    data: [
      "Failed and declined payments, from your payment provider",
      "Live stock by size, to hold the shopper’s size",
      "The payment options on your checkout",
      "The shopper’s phone number, if they agreed to texts or WhatsApp messages",
    ],
    controls: [
      "How long the hold lasts, or no hold at all",
      "What it says about charges, from your provider’s rules",
      "Which ways to pay it offers after a failure",
      "Whether it follows up by text or WhatsApp, and how soon",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-pay-at-pickup", "apparel-split-payments", "apparel-cart-reminder-text"],
  faq: [
    {
      q: "When does the note show?",
      a: "When your payment provider reports a failed or declined payment, the note opens in your checkout’s failure message within seconds. A shopper whose payment goes through never sees it.",
    },
    {
      q: "What does the hold do?",
      a: "It keeps the shopper’s size aside for 10 minutes after a failed payment, so it can’t sell out while they try again. You choose how long, or turn holds off.",
    },
    {
      q: "What does it say about charges?",
      a: "Only what your payment provider’s rules say, such as that a pending charge from a declined payment drops off the shopper’s card on its own. You approve the words first.",
    },
    {
      q: "What can the shopper do from the note?",
      a: "Try the same card again, switch to Apple Pay or PayPal, or get a link to pay by text or WhatsApp. You choose which of these it offers.",
    },
    {
      q: "When does it send a message?",
      a: "When the shopper asks for the link, or leaves the checkout while their size is held. Only shoppers who agreed to texts or WhatsApp messages get one, and each failed payment gets one message at most.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your payment provider and your number for iMessage and WhatsApp, writes the note and the message with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
