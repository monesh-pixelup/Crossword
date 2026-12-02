import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-03, an ingredient list decoded on the page (the board's "Ingredient Transparency & Clean Claims Advisor",
 * AGENT-INCI-01): on a Saturday morning, a graphic designer in Denver's Cherry Creek reads the ingredient list on
 * Melloa's Petal Flush in Rose, looking for silicones, parabens or anything risky. After 25 seconds, Crossword's
 * message rises over the chat button and offers to decode the list. They tap Decode the list, and Crossword's decoder
 * opens on the page: the ingredients made from plants and those made in a lab, what each does, and what the formula
 * leaves out. The Ask Block lists the questions people ask about it. They ask whether the preservative is safe; the
 * chat opens with the answer, and phenoxyethanol is ringed on the list. They ask what clean means here: no US law
 * defines it, so the chat says what Melloa means by it, each part something they can check on the list. They add Petal
 * Flush to the bag. Shown on Melloa, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: its trigger (25 seconds on the list; a tap on a Clean or Vegan badge is in the setup), its
 * decoder beside the list, split into what's natural and what's made in a lab, its three chips (the clean one asked in
 * the demo, the other two in the setup, gluten-free left out of a blush), its point that lab-made isn't the same as
 * harsh, and its hand-offs to the safety and packaging agents. Changed: its welcome promised "extreme care"; ours says
 * what the chat can do. Its "3,000+ avoided ingredients" goes, as a count no shopper can check; the decoder names what
 * this formula leaves out instead, each checkable on the list. Of its exclusions, "alcohol-free" goes (propanediol and
 * the preservative are alcohols to a chemist), as do "nanoparticle-free" (nothing on the list shows it) and ethical
 * mica (Petal Flush has none). Leaping Bunny goes: a real certifier, whose mark a made-up brand can't carry, so the
 * chat says what Melloa means by cruelty-free instead. The Houston factory goes too: Melloa is a Denver brand. The
 * clinical skincare angle (strengths, pH, trials) belongs to Doseline's pages. Mine alone: the story, Petal Flush in
 * Rose and its list (each name a real one, in an order a sheer liquid blush could have), the decoder's look, since
 * Storybook has none, the preservative question and its answer, from Europe's rules and its safety committee's 2016
 * opinion.
 */
