import type { JourneyPage } from "../../lib/types";

/**
 * Wellness MOFU-05, morning and evening (the board's "Adaptogen Stacking & Circadian Cadence", its "Circadian Regimen &
 * Adaptogen Stacking Specialist", AGENT-STACK-01): on a Saturday morning, a hairstylist in Denver's Belcaro puts
 * Daygrove's Rise Gummies in the bag, then opens the Settle Gummies. A message over the chat button offers a day with
 * both, and the chat shows it from the two labels: two Rise with breakfast, two Settle after dinner. Asked whether the
 * two cancel each other out, it says no one has tested them together, and that Rise's cordyceps and lion's mane aren't
 * in Settle. Asked whether it's safe to take both, it names the known cautions for cordyceps, lion's mane and reishi,
 * and who should ask a doctor first. They take no medicine, and add the Settle Gummies: $68, which ships free. Shown on
 * Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: the trigger (a morning formula in the bag, then an evening one's page), the day, its question on
 * cancelling out, and the hand-off once the shopper adds the second. The "Dynamic Circadian Timeline Widget" on the
 * page becomes Crossword's proactive message over the chat button, with the day as a card in the chat, as the board's
 * "Visual Timeline Component in the chat drawer" has it; its "Midday Focus" goes, since the shopper has two products.
 * The board's welcome repeats MOFU-04's word for word, so this page has its own. "They don't cancel each other out at
 * all!" goes, with its ATP, oxygen, cortisol and GABA: no one has tested the pair, and the chat says so. Ashwagandha
 * goes, as Daygrove sells none. The board's morning spray becomes the Rise Gummies, Daygrove's morning formula, so "4
 * sprays" becomes two gummies, a serving; "sharp focus and clean stamina", "quiet racing thoughts" and "restorative REM
 * sleep" go: the page promises no feeling. The "Chill Gummies" are Daygrove's Settle Gummies, with the reishi and
 * L-theanine the board gives them. The "Day-to-Night Circadian Set" at 20% off goes: Daygrove has no bundle price, so
 * the two come to $68, which ships free. Mine alone: the question on safety, with the cautions from MSK's About Herbs
 * and the MSD Manual.
 */
