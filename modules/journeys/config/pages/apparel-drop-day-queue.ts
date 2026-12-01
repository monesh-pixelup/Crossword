import type { JourneyPage } from "../../lib/types";

/**
 * Apparel TOFU-06, a drop day's line (the board's "Hype Drop Day & Raffle Queue Concierge", AGENT-DROP-01): at 8 PM on
 * a Friday the Aero 1 High OG drops, and a shopper in Denver's Berkeley joins Kite Club's line with 2,418 people ahead.
 * A banner shows their place, the wait and that each place is checked for bots; a note gives the drop's rules, warns
 * that drops are final sale and asks for their size while they wait. At their turn the banner counts down a 5-minute
 * hold, and they buy in US 10 with Apple Pay. It is the same drop as the failed payment page (BOFU-04). Shown on Kite
 * Club; every brand, shoe and order is made up. The board's banner with the place in line and the fair-line badge, its
 * welcome, its three chips, its final-sale warning in the line, its countdown at the shopper's turn with its one-tab
 * rule, its table's one pair each and 5-minute hold, and its hand-off to payment recovery are kept. Its "no post-drop
 * exchanges" becomes Kite Club's own rule (a size swap only if the new size is in stock), as on the final sale page
 * (MOFU-08); its alert for when the pairs run out, and its raffle, are in the setup and the questions, not the demo.
 */
