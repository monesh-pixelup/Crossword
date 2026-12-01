import type { JourneyPage } from "../../lib/types";

/**
 * Apparel TOFU-06, a drop day's line (the board's "Hype Drop Day & Raffle Queue Concierge", AGENT-DROP-01): at 8 PM on
 * a Friday the Aero 1 High OG drops, and a shopper in Denver's Berkeley joins Stillblock's line with 2,418 people
 * ahead. The store's banner shows their place, the wait and that each place is checked for bots, and Crossword's
 * message rises over the chat button to say their place is saved. In the chat it gives the drop's rules, warns that
 * drops are final sale and saves their size while they wait, then steps aside. At their turn the banner counts down a
 * 5-minute hold, and they buy in US 10 with Apple Pay. It is the same drop as the failed payment page (BOFU-04). Shown
 * on Stillblock; every brand, shoe and order is made up. The board's banner with the place in line and the fair-line
 * badge (now the store's own, as it carries the line's facts and no piece of Storybook draws it), its welcome (now the
 * message), its chips, its final-sale warning in the line, its countdown at the shopper's turn with its one-tab rule,
 * its table's one pair each and 5-minute hold, and its hand-off to payment recovery are kept. Its "no post-drop
 * exchanges" becomes Stillblock's own rule (a size swap only if the new size is in stock), as on the final sale page
 * (MOFU-08); its alert for when the pairs run out, and its raffle, are in the setup and the questions, not the demo.
 */
