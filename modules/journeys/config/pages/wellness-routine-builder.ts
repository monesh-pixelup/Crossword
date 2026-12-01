import type { JourneyPage } from "../../lib/types";

/**
 * Wellness MOFU-01, a routine built from four quick questions (the board's "Interactive Consultative Diagnostic
 * Assessment", its "Comprehensive Wellness Assessment & Stack Builder", run by its Consultative Wellness Architect,
 * AGENT-ASSESS-01): on a Wednesday lunch break, someone with a desk job near Denver's Union Station scrolls everything
 * Daygrove sells without opening one. After 20 seconds, a message over the chat button offers to build them a routine.
 * They tap it, and the chat asks one question at a time: what they'd like help with (they tick low energy and brain
 * fog), when it's worst (around 2 PM), what their day is like (a desk job) and what they take now (coffee). From the
 * first answer to the last, a card pinned under the chat's head keeps them, and on desktop a bar across the top of the
 * page shows how far they've got. The routine, for desk days, sets the Rise Gummies at breakfast, the last coffee at
 * noon and the Pause Spray after lunch, with the doctor line, and they put both products in the bag: $63, which ships
 * free. Shown on Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * The board's trigger (20 seconds on a page of many products without a tap), its progress bar across the top of the
 * page and its summary card in the chat, the options at each of its three steps, its question on when the fog is worst,
 * its two doses at 8 AM and 1:30 PM, and its hand-offs for thyroid medicine and for gummies in place of a spray are
 * kept. Its Energy Spray at 8 AM and Focus Gummies at 1:30 PM become Daygrove's Rise Gummies and Pause Spray, since
 * Daygrove's gummies are for mornings and evenings and its spray for the afternoon; asked for gummies instead, the chat
 * keeps Rise and drops the spray. Its welcome promised a routine "engineered specifically for your biology" that would
 * "pinpoint where your body needs targeted support"; the message offers a routine, as Storybook's Collection Quiz
 * message offers its quiz. "Stress & Anxiety" becomes "Stress", since a supplement may not claim to treat anxiety. Its
 * lines on "cellular oxygenation and mitochondrial ATP", the "circadian cortisol curve" and an adaptogen that works
 * "without touching dopamine or caffeine receptors" go: the chat names the body clock and sleep pressure instead, as
 * the journal does (TOFU-03). "Clear afternoon fog and support memory" becomes when to take the spray, and "bundle
 * savings" becomes free shipping, which the two products pass together, since Daygrove has no bundle price. Mine alone:
 * "All day" among the times, which sends the shopper to a doctor rather than to a product; the routine's row that moves
 * the last coffee to noon; and the card folding away once the last answer is in, to leave the routine room.
 */
