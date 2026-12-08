import type { JourneyPage } from "../../lib/types";

/**
 * Beauty BOFU-02, refills timed to the product (the board's "Lifespan-Calibrated Subscribe & Save Nudge", its
 * "Replenishment Cadence Advisor", AGENT-SUB-01): on a Tuesday evening, a music teacher in Denver's Central Park opens
 * Doseline's Niacinamide 5%. Doseline's subscription app has Subscribe and save 10% picked, a bottle every month; their
 * last serum came monthly, and three bottles still sit unopened in the cabinet. They open the list of how often it
 * ships and linger, and Crossword's message over the chat button says a bottle lasts about 3 months. The chat shows the
 * sum (30 ml, one pump of 0.15 ml morning and night, about 100 days) and sets the list to every 3 months in one tap,
 * with the promise of a message before each refill. They pay $26.56 with shipping and tax. In late February, five
 * days before the next bottle ships, Doseline messages them on WhatsApp with the charge and asks how much is left.
 * After the first two weeks they used it only in the mornings, so about half: the chat moves that bottle to late May
 * and the ones after to every 6 months. Every brand, product and person is made up.
 *
 * Kept from the board: its trigger (lingering on the list of how often a subscription ships; the switch between buying
 * once and subscribing is the wellness page's), how long the product lasts from its size and use, the gap matched to
 * it rather than a forced 30 days, its three chips (how long it lasts, how to skip, keep it one-time), the message on
 * WhatsApp before any refill ships or charges, with Skip and Pause as replies, and the hand-off to the refill
 * concierge, its AGENT-REFILL-01. Changed: its lip gloss (3.5 ml, about 3 months) and cream blush pots (5 g, about 9
 * months) become Doseline's serum, since the hub gives the journey to Doseline; the pump's 0.15 ml and the 100 days
 * are mine. Its inline cadence guide on the page ("Matched to Real Usage Lifespan | Skip or Pause via WhatsApp
 * Anytime") has no Storybook piece, so Crossword speaks through its message over the chat button and the chat, and the
 * store's subscription app keeps its own line ("Skip or pause any time"). Its welcome is plainer, in the setup. Its
 * AGENT-SHIP-01, which writes the gap to the store's subscription line, becomes Crossword setting the store's
 * subscription app itself. Mine alone: the shopper, Doseline's 10% off and monthly default, the $4.95 shipping under
 * $45, the WhatsApp question about how much is left, the move to late May and the 6-month gap. Doseline takes
 * Denver's 9.15% sales tax here, its first checkout.
 */
