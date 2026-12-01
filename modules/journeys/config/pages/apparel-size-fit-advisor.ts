import type { JourneyPage } from "../../lib/types";

/**
 * Apparel MOFU-02, the fit advisor (the board's "Silhouette Fit Specialist", AGENT-FIT-01), the page Anant set out on
 * #32 as the model for the rest. Shown on Stillblock with its sneakers; every brand, shoe and policy is made up. Its
 * fit note above the sizes is now a message over the chat button, as Storybook's Size Selector Engaged trigger answers.
 */
export const apparelSizeFitAdvisor: JourneyPage = {
  slug: "apparel-size-fit-advisor",
  seo: {
    title: "Sneaker size advice on product pages",
    description:
      "When a shopper wavers between two sizes, Crossword compares the shoe with pairs they own, explains the return rules and sets the size on the page.",
  },
  h1: "Help shoppers pick the right sneaker size before they buy",
  answer:
    "When a shopper switches between two sizes or opens the size guide, Crossword’s message over the chat button offers to check their size, and the chat asks which shoes they already wear. It compares how those run with this one, recommends a size, explains the return rules, and selects the size on the page, so the shopper buys once.",
  moment: {
    trigger: "The shopper switches between US 9 and US 9.5, then opens the size guide.",
    state: "Keen on the shoe, unsure of the size, and wary, because this drop is final sale.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "halcyon-terrace-78",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "8.5", "9", "9.5", "10", "11"],
      soldOut: ["11"],
    },
    badges: ["Limited drop", "Final sale"],
    inline: { title: "" },
    // Once the shopper switches between two sizes, Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nThis one runs narrow. Want me to check your size?", ctas: ["Ask me anything", "Find my size"], at: 2 },
    context: "Fit check · Terrace 78",
    placeholder: "Ask about fit, delivery or drops",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the doubt, the message over the orb, the comparison, the size set, the bag ready.
    loop: { steps: [1, 2, 5, 7, 8], pace: 0.72 },
    steps: [
      {
        caption: "A shopper opens the Halcyon Terrace 78, a limited drop that is final sale.",
        hold: 2000,
      },
      {
        caption: "They switch between US 9 and US 9.5, unsure which to pick.",
        page: { hover: "9.5" },
        hold: 1600,
      },
      {
        caption: "Crossword sees the doubt. Its message rises over the chat button, offering to check their size.",
        page: { hover: "" },
        hold: 3000,
      },
      {
        caption: "They tap Find my size. The chat opens, already knowing which shoe they’re on, and asks what they wear most.",
        tap: "Find my size",
        agent: "This one is cut **narrow through the midfoot**. Tell me a pair you wear a lot, and I’ll match your size.",
        chips: ["Court Low ’07", "Ridge XT", "I have wide feet", "Not sure"],
        page: { panel: "open" },
      },
      {
        caption: "They tap the pair they own, and Crossword asks their size in it.",
        tap: "Court Low ’07",
        shopper: "I wear the Court Low ’07 most days.",
        agent: "Good one to compare with. What size do you take in it?",
        chips: ["US 8.5", "US 9", "US 9.5"],
      },
      {
        caption: "They give their size. Crossword compares how the two shoes are cut.",
        tap: "US 9",
        agent: "The Court Low ’07 runs roomy, so your US 9 there has space to spare. The Terrace 78 is narrow through the midfoot, so go **half a size up**.",
        card: {
          type: "fit",
          title: "Fit check",
          rows: [
            ["Court Low ’07", "Roomy · you wear US 9"],
            ["Terrace 78", "Narrow midfoot"],
            ["Your size here", "US 9.5"],
          ],
          verdict: "Take US 9.5",
        },
      },
      {
        caption: "Before they choose, it gives the final-sale rule and offers to set the size.",
        agent:
          "One thing first: this drop is **final sale**. If 9.5 doesn’t fit, we can swap it for another size while stock lasts. Shall I select US 9.5 for you?",
        chips: ["Yes, select 9.5", "Show the size guide"],
      },
      {
        caption: "They say yes, and Crossword selects US 9.5 on the page.",
        tap: "Yes, select 9.5",
        agent: "Done. **US 9.5** is selected. Your bag is ready when you are.",
        page: { size: "9.5" },
      },
      {
        caption: "The chat steps aside. The size is set, and the checkout agent gets the fit notes.",
        page: { panel: "closed", bag: "ready" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A size based on shoes they already own, not a chart they have to decode.",
      "The return rules before they pay, not after.",
      "One tap to set the size: nothing to retype or hunt for.",
    ],
    brand: [
      "Fewer returns and exchanges caused by the wrong size.",
      "Fewer “what size should I get?” questions for the support team.",
      "Fit notes travel with the order, so checkout and support know why the shopper chose that size.",
    ],
  },
  steps: [
    {
      title: "It notices the doubt",
      body: "Crossword watches for the signs on the product page: switching between sizes, opening the size guide, or a question about fit.",
    },
    {
      title: "It asks what they own",
      body: "Its message over the chat button offers to check their size, and the chat asks which pair the shopper wears most, with the store’s best-known shoes as one-tap answers.",
    },
    {
      title: "It compares the cuts",
      body: "The fit specialist compares how that pair runs with this one, from fit notes the brand gives it, and suggests a size with its reason.",
    },
    {
      title: "It sets the size and hands over",
      body: "With the shopper’s yes, it selects the size on the page. In the cart, the checkout agent picks up with the fit notes.",
    },
  ],
  agents: {
    cluster: "fit",
    specialist: "Fit specialist",
    role: "Compares how a shoe is cut with pairs the shopper already owns, and recommends a size.",
    partners: [
      {
        name: "Policy agent",
        role: "Quotes the final-sale and exchange rules as the brand wrote them.",
      },
      {
        name: "Checkout agent",
        role: "Takes over in the cart, with the size and the fit notes.",
      },
    ],
  },
  voices: {
    ask: "I wear a US 9 in the Court Low ’07. Which size here?",
    replies: [
      {
        brand: "stillblock",
        text: "The Court Low runs roomy, so your 9 there has room to spare. The Terrace 78 is narrow through the midfoot. Go half up: US 9.5.",
      },
      {
        brand: "sera-vale",
        text: "The Court Low is cut generously, which is why a US 9 feels easy there. This silhouette sits closer through the midfoot, so I’d suggest a US 9.5 for the same comfort.",
      },
      {
        brand: "mileward",
        text: "Your Court Low 9 has extra volume. This shoe locks the midfoot down for speed, so go half a size up. US 9.5 keeps your toes free on long runs.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Shoe product pages",
      when: ["Switches between two sizes", "Opens the size guide", "Taps the message over the chat button, or asks about fit"],
    },
    welcome: "Hi! This one is cut narrow through the midfoot. Tell me a pair you wear a lot, and I’ll match your size.",
    starters: ["I wear the Court Low ’07", "I wear the Ridge XT", "I have wide feet", "I’m not sure of my size"],
    proactive: [
      {
        when: "The shopper switches between two sizes",
        says: "This one runs narrow. Want me to check your size?",
      },
      {
        when: "They name a pair that runs roomy",
        says: "That one runs roomy, so go half a size up here.",
      },
      {
        when: "They mention wide feet",
        says: "For wide feet, take a full size up, or try the Court Low ’07, which is cut wider.",
      },
      {
        when: "The shoe is final sale",
        says: "This drop is final sale. If the size is off, we can swap it while stock lasts. Shall I select it for you?",
      },
    ],
    goal: "The shopper picks a size they’re sure of, so the order doesn’t come back for fit.",
    handoff: "Once the size is set, the checkout agent takes over in the cart, with the fit notes.",
    platforms: ["A message over the chat button, on product pages", "Crossword’s chat on your site"],
    data: [
      "Your catalog, with sizes and live stock",
      "Fit notes for each model: how it runs, and how it compares with your other shoes",
      "Your return, exchange and final-sale rules",
    ],
    controls: [
      "Which product pages offer a size check, and when the message appears",
      "The shoes offered as comparisons",
      "What the agent may promise about exchanges",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-compare-two-sneakers", "apparel-final-sale-explained", "apparel-size-exchange"],
  faq: [
    {
      q: "How does Crossword know how a shoe fits?",
      a: "From fit notes your team gives it for each model, such as “narrow midfoot” or “runs half a size large”, along with your size charts. It compares those notes across the shoes you sell. It doesn’t guess from photos.",
    },
    {
      q: "What if the shopper doesn’t own any of the shoes you suggest?",
      a: "They can name any pair they wear, or tap “Not sure”. The agent then asks for their usual size, says how this model runs, and points to the size guide.",
    },
    {
      q: "Does it handle wide feet?",
      a: "Yes. When a shopper mentions wide feet, the agent suggests the size to take, or a model cut wider, from the notes you give it.",
    },
    {
      q: "Can it change the size on my product page?",
      a: "Yes, once the shopper says yes. Crossword selects the size in your size picker, as a tap would. In this journey it leaves adding to the bag to the shopper.",
    },
    {
      q: "What does it say about final-sale items?",
      a: "It quotes your policy as you wrote it, before the shopper decides. You choose what it may offer, such as a size swap while stock lasts.",
    },
    {
      q: "Where does the journey run?",
      a: "On the product page, as a message over the chat button, and in Crossword’s chat on your site. The fit notes carry on to the cart and to support.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team builds and tests the journey from your fit notes and policies, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
