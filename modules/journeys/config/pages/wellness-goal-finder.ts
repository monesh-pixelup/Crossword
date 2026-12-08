import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-01, a first visit to the home page (the board's "Cold Homepage Arrival & Holistic Wellness Triage", its
 * "Wellness Goal Explorer & Remedy Matcher", run by its Holistic Wellness Advisor, AGENT-WELLNESS-01): on a Tuesday
 * afternoon, a visitor in Denver's Bonnie Brae types daygrove.co after a friend mentioned it, with no campaign tag and
 * no past visits. The hero leads with goals and the lab that tests every batch, and a message over the chat button
 * offers to help them start. They tap Find my routine, and the chat asks three quick questions, as Storybook's quiz
 * does (Interaction › Quiz): what they'd like help with (Energy and focus), when they need the lift most (midday focus
 * dips) and how they'd rather take it (a spray under the tongue, $29). One tap answers each. It ends on the Pause
 * Spray, in stock, with the line to check with a doctor first. They open the Pause Spray, where the AI summary under
 * the price says how to take it, from their answers. Shown on Daygrove, a Denver brand; every brand, product and
 * person is made up.
 *
 * The board's trigger (a direct visit with no campaign tag and no past session), its hero headline ("Targeted Wellness
 * Powered by Real Science", made plainer), its "Find Your Routine" pill (the message's button, over the chat's launcher
 * on the left, where Storybook puts it), its welcome, its goals, its question on when, its spray-or-gummies question,
 * its statutory line and both hand-offs are kept. Of the goals, "Immune Defense & Gut Health" gives way to "Not sure
 * yet", since Daygrove sells nothing for it, "Deep Sleep & Evening Calm" becomes "Winding down" (no product here
 * promises sleep), and "Build a daily routine" is left to the routine builder's page. The question on when takes one
 * answer, where the board ticks several, since Storybook's quiz takes one at a time; and the quiz ends on one product,
 * as Storybook's does, where the board shows a carousel. Daygrove makes one spray, for the midday dip, and gummies for
 * mornings, so the spray-or-gummies question asks which to start with, each with its price. Its 12-second wait and its
 * hand-off to the safety agent are in the setup (the hand-off in How it works too), not the demo. SuperMush and its
 * products become Daygrove's; its service-first branch (routing to clinicians) doesn't apply to a brand with none, so
 * the safety guardrail suggests a doctor instead.
 */
export const wellnessGoalFinder: JourneyPage = {
  slug: "wellness-goal-finder",
  seo: {
    title: "Help first-time visitors find the right supplement",
    description:
      "When someone opens your home page for the first time, Crossword asks their goal, narrows it in two quick questions and shows the formula in stock that fits.",
  },
  h1: "Help first-time visitors find the right supplement for their goal",
  answer:
    "When a first-time visitor lands on your home page, a message over the chat button offers to help. Crossword asks what they want help with, when they need it and whether they’d rather have a spray or a gummy, one tap each, then shows the formula in stock that fits, with the safety line it needs.",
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
    nudge: { text: "Hi!\nNot sure where to start? Tell me your goal, and I’ll show you what fits.", ctas: ["Ask me anything", "Find my routine"] },
    // Storybook's quiz asks for an answer in the shopper's own words, too.
    placeholder: "Or tell us in your own words…",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the question on when, answered, the one on how, answered, then the product it ends on.
    loop: { steps: [3, 4], pace: 1 },
    steps: [
      {
        caption:
          "On a Tuesday afternoon, a visitor in Denver’s Bonnie Brae types daygrove.co after a friend mentioned it. It’s their first visit. The hero leads with goals and the lab that tests every batch, and a message over the chat button offers to help them start.",
        page: { screen: "home", items: 0 },
        time: "2:40 PM",
        hold: 2800,
      },
      {
        caption: "They tap Find my routine. The chat opens on the first of three quick questions, with its answers lettered under it.",
        tap: "Find my routine",
        agent: "Welcome to Daygrove! An outside lab tests every batch. Three quick questions, and I’ll find what fits you.",
        ask: "What would you like help with?",
        chips: ["Energy and focus", "Winding down", "Not sure yet"],
        page: { panel: "open" },
      },
      {
        caption: "They tap Energy and focus. The guide asks when they need the lift most.",
        tap: "Energy and focus",
        agent: "Got it. I’ll match a formula to when you need it.",
        ask: "When do you need the lift most?",
        chips: ["Slow mornings", "Midday focus dips", "Tired after workouts"],
      },
      {
        caption: "They tap Midday focus dips. The guide asks how they’d rather take it: a spray under the tongue, or a gummy with breakfast, each with its price.",
        tap: "Midday focus dips",
        agent: "Many people feel a dip after lunch.",
        ask: "How would you rather take it?",
        chips: ["A spray under the tongue · $29", "A gummy with breakfast · $34"],
      },
      {
        caption:
          "They pick the spray. The quiz ends on the Pause Spray, in stock, with how to take it and the line to check with a doctor first if they’re pregnant, nursing or on medication.",
        tap: "A spray under the tongue · $29",
        agent:
          "Here’s your pick: the **Pause Spray**, two sprays under the tongue around 1\u00a0PM. Pregnant, nursing or on medication? Check with your doctor first.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: { type: "pick", product: "daygrove-pause-spray", line: "30 ml", plan: "One-time purchase", button: "Add my pick" },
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
      body: "A tap opens the chat on the first of three quick questions, its answers lettered under it: energy and focus, winding down, or not sure yet. They can also answer in their own words.",
    },
    {
      title: "It narrows in two questions",
      body: "One tap answers each question. The next asks when they need help most, then whether they’d rather have a spray or a gummy, each with its price. Crossword then shows the product in stock that fits, with the safety line it needs.",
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
    welcome: "Welcome to Daygrove! An outside lab tests every batch. Three quick questions, and I’ll find what fits you. Q1. What would you like help with?",
    starters: ["Energy and focus", "Winding down", "Not sure yet"],
    proactive: [
      {
        when: "The visitor stays 12 seconds without a scroll or a click",
        says: "Not sure where to start? Tell me your goal, and I’ll show you what fits.",
      },
      {
        when: "The visitor taps Energy and focus",
        says: "Q2. When do you need the lift most? Slow mornings, midday focus dips or tired after workouts.",
      },
      {
        when: "The visitor taps their answer",
        says: "Q3. How would you rather take it? A spray under the tongue, $29, or a gummy with breakfast, $34.",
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