export const apparelDropDayQueue: JourneyPage = {
  slug: "apparel-drop-day-queue",
  seo: {
    title: "Keep shoppers calm in your drop-day queue",
    description:
      "On drop day, Crossword shows each shopper their place in line, explains the rules while they wait, and gets their size and payment ready for their turn.",
  },
  h1: "Keep shoppers calm and ready to pay on drop day",
  answer:
    "When a shopper joins the line for a limited drop, Crossword puts a banner on the page with their place, the wait and a sign that the line is checked for bots. A note explains the rules (one pair each, 5 minutes to pay) and gets their size and payment ready for their turn.",
  moment: {
    trigger: "At 8:00 PM on a Friday, the Aero 1 High OG drops, and a shopper in Denver’s Berkeley joins Kite Club’s line with 2,418 people ahead.",
    state: "Afraid that bots will take the pairs, or that a slow payment will cost them theirs.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "rimside-aero-1-high",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
    },
    badges: ["Limited drop", "Final sale"],
    inline: { title: "Drop day" },
    queue: { badge: "Verified human · 1 pair each", perMinute: 600, hold: 5, buy: "Buy now" },
    checkout: {
      address: "Home · Berkeley, Denver 80212",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "KC-20581", lines: ["Paid $196.47 with Apple Pay", "Receipt sent to your email", "Tracking on WhatsApp within 24 hours"] },
    },
    context: "Drop day · Aero 1 High OG",
    placeholder: "Ask about the drop",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The still frame where the demo can't play: the shopper's turn, the banner counting down their hold.
    poster: 4,
    // The hero's loop: the final-sale warning in the line, the size picked, then their turn.
    loop: { steps: [2, 3, 4], pace: 0.95 },
    steps: [
      {
        caption:
          "At 8:00 PM on a Friday, the Aero 1 High OG drops. A shopper in Denver’s Berkeley joins Kite Club’s line with 2,418 people ahead, and a note opens above the sizes.",
        agent: "You’re in line for tonight’s drop, and your place is saved. While you wait, here’s how to check out fast.",
        chips: ["Drop rules", "Get payment ready", "Final sale terms"],
        page: { queue: 2418, fit: "ask", items: 0 },
        time: "8:00 PM",
      },
      {
        caption: "They tap Drop rules. The note gives the rules as the line moves.",
        tap: "Drop rules",
        agent: "**One pair each**, and **5 minutes** to pay once it’s your turn. Keep to this tab: a second one looks like a bot and loses your place.",
        chips: ["Get payment ready", "Final sale terms"],
        page: { queue: 1260 },
        time: "8:01 PM",
      },
      {
        caption: "With 380 people ahead, the note says the drop is final sale and asks them to pick their size now.",
        agent: "Before your turn: this drop is **final sale**, with no refunds. A size swap works only if the new size is still in stock, and on a drop it rarely is. Pick your size now.",
        page: { queue: 380 },
        time: "8:03 PM",
      },
      {
        caption: "They pick US 10 on the page. The note keeps it for their turn and says how to pay.",
        tap: "10",
        agent: "**US 10**, saved for your turn. Drops are prepaid, so have Apple Pay set up or your card at hand.",
        page: { size: "10", queue: 45 },
      },
      {
        caption: "At 8:04 PM it’s their turn. The banner turns orange and counts down the 5-minute hold on their US 10, and the button reads Buy now.",
        agent: "It’s your turn! Your **US 10** is held for **5 minutes**. Pay with Apple Pay or a card, and stay on this tab.",
        page: { queue: 0, held: "4:58", bag: "ready" },
        time: "8:04 PM",
      },
      {
        caption: "They tap Buy now with 4:51 left. The checkout opens with US 10 and Apple Pay picked, the hold still counting down.",
        tap: "Buy now",
        page: { screen: "checkout", pay: "Apple Pay", held: "4:51" },
        hold: 2200,
      },
      {
        caption: "With 4:30 left, they pay $196.47 with Apple Pay, and the order goes through in their size.",
        tap: "Pay $196.47",
        page: { placed: true },
        time: "8:05 PM",
        hold: 2400,
      },
    ],
  },
  value: {
    shopper: [
      "Their place in line, live, and a sign that the line is checked for bots.",
      "The drop’s rules before their turn: one pair each, 5 minutes to pay, final sale.",
      "Their size and payment ready, so their turn takes seconds.",
    ],
    brand: [
      "Pairs that go to real buyers, one each.",
      "Fewer shoppers who leave the line, or open more tabs, in a panic.",
      "Fewer tickets on drop day about bots, refunds and failed payments.",
    ],
  },
  steps: [
    {
      title: "It shows their place",
      body: "When a shopper joins your drop’s line, a banner shows how many people are ahead, about how long that takes, and that each place is checked for bots.",
    },
    {
      title: "It explains the rules",
      body: "A note above the sizes answers what people ask on drop day: one pair each, 5 minutes to pay, one tab, and why drops are final sale.",
    },
    {
      title: "It gets them ready",
      body: "While they wait, it asks them to pick their size and have their payment ready, so their turn takes seconds.",
    },
    {
      title: "It hands over",
      body: "At their turn, the banner counts down the hold on their size. If the payment fails, the payment recovery specialist holds the size for 10 more minutes and sends a link on WhatsApp. If the pairs run out first, the restock specialist takes their number.",
    },
  ],
  agents: {
    cluster: "drops",
    specialist: "Drop concierge",
    role: "Keeps the shopper posted on their place in line, explains the drop’s rules while they wait, and gets their size and payment ready for their turn.",
    partners: [
      {
        name: "Payment recovery specialist",
        role: "Takes over if the payment fails, holds the size for 10 minutes and sends a link to pay on WhatsApp.",
      },
      {
        name: "Restock specialist",
        role: "Takes the shopper’s WhatsApp number if the pairs run out first, and messages them if a pair comes back.",
      },
    ],
  },
  voices: {
    ask: "Will a bot get it before I can pay?",
    replies: [
      {
        brand: "kite-club",
        text: "Not in this line: every place is checked for bots, and it’s one pair each. When it’s your turn, your size is held for 5 minutes, so pick it now.",
      },
      {
        brand: "velvet-monsoon",
        text: "There are 60 silk wrap dresses in this print, and each person may buy one. Every place in the line is checked, so no bot can hold one. When your turn comes, we keep your dress aside for five minutes while you pay.",
      },
      {
        brand: "kestrel-run",
        text: "The marathon edition has 400 pairs, 1 per runner, and every place in line is checked for bots. You get 5 minutes to pay when you’re up. Set your size now and checkout takes about 20 seconds.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your limited drops and raffles, from the moment the line opens",
      when: ["Joins the line for a limited drop or raffle", "Asks the chat about a drop’s rules"],
    },
    welcome: "You’re in line for tonight’s drop, and your place is saved. While you wait, here’s how to check out fast.",
    starters: ["Drop rules", "Get payment ready", "Final sale terms"],
    proactive: [
      {
        when: "The shopper is a few minutes from their turn",
        says: "Before your turn: this drop is final sale, with no refunds. A size swap works only if the new size is still in stock, and on a drop it rarely is. Pick your size now.",
      },
      {
        when: "It’s the shopper’s turn",
        says: "It’s your turn! Your US 10 is held for 5 minutes. Pay with Apple Pay or a card, and stay on this tab.",
      },
      {
        when: "The pairs run out before the shopper’s turn",
        says: "Every pair online has gone. Pairs from orders that go unpaid come back over the next 30 minutes: leave your WhatsApp number, and we’ll message you the moment one does.",
      },
    ],
    goal: "The shopper waits calmly, ready to pay, and buys within their hold.",
    handoff:
      "If the payment fails, the payment recovery specialist holds the size for 10 minutes and sends a link to pay on WhatsApp. If the pairs run out first, the restock specialist takes the shopper’s WhatsApp number and messages them if a pair comes back.",
    platforms: ["A banner across your drop’s page, on desktop and phone", "A note above the sizes", "Your site’s chat"],
    data: [
      "Your drop’s line: each shopper’s place and how fast the line moves",
      "Your drop rules: pairs per person, the hold time and the one-tab rule",
      "Your final-sale terms",
      "Live stock by size, and orders that go unpaid",
    ],
    controls: ["The banner’s words, and what it says about bots", "The rules the note explains, in your words", "How long a size is held at each turn", "Its tone, and the words it uses and avoids"],
  },
  related: ["apparel-failed-payment-recovery", "apparel-final-sale-explained", "apparel-sold-out-size-waitlist"],
  faq: [
    {
      q: "Does Crossword run the line?",
      a: "No. Your queue system runs it and checks each place for bots. Crossword reads each shopper’s place from it, shows it in the banner, and answers their questions while they wait.",
    },
    {
      q: "What does the shopper see at their turn?",
      a: "The banner turns to your brand’s color and counts down the hold on their size: 5 minutes, or the time you set. The size they picked while waiting is already selected.",
    },
    {
      q: "What if the pairs run out before their turn?",
      a: "The note says so plainly. Pairs from orders that go unpaid come back over the next 30 minutes, so it offers to message the shopper on WhatsApp the moment one does.",
    },
    {
      q: "What if their payment fails during the hold?",
      a: "The payment recovery specialist takes over. It holds their size for 10 minutes and sends a link to pay on WhatsApp.",
    },
    {
      q: "Does it work for raffles?",
      a: "Yes. For a raffle, the banner confirms the shopper’s entry instead of a place in line, and the note explains how winners are drawn and when they hear.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your queue and your drop rules with you, writes the banner and the note with you, tests the journey, then turns it on for your next drop. Your part is about 30 minutes a week.",
    },
  ],
};
