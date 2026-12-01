import type { JourneyPage } from "../../lib/types";

/**
 * Wellness MOFU-02, proof for a skeptic (the board's "Ingredient Sourcing & Bioavailability Deep-Dive", its
 * "Botanical Bioavailability & Lab Validation Specialist", run by its Botanical Extraction & Sourcing Specialist,
 * AGENT-BIOAVAIL-01): on a Sunday evening, a chemistry teacher in Denver's Hilltop reads the label on Daygrove's Rise
 * Gummies line by line. Under the label's notes, Crossword's Ask Block lists the questions people ask about it. They
 * ask what fruiting body means, and the chat opens with the answer; then what 10:1 means, and the answer rings the
 * cordyceps line on the label; then they open the lab's
 * report for the batch Daygrove is shipping, in the chat. They ask what they came to ask: is there any proof it works?
 * The answer keeps the two apart: the report shows what's in the pouch, and the studies on what it does are small, with
 * mixed results. They buy one pouch to try. Shown on Daygrove, a Denver brand; every brand, product, lab and person is
 * made up.
 *
 * The board's three chips, its explanations of fruiting body against mycelium on grain and of a 10:1 extract, its lab report in the chat with a copy
 * by email, and its hand-off to the subscription advisor (a chip at the end) are kept. Its trigger (30 seconds over
 * the label) and its note beside the label with three facts become Storybook's Ask Block, which stands under the
 * label's notes from the start, with the board's three chips as its questions. Its welcome promised "radical
 * transparency"; the chat's welcome says what the lab tests for. Its "Over 70% of mushroom products on the market use mycelium
 * grown on oats or rice" goes: I found no source for the figure, and a claim about other brands needs one. The chat
 * says how to tell instead, from the lab's starch test. Its "Zero Mycelium Starch" becomes the lab's figure (under 2%):
 * a lab reports what it measured, and its starch test also picks up the mushroom's own glycogen. Its "verified
 * concentrations of active beta-glucans and triterpenes" becomes the beta-glucans a serving holds; triterpenes go,
 * since labs measure them in reishi and chaga, not in cordyceps or lion's mane. Its "therapeutic potency in just 4
 * quick sprays" goes: "therapeutic" is a drug's claim, and a ratio says how much mushroom went in, not how strong the
 * extract is. The gummies take the spray's place to keep the batch and figures of TOFU-02, whose page shows the same
 * lab results. Its "NSF and GMP-certified USA facility" goes: NSF is a real certifier, whose seal a made-up brand can't
 * carry, and every US supplement maker must follow the FDA's manufacturing rules anyway. "Non-detectable heavy metals"
 * becomes within limits, as a lab report would put it. Mine alone: the question the hub's card names (is there any
 * proof it works?) and its answer, and the one pouch they buy.
 */
