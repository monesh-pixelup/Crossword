import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-01, a first visit to the home page (the board's "Cold Homepage Arrival & Holistic Wellness Triage", its
 * "Wellness Goal Explorer & Remedy Matcher", run by its Holistic Wellness Advisor, AGENT-WELLNESS-01): on a Tuesday
 * afternoon, a visitor in Denver's Bonnie Brae types daygrove.co after a friend mentioned it, with no campaign tag and
 * no past visits. The hero leads with goals and the lab that tests every batch, and a message over the chat button
 * offers to help them start. They tap Find my routine, then Energy and focus; the guide asks when they need a lift, on
 * a card where they tick slow mornings and midday focus dips, then asks whether they'd rather start with a spray or a
 * gummy. They pick spray, and it shows the Pause Spray, in stock, and the Daily Ritual Kit to try mornings too, with
 * the line to check with a doctor first. They open the Pause Spray, where the AI summary under the price says how to
 * take it, from their answers. Shown on Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * The board's trigger (a direct visit with no campaign tag and no past session), its hero headline ("Targeted Wellness
 * Powered by Real Science", made plainer), its "Find Your Routine" pill (the message's button, over the chat's launcher
 * on the left, where Storybook puts it), its welcome, its goals, its multi-select question, its spray-or-gummies
 * question, its carousel of formulas in stock in the chat, its statutory line and both hand-offs are kept. Of the
 * goals, "Immune Defense & Gut Health" gives way to "Not sure yet", since Daygrove sells nothing for it, and "Deep
 * Sleep & Evening Calm" becomes "Winding down": no product here promises sleep. Daygrove makes one spray, for the
 * midday dip, and gummies for mornings, so the spray-or-gummies question asks which to start with. Its 12-second wait
 * and its hand-off to the safety agent are in the setup (the hand-off in How it works too), not the demo, which shows
 * only the chip. SuperMush and its products become Daygrove's; its service-first branch (routing to clinicians) doesn't
 * apply to a brand with none, so the safety guardrail suggests a doctor instead.
 */
