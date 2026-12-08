import type { JourneyPage } from "../../lib/types";

/**
 * Apparel MOFU-05, the comparison drawer (the board's "Sneaker Comparison Consultant", AGENT-COMPARE-01): a shopper
 * flips between two product pages, and a message over the chat button offers to set the pairs side by side, as
 * Storybook's Bouncing Between PDPs trigger answers. Shown on Stillblock with two of its court sneakers; every brand,
 * shoe and stock count is made up. The board's drawer is a card in the chat.
 */
export const apparelCompareTwoSneakers: JourneyPage = {
  slug: "apparel-compare-two-sneakers",
  seo: {
    title: "Help shoppers compare two sneakers side by side",
    description:
      "When a shopper flips between two product pages, Crossword sets out fit, cushioning, leather and stock in their size side by side and opens the pair they pick.",
  },
  h1: "Help shoppers decide between two sneakers, side by side",
  answer:
    "When a shopper flips between two product pages, Crossword offers a side-by-side view. It sets out how each pair fits, what cushions it, what the upper is made of and how many are left in their size, answers follow-up questions, then opens the page of the pair they choose with their size selected.",
  moment: {
    trigger: "The shopper picks US 10 on the Court Low ’07, opens the Aero 1 Low, and keeps going back and forth.",
    state: "Likes both pairs, can’t tell which will feel better day to day, and doesn’t want to buy twice.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "courtside-low-07",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["13"],
    },
    badges: ["Bestseller"],
    inline: { title: "" },
    // Once the shopper has flipped between the two, Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nAero 1 or Court Low ’07? I can set them side by side.", ctas: ["Ask me anything", "Compare them"], at: 2 },
    context: "Comparing · Aero 1 Low and Court Low ’07",
    placeholder: "Ask about fit, delivery or drops",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the second page, the message over the orb, the side-by-side, the chosen pair.
    loop: { steps: [1, 2, 3, 6], pace: 0.8 },
    // Its still frame: the two pairs side by side.
    poster: 3,
    steps: [
      {
        caption: "A shopper picks US 10 on the Courtside Co. Court Low ’07.",
        page: { size: "10" },
        hold: 1800,
      },
      {
        caption: "They open the Rimside Aero 1 Low, then flip back and forth between the two.",
        page: { product: "rimside-aero-1-low", size: "", hover: "10" },
        hold: 1800,
      },
      {
        caption: "Crossword sees the back and forth. Its message rises over the chat button, offering to set the two side by side.",
        page: { hover: "" },
        hold: 3000,
      },
      {
        caption: "They tap Compare them. The chat opens with both pairs side by side: how each fits, what cushions it, the upper and the look.",
        tap: "Compare them",
        agent: "They fit quite differently. Here’s how they feel on foot.",
        card: {
          type: "compare",
          products: ["rimside-aero-1-low", "courtside-low-07"],
          rows: [
            { label: "Fit", values: ["True to size, snug collar", "Roomy, wider forefoot"] },
            { label: "Cushioning", values: ["Air pod in the heel", "Firm foam, flat ride"] },
            { label: "Upper", values: ["Smooth leather", "Tumbled leather"] },
            { label: "Look", values: ["Slim and low", "Chunky, skate style"] },
          ],
        },
        chips: ["I have wide feet", "Which is easier to style?"],
        page: { panel: "open" },
        hold: 4500,
      },
      {
        caption: "They mention wide feet, and Crossword says which pair suits them.",
        tap: "I have wide feet",
        agent: "Then the **Court Low ’07** will feel better from day one. The Aero 1 is snug across the ball of the foot until it breaks in.",
        card: {
          type: "fit",
          title: "Fit check · wide feet",
          rows: [
            ["Aero 1 Low", "Snug across the forefoot"],
            ["Court Low ’07", "Wide and roomy"],
          ],
          verdict: "Court Low ’07 suits you",
        },
      },
      {
        caption: "Before they choose, it checks stock in their size.",
        agent: "In your size, US 10, there are **3 pairs** of the Aero 1 Low left and **1 pair** of the Court Low ’07.",
        chips: ["Take the Court Low ’07", "Take the Aero 1 Low"],
      },
      {
        caption: "They pick the Court Low ’07. Crossword opens its page with US 10 selected.",
        tap: "Take the Court Low ’07",
        agent: "Done. Here’s the **Court Low ’07** with **US 10** selected, the last pair in your size.",
        page: { product: "courtside-low-07", size: "10", panel: "open" },
      },
      {
        caption: "The chat steps aside. The size is set, and the checkout agent gets the comparison.",
        page: { panel: "closed", bag: "ready" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Both pairs in one view, with the differences that matter: fit, cushioning and the upper.",
      "A pick that suits their feet, with the reason given.",
      "Stock in their size before they choose, so the pair they pick is there.",
    ],
    brand: [
      "Fewer shoppers stuck between two pairs and leaving with neither.",
      "Shoppers buy the pair that suits them, so fewer come back for fit.",
      "The checkout agent knows what was compared and why the shopper chose.",
    ],
  },
  steps: [
    {
      title: "It notices the back and forth",
      body: "Crossword sees the shopper move between two product pages in one visit, and offers a comparison in a message over the chat button.",
    },
    {
      title: "It sets them side by side",
      body: "The chat opens with both pairs in one card: fit, cushioning, the upper and the look, from the brand’s own product notes.",
    },
    {
      title: "It answers for their feet",
      body: "When the shopper says what matters, such as wide feet, the comparison specialist says which pair suits them and checks stock in their size.",
    },
    {
      title: "It opens the chosen pair",
      body: "One tap opens the page of the pair they pick, with their size selected. The checkout agent picks up from there.",
    },
  ],
  agents: {
    cluster: "fit",
    specialist: "Comparison specialist",
    role: "Sets two pairs side by side and says which suits the shopper, from the brand’s own product notes.",
    partners: [
      {
        name: "Fit specialist",
        role: "Answers the finer fit questions, such as how a pair runs for wide feet.",
      },
      {
        name: "Checkout agent",
        role: "Takes over on the chosen pair’s page, with the size and the comparison.",
      },
    ],
  },
  voices: {
    ask: "Aero 1 Low or Court Low ’07? I have wide feet.",
    replies: [
      {
        brand: "stillblock",
        text: "Go Court Low ’07. Wider up front, roomy from day one. The Aero 1 hugs your foot till it breaks in. Heads up: one pair left in US 10.",
      },
      {
        brand: "sera-vale",
        text: "For a wider foot, I would choose the Court Low ’07. Its forefoot is cut generously, so it is comfortable from the first wear, while the Aero 1 Low fits closely and needs a few wears to soften.",
      },
      {
        brand: "mileward",
        text: "Wide feet: Court Low ’07. More room at the forefoot and firm foam that stays stable all day. The Aero 1’s heel pod is softer, but its narrow toe box will pinch after a few hours.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Sneaker product pages",
      when: ["Moves between two product pages", "Returns to a pair they viewed", "Taps the message over the chat button, or asks which of two to buy"],
    },
    welcome: "Hi! The Aero 1 Low and the Court Low ’07 fit quite differently. What would you like to know?",
    starters: ["Compare comfort", "Compare leather", "Which is easier to style?"],
    proactive: [
      {
        when: "The shopper moves between the two product pages",
        says: "Aero 1 or Court Low ’07? I can set them side by side.",
      },
      {
        when: "The shopper mentions fit or wide feet",
        says: "The Aero 1 runs true to size with a snug collar. The Court Low ’07 is wider across the ball of the foot, so wide feet like it from day one.",
      },
      {
        when: "Stock is low in their size",
        says: "In US 10 there are 3 pairs of the Aero 1 Low left and 1 of the Court Low ’07. Which suits your day better?",
      },
    ],
    goal: "The shopper settles on one pair and goes on to buy it.",
    handoff: "When the shopper picks a pair, Crossword opens its page with their size selected, and the checkout agent takes over.",
    platforms: ["A message over the chat button, on both product pages", "Crossword’s chat on your site, with both pairs in one card"],
    data: [
      "Your catalog, with live stock by size",
      "Product notes for each model: fit, cushioning, the upper and the shape",
      "Which models shoppers often weigh against each other",
    ],
    controls: [
      "Which pairs it compares, and when the offer appears",
      "The points each comparison covers",
      "Whether it shows how many are left in the shopper’s size",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-size-fit-advisor", "apparel-narrow-the-collection", "apparel-sold-out-size-waitlist"],
  faq: [
    {
      q: "Which products can Crossword compare?",
      a: "Any two in your catalog that you allow, usually pairs shoppers already weigh against each other. You choose the pairs, or let it offer a comparison whenever a shopper moves between two product pages in one visit.",
    },
    {
      q: "Where do the comparison points come from?",
      a: "From product notes your team writes for each model, such as how it fits, what cushions it and what the upper is made of. Crossword sets those notes side by side and adds nothing the notes don’t say.",
    },
    {
      q: "Does it push the more expensive pair?",
      a: "No. It points to the pair that suits what the shopper said, such as wide feet, and gives the reason. You decide what it may recommend.",
    },
    {
      q: "Can it show stock in the shopper’s size?",
      a: "Yes, once your live stock is connected. It says how many pairs of each model are left in their size. You can turn this off if you’d rather not show low stock.",
    },
    {
      q: "What happens when the shopper picks one?",
      a: "Crossword opens that pair’s product page with their size selected. The checkout agent has the comparison, so it can answer questions in the cart without asking again.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team builds the journey from your catalog and product notes, tests it, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