export const wellnessIngredientProof: JourneyPage = {
  slug: "wellness-ingredient-proof",
  seo: {
    title: "Answer supplement skeptics with your lab reports",
    description:
      "When a shopper studies a supplement’s label, Crossword explains each line, shows the batch’s lab report in the chat, and says plainly what the studies found.",
  },
  h1: "Answer a skeptical shopper with the lab report for their batch",
  answer:
    "Beside a supplement’s label, Crossword’s Ask Block lists the questions shoppers ask about it, from the part of the mushroom used to what an extract’s ratio means, and each one opens the chat with its answer. In the chat it shows the lab report for the batch you’re shipping. When the shopper asks whether it works, it says what the studies found, small trials and mixed results included.",
  moment: {
    trigger: "On a Sunday evening, a chemistry teacher in Denver’s Hilltop reads the label on Daygrove’s Rise Gummies line by line.",
    state: "Has bought mushroom gummies before that did nothing, and wants to see what’s really in this pouch.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-rise-gummies",
    plans: {
      label: "Buy once or subscribe",
      pick: "One-time purchase",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15, short: "Every 30 days" },
        { name: "One-time purchase", line: "One pouch, no subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    inline: { title: "Check what’s in it", at: "label" },
    // Under the label's notes, the questions shoppers ask about it, each opening the chat.
    askBlock: ["Fruiting body or mycelium?", "What does 10:1 mean?", "See the lab report"],
    // The label as the pouch prints it: 2 g of sugar from honey (TOFU-02), the two extracts and their strengths.
    label: {
      title: "What’s in it",
      line: "Cordyceps and lion’s mane from the fruiting body, with 2 g of sugar from honey.",
      serving: "2 Gummies",
      servings: "30",
      nutrients: [
        { name: "Calories", amount: "15" },
        { name: "Total Carbohydrate", amount: "4 g", dv: "1%*" },
        { name: "Dietary Fiber", amount: "1 g", dv: "4%*", indent: 1 },
        { name: "Total Sugars", amount: "2 g", indent: 1 },
        { name: "Includes 2 g Added Sugars", amount: "", dv: "4%*", indent: 2 },
      ],
      ingredients: [
        { name: "Cordyceps", part: "(Cordyceps militaris) fruiting body extract (10:1)", amount: "500 mg" },
        { name: "Lion’s mane", part: "(Hericium erinaceus) fruiting body extract (20:1)", amount: "250 mg" },
      ],
      other: "Honey, tapioca fiber, water, pectin, citric acid, natural orange flavor, monk fruit extract, sodium citrate, color (carrot and turmeric).",
      side: [
        { title: "How to take them", text: "Two gummies with breakfast. One pouch lasts 30 days." },
        { title: "Before you start", text: "Pregnant, nursing or on medication? Check with your doctor first." },
        { title: "Tested every batch", text: "An outside lab tests each batch before it ships." },
      ],
    },
    context: "Rise Gummies · What’s in it",
    placeholder: "Ask about an ingredient or a lab test",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the ringed line on the label, the lab report, then the honest answer.
    loop: { steps: [2, 3, 4], pace: 0.75 },
    // The still frame: the lab report in the chat.
    poster: 3,
    steps: [
      {
        caption:
          "On a Sunday evening, a chemistry teacher in Denver’s Hilltop scrolls down to the label on Daygrove’s Rise Gummies and reads it line by line. Under its notes, Crossword’s Ask AI block lists the questions people ask about it.",
        page: { items: 0 },
        time: "8:12 PM",
        hold: 2400,
      },
      {
        caption: "They tap Fruiting body or mycelium? The chat opens with their question, explains the difference, and says how the lab checks there’s no grain.",
        tap: "Fruiting body or mycelium?",
        shopper: "Fruiting body or mycelium?",
        agent:
          "The fruiting body is the mushroom itself. Some brands grow mycelium, the mushroom’s roots, on oats or rice and grind it up with the grain, so much of what you take is starch. Ours is fruiting body only, and the lab tests each lot of extract for starch: **under 2%**.",
        chips: ["What does 10:1 mean?", "See the lab report"],
        page: { panel: "open" },
        time: "8:13 PM",
        hold: 3600,
      },
      {
        caption: "They tap What does 10:1 mean? The answer rings the cordyceps line on the label, and says what the ratio can’t tell you.",
        tap: "What does 10:1 mean?",
        agent:
          "It means 10 pounds of dried cordyceps go into each pound of extract. The ratio doesn’t say how much of the mushroom’s compounds end up in it, so the lab measures those too: **180 mg of beta-glucans** in two gummies.",
        chips: ["See the lab report"],
        page: { proof: "Cordyceps" },
        hold: 3400,
      },
      {
        caption: "They tap See the lab report. The chat shows the report for the batch Daygrove is shipping now, and offers a copy by email.",
        tap: "See the lab report",
        agent: "Here’s the report for the batch we’re shipping now. Want a copy by email?",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "report",
          title: "Lab report",
          batch: "Rise Gummies · Batch 2611-B",
          lab: "Tested Nov 12 by an outside lab",
          rows: [
            ["Mushroom species", "Confirmed"],
            ["Beta-glucans", "180 mg a serving"],
            ["Caffeine", "None found"],
            ["Heavy metals", "Within limits"],
            ["Microbes", "Within limits"],
          ],
          button: "Open the full report",
        },
        chips: ["Email me a copy", "Who runs the tests?"],
        page: { proof: "" },
        hold: 3800,
      },
      {
        caption:
          "They type the question they came with: is there any proof it works? The answer says the report shows what’s in the pouch, not what it does, and that the studies are small, with mixed results.",
        shopper: "OK, but is there any proof it works?",
        agent:
          "Not proof that it’ll work for you. The report shows what’s in the pouch, not what it does. Studies of cordyceps for exercise are small, with mixed results, and lion’s mane did better on thinking tests in a few small trials of older adults. If you try them, give them four weeks: one pouch lasts 30 days. Pregnant, nursing or on medication? Check with your doctor first.",
        chips: ["Add one pouch to bag", "Subscribe and save 15%"],
        time: "8:14 PM",
        hold: 4400,
      },
      {
        caption: "They tap Add one pouch to bag, to try it first. The bag opens with the Rise Gummies: $34.",
        tap: "Add one pouch to bag",
        page: { cart: "open", panel: "closed", items: 1 },
        hold: 2800,
      },
    ],
  },
  value: {
    shopper: [
      "Each line of the label explained in plain words, while they read it.",
      "The lab’s report for the batch they’d get, without writing to support.",
      "A straight answer on whether it works, limits of the studies included.",
    ],
    brand: [
      "First orders from skeptics, who buy on facts you can prove.",
      "Fewer emails asking for lab reports, and the reports read more often.",
      "Every answer drawn from your approved claims, so nothing promises too much.",
    ],
  },
  steps: [
    {
      title: "It sits beside the label",
      body: "Under a supplement’s label, Crossword’s Ask Block lists the questions shoppers ask about it. A tap opens the chat with the answer, from your files.",
    },
    {
      title: "It explains the label",
      body: "Fruiting body or mycelium, what an extract’s ratio means, what a serving holds: from your formulas and your supplier’s documents, in your approved words, with the line it’s talking about ringed on the label.",
    },
    {
      title: "It shows the lab report",
      body: "The report for the batch you’re shipping, in the chat: who tested it, when, and what they found, with a button for the full report and a copy by email.",
    },
    {
      title: "It answers honestly",
      body: "When the shopper asks whether it works, it keeps two things apart: what the lab shows about what’s in the pouch, and what the studies found, small trials and mixed results included. Then the shopper picks one pouch or a subscription.",
    },
  ],
  agents: {
    cluster: "proof",
    specialist: "Ingredient and lab specialist",
    role: "Explains each line of a supplement’s label from your formulas and supplier documents, shows the lab report for the batch you’re shipping, and says plainly what’s proven and what isn’t.",
    partners: [
      {
        name: "Safety guardrail",
        role: "Puts the doctor line on any suggestion to try a product, and takes any question about medication, pregnancy or a condition.",
      },
      {
        name: "Subscription advisor",
        role: "Once the shopper trusts what’s in the pouch, helps them choose one pouch or a subscription, and says how to skip or cancel.",
      },
    ],
  },
  voices: {
    ask: "Is there any proof it works?",
    replies: [
      {
        brand: "daygrove",
        text: "Our lab reports show what’s in each batch. What it does for you is less certain: the studies are small, and we’ll say so. If you try it, give it four weeks.",
      },
      {
        brand: "tendloop",
        text: "Heat and massage can ease sore, tight muscles for a while, and that’s all we claim. They don’t heal an injury: for pain that lasts, see a doctor or physical therapist.",
      },
      {
        brand: "alderday",
        text: "It’s food, so judge it as food. The label lists every green in it by weight, and an outside lab tests each batch. We won’t promise more energy or anything else a label can’t show.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages, on desktop and phone",
      when: ["A shopper taps a question in the Ask Block beside a supplement’s label", "Or asks about ingredients, sourcing or lab tests in the chat"],
    },
    welcome: "Reading the label closely? An outside lab tests every batch for heavy metals, microbes and what’s in it. Ask me about any line, or see this batch’s report.",
    starters: ["Fruiting body or mycelium?", "What does 10:1 mean?", "See the lab report"],
    proactive: [
      {
        when: "The shopper taps Email me a copy",
        says: "Sure. What email should I send it to? You’ll get the full report for batch 2611-B, and nothing else.",
      },
      {
        when: "The shopper taps Who runs the tests?",
        says: "An outside lab in Colorado, accredited to ISO 17025, the standard for testing labs. Daygrove doesn’t own it, and it tests every batch before it ships.",
      },
      {
        when: "The shopper taps Subscribe and save 15%",
        says: "Our subscription advisor can set that up: $28.90 a pouch, every 30 days, and you can skip or cancel any time from your account.",
      },
    ],
    goal: "The shopper understands what’s in the pouch and how it’s checked, gets a straight answer on what’s proven, and decides.",
    handoff:
      "Once the shopper is ready to buy, the subscription advisor helps them choose one pouch or a subscription. A question about medication, pregnancy or a condition goes to the safety guardrail.",
    platforms: ["Your product pages, on desktop and phone", "The Ask Block beside the label, in your brand’s colors", "The chat, for questions and the lab report"],
    data: [
      "Each product’s label, formula and extract strengths",
      "Your supplier’s documents on the part of the mushroom used",
      "Each batch’s lab report, and which batch you’re shipping now",
      "Your approved claims, and what the studies found",
    ],
    controls: [
      "Which questions the Ask Block shows beside each label",
      "Which lab reports the chat may share, and when a new batch replaces one",
      "What it may say about the studies, word for word",
      "When it sends someone to a doctor instead",
    ],
  },
  related: ["wellness-ad-matched-landing-page", "wellness-safety-questions", "wellness-subscribe-without-the-trap"],
  faq: [
    {
      q: "Where do the lab reports come from?",
      a: "From the lab that tests each batch, uploaded by your team or picked up from a shared folder. The chat shows the report for the batch you’re shipping now, and an older one if a shopper gives the batch number on their pouch.",
    },
    {
      q: "Can it compare us with other brands?",
      a: "It explains what to look for, such as fruiting body or mycelium, and a lab’s starch test. It never names or rates another brand, and never quotes a figure about the market that it can’t source.",
    },
    {
      q: "Can it say a supplement works?",
      a: "Only what your approved claims allow. When a shopper asks for proof, it keeps what the lab shows, what’s in the pouch, apart from what the studies found, and names their limits: small trials, mixed results.",
    },
    {
      q: "What if a batch fails a test?",
      a: "A batch that fails shouldn’t ship, and the chat only shows reports your team has approved. A question about a recall goes to your support team, with the batch number.",
    },
    {
      q: "Does it work for products that aren’t mushrooms?",
      a: "Yes. Anything with a label and a lab report works the same way, from protein powder to vitamins: the Ask Block’s questions explain the label, and the chat shows the batch’s report.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your labels, formulas and lab reports with your team, checks every answer against your approved claims, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