export const wellnessGoalFinder: JourneyPage = {
  slug: "wellness-goal-finder",
  seo: {
    title: "Help first-time visitors find the right supplement",
    description:
      "When someone opens your home page for the first time, Crossword asks their goal, narrows it in two quick questions and shows the formulas in stock that fit.",
  },
  h1: "Help first-time visitors find the right supplement for their goal",
  answer:
    "When a first-time visitor lands on your home page, a message over the chat button asks what they want help with. Crossword then asks when they need it and whether they’d rather have a spray or a gummy, and shows the formulas in stock that fit, each with the safety line it needs.",
  moment: {
    trigger: "On a Tuesday afternoon, a visitor in Denver’s Bonnie Brae types daygrove.co after a friend mentioned it. It’s their first visit.",
    state: "Curious, but lost among mushroom names they’ve never heard of.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-pause-spray",
    plans: {
      label: "Buy once or subscribe",
      pick: "Subscribe and save 15%",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15 },
        { name: "One-time purchase", line: "One bottle, no subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    // On the product page at the end, Storybook's AI summary under the price, from their answers.
    inline: { title: "How to take it", kind: "summary" },
    home: {
      hero: [
        {
          kicker: "Tested by an outside lab",
          title: "Real science for your goal",
          line: "Gummies and a spray for each part of your day.",
          product: "daygrove-daily-ritual-kit",
          cta: "Find my routine",
        },
        { kicker: "Best seller", title: "Settle Gummies", line: "Reishi and L-theanine, $34", product: "daygrove-settle-gummies" },
        { kicker: "Subscribe and save", title: "15% off every refill", line: "Skip or cancel any time", product: "daygrove-rise-gummies" },
      ],
      row: {
        title: "Best sellers",
        products: ["daygrove-settle-gummies", "daygrove-pause-spray", "daygrove-rise-gummies", "daygrove-daily-ritual-kit"],
      },
    },
    nudge: { text: "Hi!\nNot sure where to start? Tell me your goal, and I’ll show you what fits.", ctas: ["Find my routine", "Shop best sellers"] },
    placeholder: "Try ‘afternoon slump, no caffeine’",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the question card, both ticks, spray or gummies, then the picks in stock.
    loop: { steps: [2, 3, 4, 5, 6], pace: 0.75 },
    steps: [
      {
        caption:
          "On a Tuesday afternoon, a visitor in Denver’s Bonnie Brae types daygrove.co after a friend mentioned it. It’s their first visit. The hero leads with goals and the lab that tests every batch, and a message over the chat button offers to help them start.",
        page: { screen: "home", items: 0 },
        time: "2:40 PM",
        hold: 2800,
      },
      {
        caption: "They tap Find my routine. The chat opens with a welcome and four goals to choose from.",
        tap: "Find my routine",
        agent: "Welcome to Daygrove! Our gummies and sprays use mushroom extracts, and an outside lab tests every batch. What would you like help with?",
        chips: ["Energy and focus", "Winding down", "Not sure yet", "Build a daily routine"],
        page: { panel: "open" },
      },
      {
        caption: "They tap Energy and focus. The guide asks when they need a lift, on a card where they can tick more than one answer.",
        tap: "Energy and focus",
        agent: "When do you need the lift most? I’ll match a formula to it.",
        card: { type: "quiz", title: "Tick all that apply", options: ["Slow mornings", "Midday focus dips", "Tired after workouts"], button: "Next" },
      },
      {
        caption: "They tick Slow mornings.",
        tap: "Slow mornings",
        page: { ticked: ["Slow mornings"] },
        hold: 600,
      },
      {
        caption: "They tick Midday focus dips too.",
        tap: "Midday focus dips",
        page: { ticked: ["Slow mornings", "Midday focus dips"] },
        hold: 800,
      },
      {
        caption: "They tap Next. The guide asks how they’d rather start: a spray under the tongue, or a gummy with breakfast.",
        tap: "Next",
        shopper: "Slow mornings and midday focus dips",
        agent: "Got it. Would you rather start with a quick spray under the tongue, easy to keep in a pocket, or a gummy you chew with breakfast?",
        card: {
          type: "styles",
          options: [
            { name: "Spray", product: "daygrove-pause-spray", line: "Two sprays under the tongue" },
            { name: "Gummies", product: "daygrove-rise-gummies", line: "Two gummies with breakfast" },
          ],
        },
      },
      {
        caption:
          "They pick Spray. The guide shows the spray in stock that fits, and a kit with a gummy for mornings too, and says to check with a doctor first if they’re pregnant, nursing or on medication.",
        tap: "Spray",
        shopper: "Spray",
        agent:
          "The **Pause Spray** for midday dips, or the **Daily Ritual Kit**, with Rise for mornings too. Pregnant, nursing or on medication? Check with your doctor first.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: { type: "picks", title: "Energy and focus · In stock", products: ["daygrove-pause-spray", "daygrove-daily-ritual-kit"] },
        chips: ["See the lab reports", "I take medication"],
      },
      {
        caption: "They tap the Pause Spray. Its page opens, and the AI summary under the price says how to take it, from their answers.",
        tap: "Pause Spray",
        agent:
          "For your midday dips: two sprays under the tongue around 1\u00a0PM. It’s cordyceps and rhodiola, with no caffeine, and an outside lab tests every batch: the report is further down this page.",
        page: { screen: "site", panel: "closed", fit: "ask" },
        hold: 3400,
      },
    ],
  },
  value: {
    shopper: [
      "A place to start, even if they’ve never heard of lion’s mane.",
      "Three quick questions: their goal, when they need help, and spray or gummies.",
      "Only formulas in stock, each with the safety line it needs.",
    ],
    brand: [
      "First-time visitors who reach the right product, instead of leaving.",
      "Your health rules in every reply: the doctor line, and no claim you haven’t approved.",
      "Their answers, saved, so you can see which goals bring new visitors, and which formats they choose.",
    ],
  },
  steps: [
    {
      title: "It opens with goals",
      body: "When a first-time visitor lands on your home page, and not from one of your ads, Crossword sets your hero for them: goals, and the lab tests behind your products. A message over the chat button offers to help them start.",
    },
    {
      title: "It asks what they want help with",
      body: "A tap opens the chat with four choices: energy and focus, winding down, not sure yet, or a full daily routine.",
    },
    {
      title: "It narrows in two questions",
      body: "A tick-box question asks when they need help most, and a second asks spray or gummies. Crossword then shows the formulas in stock that fit, with the safety line each one needs.",
    },
    {
      title: "It hands over",
      body: "When the visitor opens a product, the AI summary under its price says how to take it, from their answers, and the ingredient and lab specialist takes their questions. A question about medication or a health condition goes to the safety guardrail.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Wellness goal guide",
    role: "Welcomes a first-time visitor, turns their goal into the right place to start and finds the formulas in stock that fit, in three quick questions and without medical words.",
    partners: [
      {
        name: "Ingredient and lab specialist",
        role: "Takes over when the visitor opens a product: says how to take it, what’s in it and what the lab found.",
      },
      {
        name: "Safety guardrail",
        role: "Takes over when the visitor asks about medication, pregnancy or a health condition: adds the warning the product needs and suggests they ask a doctor.",
      },
    ],
  },
  voices: {
    ask: "I’m new here. Where should I start?",
    replies: [
      {
        brand: "daygrove",
        text: "Start with your goal, like more energy or winding down. Two quick questions, and I’ll show you what fits, all tested by an outside lab.",
      },
      {
        brand: "tendloop",
        text: "Tell me where you feel it most, like a stiff neck after long desk days or sore legs after a run, and I’ll show you the device that fits.",
      },
      {
        brand: "alderday",
        text: "Start with your mornings. If you skip breakfast, a Plant Protein shake takes a minute. If you’d like to try a bit of everything, the Travel Trio holds a sachet of each.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your home page, for first-time visitors",
      when: ["Lands on the home page for the first time, and not from one of your ads", "Taps the message over the chat button, or the hero’s button"],
    },
    welcome: "Welcome to Daygrove! Our gummies and sprays use mushroom extracts, and an outside lab tests every batch. What would you like help with?",
    starters: ["Energy and focus", "Winding down", "Not sure yet", "Build a daily routine"],
    proactive: [
      {
        when: "The visitor stays 12 seconds without a scroll or a click",
        says: "Not sure where to start? Tell me your goal, and I’ll show you what fits.",
      },
      {
        when: "The visitor taps Energy and focus",
        says: "When do you need the lift most? Tick all that apply: slow mornings, midday focus dips or tired after workouts.",
      },
      {
        when: "The visitor sends their answer",
        says: "Would you rather start with a quick spray under the tongue, easy to keep in a pocket, or a gummy you chew with breakfast?",
      },
    ],
    goal: "The visitor reaches the right product for their goal in three quick questions, without medical words.",
    handoff:
      "When the visitor opens a product, the ingredient and lab specialist takes over on its page, with their answers. A question about medication, pregnancy or a health condition goes to the safety guardrail, which adds the warning the product needs and suggests they ask a doctor.",
    platforms: ["Your home page’s hero", "A message over the chat button, on desktop and phone", "Your site’s chat", "An AI summary under each product’s price"],
    data: ["Your catalog, with the goal and format of each product", "Live stock", "Your approved claims, and the warnings each product needs"],
    controls: [
      "The goals, the questions under each, and the products each answer leads to",
      "The claims it may make, and the warnings it adds",
      "The message’s words, and how long it waits before it shows",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-routine-builder", "wellness-spray-or-gummies", "wellness-safety-questions"],
  faq: [
    {
      q: "How does Crossword know it’s a first visit?",
      a: "The visit has no campaign tag in its address, and the browser has no record of an earlier visit. A visitor who comes from one of your ads gets the journey made for that ad instead.",
    },
    {
      q: "Does the guide diagnose, or suggest a dose?",
      a: "No. It asks about goals, like energy or sleep, never the signs of an illness, and it gives only the directions on your label. A question about medication or a health condition goes to the safety guardrail, which suggests they ask a doctor.",
    },
    {
      q: "Who writes the questions?",
      a: "You do, or Crossword’s team with you. You set the goals, the question under each and the products each answer leads to. The guide makes claims only from your approved list.",
    },
    {
      q: "Which safety lines does it add?",
      a: "The ones you set for each product, like ‘Pregnant, nursing or on medication? Check with your doctor first.’ It adds them every time it suggests that product.",
    },
    {
      q: "What if the best match is out of stock?",
      a: "The guide shows only formulas in stock. If the best one has run out, it offers the closest one that hasn’t, and can message the visitor, by text or WhatsApp, when it’s back.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes the goals, the questions and the welcome with you, checks each claim against your approved list, tests the journey, then turns it on for a share of your first-time visitors. Your part is about 30 minutes a week.",
    },
  ],
};
