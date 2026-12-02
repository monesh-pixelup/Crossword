import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-04, a question about layering strong actives (the board's "Skin & Safety Compatibility Advisor",
 * AGENT-SAFETY-01): at 10:05 PM on a Thursday, a paralegal in Denver's Rosedale opens Doseline's Retinal 0.05% night
 * serum and taps "Can I use it with acids?" over the chat button. The chat asks what they use now. They type a 7%
 * glycolic toner most nights and Doseline's Niacinamide 5% in the mornings. The answer keeps the toner and Retinal on
 * different nights, and a card in the chat checks each product against it, with sunscreen every morning. They ask
 * whether the redness the toner sometimes gives them is an allergy. The chat won't say: only a dermatologist can. It
 * says how to patch-test Retinal before their face, the way dermatologists advise, and they add it to the bag. Shown on
 * Doseline, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: its trigger (a layering or safety question in the chat), its compatibility check in the chat (as
 * a card), its three starters (layering with acids, sensitive skin, pregnancy), its advice to keep strong acids and
 * retinoids on different nights with sunscreen every morning, its patch test and its line on pregnancy, and its
 * hand-off to a person for anything medical. Changed: its welcome ("Smart move...") says what the chat needs instead.
 * "100% mineral SPF 30" becomes sunscreen, SPF 30 or higher, as the American Academy of Dermatology advises: both kinds
 * work, and Doseline sells none. Its patch test ("a small area first") becomes the academy's: the inside of the elbow,
 * twice a day for 7 to 10 days. Its "skip synthetic fragrances, harsh alcohols, and drying sulfates" goes from the
 * answers: a shopper can't check a claim about every formula in the chat. Its hair-tool check (pins, bonded extensions)
 * belongs to Swayloom's pages, not a skincare brand's. Mine alone: the story, the routine, the card's rows and the
 * question about redness.
 */
