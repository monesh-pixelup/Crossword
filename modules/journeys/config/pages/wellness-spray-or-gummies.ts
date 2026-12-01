import type { JourneyPage } from "../../lib/types";

/**
 * Wellness MOFU-04, spray or gummies (the board's "Delivery Format Dilemma (Mouth Spray vs. Gummies)", its
 * "Bioavailability & Delivery Format Advisor", AGENT-FORMAT-01): on a Monday evening, a dental hygienist in Denver's
 * Cory-Merrill flips between Daygrove's Rise Gummies and Pause Spray. A message over the chat button offers to set the
 * two side by side, and the chat shows both in one card: the cordyceps in a serving, what else is in each, the sugar
 * and the taste. Asked whether the spray works faster, it says Daygrove hasn't measured that and knows of no study that
 * shows it. Asked which is easier on teeth, it names the spray, with what it gives up, and the hygienist buys one
 * bottle to try. Shown on Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: the trigger (moving between the two product pages), the side-by-side, its questions on speed,
 * taste and taking both forms, and the hand-off once the shopper picks. The "modal sliding over the PDP" becomes
 * Crossword's proactive message over the chat button, as Storybook's Bouncing Between PDPs trigger shows it, with the
 * comparison as a card in the chat. The answer on absorption ("sublingual mucosal delivery" into the blood "within 3 to
 * 5 minutes", gummies through "first-pass metabolism" over "45 to 60 minutes") goes: no study we know of measures
 * either for mushroom extracts, so the chat says that instead, and "Bioavailability" leaves the agent's name. "Both
 * deliver 100% organic fruiting body mushrooms" goes: the two hold different amounts, and each has something the other
 * doesn't (cordyceps 100 mg with rhodiola in the spray, 500 mg with lion's mane in the gummies), and a made-up brand
 * can't carry the USDA's organic seal. The "immediate pocket-sized energy lift" and "instant 4-spray top-ups" go: no
 * promise of a lift, and two sprays is a serving. "2 daily focus gummies" goes, since Daygrove sells none; taking both
 * forms becomes a chip whose answer says they share cordyceps, and how the Daily Ritual Kit spaces them. Mine alone:
 * the shopper's reason, their teeth.
 */
