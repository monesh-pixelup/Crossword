import type { JourneyPage } from "../../lib/types";

/**
 * Apparel MOFU-08, final sale explained (the board's "Policy & Order Clarity Specialist", AGENT-POLICY-01): a shopper
 * taps the final-sale label on a limited drop, and Crossword explains the rule, what is still covered, and checks the
 * size before checkout. Shown on Stillblock with a store collab; every brand, shoe and policy is made up, and the terms
 * follow Stillblock's own (no refunds on drops, a size swap while stock lasts). The tap on the label is a behaviour, so
 * Crossword answers it with a message over the chat button, as Storybook answers its triggers; the note above the sizes
 * is gone.
 */
export const apparelFinalSaleExplained: JourneyPage = {
  slug: "apparel-final-sale-explained",
  seo: {
    title: "Explain final-sale terms on product pages",
    description:
      "When a shopper taps the final-sale label, Crossword explains why drops can’t be refunded, what is still covered, and checks their size before they pay.",
  },
  h1: "Explain final sale to shoppers before they leave",
  answer:
    "When a shopper taps the final-sale label on a limited drop, Crossword’s message over the chat button says they’re still covered. The chat explains why drops can’t be refunded and what is still covered, such as a size swap while stock lasts or a faulty pair, then checks the shopper’s size before they pay, so they buy once and keep the pair.",
  moment: {
    trigger: "A shopper in Denver taps the Final sale label on the 9K Cloud Nightfall, a $175 collab.",
    state: "Wants the pair, but a wrong size could mean $175 they can’t get back.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k-nightfall",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["8", "13"],
    },
    badges: ["Limited drop", "Final sale"],
    inline: { title: "" },
    // Once the shopper taps the Final sale label, Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nNo refunds on drops, but you’re still covered.", ctas: ["Ask me anything", "What’s covered?"], at: 1 },
    context: "Final sale · 9K Cloud Nightfall",
    placeholder: "Ask about fit, delivery or drops",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the label tapped and the message over the orb, the reason in the chat, the size set.
    loop: { steps: [1, 2, 7], pace: 0.85 },
    steps: [
      {
        caption: "A shopper opens the 9K Cloud Nightfall, a limited collab marked final sale.",
        hold: 1800,
      },
      {
        caption: "They tap the Final sale label. Crossword’s message rises over the chat button, offering to say what is still covered.",
        tap: "Final sale",
        hold: 3000,
      },
      {
        caption: "They tap What’s covered? The chat opens with why drops are final sale, and what is still covered.",
        tap: "What’s covered?",
        agent: "This pair is a **limited drop**, so it’s final sale: that way resellers can’t buy in bulk and send back what they can’t sell. You’re still covered:",
        card: {
          type: "note",
          title: "Still covered on drops",
          lines: ["A size swap, if your new size is in stock", "A faulty or damaged pair, put right", "The wrong pair sent, fixed at once"],
        },
        chips: ["What if it’s faulty?", "Check my size now"],
        page: { panel: "open" },
        hold: 4200,
      },
      {
        caption: "They ask about faults, and hear what happens if the pair arrives damaged.",
        tap: "What if it’s faulty?",
        agent: "If it arrives damaged or has a manufacturing defect, we sort it within **48 hours**: a new pair, or store credit if your size is gone.",
        chips: ["Check my size now"],
      },
      {
        caption: "They ask for a size check, and the fit specialist asks what they wear.",
        tap: "Check my size now",
        agent: "Swaps depend on stock, so let’s get it right now. What size do you wear, and in which pair?",
      },
      {
        caption: "They name their usual pair, and the fit specialist confirms the size.",
        shopper: "US 10 in the Court Low ’07.",
        agent: "The 9K Cloud runs true to size, with a roomy toe box like your Court Low, so **US 10** is right. Want me to select it?",
        chips: ["Yes, select US 10"],
      },
      {
        caption: "They say yes. Crossword selects US 10 on the page.",
        tap: "Yes, select US 10",
        agent: "Done. **US 10** is selected, and your bag is one tap away.",
        page: { size: "10" },
      },
      {
        caption: "The chat steps aside with the size set. The checkout agent takes over, the terms already explained.",
        page: { panel: "closed", bag: "ready" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Why the pair is final sale, in a line, before they decide.",
      "What is still covered: a size swap while stock lasts, and faulty pairs.",
      "A size check before paying, so a wrong size doesn’t cost them the pair.",
    ],
    brand: [
      "Fewer shoppers leaving at the final-sale label.",
      "Fewer size swaps and disputes after a limited drop.",
      "Checkout knows the shopper has read the terms and checked their size.",
    ],
  },
  steps: [
    {
      title: "It notices the doubt at the label",
      body: "Crossword sees the shopper tap or hover on the final-sale label of a limited drop, or arrive from the returns page.",
    },
    {
      title: "It explains the rule",
      body: "Its message over the chat button says the shopper is still covered, and the chat says why drops are final sale, in the brand’s words, with the questions shoppers ask most.",
    },
    {
      title: "It says what is still covered",
      body: "The policy specialist explains what the shopper keeps, such as a size swap while stock lasts and help with faulty pairs, from your written policy.",
    },
    {
      title: "It checks the size, then hands over",
      body: "The fit specialist confirms the size against a pair the shopper owns and selects it. The checkout agent takes over from there.",
    },
  ],
  agents: {
    cluster: "fit",
    specialist: "Policy specialist",
    role: "Explains final-sale and exchange rules as the brand wrote them, and what the shopper is still covered for.",
    partners: [
      {
        name: "Fit specialist",
        role: "Checks the shopper’s size against a pair they own, so a final-sale pair fits.",
      },
      {
        name: "Checkout agent",
        role: "Takes over with the size set and the terms already explained.",
      },
    ],
  },
  voices: {
    ask: "Why can’t I return this pair?",
    replies: [
      {
        brand: "stillblock",
        text: "Drops are final sale so resellers can’t buy in bulk and send back what doesn’t flip. You can still swap sizes while stock lasts, and faulty pairs are on us.",
      },
      {
        brand: "sera-vale",
        text: "Limited pairs are final sale, so that they reach people who will wear them rather than resell them. You may still exchange the size while stock lasts, and we replace any pair with a fault.",
      },
      {
        brand: "mileward",
        text: "Limited runs are final sale to keep resellers out. Two things still hold: a size swap while stock lasts, and a replacement within 48 hours for any manufacturing fault.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Limited drops and collaborations",
      when: ["Taps or hovers on the final-sale label", "Arrives from the returns page", "Taps the message over the chat button, or asks about returns"],
    },
    welcome: "Hi! This pair is a limited drop, so it’s final sale. Let’s make sure the size is right before you check out.",
    starters: ["Why is it final sale?", "Check my size now", "What if it’s faulty?"],
    proactive: [
      {
        when: "The shopper taps the final-sale label",
        says: "No refunds on drops, but you’re still covered.",
      },
      {
        when: "The shopper asks why it’s final sale",
        says: "So resellers can’t buy in bulk and send back what they can’t sell. No refunds on drops, but a size swap is possible while stock lasts.",
      },
      {
        when: "The shopper asks about faults",
        says: "If it arrives damaged or has a manufacturing defect, we sort it within 48 hours: a new pair, or store credit if your size is gone.",
      },
      {
        when: "The shopper hesitates over the size",
        says: "Swaps depend on stock, so let’s get it right now. What size do you wear, and in which pair?",
      },
    ],
    goal: "The shopper checks out in the right size, knowing the terms.",
    handoff: "Size questions go to the fit specialist. Once the size is set, the checkout agent takes over with the terms already explained.",
    platforms: ["A message over the chat button, on limited-drop pages", "Crossword’s chat on your site"],
    data: [
      "Your final-sale, exchange and fault policies, as written",
      "Which products are limited drops or collaborations",
      "Fit notes for each model, and live stock by size",
    ],
    controls: [
      "Which products count as final sale",
      "The words it uses to explain the rule",
      "What it may offer, such as a size swap",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-size-fit-advisor", "apparel-authenticity-proof", "apparel-size-exchange"],
  faq: [
    {
      q: "Does it change my return policy?",
      a: "No. It quotes the policy your team wrote and offers only what you allow, such as a size swap while stock lasts. It never promises a refund your policy doesn’t give.",
    },
    {
      q: "Won’t explaining final sale put shoppers off?",
      a: "Shoppers see the label either way. A reason and a list of what is still covered give them terms they can accept, where a bare warning leaves them guessing. The message rises only when they tap the label, and the chat opens only when they tap the message or ask.",
    },
    {
      q: "What does it say about faulty pairs?",
      a: "What your policy says, such as a replacement within 48 hours or store credit when the size has sold out. It doesn’t offer anything your policy doesn’t.",
    },
    {
      q: "Can it check the shopper’s size?",
      a: "Yes. The fit specialist compares the pair with one the shopper owns, from fit notes your team gives it, and selects the size on the page once the shopper says yes.",
    },
    {
      q: "What does checkout know?",
      a: "That the shopper read the final-sale terms and which size was checked, so the checkout agent doesn’t repeat them and can move straight to delivery and payment.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team builds the journey from your policies and fit notes, tests it, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
