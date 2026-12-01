import type { JourneyPage } from "../../lib/types";

/**
 * Apparel BOFU-02, the care kit in the bag (the board's "Sneaker Maintenance & Care Advisor", AGENT-CARE-UPSELL): a
 * shopper in Denver's Lowry adds a nubuck pair to the bag, and Crossword's message rises over the chat button. A tap
 * opens the chat on the care kit made for nubuck, with two more care products; it answers how to clean the pair and
 * adds the kit in one tap. Shown on Stillblock with the Rimside Aero 1 High in Desert Clay nubuck and Stillblock's own
 * care range; every brand, shoe, product and price is made up. The board's three add-ons and their prices (wipes
 * ₹1,299, suede kit ₹1,899, water and stain spray ₹1,999; here $12, $24 and $18), its "No thanks, just the shoes", the
 * material detection, the care tip and the same-box shipping are kept. The board's welcome line asks for a pin code,
 * which belongs to the delivery journey (BOFU-01), so the message opens with the material instead.
 */
export const apparelSneakerCareAddOn: JourneyPage = {
  slug: "apparel-sneaker-care-add-on",
  seo: {
    title: "Sneaker care add-ons in the bag, matched to the material",
    description:
      "When a suede, nubuck or canvas pair goes in the bag, Crossword suggests the care kit that suits it, answers how to clean it and adds it in one tap.",
  },
  h1: "Offer the right care kit with every suede or nubuck pair",
  answer:
    "When a shopper adds a suede, nubuck or light canvas pair to the bag, Crossword’s message names what the material needs, and a tap opens the care product that suits it. It answers how to clean the pair in two lines, and one tap adds the kit to ship in the same box.",
  moment: {
    trigger: "A shopper in Denver’s Lowry adds the Rimside Aero 1 High in Desert Clay nubuck, a $190 high-top, to the bag.",
    state: "Loves the color, but has heard nubuck marks easily.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "rimside-aero-1-high-clay",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["13"],
    },
    badges: ["New color"],
    inline: { title: "" },
    // The pair goes in the bag, and the store speaks first: the message rises once the bag opens.
    nudge: { text: "Hi!\nThat’s nubuck. It marks easily in snow and rain.", ctas: ["Ask me anything", "Show me the kit"], at: 1 },
    context: "Care for nubuck · Aero 1 High",
    placeholder: "Ask about care, sizes or delivery",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the message over the bag, the care products in the chat, the care question, the kit added.
    loop: { steps: [1, 2, 3, 4], pace: 0.8 },
    steps: [
      {
        caption: "A shopper in Denver’s Lowry opens the Rimside Aero 1 High in Desert Clay nubuck, a $190 high-top, and picks US 9.",
        page: { size: "9", bag: "ready", items: 0 },
        time: "11:20 AM",
        hold: 1200,
      },
      {
        caption: "They add it to the bag. The bag opens with the pair, and Crossword’s message rises over the chat button: nubuck marks easily.",
        tap: "Add to bag",
        page: { cart: "open", items: 1 },
        hold: 2400,
      },
      {
        caption: "They tap Show me the kit. The chat opens on the care advisor’s pick for nubuck, with two more care products beside it.",
        tap: "Show me the kit",
        // One line and two chips, so the answer's start stays in view over the tall row of products.
        agent: "This kit cleans nubuck without soaking it.",
        card: { type: "picks", title: "Care for nubuck", products: ["stillblock-suede-care-kit", "stillblock-stain-spray", "stillblock-quick-wipes"] },
        chips: ["Add the kit", "How do I clean it?"],
        page: { panel: "open" },
        hold: 3400,
      },
      {
        caption: "They ask how to clean it. The advisor answers in two lines, from the store’s care guide.",
        tap: "How do I clean it?",
        agent: "Brush it dry, then rub marks out with the eraser. Never soak nubuck: water stiffens it and leaves rings. The kit has both tools.",
        chips: ["Add the kit", "No thanks, just the shoes"],
      },
      {
        caption: "They add the kit. It joins the pair in the bag, to ship in the same box.",
        tap: "Add the kit",
        agent: "Done. The **care kit** is in your bag. It ships in the same box as your pair, at no extra shipping cost.",
        page: { added: ["stillblock-suede-care-kit"], items: 2 },
      },
      {
        caption: "The chat steps aside. The bag shows the pair and the kit, and they go on to checkout.",
        page: { panel: "closed" },
        hold: 2400,
      },
    ],
  },
  value: {
    shopper: [
      "The care product that suits their pair, named before they pay.",
      "How to clean it, in two lines, without leaving the bag.",
      "The kit in the same box as the pair.",
    ],
    brand: [
      "Care products sold with the pairs that need them.",
      "Fewer pairs spoiled by the wrong cleaner.",
      "Your care guides put to use at the moment a shopper buys.",
    ],
  },
  steps: [
    {
      title: "It reads the bag",
      body: "When a pair goes in the bag, Crossword checks what it’s made of: suede, nubuck, leather or canvas.",
    },
    {
      title: "It picks the right care",
      body: "Its message names what the material needs, and a tap opens the care advisor’s pick for it in the chat, from the care range you sell, with the others beside it.",
    },
    {
      title: "It answers care questions",
      body: "How to clean the pair and what to avoid, from your care guides, in a line or two.",
    },
    {
      title: "It adds the kit in one tap",
      body: "The kit joins the pair in the bag and ships in the same box. At checkout, the checkout agent takes the order.",
    },
  ],
  agents: {
    cluster: "checkout",
    specialist: "Care advisor",
    role: "Suggests the care product that suits each pair in the bag, and answers how to clean it.",
    partners: [
      {
        name: "Checkout agent",
        role: "Takes the order with the pair and the care kit together.",
      },
      {
        name: "Delivery concierge",
        role: "Answers when the order will arrive, by ZIP code, from the same bag.",
      },
    ],
  },
  voices: {
    ask: "How do I keep these clean?",
    replies: [
      {
        brand: "stillblock",
        text: "Brush them dry and rub marks out with the eraser. Never soak nubuck. Our care kit has both tools, and it ships with your pair.",
      },
      {
        brand: "sera-vale",
        text: "Brush the leather softly after each wear, and keep it in its dust bag, away from damp. May we add our leather care set to your order, in the same box?",
      },
      {
        brand: "mileward",
        text: "Knock the mud off after each run, wipe the mesh with a damp cloth and let them air dry, never on a heater. Want our quick wipes in the box?",
      },
    ],
  },
  setup: {
    entry: {
      where: "A message over the chat button once the bag opens",
      when: ["A suede, nubuck or light canvas pair goes in the bag", "Asks how to clean a pair"],
    },
    welcome: "That’s nubuck. It marks easily in snow and rain.",
    starters: ["Show me the kit", "How do I clean it?"],
    proactive: [
      {
        when: "The shopper taps Show me the kit",
        says: "This kit cleans nubuck without soaking it. The stain spray and the quick wipes are here too.",
      },
      {
        when: "The shopper asks how to clean the pair",
        says: "Brush it dry, then rub marks out with the eraser. Never soak nubuck: water stiffens it and leaves rings. The kit has both tools.",
      },
      {
        when: "The shopper adds the kit",
        says: "The care kit is in your bag. It ships in the same box as your pair, at no extra shipping cost.",
      },
    ],
    goal: "The shopper adds a care product that suits the pair.",
    handoff: "When the shopper goes to checkout, the checkout agent takes the order with the pair and the kit. Questions about when it will arrive go to the delivery concierge.",
    platforms: ["A message over the chat button on your site, on desktop and phone", "Crossword’s chat on your site"],
    data: ["What each product is made of", "Your care range, with prices and live stock", "Your care guides for each material"],
    controls: [
      "Which materials get a suggestion, and which product each one gets",
      "How many care products the chat shows",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-delivery-date-by-zip-code", "apparel-care-tips-and-drops", "apparel-complete-the-look"],
  faq: [
    {
      q: "Will it suggest care products on every order?",
      a: "No. The message shows only when the bag holds a pair that needs care, such as suede, nubuck or light canvas, and you choose which materials count.",
    },
    {
      q: "How does it know what a pair is made of?",
      a: "From your catalog: the material in each product’s details. Where a product lists none, the message doesn’t show.",
    },
    {
      q: "Which products can it suggest?",
      a: "Only care products you sell and have in stock. You choose which product goes with each material, and which one it suggests first.",
    },
    {
      q: "Can shoppers ask how to clean their pair?",
      a: "Yes. The care advisor answers from your care guides, so its advice matches the products you sell.",
    },
    {
      q: "Does the kit cost extra to ship?",
      a: "It goes in the same box as the pair, as part of one order, so your usual delivery rules apply to the whole order.",
    },
    {
      q: "What if the shopper says no?",
      a: "The chat leaves it there, and the message doesn’t come back for that bag. Nothing goes in the bag unless the shopper asks.",
    },
    {
      q: "Does it work for more than sneakers?",
      a: "Yes. Any product that needs care can carry a suggestion, from leather bags to silk and wool.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your catalog and care range, writes the care answers with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
