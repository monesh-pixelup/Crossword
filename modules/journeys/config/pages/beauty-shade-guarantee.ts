import type { JourneyPage } from "../../lib/types";

/**
 * Beauty BOFU-03, what if the shade is wrong? (the board's "Hygiene Return Rules vs. Risk-Free Shade Guarantee", its
 * "Return & Hygiene Policy Advisor", AGENT-POLICY-01): at 10:45 PM on a Thursday, a nurse in Denver's Hale puts Cloud
 * Tint in Shade 2 in Melloa's bag. Their last foundation from an online store looked orange in daylight, and once
 * opened, it couldn't go back. They pause on Melloa's returns link at the foot of the bag, and Crossword's button rises
 * over it, directly under Checkout, with Melloa's promise in a line: a wrong shade swaps free, even opened. Tapped, the
 * chat sets out all of Melloa's rules in a card (the free swap within 30 days of delivery, a refund for anything
 * unopened, less shipping, and nothing else once opened, for hygiene). They ask whether a shade that's only a little
 * off counts, and whether an opened bottle must go back: it counts, with no photo asked for, the new shade ships free
 * the day they ask, and the first goes back on a free label. The chat offers a shade check, and they pay $42.06 with
 * shipping and tax. Every brand, product and person is made up.
 *
 * Kept from the board: its trigger (the returns link in the bag, or the question in the chat; a pause on the link here,
 * not its click, so the shopper stays in the bag), a summary of the rules directly under the checkout button (as
 * Storybook's Button, the store's door to the chat, since its piece is a pill), crisp, honest terms with what isn't
 * covered, the 30-day window, refunds without the original shipping, the offer of a shade check before paying, and the
 * hand-offs to the shade specialist (its AGENT-SHADE-01) and to the shipping concierge once the terms are accepted (its
 * AGENT-SHIP-01). Changed: its cosmetics brand takes no exchanges (refund, then order again), but Melloa swaps a wrong
 * shade, even opened, as its promo line says on every Melloa page; the new shade ships before the first goes back. Its
 * 30 days run from purchase, Melloa's from delivery. Its cosmetics brand takes anything back if the shopper isn't
 * satisfied, but Melloa takes nothing opened back except a wrong shade, for hygiene (the board's rule for used
 * brushes); Doseline's voice keeps the board's rule. Its tools brand (unused brushes within 14 days, used ones never)
 * isn't in the demo, since Melloa sells no tools: Swayloom's voice keeps the rule, with the 30 days its brush page
 * gives. Its welcome and chips are in the setup, the brush chip made Melloa's opened bottle. Its note on orders from
 * other shops is in the setup and the FAQ, with no real shop named. Mine alone: the shopper, the card's wording, no
 * photo asked for a wrong shade, the free label, and the checkout at the end.
 */
