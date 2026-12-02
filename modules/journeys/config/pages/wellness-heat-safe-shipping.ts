import type { JourneyPage } from "../../lib/types";

/**
 * Wellness BOFU-02, will it melt in the mail? (the board's "Heat Stability, Freshness & Temperature-Controlled Logistics
 * SLA", its "Potency & Thermal Transit Assurance Concierge", run by its Thermal Logistics & Potency Specialist,
 * AGENT-TRANSIT-01): on a day off in a July heat wave, a mail carrier in Denver's Sunnyside reaches Daygrove's
 * checkout with Rise and Settle Gummies ($68). On the shipping step, standard shipping is free in 2 to 4 business days,
 * express costs $9.95, and the store's line says summer orders ship in an insulated mailer. They stay there for 20
 * seconds, and a message rises over the chat button. Asked if the gummies melt, the chat says they're set with fruit
 * pectin, which holds its shape in heat that softens gelatin, that a long hot ride can still make them soft or sticky,
 * that summer orders ship insulated, and that a pouch that arrives melted is replaced free. Asked if heat weakens them,
 * it won't promise heat does nothing: the lab tests each batch before it ships, not after a trip; keep them sealed,
 * below 86°F, out of the sun. Express arrives tomorrow if they order by 2 PM, so they switch to it from the chat and pay
 * $84.17 with Apple Pay. Shown on Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: the trigger (20 seconds on the shipping step, reading the delivery terms), the store's line on
 * the checkout (its "Embedded Logistics Pill"), its three questions (melting, express, the fridge: all in the setup's
 * conversation starters and in the demo's chips), pectin in place of gelatin, insulated packing in the hot months,
 * storing them at room temperature out of the sun, the delivery time for the shopper's ZIP code, and the hand-off to
 * payment. Its pill, "Thermal-Insulated Express Packaging | Active Potency Guaranteed", becomes "Summer orders ship in
 * an insulated mailer": nothing tests potency after a trip, and the mailer comes with every summer order, not only
 * express. Its welcome ("We guarantee your formulas arrive fresh, active, and fully potent") is plainer and promises
 * nothing, and its second welcome, on bumps, goes, since the page is about heat. Its pectin figure ("up to 45°C") goes,
 * since no test of Daygrove's gummies backs one: the chat compares pectin with gelatin, which softens near 95°F (35°C)
 * as gelatin and pectin makers put it, and says a hot ride can still soften the gummies. Its "temperature-monitored
 * mailers via express air couriers" becomes an insulated mailer from June to September; it names no courier and claims
 * no monitoring. Its storage answer was written for sprays in amber glass with glycerine: Daygrove's gummies come in
 * pouches, so the chat says to keep them sealed, below 86°F (30°C, the top of the US Pharmacopeia's room temperature
 * range) and out of the sun. Its "dispatches within 24 hours, 2 to 3 business days" becomes Daygrove's own times from
 * Denver: express arrives tomorrow by 8 PM if ordered by 2 PM, standard in 2 to 4 business days. Its "Track your order
 * here!" goes, since order tracking has its own page (POST-01). Its goal, "complete biochemical potency throughout
 * transit", becomes the honest answer above. The message shows from June to September, after the pause; Crossword reads
 * no weather. Mine alone: the mail carrier and the heat wave, the free replacement for a melted pouch, the switch to
 * express from the chat, and the payment.
 */
