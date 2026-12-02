import type { JourneyPage } from "../../lib/types";

/**
 * Wellness BOFU-01, subscribe without the trap (the board's "Subscribe & Save vs. One-Time Purchase Friction
 * Resolution", its "Subscription Transparency & Flexibility Advisor", run by its Subscription & Value Concierge,
 * AGENT-SUB-01): on a Sunday evening, a nurse in Denver's Hale has Daygrove's Rise Gummies in the bag. Under the pouch,
 * the store's subscription app offers two ways to buy, and they switch to every 30 days, then back to buying once. A
 * message over the chat button says one reply to Daygrove's message skips or cancels a refill. They tap How do I
 * cancel?, and the chat gives the terms: no fee, a message 5 days before each pouch ships, one reply to skip, pause or
 * cancel. Asked why they'd keep it past one pouch, it promises no feeling, gives Daygrove's four weeks before deciding,
 * and says the first pouch costs 15% less even if they stop. They subscribe from the chat, and the bag follows: $28.90
 * every 30 days. They pay $36.49 with shipping and tax. 25 days later, Daygrove texts them before the next pouch ships;
 * night shifts meant missed mornings, so half the pouch is left; they reply 1, and the refill is skipped. Shown on
 * Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: the trigger (switching between buying once and subscribing, on the bag), its three questions (in
 * the setup's conversation starters, two of them in the chat), the message 5 days before each order ships with one
 * reply to pause, skip or cancel, the switch to the subscription from the chat, and the hand-off to payment. Its
 * "visual lock-in guarantee" under the toggle is the store's subscription app's own line, since it states the store's
 * terms and no Storybook piece draws it. It keeps "No hidden fees" and "swap, pause or cancel", adds skip, and drops
 * "via WhatsApp in 1 tap", since the message comes by text or WhatsApp and a text takes a typed reply. Crossword speaks
 * in its message over the chat button, which the board fires on hover, and here on the switch back, since a phone has
 * no hover. Its 20% becomes Daygrove's 15%, the board's own lower figure and the one on every Daygrove page, and its
 * "free priority shipping on every refill" goes: Daygrove ships free over $50, so one pouch pays $4.95. Its case for
 * three months ("compounding cellular resilience", Month 1 "immediate stamina", "permanent wellness changes") goes,
 * with the video it asks for: the page promises no feeling, so the chat gives Daygrove's four weeks before deciding,
 * and the price of stopping after one pouch (none). Its WhatsApp alert is a message by text or WhatsApp, as on every
 * page with texts, and the chat says "message", which fits both. Its welcome ("100% stress-free", "no trapped
 * memberships, no fine print") is made plainer, in the setup. Its "experts", for products that need a consultation, are
 * Daygrove's customer care, in the setup. Mine alone: the text 25 days later and the skip that answers it, which show
 * the board's promise kept.
 */