export const beautyShadeGuarantee: JourneyPage = {
  slug: "beauty-shade-guarantee",
  seo: {
    title: "Explain shade swaps and returns before checkout",
    description:
      "When a shopper rests on your returns link, Crossword puts your shade-swap promise under the Checkout button, then sets out every rule in the chat.",
  },
  h1: "Explain shade swaps and returns before the shopper pays",
  answer:
    "When a shopper rests on the returns link in your bag, Crossword’s button under Checkout gives your promise in a line: a wrong shade swaps free, even opened. Tapped, the chat sets out every rule, including what can’t come back for hygiene, answers the shopper’s own doubt, and offers a shade check before they pay.",
  moment: {
    trigger:
      "At 10:45 PM on a Thursday, a nurse in Denver’s Hale has Cloud Tint in Shade 2 in Melloa’s bag, and pauses on the returns link under Checkout.",
    state: "Their last foundation from an online store looked orange in daylight, and once opened, it couldn’t go back.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-2",
    sizes: {
      label: "Shade",
      options: ["1", "2", "3", "4", "5", "6"],
      swatches: { "1": "#f3d7c0", "2": "#e9bf9b", "3": "#dda77e", "4": "#c98a5a", "5": "#a8693c", "6": "#6e3b22" },
      guide: "Find your shade",
    },
    badges: ["Best seller", "Vegan"],
    inline: { title: "" },
    // Melloa's own link at the foot of the bag, and Crossword's button that rises over it, under Checkout, once the
    // shopper's pointer rests on the link: Melloa's promise in a line.
    returnsLink: "Returns and exchanges",
    checkoutDoor: "Wrong shade? Free swap, even opened",
    // The payment step that the chat's Check out opens: the one bottle, with $4.95 shipping under Melloa's $40 line.
    checkout: {
      address: "Home · Hale, Denver 80220",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: {
        order: "ML-53217",
        lines: ["Paid $42.06 with Apple Pay", "Ships in 2 to 4 business days", "Wrong shade? Swap it free within 30 days of delivery"],
      },
    },
    context: "Your bag · Cloud Tint in Shade 2",
    placeholder: "Ask about returns or shade swaps",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the button rising under Checkout, the rules in the chat, then the shopper's own question.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: the rules in the chat, over the bag on the phone.
    poster: 2,
    steps: [
      {
        caption:
          "At 10:45 PM on a Thursday, a nurse in Denver’s Hale puts Cloud Tint in Shade 2 in Melloa’s bag: $34. Their last foundation from an online store looked orange in daylight, and once opened, it couldn’t go back.",
        tap: "Add to bag",
        page: { size: "2", cart: "open", items: 1 },
        time: "10:45 PM",
        hold: 2800,
      },
      {
        caption:
          "They pause on Melloa’s returns link. Over it, under Checkout, Crossword’s button rises with Melloa’s promise in a line: a wrong shade swaps free, even opened.",
        page: { hover: "Returns and exchanges", fit: "ask" },
        hold: 3000,
      },
      {
        caption:
          "They tap it, and the chat lists Melloa’s rules: a wrong shade swaps free, even opened. Unopened, anything can come back for a refund; opened, nothing else can.",
        tap: "Wrong shade? Free swap, even opened",
        agent:
          "If **Shade 2** looks wrong on you, we swap it free within 30 days of delivery, even if you’ve opened it. Here’s the rest, so nothing surprises you later:",
        card: {
          type: "fit",
          title: "Returns and swaps",
          rows: [
            ["Wrong shade, even opened", "Free swap"],
            ["Unopened, any reason", "Refund, less shipping"],
            ["Opened, any other reason", "Can’t come back"],
            ["Time to ask", "30 days from delivery"],
          ],
          verdict: "Shade 2 is covered by the free swap",
        },
        chips: ["How does a swap work?", "Check my shade first", "Check out · $34"],
        page: { panel: "open", fit: "done", hover: "" },
        time: "10:46 PM",
        hold: 4200,
      },
      {
        caption:
          "They ask if a little off counts. It does: the new shade ships the day they ask, and the first goes back free. Then the chat offers a shade check.",
        shopper: "If it’s just a little off, does that count? And do I have to mail back an opened bottle?",
        agent:
          "It counts: you decide, and we won’t ask for a photo. Ask here or reply to your order email, and the new shade ships free that day. Send the first bottle back with the free label we email, and we recycle it. Want a quick shade check before you pay?",
        chips: ["Check my shade first", "Check out · $34"],
        match: "Check out · $34",
        time: "10:47 PM",
        hold: 4600,
      },
      {
        caption:
          "They check out with Apple Pay: $34, $4.95 shipping and $3.11 tax, $42.06. The confirmation repeats the promise: a wrong shade swaps free within 30 days of delivery.",
        tap: "Check out · $34",
        page: { screen: "checkout", panel: "closed", pay: "Apple Pay", placed: true },
        time: "10:48 PM",
        hold: 3200,
      },
    ],
  },
  value: {
    shopper: [
      "The store’s promise in a line, right under the Checkout button.",
      "Every rule before paying, including what can’t come back.",
      "A shade check on offer while there’s still time to change it.",
    ],
    brand: [
      "Fewer bags left behind over a doubt about returns.",
      "Fewer refunds and disputes over rules the shopper never read.",
      "Swaps in place of refunds when a shade is wrong.",
    ],
  },
  steps: [
    {
      title: "It sees the doubt",
      body: "When a shopper rests on the returns link in your bag, or asks about returns in the chat, Crossword reads it as a doubt about buying.",
    },
    {
      title: "It answers in a line",
      body: "Its button under your Checkout button gives your promise in a line, from the rules you set: for makeup, a free swap for a wrong shade.",
    },
    {
      title: "It sets out every rule",
      body: "Tapped, the chat lists what can come back, for how long and for what, including what can’t, for hygiene. Then it answers the shopper’s own question.",
    },
    {
      title: "It offers a check",
      body: "Before payment, it offers a shade check with the shade specialist, so the first shade is more likely the right one.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Returns policy advisor",
    role: "States your return, swap and hygiene rules before the shopper pays, word for word from the rules you set, and answers their questions about them.",
    partners: [
      {
        name: "Shade specialist",
        role: "Takes over if the shopper wants a shade check before paying.",
      },
      {
        name: "Shipping concierge",
        role: "Takes the bag to payment once the shopper knows the rules.",
      },
    ],
  },
  voices: {
    ask: "What if it’s not right for me?",
    replies: [
      {
        brand: "melloa",
        text: "If the shade’s wrong, we swap it free within 30 days of delivery, even opened. The new one ships the day you ask, and the first comes back on a free label.",
      },
      {
        brand: "doseline",
        text: "If a serum doesn’t suit your skin, tell us within 30 days of delivery, even if it’s opened, and we’ll refund it, less shipping.",
      },
      {
        brand: "swayloom",
        text: "An unused brush can come back within 30 days for a refund. Once it’s been through your hair, it can’t, for hygiene, so ask me about sizes first!",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your bag drawer, under the Checkout button, and the chat, on desktop and phone",
      when: [
        "The shopper rests on your returns link in the bag",
        "Asks about returns, swaps or exchanges in the chat",
        "Asks what happens if the shade is wrong",
      ],
    },
    welcome: "Checking how returns work before you pay? Here are our exact rules, so nothing surprises you later.",
    starters: ["What if I pick the wrong shade?", "Can I return it once it’s opened?", "How do exchanges work?"],
    proactive: [
      {
        when: "The shopper rests on your returns link in the bag",
        says: "Wrong shade? Free swap, even opened",
      },
      {
        when: "The shopper taps the button under Checkout",
        says: "If Shade 2 looks wrong on you, we swap it free within 30 days of delivery, even if you’ve opened it. Here’s the rest, so nothing surprises you later.",
      },
      {
        when: "Before payment, on a shade the shopper isn’t sure of",
        says: "Want a quick shade check before you pay? Tell me your skin tone and undertone, and our shade specialist will check Shade 2 against them.",
      },
      {
        when: "Asks about a bottle bought from another shop",
        says: "Our returns cover orders from melloa.com. For a bottle from another shop, its own returns apply, so it’s best to ask there first.",
      },
      {
        when: "On a store that sells tools, with a tool in the bag",
        says: "Before you pay: an unused brush can come back within 30 days, but a used one can’t, for hygiene. Want help with the size first?",
      },
    ],
    goal: "The shopper buys knowing the rules: what swaps free, what can come back, and what can’t.",
    handoff:
      "A shopper who wants a shade check before paying goes to the shade specialist, with the shade in the bag. On a store that sells tools, a question about a tool’s size goes to the tool specialist. Once the rules are clear, the shipping concierge takes the bag to payment. A request your rules don’t cover goes to your team.",
    platforms: ["Your bag drawer, with Crossword’s button under the Checkout button", "The chat on every page", "Your checkout"],
    data: [
      "Your returns, swap and hygiene rules, word for word",
      "What’s in the bag: products and shades",
      "Delivery dates, to count the days for a swap or a refund",
      "Where an order was bought: your site or another shop",
    ],
    controls: [
      "The words on the button under Checkout",
      "Which rules it states, and in what order",
      "Whether it offers a shade check before payment",
      "What goes to your team instead",
    ],
  },
  related: ["beauty-returns-and-damage", "beauty-shade-and-undertone-match", "beauty-brush-build-and-size"],
  faq: [
    {
      q: "Where do the rules come from?",
      a: "From the rules you write for Crossword, word for word: what swaps, what can come back, for how long, and what can’t. It doesn’t make up exceptions, and it says plainly what isn’t covered.",
    },
    {
      q: "Why say what can’t come back?",
      a: "A rule the shopper finds after paying leads to refunds and disputes. Said before checkout, it’s part of a choice they make knowing it.",
    },
    {
      q: "What does it say about opened makeup?",
      a: "What your rules say. For Melloa, a wrong shade swaps free even opened, and nothing else opened can come back, for hygiene. For tools, an unused one can come back, and a used one can’t.",
    },
    {
      q: "What if the shopper bought from another shop?",
      a: "It says your returns cover orders from your own site, and that the other shop’s returns apply, so the shopper asks there first.",
    },
    {
      q: "Does the button under Checkout get in the way of paying?",
      a: "No. It shows only once a shopper rests on your returns link, and it sits under the Checkout button, never over it. Its words answer the doubt without opening anything, and a tap opens the chat.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes your returns rules into it with you, word for word, places the button in your bag, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