export const beautyLayeringActivesSafely: JourneyPage = {
  slug: "beauty-layering-actives-safely",
  seo: {
    title: "Answer skincare layering questions on product pages",
    description:
      "When a shopper asks whether a new active goes with their routine, Crossword checks each product, says how to patch-test, and leaves medical questions to a doctor.",
  },
  h1: "Check a shopper’s routine before they add a strong active",
  answer:
    "When a shopper asks whether a new active goes with what they use, Crossword asks for each product and its strength. A card in the chat says which go together, which belong on different nights, and what to wear in the morning, and the chat says how to patch-test first. Asked about a reaction, a skin condition or pregnancy, it tells them to see a dermatologist or doctor, and offers a person on your team.",
  moment: {
    trigger: "At 10:05 PM on a Thursday, a paralegal in Denver’s Rosedale asks Doseline’s chat whether its Retinal serum can go with the glycolic toner they use most nights.",
    state: "Their cheeks sometimes go red after the toner, and they don’t want a new product to make it worse.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "doseline-retinal-005",
    badges: ["Night use", "No fragrance"],
    // No on-page component in this journey: the shopper asks in the chat.
    inline: { title: "" },
    context: "Retinal 0.05% · Your routine",
    placeholder: "Ask about your skin or routine",
    starters: ["Can I use it with acids?", "Is it OK for sensitive skin?", "Is it safe in pregnancy?"],
    note: "Free shipping over $45, in 2 to 4 business days",
    // The hero's loop: their routine and the card, then the question about redness and its answer.
    loop: { steps: [2, 3], pace: 1 },
    // The still frame: the answer, with the card checking their routine.
    poster: 2,
    steps: [
      {
        caption:
          "At 10:05 PM on a Thursday, a paralegal in Denver’s Rosedale opens Doseline’s Retinal 0.05% night serum. They use a glycolic acid toner most nights, and Doseline’s Niacinamide serum in the mornings.",
        page: { items: 0 },
        time: "10:05 PM",
        hold: 2600,
      },
      {
        caption: "They tap Can I use it with acids? over the chat button. The chat opens and asks what they use now, and how strong it is.",
        tap: "Can I use it with acids?",
        shopper: "Can I use it with acids?",
        agent: "Tell me what you use now, with its strength and how often, and I’ll check each one against Retinal.",
        chips: ["A glycolic toner", "A vitamin C serum", "A salicylic acid cleanser"],
        page: { panel: "open" },
        time: "10:06 PM",
        hold: 3000,
      },
      {
        caption:
          "They type their routine. The answer keeps the toner and Retinal on different nights, and a card in the chat checks each product against it, with sunscreen every morning.",
        shopper: "A 7% glycolic toner most nights, and your Niacinamide 5% in the mornings.",
        agent:
          "Use the toner and Retinal on **different nights**: on the same night, they’re more likely to sting and peel. Start with two or three nights a week.",
        card: {
          type: "fit",
          title: "Retinal with your routine",
          rows: [
            ["Glycolic toner, 7%", "Different nights"],
            ["Niacinamide 5%", "Fine with it"],
            ["Every morning", "Sunscreen, SPF 30+"],
          ],
          verdict: "Fits, on nights without the toner",
        },
        chips: ["How do I patch-test?", "Add Retinal · $38"],
        time: "10:07 PM",
      },
      {
        caption:
          "They ask whether the redness the toner sometimes gives them is an allergy. The chat won’t say: only a dermatologist can. It says how to patch-test Retinal before it goes on their face.",
        shopper: "My cheeks go red after the toner sometimes. Is that an allergy?",
        agent:
          "I can’t tell you that: redness has many causes, and a dermatologist can find yours. Before your face, test Retinal on the inside of your elbow, **twice a day for 7 to 10 days**. If it itches, swells or turns red, wash it off and don’t use it.",
        chips: ["Add Retinal · $38", "Talk to our team"],
        match: "Add Retinal · $38",
        time: "10:08 PM",
      },
      {
        caption: "They tap Add Retinal · $38. The chat closes, and the bag opens with Retinal 0.05%: $38.",
        tap: "Add Retinal · $38",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Each product they use checked against the new one, in one card.",
      "When to use each, and how to test it before it goes on their face.",
      "A plain answer to see a dermatologist when the question is medical.",
    ],
    brand: [
      "Fewer returns from products that stung or peeled.",
      "Shoppers who start a strong active slowly, and keep using it.",
      "Every safety answer worded the way your team approved.",
    ],
  },
  steps: [
    {
      title: "It asks what they use",
      body: "When a shopper asks about layering, it asks for each product they use now, from any brand, with its strength and how often.",
    },
    {
      title: "It checks each one",
      body: "A card in the chat checks each product against yours, fine together or on different nights, with sunscreen in the morning when an active calls for it.",
    },
    {
      title: "It says how to test",
      body: "Before the face, the inside of the elbow, twice a day for 7 to 10 days, as dermatologists advise. If the skin reacts, wash it off and don’t use it.",
    },
    {
      title: "It knows where to stop",
      body: "Asked about a reaction, a skin condition or pregnancy, it says plainly that a dermatologist or doctor should decide, and offers a person on your team.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Skin safety advisor",
    role: "Checks the products a shopper uses against yours, says which go together and when, how to patch-test, and when to see a dermatologist.",
    partners: [
      {
        name: "Escalation agent",
        role: "Hands a question about a reaction, a skin condition or a medicine to a person on your team, with the conversation so far.",
      },
      {
        name: "Routine builder",
        role: "Once the routine is safe, puts its steps in order, morning and night.",
      },
    ],
  },
  voices: {
    ask: "Can I use this with what I already use?",
    replies: [
      {
        brand: "doseline",
        text: "Tell me each product and its strength. Strong acids and retinal go on different nights, with sunscreen every morning. Patch-test first, on the inside of your elbow.",
      },
      {
        brand: "melloa",
        text: "Our makeup goes on after your skincare. Let your morning serum and sunscreen sink in first, and if anything stings, tell me which products you used.",
      },
      {
        brand: "swayloom",
        text: "Tell me how your hair is colored or extended, and I’ll say how to brush it: light pressure, from the ends up.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your product pages, on desktop and phone",
      when: ["Asks whether a product goes with acids, retinoids or another product", "Asks about sensitive or acne-prone skin", "Asks about pregnancy or a medicine"],
    },
    welcome: "Checking how it fits your routine? Tell me what you use now, with its strength, and I’ll check each one.",
    starters: ["Can I use it with acids?", "Is it OK for sensitive skin?", "Is it safe in pregnancy?"],
    proactive: [
      {
        when: "The shopper taps Is it safe in pregnancy?",
        says: "Retinal is a retinoid, a form of vitamin A, and doctors advise against retinoids while you’re pregnant or trying. Please ask your OB-GYN first. I can email you our full ingredient lists to take along.",
      },
      {
        when: "The shopper taps Is it OK for sensitive skin?",
        says: "It has no fragrance, but retinal can still make skin dry or flaky at first. Start with two nights a week, with Barrier Cream after it, and patch-test first.",
      },
      {
        when: "The shopper taps How do I patch-test?",
        says: "Put a little on the inside of your elbow, twice a day for 7 to 10 days. If it itches, swells or turns red, wash it off and don’t use it.",
      },
    ],
    goal: "The shopper knows which of their products go with the new one and when, and tests it on a small patch first. For anything medical, the chat tells them to see a dermatologist and offers a person on your team.",
    handoff:
      "A question about a reaction, a skin condition or a medicine goes to a person on your team, and the chat says to see a dermatologist or doctor. Once the routine is safe, the routine builder puts its steps in order.",
    platforms: ["The chat on your product pages, on desktop and phone", "A card in the chat that checks each product they use against yours"],
    data: [
      "Each product’s actives and their strengths",
      "Which actives to keep apart and which go together, as your team words it",
      "How to patch-test, and when to tell someone to see a dermatologist",
      "Your full ingredient lists, to email",
    ],
    controls: [
      "Which combinations it flags, and how it words them",
      "What it says about pregnancy and medicines, word for word",
      "When it hands a question to a person",
    ],
  },
  related: ["beauty-ingredient-list-decoder", "wellness-safety-questions", "beauty-ingredient-search"],
  faq: [
    {
      q: "Does it give medical advice?",
      a: "No. It checks products against each other from your approved notes. Asked about a reaction, a skin condition or a medicine, it tells them to see a dermatologist or doctor, and offers a person on your team.",
    },
    {
      q: "Can it check products from other brands?",
      a: "By their actives and strengths, which the shopper types. It says whether that active goes with yours, and never judges the other brand’s product.",
    },
    {
      q: "What does it say about pregnancy?",
      a: "What your approved words say. For a retinoid, that doctors advise against them while pregnant or trying, and to ask an OB-GYN first. It can email your ingredient lists to take along.",
    },
    {
      q: "How does it know which actives clash?",
      a: "From rules your team approves, such as keeping strong acids and retinoids on different nights. It names the pair and says why, and never makes up a rule of its own.",
    },
    {
      q: "Will it talk people out of buying?",
      a: "Sometimes, and that’s the point: a shopper who would react badly is better off asking a doctor first. Others leave with a plan for using it safely.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your products, actives and safety rules with your team, checks every answer against them, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