export const wellnessHeatSafeShipping: JourneyPage = {
  slug: "wellness-heat-safe-shipping",
  seo: {
    title: "Answer heat and melting worries at checkout",
    description:
      "When a shopper pauses on the shipping step in summer, Crossword says how your gummies hold up in heat and how you pack them, gives the express delivery day, and switches the order in one tap.",
  },
  h1: "Answer the fear of melting before a summer order stalls",
  answer:
    "When a shopper stays on the shipping step in summer, Crossword’s message over the chat button offers to say how your products travel. The chat says what they’re made with and how they hold up in heat, how you pack summer orders, and what you do if one arrives melted, without promising more than you test. It gives the express delivery day for their ZIP code, and switches the order to it in one tap.",
  moment: {
    trigger: "On a day off in a July heat wave, a mail carrier in Denver’s Sunnyside stops on the shipping step of Daygrove’s checkout.",
    state: "Knows how hot a mail truck gets in July, and pictures two to four days of it on two pouches of gummies.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    badges: ["No caffeine", "Lab tested"],
    inline: { title: "" },
    // After 20 seconds on the shipping step, from June to September, a message rises over the orb.
    nudge: { text: "Hi!\nWorried about the heat? Ask me how our gummies travel in summer.", ctas: ["Ask me anything", "Will they melt?"], at: 1 },
    checkout: {
      address: "Home · Sunnyside, Denver 80211",
      // The ways it can ship, on the shipping step: express by 2 PM arrives the next day, from Daygrove's Denver warehouse.
      methods: [
        { label: "Standard", note: "2 to 4 business days", price: 0 },
        { label: "Express", note: "Tomorrow by 8\u00a0PM", price: 9.95 },
      ],
      packing: "Summer orders ship in an insulated mailer",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "DG-32418", lines: ["Paid $84.17 with Apple Pay", "Express: arrives tomorrow by 8\u00a0PM", "Packed in an insulated mailer"] },
    },
    context: "Checkout · Shipping",
    placeholder: "Ask about shipping or storage",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the message over the orb, then the answers on melting and on heat.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: the answer on melting, beside the shipping step.
    poster: 2,
    steps: [
      {
        caption:
          "On a day off in a July heat wave, a mail carrier in Denver’s Sunnyside reaches Daygrove’s checkout with Rise and Settle Gummies, $68. On the shipping step, standard is free in 2 to 4 business days, and the store’s line says summer orders ship in an insulated mailer.",
        page: { screen: "checkout", shipping: true, added: ["daygrove-settle-gummies"] },
        time: "12:30 PM",
        hold: 3000,
      },
      {
        caption: "They stay on the shipping step for 20 seconds, reading the delivery times. Crossword’s message rises over the chat button.",
        hold: 2400,
      },
      {
        caption: "They tap Will they melt? The chat says the gummies are set with pectin, not gelatin, that a hot ride can still soften them, and how Daygrove packs summer orders.",
        tap: "Will they melt?",
        agent:
          "Not the way gelatin gummies can. Ours are set with fruit pectin, which holds its shape in heat that softens gelatin, around 95°F. A long, hot ride can still make them soft or sticky, so from June to September we ship them in an insulated mailer. If a pouch arrives melted or stuck together, we’ll send a new one free.",
        chips: ["Does heat weaken them?", "How fast is express?"],
        page: { panel: "open" },
        time: "12:31 PM",
        hold: 4800,
      },
      {
        caption: "They ask if the heat weakens them. The chat won’t promise it does nothing: it says when the lab tests each batch, and how to keep the pouches.",
        tap: "Does heat weaken them?",
        agent:
          "We can’t promise heat does nothing to them: an outside lab tests each batch before it ships, not after a hot trip. That’s why the mailer is insulated. At home, keep the pouches sealed, below 86°F and out of the sun.",
        chips: ["Do I need to refrigerate them?", "How fast is express?"],
        hold: 4200,
      },
      {
        caption: "They ask how fast express is: tomorrow, if they order by 2\u00a0PM, for $9.95.",
        tap: "How fast is express?",
        agent: "Order by 2\u00a0PM and express arrives tomorrow by 8\u00a0PM, so the box spends one day on the road, not two to four. It’s **$9.95**, and standard stays free.",
        chips: ["Do I need to refrigerate them?", "Switch to express"],
        match: "Switch to express",
        hold: 3800,
      },
      {
        caption: "They switch to express from the chat, and the checkout behind it follows: $84.17 with tax.",
        tap: "Switch to express",
        agent: "Done: your order ships express and arrives tomorrow by 8\u00a0PM. With tax, that’s **$84.17**.",
        chips: ["Continue to payment"],
        match: "Continue to payment",
        page: { ship: "Express" },
        time: "12:32 PM",
        hold: 3200,
      },
      {
        caption: "They go on to payment and pick Apple Pay. Express shows under the address, and the payment step takes it from there.",
        tap: "Continue to payment",
        page: { shipping: false, panel: "closed", pay: "Apple Pay" },
        hold: 2600,
      },
      {
        caption: "They pay $84.17. The confirmation says express arrives tomorrow by 8\u00a0PM, packed in an insulated mailer.",
        tap: "Pay $84.17",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A straight answer on melting: what the gummies are set with, and what a hot ride can still do.",
      "No promise that heat does nothing, and what the store does about it instead.",
      "The express delivery day and its price, with the switch made in the chat.",
    ],
    brand: [
      "Fewer summer checkouts left over the weather.",
      "Fewer refunds for melted orders, since shoppers know how to store what arrives.",
      "No claim about heat that your tests don’t back.",
    ],
  },
  steps: [
    {
      title: "It notices the pause",
      body: "From June to September, when a shopper stays on the shipping step for 20 seconds, Crossword’s message over the chat button offers to say how your products travel in the heat.",
    },
    {
      title: "It answers from your specs",
      body: "It says what your gummies are made with, how they hold up in heat, how you pack summer orders, and what you do if one arrives melted.",
    },
    {
      title: "It promises only what you test",
      body: "Asked if heat weakens them, it says what your lab tests and when, and how to store them, without guaranteeing more.",
    },
    {
      title: "It switches the shipping",
      body: "It gives the express delivery day for the shopper’s ZIP code and its price, and one tap switches the order to it before payment.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Shipping assurance",
    role: "Answers heat and melting worries on the shipping step from your product specs and packing rules, gives the delivery day for each way to ship, and switches the order to the one the shopper picks.",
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
    ask: "Will it melt in the mail?",
    replies: [
      {
        brand: "daygrove",
        text: "Not the way gelatin gummies can: ours are set with fruit pectin. From June to September they ship in an insulated mailer, and we replace a melted pouch free.",
      },
      {
        brand: "tendloop",
        text: "Nothing to melt: the Palm Mini and the Warm Wrap ship in a padded box. If one arrives hot from the truck, let it cool to room temperature before you charge it.",
      },
      {
        brand: "alderday",
        text: "No, Daily Greens is a powder, so there’s nothing to melt. Keep the lid on and the tub somewhere cool and dry, since damp makes it clump.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The checkout’s shipping step, beside the ways to ship, on desktop and phone",
      when: ["Stays on the shipping step for 20 seconds, from June to September", "Taps the message over the chat button, or asks about heat"],
    },
    welcome: "Hi! Ordering in the heat? Ask me how our gummies travel, how to store them, or when express gets to you.",
    starters: ["Do gummies melt in the summer?", "How long does express take?", "Do I need to refrigerate them?"],
    proactive: [
      {
        when: "The shopper stays on the shipping step for 20 seconds, from June to September",
        says: "Worried about the heat? Ask me how our gummies travel in summer.",
      },
      {
        when: "The shopper asks if the gummies melt",
        says: "Not the way gelatin gummies can. Ours are set with fruit pectin, which holds its shape in heat that softens gelatin, around 95°F. A long, hot ride can still make them soft or sticky, so from June to September we ship them in an insulated mailer. If a pouch arrives melted or stuck together, we’ll send a new one free.",
      },
      {
        when: "The shopper asks if heat weakens them",
        says: "We can’t promise heat does nothing to them: an outside lab tests each batch before it ships, not after a hot trip. That’s why the mailer is insulated. At home, keep the pouches sealed, below 86°F and out of the sun.",
      },
      {
        when: "The shopper asks how long express takes",
        says: "Order by 2\u00a0PM and express arrives the next business day by 8\u00a0PM, for $9.95. Standard is free over $50 and takes 2 to 4 business days.",
      },
      {
        when: "The shopper asks about the fridge",
        says: "No need: keep the pouches sealed, below 86°F and out of the sun. Moving them in and out of a cold fridge can leave them damp and sticky.",
      },
    ],
    goal: "The shopper orders in the heat knowing how the gummies travel, and how to store them when they arrive.",
    handoff:
      "Once the shopper goes on to payment, the payment advisor takes it from there. A question about a medicine goes to the safety guardrail, and a pouch that arrives melted goes to Daygrove’s customer care for a new one.",
    platforms: ["A message over the chat button, on the checkout’s shipping step", "Crossword’s chat on your site"],
    data: [
      "What your gummies are set with, and how they hold up in heat",
      "How you pack orders in summer, and what you do for one that arrives melted",
      "Your ways to ship, their cut-off times and their delivery days by ZIP code",
    ],
    controls: [
      "The months and the pause that bring up the message",
      "What it says about heat, packing and storage",
      "Which ways to ship it offers, and when",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-subscribe-without-the-trap", "wellness-spray-or-gummies", "wellness-ingredient-proof"],
  faq: [
    {
      q: "Will it tell shoppers our gummies can’t melt?",
      a: "No. It says what they’re made with and how they hold up, from the specs you give it, and that a long, hot ride can still soften them. It never claims more than you’ve tested.",
    },
    {
      q: "Will it promise the heat doesn’t weaken them?",
      a: "No. It says what your lab tests and when, how you pack summer orders and how to store them. If you’ve tested your products after heat, it can say what you found.",
    },
    {
      q: "How does it know the delivery day?",
      a: "It reads your ways to ship, their cut-off times and your carriers’ times for the shopper’s ZIP code, as your checkout does, and gives the day for each.",
    },
    {
      q: "Can it change how the order ships?",
      a: "Yes. One tap in the chat switches the order to the way the shopper picks, and the checkout’s total follows before they pay.",
    },
    {
      q: "What if a pouch arrives melted?",
      a: "The chat takes the order number and a photo, and hands them to your customer care team, who send a new one as your policy says.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your product specs and your packing and shipping rules, writes the answers with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
