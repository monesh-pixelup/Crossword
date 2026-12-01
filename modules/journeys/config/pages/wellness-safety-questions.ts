import type { JourneyPage } from "../../lib/types";

/**
 * Wellness MOFU-03, a question about safety (the board's "Statutory Compliance & Contraindication Screening", its
 * "Compliance, Safety & Medical Safety Guardrail", run by its Medical Safety & Compliance Specialist, AGENT-SAFETY-01):
 * on a Thursday afternoon, a retiree in Denver's Bear Valley who takes warfarin reads about Daygrove's Pause Spray and
 * taps "Is it safe for me?" over the chat button. A notice unfolds across the chat: what it can share, who decides
 * what's safe, and the FDA's statement. They type that they take warfarin. The safety guardrail names the known
 * caution, that cordyceps may raise the risk of bleeding with it, and asks them not to start until their doctor or
 * pharmacist says it's OK. Asked whether anything Daygrove sells is OK with warfarin, it won't say any is. It shows
 * them the full label, to take to the pharmacist. Shown on Daygrove, a Denver brand; every brand, product and person is
 * made up.
 *
 * Kept from the board: the trigger (a health question in the chat), the notice across the chat, the four starters
 * (pregnant or nursing, a prescription medicine, blood pressure or blood sugar, an allergy or another condition), its
 * answers for pregnancy and for blood thinners, the FDA's statement, and the advice to show the doctor the label. Its
 * welcome's "100% natural, vegan" goes: natural doesn't mean safe, and the gummies hold honey. The notice's
 * "Personalized Medical Guidance Policy" goes, since the chat gives no medical guidance. "Clean and non-GMO" and
 * "actively influence hormonal and metabolic pathways" go. The blood thinner answer's "enhance oxygen uptake and
 * cardiovascular output" and "mild synergistic effects" become what Memorial Sloan Kettering's About Herbs says:
 * cordyceps may raise the risk of bleeding with warfarin (in lab studies it slows clotting). The FDA's statement is set
 * word for word, where the board had changed it ("or local food safety authorities", "any medical condition"). The
 * hand-off to a weight-loss clinic's intake goes, since Daygrove has no clinicians. Mine alone: the question of whether
 * anything else is OK with warfarin, and the label as a card in the chat.
 */