export const beautyIngredientListDecoder: JourneyPage = {
  slug: "beauty-ingredient-list-decoder",
  seo: {
    title: "Explain ingredient lists and clean claims on product pages",
    description:
      "When a shopper reads an ingredient list, Crossword says what each ingredient does and where it comes from, and what clean and vegan mean on your page.",
  },
  h1: "Decode the ingredient list for a shopper who checks every name",
  answer:
    "When a shopper stays on an ingredient list, Crossword offers to decode it. On the page, it says what each ingredient does, whether it’s made from plants or in a lab, and what the formula leaves out. In the chat, it answers questions about the preservative or the silicone, and says what clean means on your page, in claims the shopper can check on the list.",
  moment: {
    trigger: "On a Saturday morning, a graphic designer in Denver’s Cherry Creek reads the ingredient list on Melloa’s Petal Flush, name by name.",
    state: "Avoids parabens, wonders about silicones, and doesn’t know what half the names are.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-petal-flush-rose",
    badges: ["Clean", "Vegan"],
    inline: { title: "", at: "label" },
    // Under the list once the decoder opens, the questions people ask about it, each opening the chat.
    askBlock: ["Is the preservative safe?", "What does clean mean here?", "Why a silicone?"],
    // The list as the bottle prints it: mostly water and glycerin, as the ingredient search page says (TOFU-03), the
    // preservative under 1%, and the colors last.
    label: {
      title: "What’s in it",
      line: "Clean and vegan: mostly water and glycerin, with the pigment for its shade.",
      inci: [
        "Water (Aqua)",
        "Glycerin",
        "Propanediol",
        "Dimethicone",
        "Xanthan Gum",
        "Phenoxyethanol",
        "Ethylhexylglycerin",
        "Titanium Dioxide (CI 77891)",
        "Red 7 Lake (CI 15850)",
        "Iron Oxides (CI 77491)",
      ],
      size: "8 ml · 0.27 fl oz",
      opened: "12M",
      side: [
        { title: "How to wear it", text: "One dot on each cheek, tapped up toward the temple." },
        { title: "Shake it first", text: "The color settles in the bottle, so shake it before each use." },
        { title: "Once it’s open", text: "Use it within 12 months, as the open jar on the list says." },
      ],
    },
    decoder: {
      title: "The list, in plain words",
      line: "Mostly water. Here’s what the other nine do, and where they come from.",
      groups: [
        {
          name: "Made from plants",
          rows: [
            { name: "Glycerin", does: "draws water into skin; from plant oils" },
            { name: "Propanediol", does: "helps it spread; from corn sugar" },
            { name: "Xanthan gum", does: "thickens it; from fermented sugar" },
          ],
        },
        {
          name: "Made in a lab",
          rows: [
            { name: "Dimethicone", does: "a silicone; lets it blend without streaks" },
            { name: "Phenoxyethanol", does: "the preservative; stops mold and germs" },
            { name: "Ethylhexylglycerin", does: "helps the preservative work" },
            { name: "Titanium dioxide", does: "a white pigment; softens the pink" },
            { name: "Red 7 Lake", does: "the pink, in place of carmine from insects" },
            { name: "Iron oxides", does: "warm the pink" },
          ],
        },
      ],
      out: "No parabens, fragrance, talc or carmine.",
    },
    // After 25 seconds on the list, Crossword's message rises over the chat's orb, offering to decode it.
    nudge: {
      text: "Checking the ingredients?\nI can say what each one does, and where it comes from.",
      ctas: ["Ask me anything", "Decode the list"],
      at: 1,
    },
    context: "Petal Flush · What’s in it",
    placeholder: "Ask about an ingredient",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the decoder opening beside the list, the preservative's answer, then what clean means.
    loop: { steps: [2, 3, 4], pace: 0.72 },
    // The still frame: the decoder beside the list.
    poster: 2,
    steps: [
      {
        caption:
          "On a Saturday morning, a graphic designer in Denver’s Cherry Creek opens Melloa’s Petal Flush in Rose and scrolls down to the ingredient list. They read every name, looking for silicones, parabens or anything risky.",
        page: { items: 0 },
        time: "10:20 AM",
        hold: 2600,
      },
      {
        caption: "After 25 seconds on the list, Crossword’s message rises over the chat button: it can say what each ingredient does, and where it comes from.",
        hold: 3000,
      },
      {
        caption:
          "They tap Decode the list. Crossword’s decoder opens on the page: what each ingredient does, whether it’s made from plants or in a lab, and what the formula leaves out. The Ask Block lists the questions people ask about it.",
        tap: "Decode the list",
        page: { fit: "ask" },
        hold: 4000,
      },
      {
        caption:
          "They tap Is the preservative safe? The chat opens with the answer: phenoxyethanol isn’t a paraben, and Petal Flush has less than Europe allows. On the list, it’s ringed.",
        tap: "Is the preservative safe?",
        shopper: "Is the preservative safe?",
        agent:
          "Phenoxyethanol is the preservative, and it isn’t a paraben. Anything made with water needs one, to keep out mold and germs. Europe allows up to **1%** in makeup, the level its safety committee found safe for everyone, children included. Petal Flush has less.",
        chips: ["What does clean mean here?", "Why mix plant and lab-made?", "Is it vegan?"],
        page: { panel: "open", proof: "Phenoxyethanol" },
        time: "10:21 AM",
      },
      {
        caption: "They tap What does clean mean here? No US law defines it, so the chat says what Melloa means by it, each part something they can check on the list.",
        tap: "What does clean mean here?",
        agent:
          "No US law defines clean, so we say what we mean, and you can check it on the list: **no parabens, fragrance, talc or carmine**, and nothing from animals. It doesn’t mean all natural. The silicone, the preservative and the colors are made in a lab, and named.",
        chips: ["Add Petal Flush · $24", "Is it cruelty-free?", "See Terracotta"],
        match: "Add Petal Flush · $24",
        page: { proof: "" },
        time: "10:22 AM",
      },
      {
        caption: "They tap Add Petal Flush · $24. The chat closes, and the bag opens with Petal Flush in Rose: $24.",
        tap: "Add Petal Flush · $24",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Every name on the list explained in plain words, while they read it.",
      "What clean and vegan mean on this page, each part checkable on the list.",
      "A straight answer on the preservative, with the limit that applies to it.",
    ],
    brand: [
      "Orders from shoppers who read labels closely, and buy once they understand them.",
      "Fewer emails asking what an ingredient is, or what clean means.",
      "Claims your team words once, kept the same in every answer.",
    ],
  },
  steps: [
    {
      title: "It sees a shopper reading closely",
      body: "After 25 seconds on the ingredient list, or a tap on a Clean or Vegan badge, Crossword’s message rises over the chat button and offers to decode the list.",
    },
    {
      title: "It decodes the list on the page",
      body: "It sorts the ingredients into those made from plants and those made in a lab, says what each one does in plain words, and names what the formula leaves out.",
    },
    {
      title: "It answers the worry",
      body: "The Ask Block lists the questions people ask, such as whether the preservative is safe. The chat answers with the limit that applies, and rings the ingredient on the list.",
    },
    {
      title: "It says what clean means here",
      body: "No US law defines clean, so it says what your brand means by it, each part something the shopper can check on the list. Then the shopper adds it to the bag.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Ingredient advisor",
    role: "Decodes a product’s ingredient list on the page, answers questions about any ingredient, and says what your clean and vegan claims mean, in words the shopper can check.",
    partners: [
      {
        name: "Safety guardrail",
        role: "Takes any question about an allergy, a reaction, acne or using a product with acids or retinoids. It never says a product is safe for a condition.",
      },
      {
        name: "Packaging advisor",
        role: "Says what the bottle, cap and box are made of, and how to recycle each one where the shopper lives.",
      },
    ],
  },
  voices: {
    ask: "What’s actually in it?",
    replies: [
      {
        brand: "melloa",
        text: "Mostly water and glycerin, with the pigment for its shade. The silicone, the preservative and the colors are made in a lab, and the list names each one. I’ll say what any of them does.",
      },
      {
        brand: "doseline",
        text: "The active at the strength on the label, then what keeps it stable and kind to skin. Tap any name on the list, and I’ll say what it does and why it’s there.",
      },
      {
        brand: "swayloom",
        text: "Tell me what you avoid, such as sulfates or silicones, and I’ll check each name on the list for it, and say what it’s there to do.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages, on desktop and phone",
      when: ["Spends 25 seconds or more on the ingredient list", "Taps the Clean or Vegan badge", "Asks about an ingredient in the chat"],
    },
    welcome: "Reading the ingredients? I can say what each one does, where it comes from, and what we mean by clean.",
    starters: ["What does clean mean here?", "Why mix plant and lab-made?", "Is it vegan and cruelty-free?"],
    proactive: [
      {
        when: "The shopper spends 25 seconds on the ingredient list",
        says: "Checking the ingredients? I can say what each one does, and where it comes from.",
      },
      {
        when: "The shopper taps Why mix plant and lab-made?",
        says: "Made from plants doesn’t always mean gentle, and made in a lab doesn’t mean harsh. US rules even require the iron oxides in makeup to be made in a lab, with limits on lead and arsenic.",
      },
      {
        when: "The shopper taps Is it vegan and cruelty-free?",
        says: "It’s vegan: nothing in it comes from an animal, and the pink is Red 7 Lake, not carmine. No US law defines cruelty-free, so here’s what we mean: we don’t test our products or their ingredients on animals, or pay anyone to.",
      },
      {
        when: "The shopper taps Why a silicone?",
        says: "It’s dimethicone, made in a lab. It lets the color blend without streaks, and washes off with your usual cleanser.",
      },
    ],
    goal: "The shopper knows what each ingredient does and where it comes from, sees what clean and vegan mean here, and can check both on the list.",
    handoff:
      "A question about an allergy, a reaction, acne or using it with acids or retinoids goes to the safety guardrail. One about the bottle, the box or recycling goes to the packaging advisor.",
    platforms: ["Your product pages, on desktop and phone", "The decoder beside the ingredient list, in your brand’s colors", "The Ask Block, and the chat"],
    data: [
      "Each product’s ingredient list, in order",
      "What each ingredient does, and where it comes from, from your suppliers’ documents",
      "What your clean, vegan and cruelty-free claims mean, in your words",
      "The limits that apply to each ingredient, such as Europe’s for preservatives",
    ],
    controls: [
      "What the decoder says about each ingredient, word for word",
      "Which claims it may make, and how it words them",
      "When it hands a question to the safety guardrail",
    ],
  },
  related: ["beauty-ingredient-search", "wellness-ingredient-proof", "beauty-shade-and-undertone-match"],
  faq: [
    {
      q: "Where do the decoder’s words come from?",
      a: "From your ingredient lists and your suppliers’ documents, written once by your team and checked before they go live. The decoder shows the same words for an ingredient on every product that has it.",
    },
    {
      q: "Can it say our products are clean or natural?",
      a: "Only in the words you approve. No US law defines clean or natural for makeup, so it says what you mean by them, and points to the list, where the shopper can check.",
    },
    {
      q: "What does it say about preservatives and silicones?",
      a: "What each one does, and the limits that apply, from your approved notes. It never calls an ingredient toxic, and never says a product is free of chemicals.",
    },
    {
      q: "What if a shopper has an allergy?",
      a: "The safety guardrail takes it. It can say whether an ingredient is on the list, but never that a product is safe for them, and it suggests a patch test or a doctor.",
    },
    {
      q: "Does it compare us with other brands?",
      a: "No. It explains your list, and never names another brand or says their products are unsafe.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your ingredient lists and claims with your team, checks every answer against them, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