export const wellnessSubscribeWithoutTheTrap: JourneyPage = {
  slug: "wellness-subscribe-without-the-trap",
  seo: {
    title: "Turn subscription doubts into subscribers",
    description:
      "When a shopper switches between buying once and subscribing, Crossword says how to skip, pause or cancel, then messages before each refill so one reply can skip it.",
  },
  h1: "Help shoppers subscribe without the fear of getting stuck",
  answer:
    "When a shopper switches a product between buying once and subscribing, and back, Crossword’s message over the chat button says how leaving works. The chat gives your terms (no fee, a message before each refill, one reply to skip, pause or cancel), switches the bag to the subscription in one tap, and sends that message before every refill.",
  moment: {
    trigger: "On a Sunday evening, a nurse in Denver’s Hale switches the Rise Gummies in the bag from buying once to every 30 days, then back.",
    state: "Likes the 15% off, but still pays for a gym membership they couldn’t cancel online.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    plans: {
      label: "Buy once or subscribe",
      pick: "One-time purchase",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15, short: "Every 30 days" },
        { name: "One-time purchase", line: "One pouch, no subscription." },
      ],
      cart: "No hidden fees. Swap, skip, pause or cancel any time.",
    },
    badges: ["No caffeine", "Lab tested"],
    inline: { title: "" },
    // Once the shopper has switched to the subscription and back, a message rises over the orb.
    nudge: { text: "Hi!\nWorried about getting stuck? One reply skips or cancels any refill.", ctas: ["Ask me anything", "How do I cancel?"], at: 2 },
    checkout: {
      address: "Home · Hale, Denver 80220",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "DG-31864", lines: ["Paid $36.49 with Apple Pay", "Next pouch in 30 days, at $28.90", "We’ll text you 5 days before it ships"] },
    },
    context: "Your bag · Rise Gummies",
    placeholder: "Ask about subscribing",
    note: "Free shipping over $50, in 2 to 4 business days",
    whatsapp: {
      steps: {
        7: { caption: "25 days later, on a Thursday morning, Daygrove messages them on WhatsApp: the next pouch ships Tuesday, for $36.49, with three buttons." },
        8: { caption: "Night shifts meant they missed some mornings, so half the pouch is left, and they tap Skip this one. Nothing is charged on Tuesday, and the next pouch ships a month later." },
      },
      placed: ["Paid $36.49 with Apple Pay", "Next pouch in 30 days, at $28.90", "We’ll message you on WhatsApp 5 days before it ships"],
    },
    // The hero's loop: the switch to the subscription and back, the message over the orb, then how to cancel.
    loop: { steps: [1, 2, 3], pace: 0.9 },
    // The still frame: the answer on cancelling, beside the bag.
    poster: 3,
    steps: [
      {
        caption: "On a Sunday evening, a nurse in Denver’s Hale puts Daygrove’s Rise Gummies in the bag. Under the pouch, the store offers two ways to buy: once, or every 30 days for 15% less.",
        page: { cart: "open", items: 1 },
        time: "8:40 PM",
        hold: 2800,
      },
      {
        caption: "They switch to every 30 days: $28.90 a pouch instead of $34.",
        tap: "Subscribe and save 15%",
        page: { plan: "Subscribe and save 15%" },
        hold: 1800,
      },
      {
        caption: "Then back to buying once. Crossword sees them switch back and forth, and its message rises over the chat button: one reply skips or cancels a refill.",
        tap: "One-time purchase",
        page: { plan: "One-time purchase" },
        hold: 3000,
      },
      {
        caption: "They tap How do I cancel? The chat opens with the terms: no fee, a message 5 days before each pouch ships, and one reply to skip, pause or cancel.",
        tap: "How do I cancel?",
        agent:
          "Any time, with no fee and no minimum. Five days before each pouch ships, we message you, and one reply skips that pouch, pauses your plan or cancels it. You can do the same in your account. Every pouch is 15% off: **$28.90** instead of $34.",
        chips: ["Why more than one pouch?", "Subscribe for $28.90"],
        match: "Subscribe for $28.90",
        page: { panel: "open" },
        time: "8:41 PM",
        hold: 4600,
      },
      {
        caption: "They ask why they’d keep it past one pouch. The chat won’t promise what they’ll feel, and says the first pouch costs less even if they stop.",
        tap: "Why more than one pouch?",
        agent:
          "We can’t promise what you’ll feel, or when. We suggest four weeks before you decide, and one pouch lasts 30 days. If it isn’t for you, cancel from our message before the second ships: the first still cost 15% less.",
        chips: ["Can I switch to the spray later?", "Subscribe for $28.90"],
        match: "Subscribe for $28.90",
        hold: 4400,
      },
      {
        caption: "They subscribe from the chat, and the bag follows: every 30 days, at $28.90.",
        tap: "Subscribe for $28.90",
        agent: "Done: your Rise Gummies come every 30 days at **$28.90**, plus $4.95 shipping. We’ll message you 5 days before each one ships.",
        chips: ["Go to checkout"],
        match: "Go to checkout",
        page: { plan: "Subscribe and save 15%" },
        time: "8:42 PM",
        hold: 3400,
      },
      {
        caption: "They check out with Apple Pay: $36.49 with shipping and tax. The confirmation gives the next pouch’s price, and says a message comes 5 days before it ships.",
        tap: "Go to checkout",
        page: { screen: "checkout", panel: "closed", pay: "Apple Pay", placed: true },
        hold: 3200,
      },
      {
        caption: "25 days later, on a Thursday morning, Daygrove texts them: the next pouch ships Tuesday, for $36.49, with three choices.",
        agent: "Hi! Your next **Rise Gummies** pouch ships Tuesday, and we’ll charge **$36.49** with shipping and tax. Want to change anything?",
        chips: ["Skip this one", "Pause for now", "Cancel"],
        page: { screen: "messages" },
        day: "Thursday",
        time: "9:02 AM",
        hold: 3600,
      },
      {
        caption: "Night shifts meant they missed some mornings, so half the pouch is left, and they reply 1. Nothing is charged on Tuesday, and the next pouch ships a month later.",
        shopper: "1",
        agent: "Done: this pouch is skipped, and nothing is charged on Tuesday. The next one ships a month later, and we’ll message you 5 days before.",
        time: "9:03 AM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "How to leave, before they join: no fee, and one reply to a message.",
      "A straight answer on why to stay past one pouch, with no promise of what they’ll feel.",
      "A message before each refill, so nothing ships or charges by surprise.",
    ],
    brand: [
      "More subscribers, from shoppers who know they can leave.",
      "Fewer surprise charges to refund, since every refill is announced first.",
      "No claim about what a second or third month will do.",
    ],
  },
  steps: [
    {
      title: "It sees the doubt",
      body: "When a shopper switches a product between buying once and subscribing, and back, Crossword’s message over the chat button says how easy leaving is.",
    },
    {
      title: "It gives your terms",
      body: "Asked how to cancel, the chat answers from your subscription’s terms: the discount, the fees (none), a message before each refill, and one reply to skip, pause or cancel.",
    },
    {
      title: "It switches the bag",
      body: "One tap in the chat moves the product in the bag to the subscription, at your price, and the checkout takes it from there.",
    },
    {
      title: "It messages before each refill",
      body: "Five days before each order ships, Crossword messages the customer by text or WhatsApp. One reply skips, pauses or cancels it, and the chat confirms what changed.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Subscription advisor",
    role: "Explains your subscription’s terms when a shopper hesitates, switches the bag to it, and messages before each refill so customers can skip, pause or cancel with one reply.",
    partners: [
      {
        name: "Payment advisor",
        role: "Takes over at the checkout’s payment step.",
      },
      {
        name: "Safety guardrail",
        role: "Takes any question about a medicine, pregnancy, nursing or a condition.",
      },
    ],
  },
  voices: {
    ask: "Can I cancel my subscription any time?",
    replies: [
      {
        brand: "daygrove",
        text: "Yes, any time, with no fee. We message you 5 days before each pouch ships, and one reply skips, pauses or cancels it.",
      },
      {
        brand: "tendloop",
        text: "There’s nothing to cancel: our devices are one-time purchases. If one doesn’t suit you, you have 30 days to return it, even used.",
      },
      {
        brand: "alderday",
        text: "Of course. Your greens come every month at 10% off, and you can skip a month or cancel in your account before the next one ships.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The bag, where the store’s subscription app offers two ways to buy, on desktop and phone",
      when: ["Switches a product between buying once and subscribing, and back", "Taps the message over the chat button, or asks how to cancel"],
    },
    welcome: "Hi! Not sure about subscribing? There’s no fee to leave, and the terms fit in two lines. What would you like to know?",
    starters: ["How do I cancel or pause?", "Why more than one pouch?", "Can I switch products later?"],
    proactive: [
      {
        when: "The shopper switches between buying once and subscribing, and back",
        says: "Worried about getting stuck? One reply skips or cancels any refill.",
      },
      {
        when: "The shopper asks how to cancel",
        says: "Any time, with no fee and no minimum. Five days before each pouch ships, we message you, and one reply skips that pouch, pauses your plan or cancels it. You can do the same in your account. Every pouch is 15% off: $28.90 instead of $34.",
      },
      {
        when: "The shopper asks why they’d keep it past one pouch",
        says: "We can’t promise what you’ll feel, or when. We suggest four weeks before you decide, and one pouch lasts 30 days. If it isn’t for you, cancel from our message before the second ships: the first still cost 15% less.",
      },
      {
        when: "The shopper asks to switch products later",
        says: "Yes: reply to any of our messages, or change it in your account. The Settle Gummies are $28.90 every 30 days too, and the Pause Spray $24.65.",
      },
      {
        when: "Five days before a refill ships",
        says: "Your next Rise Gummies pouch ships Tuesday, and we’ll charge $36.49 with shipping and tax. Want to change anything? (Skip this one, Pause for now, Cancel)",
      },
    ],
    goal: "The shopper subscribes knowing how to leave, or buys once without being pushed.",
    handoff:
      "Once the shopper picks the subscription, the checkout takes payment, with the payment advisor there. A question about a medicine goes to the safety guardrail, and anyone who wants a person reaches Daygrove’s customer care.",
    platforms: ["A message over the chat button, in the bag", "Crossword’s chat on your site", "Your texts or WhatsApp, before each refill"],
    data: [
      "Your subscription’s terms: the discount, how often it ships, and the fees (none to skip, pause or cancel)",
      "Each customer’s subscription in your subscription app: the next date, the price, and whether it’s paused",
      "What’s in the bag, and how the shopper switches between the ways to buy",
    ],
    controls: [
      "When the message shows, and what it says",
      "How many days before a refill the message goes out",
      "Which replies it takes: skip, pause, cancel or switch products",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-ad-matched-landing-page", "wellness-routine-builder", "wellness-goal-finder"],
  faq: [
    {
      q: "Does it push everyone to subscribe?",
      a: "No. It speaks up only when a shopper switches back and forth, and answers the doubt they have. Buying once stays one tap away, and the chat never hides it.",
    },
    {
      q: "Will it promise results to keep people subscribed?",
      a: "No. It never says what a shopper will feel, or when. It gives your terms, and the trial you suggest, such as four weeks before deciding.",
    },
    {
      q: "How does one reply skip or cancel a refill?",
      a: "Crossword connects to your subscription app and makes the change there, then confirms it in the same thread. A reply it can’t read goes to your customer care team.",
    },
    {
      q: "Can customers get the message on WhatsApp instead of a text?",
      a: "Yes. The message goes where the customer chose, by text or WhatsApp, and the replies work the same in both.",
    },
    {
      q: "What if a customer wants a person?",
      a: "The chat hands them to your customer care team, with the conversation so far, so no one asks them to start again.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your subscription terms, connects your subscription app, writes the messages with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