export const wellnessSafetyQuestions: JourneyPage = {
  slug: "wellness-safety-questions",
  seo: {
    title: "Answer supplement safety questions without medical advice",
    description:
      "When a shopper asks if a supplement is safe with their medicine, Crossword names the known cautions, pins the FDA’s statement and sends them to their doctor.",
  },
  h1: "Answer safety questions with the known cautions, and send shoppers to their doctor",
  answer:
    "When a shopper asks whether a supplement is safe while pregnant, nursing or on a medicine, Crossword pins a notice across the chat and names what’s known about each ingredient, from published sources. It never says a product is safe for them. It sends them to their doctor or pharmacist, with the full label to show.",
  moment: {
    trigger: "On a Thursday afternoon, a retiree in Denver’s Bear Valley asks Daygrove’s chat whether the Pause Spray is safe for them.",
    state: "Takes warfarin, a blood thinner, and knows it doesn’t mix with everything. Wants more energy in the afternoons.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-pause-spray",
    plans: {
      label: "Buy once or subscribe",
      pick: "Subscribe and save 15%",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15, short: "Every 30 days" },
        { name: "One-time purchase", line: "One bottle, no subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    // No on-page component in this journey: the shopper asks in the chat.
    inline: { title: "" },
    // The FDA's statement, word for word (21 CFR 101.93), as Daygrove prints it for more than one product.
    notice: {
      title: "Health questions",
      text: "I can share what’s known about our ingredients. Only your doctor or pharmacist can say what’s safe for you.",
      fine: "These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.",
    },
    context: "Health question · Pause Spray",
    placeholder: "Ask about an ingredient or a medicine",
    starters: ["How do I take it?", "Is it safe for me?", "Does it have caffeine?"],
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the caution, the answer on everything else, then the label.
    loop: { steps: [2, 3, 4], pace: 0.85 },
    // The still frame: the caution for warfarin, under the notice.
    poster: 2,
    steps: [
      {
        caption: "On a Thursday afternoon, a retiree in Denver’s Bear Valley reads about Daygrove’s Pause Spray. They take warfarin, a blood thinner.",
        page: { items: 0 },
        time: "3:10 PM",
        hold: 2400,
      },
      {
        caption: "They tap Is it safe for me? over the chat button. The chat opens, and a notice unfolds across its top: what it can share, and who decides what’s safe.",
        tap: "Is it safe for me?",
        shopper: "Is it safe for me?",
        agent: "I’m glad you asked first. Is it about one of these? Or type the name of a medicine you take.",
        chips: ["Pregnant or nursing", "A prescription medicine", "Blood pressure or blood sugar", "An allergy or another condition"],
        page: { panel: "open", notice: true },
        time: "3:11 PM",
        hold: 3400,
      },
      {
        caption: "They type that they take warfarin. The safety guardrail names the known caution for cordyceps, and asks them to wait for their doctor’s or pharmacist’s OK.",
        shopper: "I take warfarin.",
        agent:
          "Cordyceps, one of the spray’s two herbs, **may raise the risk of bleeding** with warfarin: in lab studies, it slows clotting. Please don’t start the spray until your doctor or pharmacist says it’s OK.",
        chips: ["Is anything here OK with warfarin?", "Show me the full label"],
        hold: 3800,
      },
      {
        caption: "They ask whether anything Daygrove sells is OK with warfarin. The chat won’t say any is, and sends them to their pharmacist.",
        tap: "Is anything here OK with warfarin?",
        agent:
          "I can’t tell you that any of them is. Several of our mushrooms may affect clotting, among them reishi, in the Settle Gummies and the kit’s Settle spray. Your pharmacist can check each label against your medicines.",
        chips: ["Show me the full label"],
        time: "3:12 PM",
        hold: 3600,
      },
      {
        caption: "They ask for the full label. The chat shows it, to take to their pharmacist.",
        tap: "Show me the full label",
        agent: "Here’s the full label, to show your pharmacist:",
        // The label as the bottle prints it: two sprays a serving, a bottle a month, and no nutrients worth a line.
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "label",
          facts: {
            serving: "2 Sprays (1 mL)",
            servings: "30",
            nutrients: [],
            ingredients: [
              { name: "Cordyceps", part: "(Cordyceps militaris) fruiting body extract (10:1)", amount: "100 mg" },
              { name: "Rhodiola", part: "(Rhodiola rosea) root extract (3% rosavins)", amount: "50 mg" },
            ],
            other: "Water, vegetable glycerin, natural vanilla flavor, orange blossom water, citric acid, potassium sorbate (preservative).",
          },
        },
        hold: 4400,
      },
    ],
  },
  value: {
    shopper: [
      "A straight answer on what’s known about each ingredient and their medicine.",
      "The full label, to show their doctor or pharmacist.",
      "No push to buy before their doctor says yes.",
    ],
    brand: [
      "Every health question answered the same careful way, in words you approved.",
      "Fewer orders a doctor would have stopped.",
      "A record of each health question, and of what the chat said.",
    ],
  },
  steps: [
    {
      title: "It hears a health question",
      body: "A shopper mentions a medicine, pregnancy, nursing or a condition, or taps a starter such as Is it safe for me? The safety guardrail takes the conversation.",
    },
    {
      title: "It pins the notice",
      body: "A notice unfolds across the top of the chat: what it can share, that only a doctor or pharmacist can say what’s safe, and the FDA’s statement, word for word.",
    },
    {
      title: "It names the known cautions",
      body: "From your list, each with its source: cordyceps with blood thinners, rhodiola with some antidepressants. It says when a caution rests only on lab studies, and never says a product is safe for someone.",
    },
    {
      title: "It sends them to their doctor",
      body: "With the full label to show their doctor or pharmacist. If they come back with a yes, the chat picks up where they left off.",
    },
  ],
  agents: {
    cluster: "proof",
    specialist: "Safety guardrail",
    role: "Takes every question about a medicine, pregnancy, nursing or a condition: names the known cautions from your approved list, pins the FDA’s statement, and sends the shopper to their doctor or pharmacist.",
    partners: [
      {
        name: "Ingredient and lab specialist",
        role: "Says what’s in each product and how it’s tested, and shows the full label or a batch’s lab report.",
      },
      {
        name: "Routine builder",
        role: "Picks up where the shopper left off once their doctor says yes.",
      },
    ],
  },
  voices: {
    ask: "Is it safe while I’m pregnant?",
    replies: [
      {
        brand: "daygrove",
        text: "Not enough is known about cordyceps or rhodiola in pregnancy to say they’re safe, so please ask your OB-GYN or midwife first. Here’s the full label to show them.",
      },
      {
        brand: "tendloop",
        text: "Please ask your OB-GYN or midwife first. Heat on the belly and strong massage on the legs are things many advise against in pregnancy, so check before you use the Warm Wrap or the Palm Mini.",
      },
      {
        brand: "alderday",
        text: "Please ask your OB-GYN or midwife first, and take them the label: it lists everything in Daily Greens, by weight. Plant Protein and Hydration have shorter labels, but check those too.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages and the chat, on desktop and phone",
      when: ["A shopper mentions a medicine, pregnancy, nursing or a condition in the chat", "Or taps a starter such as Is it safe for me?"],
    },
    welcome: "I’m glad you asked first. Is it about one of these? Or type the name of a medicine you take.",
    starters: ["Pregnant or nursing", "A prescription medicine", "Blood pressure or blood sugar", "An allergy or another condition"],
    proactive: [
      {
        when: "The shopper taps Pregnant or nursing",
        says: "Not enough is known about cordyceps or rhodiola in pregnancy or while nursing to say they’re safe. Please ask your OB-GYN, midwife or your baby’s doctor before you take it. Here’s the full label to show them.",
      },
      {
        when: "The shopper names an antidepressant, such as an SSRI",
        says: "Rhodiola, the spray’s other herb, may add to an antidepressant’s effect on serotonin, and too much serotonin can be serious. Please ask your doctor or pharmacist before you try it.",
      },
      {
        when: "The shopper names a medicine for diabetes",
        says: "Cordyceps may lower blood sugar, so with a diabetes medicine it could drop too low. Please check with your doctor before you start.",
      },
    ],
    goal: "The shopper learns what’s known about each ingredient and their medicine, gets the label to show their doctor or pharmacist, and decides with them.",
    handoff:
      "If the shopper comes back with their doctor’s yes, the chat returns to what they were doing, such as building a routine. A question about what’s in a product goes to the ingredient and lab specialist.",
    platforms: ["Your product pages, on desktop and phone", "The chat, with the notice across its top"],
    data: [
      "Each product’s label: ingredients, amounts and warnings",
      "Your list of known cautions for each ingredient, with sources",
      "The FDA’s statement, word for word",
      "Which questions go to a doctor, and which to your team",
    ],
    controls: [
      "The notice’s words, and when it opens",
      "Which cautions the chat may name, in your approved words",
      "Which medicines and conditions always go straight to a doctor",
      "What it says when a shopper asks for something safer",
    ],
  },
  related: ["wellness-ingredient-proof", "wellness-morning-and-evening-stack", "wellness-symptom-search"],
  faq: [
    {
      q: "Does it ever say a product is safe for someone?",
      a: "No. It says what’s known about each ingredient, in words your team approves, and that only their doctor or pharmacist can say what’s safe for them.",
    },
    {
      q: "Where do the cautions come from?",
      a: "From a list your team approves, each with its source, such as Memorial Sloan Kettering’s About Herbs or the NIH’s National Center for Complementary and Integrative Health. Many rest on lab studies, so the chat says “may”.",
    },
    {
      q: "What does it tell someone who’s pregnant or nursing?",
      a: "That not enough is known about most herbs and mushrooms in pregnancy or while nursing to call them safe, and to ask their OB-GYN, midwife or their baby’s doctor first. It offers the full label to show them.",
    },
    {
      q: "What if the shopper says their doctor said yes?",
      a: "It takes them at their word and picks up where they left off, such as building a routine. It doesn’t ask for proof.",
    },
    {
      q: "What if a shopper describes a bad reaction?",
      a: "It tells them to stop taking the product and call their doctor, or 911 in an emergency, and passes the chat to your team. Under US law, the company named on the label must report a serious reaction to the FDA within 15 business days.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your labels and your list of cautions, checks every answer with whoever signs off on your claims, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