export const wellnessSprayOrGummies: JourneyPage = {
  slug: "wellness-spray-or-gummies",
  seo: {
    title: "Help shoppers choose between a supplement’s spray and gummies",
    description:
      "When a shopper flips between a spray and gummies, Crossword sets them side by side: what’s in each, the sugar and the taste. It makes no claim without a study.",
  },
  h1: "Help shoppers choose between a spray and gummies, side by side",
  answer:
    "When a shopper flips between the spray and the gummies, Crossword offers to set them side by side: what’s in a serving of each, the sugar and the taste. Asked which works faster, it says the brand hasn’t measured that and knows of no study that has. Then it adds the one they pick to the bag.",
  moment: {
    trigger: "On a Monday evening, a dental hygienist in Denver’s Cory-Merrill keeps flipping between Daygrove’s Pause Spray and Rise Gummies.",
    state: "Tells patients all day to go easy on sugar. Has heard that sprays work faster under the tongue, and wants to know if it’s true.",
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
        { name: "One-time purchase", line: "Pay once. No subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    inline: { title: "Spray or gummies?" },
    // Once the shopper has flipped between the two, Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nSpray or gummies? I can set the two side by side.", ctas: ["Ask me anything", "Compare them"], at: 2 },
    context: "Comparing · Pause Spray and Rise Gummies",
    placeholder: "Ask about the spray or the gummies",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the message over the orb, the two side by side, then the answer on speed.
    loop: { steps: [2, 3, 4], pace: 0.81 },
    // The still frame: the two side by side in the chat.
    poster: 3,
    steps: [
      {
        caption: "On a Monday evening, a dental hygienist in Denver’s Cory-Merrill reads about Daygrove’s Rise Gummies.",
        page: { items: 0 },
        time: "7:40 PM",
        hold: 2000,
      },
      {
        caption: "They open the Pause Spray, then flip back to the gummies and back again.",
        page: { product: "daygrove-pause-spray" },
        hold: 1800,
      },
      {
        caption: "Crossword sees the back and forth. Its message rises over the chat button, offering to set the two side by side.",
        hold: 3000,
      },
      {
        caption: "They tap Compare them. The chat opens with both in one card: the cordyceps in a serving, what else is in each, the sugar and the taste.",
        tap: "Compare them",
        agent: "Here they are, from the two labels.",
        // A serving of each, from the two labels (MOFU-03's spray, MOFU-02's gummies).
        card: {
          type: "compare",
          products: ["daygrove-pause-spray", "daygrove-rise-gummies"],
          rows: [
            { label: "Cordyceps", values: ["100 mg", "500 mg"] },
            { label: "Also in it", values: ["Rhodiola", "Lion’s mane"] },
            { label: "Sugar", values: ["None", "2 g, from honey"] },
            { label: "Taste", values: ["Vanilla", "Orange"] },
          ],
        },
        chips: ["Which is faster?", "Which is easier on teeth?"],
        page: { panel: "open" },
        time: "7:41 PM",
        hold: 5000,
      },
      {
        caption: "They tap Which is faster? Daygrove hasn’t measured that, and the chat says so.",
        tap: "Which is faster?",
        agent:
          "We haven’t measured that for either one. Some medicines do get into the blood faster from under the tongue, but we know of no study that shows it for mushroom extracts, so we don’t claim it.",
        chips: ["Which is easier on teeth?", "Can I take both?"],
        hold: 3800,
      },
      {
        caption: "They ask which is easier on teeth. The chat names the spray, with no sugar and nothing to chew, and says what it gives up: less cordyceps.",
        tap: "Which is easier on teeth?",
        agent:
          "The spray: it has no sugar and nothing to chew. Two gummies have 2 g of sugar, from honey. The spray holds less cordyceps, though: 100 mg a serving to the gummies’ 500. Pregnant, nursing or on medication? Check with your doctor first.",
        chips: ["Add the spray to my bag", "Subscribe and save 15%"],
        time: "7:42 PM",
        hold: 4400,
      },
      {
        caption: "They add one bottle to try. The bag opens with the Pause Spray: $29.",
        tap: "Add the spray to my bag",
        page: { cart: "open", panel: "closed", items: 1 },
        hold: 2800,
      },
    ],
  },
  value: {
    shopper: [
      "Both forms in one view, with what differs: what’s in a serving, the sugar and the taste.",
      "A straight answer on which works faster, even when the brand has no study on it.",
      "The one that suits them, and what it gives up.",
    ],
    brand: [
      "Fewer shoppers stuck between two forms and leaving with neither.",
      "Buyers who know what they chose and why, so fewer cancel after the first order.",
      "No claim about speed or effect that your studies can’t back.",
    ],
  },
  steps: [
    {
      title: "It notices the back and forth",
      body: "Crossword sees a shopper move between two forms of a product, such as a spray and gummies, and offers a comparison in a message over the chat button.",
    },
    {
      title: "It sets them side by side",
      body: "The chat opens with both in one card: what’s in a serving of each, the sugar and the taste, from your labels and notes.",
    },
    {
      title: "It says what’s known",
      body: "Asked which works faster, it answers from your studies, and when you have none, it says so. It never promises how either will feel.",
    },
    {
      title: "It adds the one they pick",
      body: "The shopper picks for their own reason, such as less sugar. Crossword adds it to the bag, and the subscription advisor takes any question about subscribing.",
    },
  ],
  agents: {
    cluster: "proof",
    specialist: "Format advisor",
    role: "Sets two forms of a product side by side from your labels, says what’s known about each, and adds the one the shopper picks to the bag.",
    partners: [
      {
        name: "Subscription advisor",
        role: "Takes over when the shopper asks about subscribing: the price, when it ships, and how to skip or cancel.",
      },
      {
        name: "Safety guardrail",
        role: "Takes any question about pregnancy, nursing, a medicine or a condition.",
      },
    ],
  },
  voices: {
    ask: "Which one should I start with?",
    replies: [
      {
        brand: "daygrove",
        text: "Depends on your day! The spray has no sugar and fits in a pocket. The gummies hold more cordyceps and taste of orange. We won’t say one works faster: we know of no study that shows it.",
      },
      {
        brand: "tendloop",
        text: "Start where it bothers you most: the Palm Mini for sore legs and shoulders, the Warm Wrap for a stiff back or neck. The Recovery Set adds a case and three heads, if you travel.",
      },
      {
        brand: "alderday",
        text: "Start with the gap in your day. Skip breakfast? Plant Protein. Short on vegetables? Daily Greens. Sweat a lot when you train? Hydration.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The product page of each form, on desktop and phone",
      when: ["Moves between the spray’s page and the gummies’ page", "Taps the message over the chat button, or asks which of the two to buy"],
    },
    welcome: "Hi! The spray and the gummies differ in more than their form. What would you like to know?",
    starters: ["Show them side by side", "Which is faster?", "Can I take both?"],
    proactive: [
      {
        when: "The shopper moves between the two product pages",
        says: "Spray or gummies? I can set the two side by side.",
      },
      {
        when: "The shopper asks which works faster",
        says: "We haven’t measured that for either one. Some medicines do get into the blood faster from under the tongue, but we know of no study that shows it for mushroom extracts, so we don’t claim it.",
      },
      {
        when: "The shopper asks to take both",
        says: "Both have cordyceps, so you’d take it twice. Our Daily Ritual Kit spaces them out: Rise with breakfast, Pause in the afternoon. On a medicine, pregnant or nursing? Ask your doctor first.",
      },
    ],
    goal: "The shopper picks the form that suits them, knowing what it gives up.",
    handoff:
      "When the shopper picks, Crossword adds it to the bag. A question about subscribing goes to the subscription advisor, and one about a medicine or pregnancy to the safety guardrail.",
    platforms: ["A message over the chat button, on both product pages", "Crossword’s chat on your site, with both forms in one card"],
    data: [
      "Each product’s label: the serving, what’s in it and how much, the sugar",
      "Your team’s notes on taste and how to take each",
      "The studies behind any claim, so it makes none without one",
    ],
    controls: [
      "Which products it compares, and when the offer appears",
      "The rows each comparison shows",
      "What it says when a shopper asks which works faster",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-coffee-alternative", "wellness-morning-and-evening-stack", "wellness-subscribe-without-the-trap"],
  faq: [
    {
      q: "Which products can Crossword compare?",
      a: "Any two you sell that shoppers weigh against each other, such as a spray and gummies, or a jar and a refill pouch. You choose the pairs, or let it offer a comparison whenever a shopper moves between two product pages in one visit.",
    },
    {
      q: "Where does the comparison come from?",
      a: "From your labels and product notes: the serving, what’s in it and how much, the sugar, the taste and the price. Crossword sets them side by side and adds nothing they don’t say.",
    },
    {
      q: "Will it say the spray works faster?",
      a: "Only if you have a study that shows it for your product. Some medicines do get into the blood faster from under the tongue, but we know of no study that shows it for mushroom extracts. Without one, it says you haven’t measured it and makes no claim.",
    },
    {
      q: "What if a shopper wants to take both?",
      a: "It says what the two share, such as cordyceps, and, if you sell them together, when your labels say to take each. It sends anyone on a medicine, pregnant or nursing to their doctor first.",
    },
    {
      q: "Does it push the pricier one?",
      a: "No. It points to the one that suits what the shopper said, such as less sugar, and says what that one gives up. You decide what it may recommend.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your labels and product notes, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
