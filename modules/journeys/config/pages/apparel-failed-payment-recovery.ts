import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-04, a failed UPI payment rescued (the board's "Payment Recovery & Cart Locker Specialist",
 * AGENT-CHK-RECOVERY): minutes after a drop opens, a shopper's UPI payment times out, and a note in the checkout's
 * failure message says their size is held for 10 minutes and that any money taken comes back. They ask for the link on
 * WhatsApp and pay from there. Shown on Kite Club with the Rimside Aero 1 High OG; every brand, shoe and order is made
 * up. The board's failure message, its 10-minute hold, its three chips, the two worries its welcome line answers (the
 * money and the size), its tip to switch to a card or net banking, and its WhatsApp message with a link to pay are kept.
 * The UPI apps it names are left out; its WhatsApp message holds the pair for 15 minutes, which becomes the same 10 as
 * the note; and its "fresh, direct payment gateway" is dropped.
 */
export const apparelFailedPaymentRecovery: JourneyPage = {
  slug: "apparel-failed-payment-recovery",
  seo: {
    title: "Recover failed UPI payments at checkout and on WhatsApp",
    description:
      "When a UPI payment fails, Crossword tells the shopper their size is held and their money is safe, and sends a link to pay on WhatsApp.",
  },
  h1: "Save the order when a payment fails",
  answer:
    "When a payment fails at checkout, Crossword adds a note to the failure message. It tells the shopper their size is held for 10 minutes and that any money taken comes back on its own. It offers a retry, a card or a link on WhatsApp, and sends the link anyway if they leave.",
  moment: {
    trigger: "Minutes after a drop opens, a shopper in Pune pays ₹16,995 by UPI for the Aero 1 High OG, and the payment times out.",
    state: "Afraid the pair will sell out, and unsure whether money left their account.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "rimside-aero-1-high",
    sizes: {
      label: "Select size (UK)",
      options: ["6", "7", "8", "9", "10", "11", "12"],
    },
    badges: ["Just dropped"],
    inline: {
      title: "What happens now",
      at: "failed",
      // A no-break space keeps "8:14 PM" on one line.
      done: "Link sent to your WhatsApp. Your **UK 9** is held until **8:14\u00a0PM**.",
    },
    checkout: {
      address: "Home · Koregaon Park, Pune 411001",
      options: [
        { label: "UPI", note: "From any UPI app", icon: "upi" },
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Net banking", note: "Through your bank’s site", icon: "bank" },
      ],
      placed: { order: "KC-20588", lines: ["Paid ₹16,995 by UPI", "Invoice sent to your email", "Tracking on WhatsApp within 24 hours"] },
    },
    context: "Payment help · Aero 1 High OG",
    placeholder: "Ask about payment or delivery",
    note: "Free express delivery in 2 to 4 days",
    // The hero's loop: the failure with the note, the link asked for, the link on WhatsApp, the order placed.
    loop: { steps: [2, 3, 4, 5], pace: 0.9 },
    steps: [
      {
        caption: "Minutes after a drop opens, a shopper in Pune reaches the payment step for the Aero 1 High OG in UK 9, ₹16,995, with UPI picked.",
        page: { screen: "checkout", size: "9", pay: "UPI" },
        time: "8:03 PM",
        hold: 1800,
      },
      {
        caption: "They tap Pay, and the checkout waits for them to approve the request in their UPI app.",
        tap: "Pay ₹16,995",
        page: { payment: "waiting" },
        hold: 1800,
      },
      {
        caption: "The request times out. In the failure message, a note says their size is held and what happens to their money.",
        agent: "We’re holding your **UK 9** for **10 minutes**. If money left your account, it comes back on its own.",
        chips: ["Try UPI again", "Pay by card", "Send link to WhatsApp"],
        page: { payment: "failed", fit: "ask" },
        time: "8:04 PM",
      },
      {
        caption: "They tap Send link to WhatsApp. The note says the link is on its way, and when the hold ends.",
        tap: "Send link to WhatsApp",
        page: { fit: "done" },
        hold: 2200,
      },
      {
        caption: "The link arrives on WhatsApp at once, under a picture of the pair.",
        agent: "Here’s your link to pay. We’re holding your **UK 9** until **8:14\u00a0PM**.",
        card: { type: "product", product: "rimside-aero-1-high", note: "UK 9" },
        link: "Pay ₹16,995",
        page: { screen: "whatsapp" },
        day: "Friday",
        hold: 2400,
      },
      {
        caption: "They tap Pay ₹16,995 and approve the payment in their UPI app. The order goes through, in their size.",
        tap: "Pay ₹16,995",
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
      "Three ways to finish: try again, pay by card, or pay from a link on WhatsApp.",
    ],
    brand: [
      "Fewer orders lost to UPI timeouts and bank errors.",
      "Shoppers who leave after a failed payment, brought back on WhatsApp.",
      "Fewer calls to your team asking whether money was taken.",
    ],
  },
  steps: [
    {
      title: "It sees the failure",
      body: "When your payment provider reports a failed or timed-out payment, Crossword adds a note to the checkout’s failure message within seconds.",
    },
    {
      title: "It holds the size",
      body: "Crossword keeps the shopper’s size aside for a time you choose, such as 10 minutes. The note says so, and what happens to any money taken, from your provider’s rules.",
    },
    {
      title: "It offers a way to finish",
      body: "Its chips offer to try the payment again, switch to a card, or send a link to pay on WhatsApp. After a UPI timeout, it can suggest a card or net banking.",
    },
    {
      title: "It follows up on WhatsApp",
      body: "If the shopper asks for the link, or leaves while the size is held, one WhatsApp message shows the pair, the size and a link to pay.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Payment recovery specialist",
    role: "Steps in when a payment fails: holds the size, says what happens to the money, then helps the shopper pay.",
    partners: [
      {
        name: "Order tracking specialist",
        role: "Sends tracking on WhatsApp once the shopper has paid.",
      },
      {
        name: "Payment policy advisor",
        role: "Explains why cash on delivery is off, if the shopper asks to pay at the door instead.",
      },
    ],
  },
  voices: {
    ask: "My payment failed. Did I lose the pair?",
    replies: [
      {
        brand: "kite-club",
        text: "Nope! Your UK 9 is held for 10 minutes, and if money left your account, it comes back on its own. Want the link on WhatsApp?",
      },
      {
        brand: "velvet-monsoon",
        text: "Not at all. We are holding your piece for ten minutes, and any amount taken from your account will return to it on its own. You may try again, or pay by card.",
      },
      {
        brand: "kestrel-run",
        text: "No. Your UK 9 is held for 10 minutes. Any money taken goes back to your account by itself. Retry UPI, or switch to a card.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The checkout’s message when a payment fails, and WhatsApp",
      when: ["Your payment provider reports a failed or timed-out payment", "The shopper leaves the checkout while their size is held"],
    },
    welcome: "We’re holding your UK 9 for 10 minutes. If money left your account, it comes back on its own.",
    starters: ["Try UPI again", "Pay by card", "Send link to WhatsApp"],
    proactive: [
      {
        when: "A UPI payment timed out",
        says: "UPI apps sometimes time out in the first minutes of a drop. A card or net banking doesn’t need your UPI app, if you’d rather not wait.",
      },
      {
        when: "The shopper leaves the checkout while their size is held",
        says: "Hey! Your payment for the Aero 1 High OG didn’t go through. We’re holding your UK 9 until 8:14 PM. Tap below to pay.",
      },
      {
        when: "The shopper taps Send link to WhatsApp",
        says: "Here’s your link to pay. We’re holding your UK 9 until 8:14 PM.",
      },
    ],
    goal: "The shopper pays for the pair they chose, on the second try.",
    handoff: "Once the shopper pays, the order tracking specialist sends tracking on WhatsApp. Questions about cash on delivery go to the payment policy advisor.",
    platforms: ["A note in your checkout’s failure message, on desktop and phone", "WhatsApp"],
    data: [
      "Failed and timed-out payments, from your payment provider",
      "Live stock by size, to hold the shopper’s size",
      "The payment options on your checkout",
      "The shopper’s WhatsApp number, if they agreed to messages there",
    ],
    controls: [
      "How long the hold lasts, or no hold at all",
      "What it says about money taken, from your provider’s rules",
      "Which ways to pay it offers after a failure",
      "Whether it follows up on WhatsApp, and how soon",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-cash-on-delivery", "apparel-split-payments", "apparel-cart-reminder-whatsapp"],
  faq: [
    {
      q: "When does the note show?",
      a: "When your payment provider reports a failed or timed-out payment, the note opens in your checkout’s failure message within seconds. A shopper whose payment goes through never sees it.",
    },
    {
      q: "What does the hold do?",
      a: "It keeps the shopper’s size aside for 10 minutes after a failed payment, so it can’t sell out while they try again. You choose how long, or turn holds off.",
    },
    {
      q: "What does it say about money taken?",
      a: "Only what your payment provider’s rules say, such as that money taken for a failed UPI payment goes back to the shopper’s account on its own. You approve the words first.",
    },
    {
      q: "What can the shopper do from the note?",
      a: "Try the same payment again, switch to a card or net banking, or get a link to pay on WhatsApp. You choose which of these it offers.",
    },
    {
      q: "When does it message on WhatsApp?",
      a: "When the shopper asks for the link, or leaves the checkout while their size is held. Only shoppers who agreed to WhatsApp messages get one, and each failed payment gets one message at most.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your payment provider and WhatsApp number, writes the note and the message with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