export const apparelDropDayQueue: JourneyPage = {
  slug: "apparel-drop-day-queue",
  seo: {
    title: "Keep shoppers calm in your drop-day queue",
    description:
      "On drop day, Crossword tells each shopper their place in line is saved, explains the rules while they wait, and gets their size and payment ready for their turn.",
  },
  h1: "Keep shoppers calm and ready to pay on drop day",
  answer:
    "When a shopper joins the line for a limited drop, Crossword’s message rises over the chat button to say their place is saved. In the chat it explains the rules (one pair each, 5 minutes to pay, one tab), warns that drops are final sale and saves their size, so their turn takes seconds. Your queue’s banner shows their place and counts down their hold.",
  moment: {
    trigger: "At 8:00 PM on a Friday, the Aero 1 High OG drops, and a shopper in Denver’s Berkeley joins Stillblock’s line with 2,418 people ahead.",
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
    inline: { title: "" },
    // As the shopper joins the line, the store speaks first: Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nYou’re in line for the drop, and your place is saved.", ctas: ["Ask me anything", "Get ready"], at: 0 },
    queue: { badge: "Verified human · 1 pair each", perMinute: 600, hold: 5, buy: "Buy now" },
    checkout: {
      address: "Home · Berkeley, Denver 80212",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "SB-20581", lines: ["Paid $196.47 with Apple Pay", "Receipt sent to your email", "Tracking by text within 24 hours"] },
    },
    context: "Drop day · Aero 1 High OG",
    placeholder: "Ask about the drop",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The still frame where the demo can't play: the shopper's turn, the banner counting down their hold.
    poster: 4,
    // The hero's loop: the message as they join the line, the rules in the chat, their size saved, then their turn.
    loop: { steps: [0, 1, 3, 4], pace: 0.85 },
    steps: [
      {
        caption:
          "At 8:00 PM on a Friday, the Aero 1 High OG drops. A shopper in Denver’s Berkeley joins Stillblock’s line with 2,418 people ahead, and Crossword’s message rises over the chat button: their place is saved.",
        page: { queue: 2418, items: 0 },
        time: "8:00 PM",
        hold: 2600,
      },
      {
        caption: "They tap Get ready. The chat opens on the drop’s rules as the line moves.",
        tap: "Get ready",
        agent: "Here’s how to check out fast: **one pair each**, and **5 minutes** to pay once it’s your turn. Keep to this tab: a second one looks like a bot and loses your place.",
        chips: ["Final sale terms", "Get payment ready"],
        page: { panel: "open", queue: 1260 },
        time: "8:01 PM",
      },
      {
        caption: "With 380 people ahead, the chat gives their place, says the drop is final sale and asks which size to save.",
        agent: "There are **380 people** ahead of you now. Before your turn: this drop is **final sale**, with no refunds. A size swap works only if the new size is still in stock, and on a drop it rarely is. Which size should I save?",
        chips: ["US 9", "US 10", "US 11"],
        page: { queue: 380 },
        time: "8:03 PM",
      },
      {
        caption: "They tap US 10. Crossword selects it on the page for their turn and says how to pay.",
        tap: "US 10",
        agent: "**US 10** is saved for your turn. Drops are prepaid, so have Apple Pay set up or your card at hand. I’ll step aside, and the banner will show your turn.",
        page: { size: "10", queue: 45 },
      },
      {
        caption: "At 8:04 PM it’s their turn. The chat steps aside, the banner turns orange and counts down the 5-minute hold on their US 10, and the button reads Buy now.",
        page: { panel: "closed", queue: 0, held: "4:58", bag: "ready" },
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
      "Word that their place is saved, the moment they join the line.",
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
      title: "It greets the line",
      body: "When a shopper joins your drop’s line, Crossword’s message rises over the chat button to say their place is saved. Your queue’s banner shows how many people are ahead and that each place is checked for bots.",
    },
    {
      title: "It explains the rules",
      body: "In the chat, it answers what people ask on drop day: one pair each, 5 minutes to pay, one tab, and why drops are final sale.",
    },
    {
      title: "It gets them ready",
      body: "While they wait, it saves their size on the page and says what to have ready to pay, so their turn takes seconds.",
    },
    {
      title: "It hands over",
      body: "At their turn, the banner counts down the hold on their size. If the payment fails, the payment recovery specialist holds the size for 10 more minutes and sends a link to pay by text or WhatsApp. If the pairs run out first, the restock specialist takes their number.",
    },
  ],
  agents: {
    cluster: "drops",
    specialist: "Drop concierge",
    role: "Keeps the shopper posted on their place in line, explains the drop’s rules while they wait, and gets their size and payment ready for their turn.",
    partners: [
      {
        name: "Payment recovery specialist",
        role: "Takes over if the payment fails, holds the size for 10 minutes and sends a link to pay.",
      },
      {
        name: "Restock specialist",
        role: "Takes the shopper’s number if the pairs run out first, and messages them if a pair comes back.",
      },
    ],
  },
  voices: {
    ask: "Will a bot get it before I can pay?",
    replies: [
      {
        brand: "stillblock",
        text: "Not in this line: every place is checked for bots, and it’s one pair each. When it’s your turn, your size is held for 5 minutes, so pick it now.",
      },
      {
        brand: "sera-vale",
        text: "There are 60 silk wrap dresses in this print, and each person may buy one. Every place in the line is checked, so no bot can hold one. When your turn comes, we keep your dress aside for five minutes while you pay.",
      },
      {
        brand: "mileward",
        text: "The marathon edition has 400 pairs, 1 per runner, and every place in line is checked for bots. You get 5 minutes to pay when you’re up. Set your size now and checkout takes about 20 seconds.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A message over the chat button on your limited drops and raffles, from the moment the line opens",
      when: ["Joins the line for a limited drop or raffle", "Asks the chat about a drop’s rules"],
    },
    welcome: "You’re in line for the drop, and your place is saved.",
    starters: ["Get ready", "Final sale terms", "Get payment ready"],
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
        says: "Every pair online has gone. Pairs from orders that go unpaid come back over the next 30 minutes: leave your number, and we’ll text you the moment one does.",
      },
    ],
    goal: "The shopper waits calmly, ready to pay, and buys within their hold.",
    handoff:
      "If the payment fails, the payment recovery specialist holds the size for 10 minutes and sends a link to pay by text or WhatsApp. If the pairs run out first, the restock specialist takes the shopper’s number and messages them if a pair comes back.",
    platforms: ["A message over the chat button on your drop’s page, on desktop and phone", "Your site’s chat"],
    data: [
      "Your drop’s line: each shopper’s place and how fast the line moves",
      "Your drop rules: pairs per person, the hold time and the one-tab rule",
      "Your final-sale terms",
      "Live stock by size, and orders that go unpaid",
    ],
    controls: ["The message’s words, and when it shows", "The rules it explains, in your words", "Which sizes it offers to save", "Its tone, and the words it uses and avoids"],
  },
  related: ["apparel-failed-payment-recovery", "apparel-final-sale-explained", "apparel-sold-out-size-waitlist"],
  faq: [
    {
      q: "Does Crossword run the line?",
      a: "No. Your queue system runs it, checks each place for bots and shows the banner. Crossword reads each shopper’s place from it to greet them, and answers their questions while they wait.",
    },
    {
      q: "What does the shopper see at their turn?",
      a: "Your queue’s banner turns to your brand’s color and counts down the hold on their size: 5 minutes, or the time you set. The size Crossword saved while they waited is already selected.",
    },
    {
      q: "What if the pairs run out before their turn?",
      a: "The chat says so plainly. Pairs from orders that go unpaid come back over the next 30 minutes, so it offers to message the shopper, by text or WhatsApp, the moment one does.",
    },
    {
      q: "What if their payment fails during the hold?",
      a: "The payment recovery specialist takes over. It holds their size for 10 minutes and sends a link to pay by text or WhatsApp.",
    },
    {
      q: "Does it work for raffles?",
      a: "Yes. For a raffle, the message confirms the shopper’s entry instead of a place in line, and the chat explains how winners are drawn and when they hear.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your queue and your drop rules with you, writes the message and the replies with you, tests the journey, then turns it on for your next drop. Your part is about 30 minutes a week.",
    },
  ],
};