export const beautyRefillTiming: JourneyPage = {
  slug: "beauty-refill-timing",
  seo: {
    title: "Time subscription refills to how long products last",
    description:
      "When a shopper hesitates over how often a subscription ships, Crossword shows how long the bottle lasts, sets the refill gap to match, and checks before each refill.",
  },
  h1: "Time each refill to how long the bottle lasts",
  answer:
    "When a shopper hesitates over how often a subscription should ship, Crossword’s message over the chat button says how long the product lasts. The chat shows the sum from your product details and sets your subscription app’s gap to match in one tap. Before each refill, it asks how much is left by text or WhatsApp, and moves the refill or changes the gap to fit.",
  moment: {
    trigger: "On a Tuesday evening, a music teacher in Denver’s Central Park opens the list of how often Doseline’s Niacinamide 5% ships, and lingers over it.",
    state: "Their last serum came every month, and three bottles still sit unopened in the cabinet.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "doseline-niacinamide-5",
    // Doseline's subscription app, with the subscription picked and a bottle every month, as it is for every product.
    plans: {
      label: "Buy once or subscribe",
      pick: "Subscribe and save 10%",
      options: [
        { name: "Subscribe and save 10%", line: "Skip or pause any time.", save: 0.1 },
        { name: "One-time purchase", line: "One bottle, no subscription." },
      ],
      every: { label: "Ships", pick: "Every month", options: ["Every month", "Every 2 months", "Every 3 months", "Every 6 months"] },
    },
    badges: ["No fragrance", "Vegan"],
    inline: { title: "" },
    // The shopper lingers over the list of how often it ships: a message rises.
    nudge: { text: "Hi!\nA bottle lasts about 3 months. Want refills to match?", ctas: ["Ask me anything", "Why 3 months?"], at: 1 },
    // The board's journey messages subscribers on WhatsApp; the shopper agreed to messages at checkout.
    app: "whatsapp",
    // The payment step the chat opens: a bottle at 10% off, $4.95 shipping under $45, and Denver's 9.15% on the serum.
    checkout: {
      address: "Home · Central Park, Denver 80238",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "DL-41862", lines: ["Paid $26.56 with Apple Pay", "Next bottle in 3 months, at $19.80", "We’ll text you 5 days before it ships"] },
    },
    context: "Niacinamide 5% · Your subscription",
    placeholder: "Ask about refills or how long it lasts",
    note: "Free shipping over $45, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        4: {
          caption:
            "They check out with Apple Pay: $26.56 with shipping and tax. The confirmation says the next bottle comes in 3 months, and that Doseline will message them on WhatsApp 5 days before it ships.",
        },
        5: {
          caption:
            "On a Friday in late February, five days before the next bottle ships, Doseline messages them on WhatsApp: the charge, and how much of the bottle is left, with three buttons.",
        },
        6: {
          caption:
            "After the first two weeks, they used it only in the mornings, so about half is left, and they tap About half. At one pump a day, a bottle lasts them about 6 months, so the chat offers to move this one to late May.",
        },
        7: { caption: "They tap Yes, move it. Nothing ships or charges on Wednesday: the next bottle ships in late May, then one every 6 months." },
      },
      placed: ["Paid $26.56 with Apple Pay", "Next bottle in 3 months, at $19.80", "We’ll message you on WhatsApp 5 days before it ships"],
    },
    // The hero's loop: the list and the message over it, the sum in the chat, then the gap set from the chat.
    loop: { steps: [1, 2, 3], pace: 0.78 },
    // The still frame: the sum in the chat, beside the page's list.
    poster: 2,
    steps: [
      {
        caption:
          "On a Tuesday evening, a music teacher in Denver’s Central Park opens Doseline’s Niacinamide 5%. The store has Subscribe and save 10% picked, with a bottle every month. Their last serum came monthly, and three bottles still sit unopened in the cabinet.",
        time: "8:20 PM",
        hold: 3000,
      },
      {
        caption:
          "They open the list of how often it ships, and linger over it. Crossword’s message rises over the chat button: a bottle lasts about 3 months.",
        tap: "Every month",
        page: { everyOpen: true, hover: "Every 2 months" },
        hold: 3000,
      },
      {
        caption:
          "They tap Why 3 months? The chat opens on the sum: 30 ml in the bottle and one pump morning and night, so about 100 days. Every month, three bottles would arrive before the first runs out.",
        tap: "Why 3 months?",
        agent: "Used as directed, a bottle lasts about **100 days**. Every 3 months, the next one comes as yours runs low; every month, three would arrive first.",
        card: {
          type: "fit",
          title: "How long a bottle lasts",
          rows: [
            ["In the bottle", "30 ml"],
            ["One pump", "0.15 ml"],
            ["Morning and night", "0.3 ml a day"],
          ],
          verdict: "About 100 days: every 3 months",
        },
        chips: ["How do I skip or pause?", "Keep it one-time", "Set every 3 months"],
        match: "Set every 3 months",
        page: { panel: "open", everyOpen: false, hover: "" },
        time: "8:21 PM",
        hold: 4400,
      },
      {
        caption:
          "They set every 3 months from the chat, and the list on the page follows. Five days before each bottle ships, Doseline will message them, and one reply skips it, pauses it or changes how often.",
        tap: "Set every 3 months",
        agent: "Done: a bottle every 3 months, at **$19.80**. Five days before each one ships, we’ll message you, and one reply skips it, pauses it or changes how often.",
        chips: ["Check out · $19.80"],
        match: "Check out · $19.80",
        page: { every: "Every 3 months" },
        time: "8:22 PM",
        hold: 3600,
      },
      {
        caption:
          "They check out with Apple Pay: $26.56 with shipping and tax. The confirmation says the next bottle comes in 3 months, and that Doseline will text them 5 days before it ships.",
        tap: "Check out · $19.80",
        page: { screen: "checkout", panel: "closed", pay: "Apple Pay", placed: true },
        time: "8:23 PM",
        hold: 3200,
      },
      {
        caption: "On a Friday in late February, five days before the next bottle ships, Doseline texts them: the charge, and how much of the bottle is left.",
        agent: "Hi! Your next **Niacinamide 5%** ships Wednesday, for **$26.56**. How much of your bottle is left? You can also reply Skip or Pause.",
        card: { type: "product", product: "doseline-niacinamide-5", note: "Every 3 months", price: 19.8 },
        chips: ["Nearly empty", "About half", "Most of it"],
        page: { screen: "messages" },
        day: "Friday",
        time: "9:30 AM",
        hold: 3600,
      },
      {
        caption:
          "After the first two weeks, they used it only in the mornings, so about half is left. They reply 2. At one pump a day, a bottle lasts them about 6 months, so the chat offers to move this one to late May.",
        shopper: "2",
        agent: "Half a bottle at one pump a day lasts about 3 months, and a full one about 6. Want me to move this one to late May, then send one every 6 months?",
        chips: ["Yes, move it", "Ship it Wednesday"],
        time: "9:34 AM",
        hold: 4200,
      },
      {
        caption: "They reply 1. Nothing ships or charges on Wednesday: the next bottle ships in late May, then one every 6 months.",
        shopper: "1",
        agent: "Done: nothing ships or charges on Wednesday. Your next bottle ships in late May, then one every 6 months, and we’ll message you 5 days before each.",
        time: "9:35 AM",
        hold: 3400,
      },
    ],
  },
  value: {
    shopper: [
      "Refills that come as the bottle runs low, not every month.",
      "The sum behind the gap: what the bottle holds and what each use takes.",
      "A message before each refill, where one reply moves, skips or pauses it.",
    ],
    brand: [
      "Subscribers who stay, because bottles don’t stack up unused.",
      "Fewer cancellations over bottles nobody opened.",
      "A gap worked out from your product details, and changed when a customer’s use differs.",
    ],
  },
  steps: [
    {
      title: "It sees the doubt",
      body: "When a shopper opens the list of how often a subscription ships and lingers over it, Crossword’s message over the chat button says how long the product lasts.",
    },
    {
      title: "It shows the sum",
      body: "The chat shows what the bottle holds, what one use takes by your directions, and how long that makes it last.",
    },
    {
      title: "It sets the gap",
      body: "One tap sets your subscription app to the longest gap it offers that still sends the next bottle before this one runs out. The page, the bag and the checkout follow.",
    },
    {
      title: "It checks before each refill",
      body: "Five days before a refill ships, Crossword messages the subscriber by text or WhatsApp and asks how much is left. One reply moves the refill, changes the gap, skips it or pauses the plan.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Refill timing advisor",
    role: "Works out how long each product lasts, sets the subscription’s gap to match, and checks before each refill how much is left.",
    partners: [
      {
        name: "Refill concierge",
        role: "For a shopper who buys once, offers a refill as the bottle runs low.",
      },
      {
        name: "Minis and payment advisor",
        role: "Takes over at the checkout’s payment step.",
      },
    ],
  },
  voices: {
    ask: "How often should my refills come?",
    replies: [
      {
        brand: "doseline",
        text: "Used as directed, one pump morning and night, a 30 ml bottle lasts about 100 days, so every 3 months. Only in the mornings? Every 6 months.",
      },
      {
        brand: "melloa",
        text: "Depends on the product! Soft Glaze lasts about 3 months if you wear it every day, and a Petal Flush pot about a year, so we send each when yours runs low.",
      },
      {
        brand: "swayloom",
        text: "A 300 ml Soft Wash lasts about 2 months if you wash every day, or 4 if you wash three times a week. Set refills to how often you wash.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product page, where your subscription app asks how often it ships, on desktop and phone",
      when: ["Opens the list of how often it ships and lingers", "Switches between buying once and subscribing", "Asks how long a product lasts"],
    },
    welcome: "Hi! Not sure how often? Nobody wants a cabinet of unused bottles, so I’ll tell you how long each one lasts, and you set the pace.",
    starters: ["How long does it last?", "How do I skip or pause?", "Keep it one-time"],
    proactive: [
      {
        when: "The shopper opens the list of how often it ships, and lingers",
        says: "A bottle lasts about 3 months. Want refills to match?",
      },
      {
        when: "The shopper asks why 3 months",
        says: "Used as directed, a bottle lasts about 100 days. Every 3 months, the next one comes as yours runs low; every month, three would arrive first.",
      },
      {
        when: "The shopper keeps it one-time",
        says: "One bottle it is, at $22. If you’d like refills once you’ve tried it, reply to any of our messages and I’ll set them up.",
      },
      {
        when: "Five days before each refill ships",
        says: "Your next Niacinamide 5% ships Wednesday, for $26.56. How much of your bottle is left? You can also reply Skip or Pause. (Nearly empty, About half, Most of it)",
      },
      {
        when: "The subscriber has more left than the gap allows for",
        says: "Half a bottle at one pump a day lasts about 3 months, and a full one about 6. Want me to move this one to late May, then send one every 6 months?",
      },
    ],
    goal: "A subscription whose refills come as the bottle runs low, so the shopper keeps it.",
    handoff:
      "At the payment step, the minis and payment advisor takes over. A shopper who buys once goes to the refill concierge, who offers a refill as the bottle runs low. For a reaction or a skin condition, the chat says to see a dermatologist, and offers a person on your team.",
    platforms: ["A message over the chat button, on the product page", "Crossword’s chat on your site", "Your texts or WhatsApp, before each refill"],
    data: [
      "Each product’s size, and what one use takes by your directions",
      "Your subscription app: the gaps it offers, and each subscriber’s next date and gap",
      "What the shopper picks on the page",
    ],
    controls: [
      "How long each product lasts, and the use it assumes",
      "Which gaps it may set",
      "How many days before a refill it messages",
      "Which replies it takes: move, change the gap, skip, pause or cancel",
    ],
  },
  related: ["wellness-subscribe-without-the-trap", "beauty-refill-before-it-turns", "beauty-morning-and-night-routine"],
  faq: [
    {
      q: "Where do the lifespans come from?",
      a: "From your product details: what each product holds, and what one use takes by your directions. You can set any product’s lifespan yourself, and Crossword uses yours.",
    },
    {
      q: "What if a customer uses it more or less than the directions say?",
      a: "Before each refill, Crossword asks how much is left. If the answer doesn’t fit the gap, it offers to move the refill and change the gap, and makes the change in your subscription app once they agree.",
    },
    {
      q: "Can it set a gap my subscription app doesn’t offer?",
      a: "No. It picks from the gaps your app offers: the longest one that still sends the next bottle before this one runs out.",
    },
    {
      q: "Does it push shoppers to subscribe?",
      a: "No. It speaks up when a shopper is already looking at a subscription and hesitates over how often. Buying once stays one tap away, and the chat offers it too.",
    },
    {
      q: "How do customers skip or pause?",
      a: "By replying to the message Crossword sends before each refill, by text or WhatsApp. It makes the change in your subscription app and confirms it in the same thread.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads each product’s size and directions, connects your subscription app, writes the messages with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
