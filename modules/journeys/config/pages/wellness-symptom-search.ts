import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-03, an honest answer to a symptom search (the board's "Condition / Problem-Aware Search Inbound", its
 * "Problem-Resolution & Scientific Mechanism Advisor", run by its Functional Science Educator, AGENT-SCIENCE-01): on a
 * Thursday afternoon, someone working from home in Denver's Virginia Village searches how to stop afternoon brain fog
 * and opens "Why your brain fogs up after lunch" in Daygrove's journal. Once they've read to the part on what helps, a
 * message rises over the chat button: it's 2:43, right in the slump, and it offers to show them why. The chat opens on
 * a chart of how alert most people feel through the day, with a dot at the reader's time, and offers to explain what
 * mushrooms and herbs can and can't do. They ask; a card shows what each ingredient was studied for and what the
 * studies found, and says they're small. They ask for a plan; the routine builder answers with one that sets the free
 * fixes beside Rise Gummies with breakfast and Pause Spray after lunch, with the doctor line, and they put both in the
 * bag. Shown on Daygrove, a Denver brand; every brand, product, story and person is made up.
 *
 * The board's trigger (a search about a symptom), its three chips, its purity point (the fruiting body, not mycelium
 * grown on grain), its morning and midday starter set and its hand-off for medication questions are kept, as is its
 * rule that the warning on claims stays constant (here the FDA's line, at the foot of the card with the studies). Its
 * story page "with a diagram that changes as Crossword answers" becomes Crossword's proactive message over the chat
 * button, as Storybook shows one for what a shopper does on a page, with the chart and the studies as cards in the
 * chat. Its welcome blamed the dip on "cortisol fluctuations and adenosine buildup"; cortisol peaks soon after waking
 * and falls through the day, so the story names the body clock and sleep pressure (adenosine) instead. Its "adrenal
 * fatigue" goes, since the Endocrine Society doesn't count it as a real condition, and so do its claims that adaptogens
 * "modulate your HPA axis" and "restore balance naturally" and its promise to "eliminate brain fog permanently": the
 * card shows what the studies found instead, small as they are. Its four sprays of Energy become two, a serving, and
 * its morning and midday set is Daygrove's Rise and Pause. Mine alone: Crossword can't see the words searched for, only
 * the piece and that the visit came from a search; anyone whose fog lasts all day is sent to a doctor, not to a
 * product; and the coffee chip is offered but not followed, since TOFU-04 is about caffeine.
 */
export const wellnessSymptomSearch: JourneyPage = {
  slug: "wellness-symptom-search",
  seo: {
    title: "Plain answers for shoppers who search a symptom",
    description:
      "When someone searches a symptom and lands on your journal, Crossword explains it with a chart, then what each ingredient can and can’t do, before it shows any product.",
  },
  h1: "Answer a symptom search with plain science before any product",
  answer:
    "When a visitor lands on one of your journal’s science pieces from a search, Crossword offers to explain the symptom once they reach the part on what helps. In the chat it shows a chart of it, then what each ingredient was studied for and what the studies found. A plan comes only when they ask: the free fixes beside your products, each product with its safety line.",
  moment: {
    trigger:
      "On a Thursday afternoon, someone working from home in Denver’s Virginia Village, reading the same email for the third time, searches how to stop afternoon brain fog and opens a piece in Daygrove’s journal.",
    state: "Foggy, a little worried, and tired of pages that sell before they explain.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    badges: [],
    inline: { title: "" },
    // Once they've read to the part on what helps, a message over the chat button, at the reader's time.
    nudge: { text: "Hi!\nIt’s 2:43, right in the slump. Want to see why?", ctas: ["Ask me anything", "Show me why"], at: 1 },
    article: {
      path: "journal/brain-fog-after-lunch",
      section: "Journal · The science",
      title: "Why your brain fogs up after lunch",
      dek: "It’s your body clock at work. Here’s what’s going on, and what helps, starting with what’s free.",
      byline: "Words by Leah Marsh",
      read: "4 min read",
      paragraphs: [
        "That heavy, foggy hour after lunch is one of the most common complaints there is, and it comes even on days you skip lunch. Two things meet in the early afternoon.",
        "The first is sleep pressure. A chemical called adenosine builds up in your brain from the moment you wake, and the more of it there is, the sleepier you feel. The second is your body clock, whose wake-up signal dips for an hour or two after midday, then climbs again into the evening.",
        "What helps most costs nothing: daylight and a ten-minute walk, a glass of water, a lighter lunch, and a nap of 10 to 20 minutes if you can take one. Keep coffee to the morning, so it doesn’t cut into tonight’s sleep, since a short night leaves more sleep pressure for tomorrow.",
        "If the fog lasts all day, comes back after good nights or arrived with other changes, talk to a doctor. Poor sleep, low iron, an underactive thyroid and some medicines can all cause it.",
        "Where do mushrooms and herbs come in? Some people add lion’s mane or rhodiola to the basics. The studies on both are small, so we tell you what they found and how big they were, and let you judge.",
      ],
      // Once the message rises, the story has scrolled to the part on what helps: on desktop it sits clear above the
      // message, and on the phone the next one runs under it.
      scroll: { desktop: 596, phone: 600 },
      science: { figure: "When most people feel the slump, whether or not they’ve had lunch.", slump: [13, 16] },
    },
    context: "Journal · Why your brain fogs up after lunch",
    placeholder: "Ask about the slump or our products",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the message over the chat button, the chart in the chat, what the studies found.
    loop: { steps: [1, 2, 3], pace: 0.83 },
    // The still frame: the chart in the chat, with the reader's dot.
    poster: 2,
    steps: [
      {
        caption:
          "On a Thursday afternoon, someone working from home in Denver’s Virginia Village searches how to stop afternoon brain fog and opens a piece in Daygrove’s journal.",
        page: { screen: "article", items: 0 },
        time: "2:41 PM",
        hold: 2400,
      },
      {
        caption:
          "They read on to the part on what helps. It’s 2:43, right in the slump, and Crossword’s message rises over the chat button, offering to show them why.",
        time: "2:43 PM",
        hold: 3000,
      },
      {
        caption:
          "They tap Show me why. The chat opens on a chart of how alert most people feel through the day, with a dot at the time they’re reading, and offers to explain what mushrooms and herbs can and can’t do.",
        tap: "Show me why",
        agent:
          "Two things meet after midday: sleep pressure builds and your body clock dips, lunch or no lunch. Before you look at anything to buy, I can explain what mushrooms and herbs can and can’t do for it.",
        card: { type: "chart", title: "How alert most people feel through the day", slump: [13, 16], label: "The slump", now: 14.72, here: "Now" },
        chips: ["What can they do?", "Is coffee making it worse?", "Plan my afternoon"],
        page: { panel: "open" },
        time: "2:43 PM",
        hold: 3800,
      },
      {
        caption: "They tap What can they do? A card shows what each ingredient was studied for and what the studies found, and the chat says plainly that they’re small.",
        tap: "What can they do?",
        agent: "None is a stimulant, and the studies are small: worth a few weeks’ try, not a promise.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "studies",
          title: "What the studies found",
          rows: [
            { name: "Rhodiola", studied: "tiredness under stress", found: "Less tiredness in some small trials" },
            { name: "Lion’s mane", studied: "memory", found: "Better scores on thinking tests in small trials of older adults" },
            { name: "Cordyceps", studied: "energy for exercise", found: "Mixed results so far" },
          ],
          note: "Our mushrooms are the fruiting body, not mycelium grown on grain, and an outside lab tests every batch.",
          warning:
            "These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.",
        },
        chips: ["Plan my afternoon", "Is it safe with my meds?"],
        time: "2:44 PM",
        hold: 4400,
      },
      {
        caption: "They tap Plan my afternoon. The routine builder answers with a plan that sets the free fixes beside Rise and Pause, with the line about checking with a doctor.",
        tap: "Plan my afternoon",
        agent: "Here’s a plan: the free fixes, plus Rise and Pause. Give it four weeks before you decide. Pregnant, nursing or on medication? Check with your doctor first.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "routine",
          title: "Your plan for the slump",
          rows: [
            { time: "8 AM", product: "daygrove-rise-gummies", line: "Two gummies, with breakfast" },
            { time: "Noon", habit: "Last coffee", icon: "coffee", line: "So it’s mostly gone by bedtime" },
            { time: "12:30 PM", habit: "Lunch, then a walk", icon: "sun", line: "A lighter plate, then ten minutes outside" },
            { time: "1 PM", product: "daygrove-pause-spray", line: "Two sprays under the tongue" },
          ],
          button: "Add Rise and Pause",
        },
        time: "2:45 PM",
        hold: 3600,
      },
      {
        caption: "They tap Add Rise and Pause. The bag opens over the story with the Rise Gummies and the Pause Spray: $63, which ships free.",
        tap: "Add Rise and Pause",
        page: { cart: "open", panel: "closed", items: 2, added: ["daygrove-pause-spray"] },
        time: "2:46 PM",
        hold: 2800,
      },
    ],
  },
  value: {
    shopper: [
      "A plain answer to what they searched, with a chart of why it happens.",
      "What each ingredient has and hasn’t been shown to do, before any product.",
      "A plan with the free fixes in it, and the doctor line with every product.",
    ],
    brand: [
      "Search visitors who stay and read, instead of going back to the results.",
      "Trust that lasts, because you say what the studies show and no more.",
      "Which journal pieces lead to a first order, piece by piece.",
    ],
  },
  steps: [
    {
      title: "It knows where they came from",
      body: "When a visitor reaches one of your science pieces from a search engine, Crossword knows the piece and that they searched. Search engines don’t pass on the words, so it answers from the piece.",
    },
    {
      title: "It explains first",
      body: "Once the visitor has read to the part on what helps, a message rises over the chat button. A tap opens the chat on a chart of the symptom, with an offer to explain what each ingredient can and can’t do.",
    },
    {
      title: "It shows the evidence",
      body: "Asked what the ingredients do, it shows a card with what each was studied for and what was found, from summaries your team approves, and says how small the studies were. It never promises a result.",
    },
    {
      title: "It hands over",
      body: "Asked for a plan, the routine builder takes over in the chat: the free fixes beside your products, each product with its safety line. A question about medication goes to the safety guardrail.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Ingredient educator",
    role: "Explains a symptom, and what each ingredient was studied for and what was found, in plain words, before it shows any product.",
    partners: [
      {
        name: "Routine builder",
        role: "Takes over when the visitor asks for a plan, and builds one around their day, free fixes included.",
      },
      {
        name: "Safety guardrail",
        role: "Takes any question about medication or pregnancy, and any symptom that needs a doctor, before a product comes up.",
      },
    ],
  },
  voices: {
    ask: "Should I see a doctor about this?",
    replies: [
      {
        brand: "daygrove",
        text: "If the fog lasts all day, comes back after good nights or came with other changes, yes: low iron, thyroid and sleep problems can all cause it. The after-lunch slump on its own is normal.",
      },
      {
        brand: "tendloop",
        text: "Yes, if the pain is sharp, came after a fall or an injury, wakes you at night or hasn’t eased in two weeks. A massager can soothe everyday stiffness, but it can’t tell you what’s behind it.",
      },
      {
        brand: "alderday",
        text: "Yes, if you’ve felt run down for weeks, even with decent meals and sleep. A doctor can test for what food can’t fix. For the everyday gaps, like a skipped lunch, we can help.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your journal’s science pieces, on desktop and phone",
      when: ["A visitor arrives from a search engine on a piece about a symptom", "They have read to the part on what helps"],
    },
    welcome: "Hi! It’s 2:43, right in the slump most people feel. Before you look at anything to buy, I can explain it, and what mushrooms and herbs can and can’t do for it.",
    starters: ["What can they do?", "Is coffee making it worse?", "Plan my afternoon"],
    proactive: [
      {
        when: "The visitor reads to the part on what helps, in the afternoon slump",
        says: "It’s 2:43, right in the slump. Want to see why?",
      },
      {
        when: "The visitor taps Is coffee making it worse?",
        says: "Coffee hides the slump more than it clears it: it blocks the tired signal for a few hours. About half of a 2 PM cup is still in you at 7, which can cost you sleep, and a short night makes tomorrow’s slump worse. Before noon is kinder.",
      },
      {
        when: "The visitor taps Is it safe with my meds?",
        says: "Good thing to ask first. Some of these herbs and mushrooms can interact with medicines, so please check with your doctor or pharmacist before you start. I can save this plan for after.",
      },
      {
        when: "The visitor says the fog lasts all day, or came with other changes",
        says: "That’s worth a word with your doctor before any supplement. Poor sleep, low iron, an underactive thyroid and some medicines can all cause fog like that.",
      },
    ],
    goal: "The visitor understands the slump, learns what each ingredient can and can’t do, and tries a plan that includes the free fixes.",
    handoff:
      "Once the visitor asks for a plan, the routine builder takes over in the chat with the piece they read and what they asked. A question about medication or pregnancy, or a symptom that needs a doctor, goes to the safety guardrail.",
    platforms: ["Your journal, on desktop and phone", "A message over the chat button, in your brand’s colors", "The chat, with the chart, the studies and the plan"],
    data: [
      "Your journal pieces, and the symptom each one covers",
      "A summary of the studies on each ingredient, approved by your team",
      "Each product’s label: what’s in it and the directions",
      "Your approved claims, and the warnings each product needs",
    ],
    controls: [
      "Which pieces get a message, and the part of each it waits for",
      "The chart for each piece, and its words",
      "How it sums up the studies on each ingredient",
      "The claims it may make, word for word",
      "When it sends a visitor to a doctor instead of a product",
    ],
  },
  related: ["wellness-coffee-alternative", "wellness-ingredient-proof", "wellness-routine-builder"],
  faq: [
    {
      q: "Does it see what the visitor searched for?",
      a: "No. Search engines don’t pass the words along, unless the visit came from one of your search ads, whose link can carry its keyword. Crossword knows the visitor came from a search and which of your pieces they opened, and answers from that piece.",
    },
    {
      q: "Where does the chart come from?",
      a: "Your team picks the chart for each piece and approves its words. Crossword only adds the visitor’s time of day, from their device’s clock: in its message, and as a dot on the chart.",
    },
    {
      q: "How does it sum up the studies?",
      a: "From the summaries your team writes and approves for each ingredient: what it was studied for, in whom, for how long, and what was found. It says when studies are small, and never calls an ingredient proven when it isn’t.",
    },
    {
      q: "Will it ever send someone to a doctor?",
      a: "Yes. If a visitor says the fog lasts all day, comes back after good sleep or came with other changes, it suggests seeing a doctor and doesn’t suggest a product.",
    },
    {
      q: "What about the FDA’s warning?",
      a: "The card with the studies carries it at its foot: these statements have not been evaluated by the Food and Drug Administration, and the products are not intended to diagnose, treat, cure or prevent any disease. Every product in a plan comes with its safety line too.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your journal and your catalog, writes the study summaries and the card with your team, checks each claim against your approved list, tests the journey, then turns it on for a share of your search visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