export const wellnessRoutineBuilder: JourneyPage = {
  slug: "wellness-routine-builder",
  seo: {
    title: "A routine built from four quick questions",
    description:
      "When a shopper stalls on a page of products, Crossword asks four quick questions, keeps their answers in view, and builds a daily routine they can put in the bag.",
  },
  h1: "Build a routine from four quick questions when a shopper can’t choose",
  answer:
    "When a shopper scrolls a page of products for 20 seconds without opening one, Crossword offers to build them a routine. The chat asks four quick questions, one at a time, while a card at its top keeps their answers and a bar across the page shows how far they’ve got. The routine sets your products at the right times of day beside free fixes, like an earlier last coffee, each product with its safety line, and one tap puts them in the bag.",
  moment: {
    trigger:
      "On a Wednesday lunch break, someone with a desk job near Denver’s Union Station scrolls everything Daygrove sells without opening one.",
    state: "Flagging by early afternoon, curious, and unsure which of the four is for them.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    badges: [],
    inline: {
      title: "Your routine",
      at: "grid",
    },
    collection: {
      title: "Shop all",
      count: 4,
      unit: "products",
      path: "collections/all",
      filters: [],
      more: ["Goal", "Format", "Price"],
      sort: "Best sellers",
      rows: [["daygrove-rise-gummies", "daygrove-pause-spray", "daygrove-settle-gummies", "daygrove-daily-ritual-kit"]],
      // Two across, so the phone shows both rows.
      phone: [
        ["daygrove-rise-gummies", "daygrove-pause-spray"],
        ["daygrove-settle-gummies", "daygrove-daily-ritual-kit"],
      ],
      picks: [],
      rest: [],
      sorted: "Best sellers",
    },
    assessment: {
      title: "Your routine",
      steps: ["Your goals", "When it’s worst", "Your day", "What you take now"],
    },
    // After 20 seconds on the page without a tap, Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nNot sure which to pick? Let me build you a routine.", ctas: ["Ask me anything", "Build my routine"], at: 1 },
    context: "Shop all · Your routine",
    placeholder: "Ask about a goal or a product",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the answers filling the card and the bar, then the routine.
    loop: { steps: [5, 6, 7, 8], pace: 0.78 },
    // The still frame: the routine, with every answer in the card and the bar.
    poster: 8,
    steps: [
      {
        caption:
          "On a Wednesday lunch break, someone with a desk job near Denver’s Union Station scrolls everything Daygrove sells without opening one.",
        page: { screen: "collection", items: 0 },
        time: "12:41 PM",
        hold: 2400,
      },
      {
        caption: "After 20 seconds without a tap, Crossword’s message rises over the chat button, offering to build them a routine.",
        hold: 3000,
      },
      {
        caption:
          "They tap Build my routine. The chat opens on the first question, and on desktop a bar across the top of the page shows they’re on question 1 of 4.",
        tap: "Build my routine",
        agent: "Let’s start. What would you like help with?",
        card: { type: "quiz", title: "Tick any that apply", options: ["Low energy", "Trouble sleeping", "Stress", "Brain fog"], button: "Next" },
        page: { panel: "open" },
        time: "12:42 PM",
      },
      {
        caption: "They tick Low energy.",
        tap: "Low energy",
        page: { ticked: ["Low energy"] },
        hold: 600,
      },
      {
        caption: "They tick Brain fog too.",
        tap: "Brain fog",
        page: { ticked: ["Low energy", "Brain fog"] },
        hold: 800,
      },
      {
        caption: "They tap Next. A card pinned at the top of the chat starts to keep their answers, and the chat asks when the fog is worst.",
        tap: "Next",
        shopper: "Low energy and brain fog",
        agent: "Noted. When in the day is the fog worst?",
        chips: ["Mornings", "Around 2 PM", "Evenings", "All day"],
        page: { answers: ["Low energy, brain fog"] },
      },
      {
        caption: "They tap Around 2 PM. The chat explains why that hour is hard for so many people, then asks about their day.",
        tap: "Around 2 PM",
        agent: "That’s a common time for it. Your body clock dips in the early afternoon, and the pull to sleep builds from the moment you wake. What’s your day like?",
        chips: ["Desk job", "High-stress job", "Training most days"],
        page: { answers: ["Low energy, brain fog", "Worst around 2 PM"] },
        hold: 3200,
      },
      {
        caption: "They tap Desk job. One question to go: what they take now.",
        tap: "Desk job",
        agent: "Thanks. Last one: what do you take now?",
        chips: ["Coffee or energy drinks", "A multivitamin", "Nothing yet"],
        page: { answers: ["Low energy, brain fog", "Worst around 2 PM", "Desk job"] },
      },
      {
        caption:
          "They tap Coffee or energy drinks. With every answer in, the card folds away, and the chat shows a routine for their day: the Rise Gummies with breakfast, the last coffee at noon and the Pause Spray after lunch, with the line about checking with a doctor.",
        tap: "Coffee or energy drinks",
        agent: "Here’s a routine built around your 2 PM dip. Pregnant, nursing or on medication? Check with your doctor first.",
        card: {
          type: "routine",
          title: "Your routine for desk days",
          rows: [
            { time: "8 AM", product: "daygrove-rise-gummies", line: "Two gummies, with breakfast" },
            { time: "Noon", habit: "Last coffee", icon: "coffee", line: "So it’s mostly gone by bedtime" },
            { time: "1:30 PM", product: "daygrove-pause-spray", line: "Two sprays under the tongue, after lunch" },
          ],
          button: "Add both to bag",
        },
        chips: ["I take thyroid medicine", "Gummies instead"],
        page: { answers: ["Low energy, brain fog", "Worst around 2 PM", "Desk job", "Coffee or energy drinks"] },
        time: "12:43 PM",
        hold: 3600,
      },
      {
        caption: "They tap Add both to bag. The bag opens with the Rise Gummies and the Pause Spray: $63, which ships free.",
        tap: "Add both to bag",
        page: { cart: "open", panel: "closed", items: 2, added: ["daygrove-pause-spray"] },
        hold: 2800,
      },
    ],
  },
  value: {
    shopper: [
      "A routine built around their day, in about a minute.",
      "Their answers kept in view as they go, and a routine that follows from them.",
      "Free fixes beside the products, and the doctor line with every product.",
    ],
    brand: [
      "Shoppers who stall on a page of products, turned into a first order.",
      "A first order of two products that passes your free-shipping line, with no discount.",
      "Which goals and times of day come up most, from the answers.",
    ],
  },
  steps: [
    {
      title: "It notices the stall",
      body: "When a shopper scrolls a page of products for 20 seconds without opening one, Crossword’s message over the chat button offers to build them a routine in four quick questions.",
    },
    {
      title: "It asks one thing at a time",
      body: "In the chat: what they’d like help with, when it’s worst, what their day is like and what they take now. A card at the top keeps their answers, and on desktop a bar across the page shows how far they’ve got.",
    },
    {
      title: "It builds the routine",
      body: "From the answers, your products at the times of day they fit, beside free fixes like an earlier last coffee. Each product comes with the line about checking with a doctor.",
    },
    {
      title: "It hands over",
      body: "A question about medication goes to the safety guardrail, and a wish to swap a spray for gummies goes to the format advisor, each with the answers so far.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Routine builder",
    role: "Asks four quick questions, one at a time, and builds a daily routine from the answers, with the free fixes in and the safety line on every product.",
    partners: [
      {
        name: "Safety guardrail",
        role: "Takes any question about medication, pregnancy or a condition, and any answer that needs a doctor, before a product comes up.",
      },
      {
        name: "Format advisor",
        role: "Takes a wish to change how a product is taken, a spray or gummies, and swaps it in the routine.",
      },
    ],
  },
  voices: {
    ask: "How soon will I notice a difference?",
    replies: [
      {
        brand: "daygrove",
        text: "We can’t promise you’ll feel a change, or when: people differ, and the studies are small. Give the routine four weeks before you decide, and skip a refill any time.",
      },
      {
        brand: "tendloop",
        text: "Warmth and massage often feel good within minutes, but the ease doesn’t last long on its own. Use them a few times a week for two weeks before you decide. You have 30 days to send them back.",
      },
      {
        brand: "alderday",
        text: "There’s no moment it kicks in: it’s food, not medicine. Give your routine a few weeks, and if it doesn’t suit you, change it or skip a refill.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your pages of products, on desktop and phone",
      when: ["A shopper scrolls a page of products for 20 seconds without opening one", "Or taps Build my routine in your menu"],
    },
    welcome: "Not sure where to start? Answer four quick questions, about a minute, and I’ll build a routine around your day.",
    starters: ["Build my routine", "Gummies or sprays?"],
    proactive: [
      {
        when: "The shopper scrolls for 20 seconds without opening a product",
        says: "Not sure which to pick? Let me build you a routine.",
      },
      {
        when: "The shopper taps All day",
        says: "That’s worth a word with your doctor before any supplement. Poor sleep, low iron, an underactive thyroid and some medicines can all cause fog like that.",
      },
      {
        when: "The shopper taps I take thyroid medicine",
        says: "Good thing to ask first. Some mushrooms and herbs can interact with medicines, so please check with your doctor or pharmacist before you start. I’ll keep your routine here for after.",
      },
      {
        when: "The shopper taps Gummies instead",
        says: "Sure. Our gummies are for mornings and evenings, so take two Rise with breakfast and drop the 1:30 PM spray. Rise has cordyceps too, with lion’s mane in place of rhodiola. On its own, it’s $34.",
      },
    ],
    goal: "The shopper gets a routine built from their answers, understands why each product is in it, and puts it in the bag.",
    handoff:
      "A question about medication, pregnancy or a condition goes to the safety guardrail, with the answers so far. A wish to take a product another way, gummies for a spray, goes to the format advisor.",
    platforms: [
      "Your pages of products, on desktop and phone",
      "A message over the chat button, in your brand’s colors",
      "The chat, for the questions and the routine",
      "A bar across the top of the page while the questions run, on desktop",
    ],
    data: [
      "Your catalog: each product’s ingredients, directions and price",
      "Your approved claims, and the warnings each product needs",
      "The questions and their options, approved by your team",
      "Your free-shipping line and any offers that apply",
    ],
    controls: [
      "The questions, their order and their options",
      "Which products a routine can include, and when in the day",
      "The free fixes it may suggest, word for word",
      "When it sends someone to a doctor instead of a product",
    ],
  },
  related: ["wellness-safety-questions", "wellness-spray-or-gummies", "wellness-morning-and-evening-stack"],
  faq: [
    {
      q: "Can a shopper skip a question?",
      a: "Yes. They can skip any question or type an answer of their own, and the routine is built from what they gave.",
    },
    {
      q: "What if someone ticks stress or trouble sleeping?",
      a: "The routine covers what they ticked, with the Settle Gummies after dinner. It never says a product treats anything, and it suggests a doctor to anyone who mentions anxiety or insomnia.",
    },
    {
      q: "Where do the answers go?",
      a: "They shape the routine for this visit. If the shopper signs in, the routine is saved to their account for next time. Answers about health are never used for ads.",
    },
    {
      q: "Does it offer a bundle discount?",
      a: "Only one you run. Daygrove has no bundle price, so the chat says what’s true: the two products together pass the free-shipping line.",
    },
    {
      q: "Can it promise results?",
      a: "No. It says what each product is for and when to take it, and suggests four weeks before deciding. It never says what someone will feel, or when.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes the questions and the routine rules with your team, checks every line against your approved claims, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