export const wellnessMorningAndEveningStack: JourneyPage = {
  slug: "wellness-morning-and-evening-stack",
  seo: {
    title: "Help shoppers take a morning and an evening supplement",
    description:
      "When a shopper has a morning supplement in the bag and opens an evening one, Crossword shows a day with both and says what’s known about taking them together.",
  },
  h1: "Plan a day with two supplements, and say what’s known about taking both",
  answer:
    "When a shopper with a morning supplement in the bag opens an evening one, Crossword offers a day with both: what to take, and when, from the labels. Asked if the two cancel each other out or are safe together, it says no one has tested the pair, what’s known about each, and who should ask a doctor first.",
  moment: {
    trigger: "On a Saturday morning, a hairstylist in Denver’s Belcaro puts Daygrove’s Rise Gummies in the bag, then opens the Settle Gummies.",
    state: "On their feet all day, and slow to wind down at night. Wonders if a morning formula and an evening one would cancel each other out.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-settle-gummies",
    plans: {
      label: "Buy once or subscribe",
      pick: "One-time purchase",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15, short: "Every 30 days" },
        { name: "One-time purchase", line: "Pay once. No subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    inline: { title: "With your Rise Gummies" },
    // Once the shopper opens the evening formula with the morning one in the bag, a message rises over the orb.
    nudge: { text: "Hi!\nRise is in your bag. Want to see a day with both?", ctas: ["Ask me anything", "Show my day"], at: 2 },
    context: "A day with both · Rise and Settle Gummies",
    placeholder: "Ask about taking both",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the message over the orb, the day in the chat, then the answer on cancelling out.
    loop: { steps: [2, 3, 4], pace: 0.85 },
    // The still frame: the day with both in the chat.
    poster: 3,
    steps: [
      {
        caption: "On a Saturday morning, a hairstylist in Denver’s Belcaro puts Daygrove’s Rise Gummies in the bag.",
        tap: "Add to bag",
        page: { product: "daygrove-rise-gummies", items: 1 },
        time: "9:15 AM",
        hold: 2200,
      },
      {
        caption: "Then they open the Settle Gummies, thinking of their evenings.",
        page: { product: "daygrove-settle-gummies" },
        hold: 1800,
      },
      {
        caption: "Crossword sees the Rise Gummies in their bag. Its message rises over the chat button, offering a day with both.",
        hold: 3000,
      },
      {
        caption: "They tap Show my day. The chat opens with the day, from the two labels: two Rise with breakfast, two Settle after dinner.",
        tap: "Show my day",
        agent: "Here’s a day with both, from the two labels:",
        // The two labels' directions: Rise's two gummies with breakfast, Settle's two after dinner.
        card: {
          type: "routine",
          title: "A day with both",
          rows: [
            { time: "Morning", product: "daygrove-rise-gummies", line: "Two gummies, with breakfast", bag: true },
            { time: "Evening", product: "daygrove-settle-gummies", line: "Two gummies, after dinner" },
          ],
          button: "Add the Settle Gummies",
        },
        chips: ["Will they cancel out?", "Is it safe to take both?"],
        page: { panel: "open" },
        time: "9:16 AM",
        hold: 4600,
      },
      {
        caption: "They ask whether the two will cancel each other out. The chat says no one has tested them together, and what it does know.",
        tap: "Will they cancel out?",
        agent:
          "No one has tested these two together, so we can’t promise how they’ll feel. Rise’s cordyceps and lion’s mane aren’t in Settle, so you won’t double up on either. Just take each when its label says: Rise with breakfast, Settle after dinner.",
        chips: ["Is it safe to take both?", "Add the Settle Gummies to my bag"],
        hold: 4400,
      },
      {
        caption: "They ask whether it’s safe to take both. The chat names the known cautions for each, and who should ask a doctor first.",
        tap: "Is it safe to take both?",
        agent:
          "No one has tested the pair. On their own, Rise’s cordyceps and lion’s mane and Settle’s reishi may each slow clotting, cordyceps and reishi may lower blood sugar, and reishi may lower blood pressure. On a blood thinner, or medicine for blood sugar or blood pressure? Pregnant or nursing? Please ask your doctor before you start.",
        chips: ["Add the Settle Gummies to my bag", "Subscribe and save 15%"],
        time: "9:17 AM",
        hold: 4600,
      },
      {
        caption: "They take no medicine, so they add the Settle Gummies. The bag opens with both: $68, which ships free.",
        tap: "Add the Settle Gummies to my bag",
        page: { cart: "open", panel: "closed", items: 2, added: ["daygrove-rise-gummies"] },
        hold: 2800,
      },
    ],
  },
  value: {
    shopper: [
      "A day with both, from the labels: what to take, and when.",
      "A straight answer on whether they cancel each other out, even when no one has tested it.",
      "The cautions that matter to them, and who should ask a doctor first.",
    ],
    brand: [
      "A second product in the bag, from shoppers who know when to take each.",
      "No claim that two products work together without a study of the pair.",
      "Shoppers on a medicine sent to their doctor before they start.",
    ],
  },
  steps: [
    {
      title: "It sees what’s in the bag",
      body: "When a shopper with one of your products in the bag opens another, Crossword offers a day with both in a message over the chat button.",
    },
    {
      title: "It lays out the day",
      body: "The chat shows what to take, how much and when, in one card, from your labels.",
    },
    {
      title: "It says what’s known",
      body: "Asked if the two cancel each other out or are safe together, it says whether anyone has tested the pair, gives the known cautions for each ingredient, and says who should ask a doctor first.",
    },
    {
      title: "It adds the second one",
      body: "Crossword adds it to the bag. A question about subscribing goes to the subscription advisor, and one about a medicine to the safety guardrail.",
    },
  ],
  agents: {
    cluster: "proof",
    specialist: "Routine timing specialist",
    role: "Lays out a day with two of your products from their labels, says what’s known about taking them together, and adds the second to the bag.",
    partners: [
      {
        name: "Safety guardrail",
        role: "Takes any question about a medicine, pregnancy, nursing or a condition.",
      },
      {
        name: "Subscription advisor",
        role: "Takes over when the shopper asks about subscribing: the price, when it ships, and how to skip or cancel.",
      },
    ],
  },
  voices: {
    ask: "Can I take these two together?",
    replies: [
      {
        brand: "daygrove",
        text: "Happy to help! Rise’s cordyceps and lion’s mane aren’t in Settle, so you won’t double up. No one’s tested the two together, though, so on a blood thinner or diabetes medicine, check with your doctor first.",
      },
      {
        brand: "tendloop",
        text: "Yes, just not on the same spot at once: the Palm Mini first, then the Warm Wrap. Skip both over broken skin, swelling or a fresh injury.",
      },
      {
        brand: "alderday",
        text: "Yes: plenty of people stir Daily Greens into a Plant Protein shake. If you take a blood thinner, ask your doctor first, since leafy greens hold vitamin K.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The product page of a second product, on desktop and phone",
      when: ["Opens an evening product with a morning one in the bag", "Taps the message over the chat button, or asks whether two products can be taken together"],
    },
    welcome: "Hi! Your Rise Gummies are for mornings, and the Settle Gummies for evenings. What would you like to know?",
    starters: ["Show me a day with both", "Will they cancel out?"],
    proactive: [
      {
        when: "The shopper opens an evening product with a morning one in the bag",
        says: "Rise is in your bag. Want to see a day with both?",
      },
      {
        when: "The shopper asks if they’ll cancel each other out",
        says: "No one has tested these two together, so we can’t promise how they’ll feel. Rise’s cordyceps and lion’s mane aren’t in Settle, so you won’t double up on either. Just take each when its label says: Rise with breakfast, Settle after dinner.",
      },
      {
        when: "The shopper asks if it’s safe to take both",
        says: "No one has tested the pair. On their own, Rise’s cordyceps and lion’s mane and Settle’s reishi may each slow clotting, cordyceps and reishi may lower blood sugar, and reishi may lower blood pressure. On a blood thinner, or medicine for blood sugar or blood pressure? Pregnant or nursing? Please ask your doctor before you start.",
      },
    ],
    goal: "The shopper knows when to take each, and who should ask a doctor first.",
    handoff:
      "When the shopper adds the second product, Crossword puts it in the bag. A question about subscribing goes to the subscription advisor, and one about a medicine or pregnancy to the safety guardrail.",
    platforms: ["A message over the chat button, on the second product’s page", "Crossword’s chat on your site, with the day in one card"],
    data: [
      "Each product’s label: what’s in it, how much, and when to take it",
      "The known cautions for each ingredient, with their sources",
      "What’s in the shopper’s bag",
    ],
    controls: [
      "Which pairs it offers a day for",
      "The times it gives, from your labels",
      "What it says about taking two together",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-routine-builder", "wellness-safety-questions", "wellness-spray-or-gummies"],
  faq: [
    {
      q: "Will it say two products work better together?",
      a: "Only if you have a study of the two together. Without one, it says no one has tested the pair, and keeps to what’s known about each.",
    },
    {
      q: "Where do the times come from?",
      a: "From your labels: each product’s serving and when to take it. It never moves a dose to a time your label doesn’t give.",
    },
    {
      q: "What if the shopper takes a medicine?",
      a: "It names the known cautions for each ingredient, such as cordyceps or reishi with a blood thinner, and asks them to check with their doctor first. Anything more goes to the safety guardrail.",
    },
    {
      q: "Can it offer a bundle price?",
      a: "Only one you set. It quotes your prices and offers, such as free shipping over $50, and never makes up a discount.",
    },
    {
      q: "Will it push a second product on everyone?",
      a: "No. It offers a day with both only when a shopper has one product in the bag and opens the other. You choose the pairs.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your labels and the known cautions, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
