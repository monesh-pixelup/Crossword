import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-05, why this brush and which size (the board's "Tool Engineering & Scalp Fit Specialist",
 * AGENT-TOOLFIT-01): at 9:20 AM on a Saturday, a dental hygienist in Denver’s Cole opens Swayloom’s Easy Brush, $34,
 * and taps the Mini, $26. Crossword’s message rises over the chat button, offering to say which size suits their hair.
 * They say it’s thick, curly and past their shoulders, that they brush it wet, and that their $9 brush pulls. A card in
 * the chat matches the Full to their hair, and the answer says to detangle it in the shower with conditioner in, from
 * the ends up. They ask whether it’s worth $34: the chat says what the build does, and what can come back. They add the
 * Full. Shown on Swayloom, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: its trigger (switching sizes, or staying on the price), its Full and Mini at their own prices,
 * its four starters (the size, the tips, wet hair, dye), its case for the build over a cheap brush, its size advice by
 * hair, and its hand-offs to the returns rule before checkout and to care after it. Changed: the board's brush has
 * steel pins, beaded tips and a cushion with a drainage hole; the brand pack draws Swayloom’s as vented, with flexible
 * pins, so the build answer covers what this one has, and the hole note goes. "Plastic bristles snap within a season"
 * goes: no one can check it. Size follows how much hair the shopper has, not a sensitive scalp (which needs a light
 * hand in either size). Wet hair follows the American Academy of Dermatology: straight hair dries a bit first, and
 * thick, curly hair is detangled wet, with conditioner in, so the brush isn’t sold for brushing dry. Mine alone: the
 * story, the card’s rows, the prices.
 */
export const beautyBrushBuildAndSize: JourneyPage = {
  slug: "beauty-brush-build-and-size",
  seo: {
    title: "Explain hair tool prices and sizes on product pages",
    description:
      "When a shopper weighs a $34 brush against a cheap one, Crossword asks about their hair, matches the size, and explains what the build does.",
  },
  h1: "Explain what a hair tool’s price buys, and which size to get",
  answer:
    "When a shopper switches between sizes or lingers on a hair tool’s price, Crossword asks about their hair. A card in the chat matches the size to its length and thickness, and the chat explains what the build does, such as pins that bend at a knot. Before checkout, it says what can come back.",
  moment: {
    trigger: "At 9:21 AM on a Saturday, a dental hygienist in Denver’s Cole taps the Mini on Swayloom’s Easy Brush, $8 less than the Full.",
    state: "Their $9 brush pulls at their thick, curly hair, and they can’t tell whether $34 buys anything better.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "swayloom-easy-brush",
    sizes: { label: "Size", options: ["Full", "Mini"], prices: { Full: 34, Mini: 26 }, guide: "Compare sizes" },
    badges: ["Flexible pins", "Vented"],
    // No on-page component in this journey: the shopper asks in the chat.
    inline: { title: "" },
    // Once the shopper switches to the Mini, Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nFull or Mini? Tell me about your hair, and I’ll say which.", ctas: ["Ask me anything", "Which size?"], at: 1 },
    context: "Easy Brush · Full or Mini",
    placeholder: "Ask about your hair or this brush",
    starters: ["Full or Mini?", "Why the rounded tips?", "Can I use it on wet hair?", "Will hair dye stain it?"],
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: their hair and the card, then what the price buys.
    loop: { steps: [3, 4], pace: 1 },
    // The still frame: the card matching the size to their hair.
    poster: 3,
    steps: [
      {
        caption:
          "At 9:20 AM on a Saturday, a dental hygienist in Denver’s Cole opens Swayloom’s Easy Brush, $34. Their hair is thick, curly and past their shoulders, and their $9 brush pulls at it.",
        page: { items: 0, size: "Full" },
        time: "9:20 AM",
        hold: 2600,
      },
      {
        caption: "They tap the Mini, $8 less. Crossword’s message rises over the chat button, offering to say which size suits their hair.",
        tap: "Mini",
        page: { size: "Mini" },
        time: "9:21 AM",
        hold: 3000,
      },
      {
        caption: "They tap Which size? The chat opens and asks about their hair, and how they brush it.",
        tap: "Which size?",
        agent: "Tell me how long and thick your hair is, and whether you brush it wet or dry. Then I’ll say which size suits it.",
        chips: ["Short or fine", "Long and straight", "Tight curls"],
        page: { panel: "open" },
        hold: 3000,
      },
      {
        caption:
          "They say it’s thick, curly and past their shoulders, that they brush it wet, and that their $9 brush pulls. A card in the chat matches the Full to their hair, and the answer says how to detangle it.",
        shopper: "Thick and curly, past my shoulders. I brush it wet, and my $9 brush pulls.",
        agent:
          "The **Full** suits your hair: its wider head covers more of it. Detangle it in the shower with conditioner in, a section at a time, from the ends up.",
        card: {
          type: "fit",
          title: "Easy Brush for your hair",
          rows: [
            ["Thick and long", "Full: the wider head"],
            ["Curly, brushed wet", "Vents let water out"],
            ["Your brush pulls", "Pins bend instead"],
          ],
          verdict: "Take the Full · $34",
        },
        chips: ["Is it worth $34?", "Add Full · $34"],
        time: "9:22 AM",
      },
      {
        caption: "They ask whether it’s worth $34. The answer says what the build does, and that an unused brush can come back within 30 days.",
        tap: "Is it worth $34?",
        agent:
          "For $34, the **pins bend** at a knot instead of pulling, their rounded tips are molded on, so none can come off and leave a sharp end, and the vents let water drain as you brush. Unused, it can come back within 30 days; a used brush can’t, for hygiene.",
        chips: ["Add Full · $34", "How do I clean it?"],
        match: "Add Full · $34",
        time: "9:23 AM",
      },
      {
        caption: "They tap Add Full · $34. The chat closes, the page switches back to the Full, and the bag opens with the Easy Brush, Full: $34.",
        tap: "Add Full · $34",
        page: { panel: "closed", size: "Full", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The size that suits their hair, matched in one card.",
      "What the brush does for its price, in plain words.",
      "How to detangle their hair gently, and what can come back.",
    ],
    brand: [
      "Fewer shoppers leaving at the price for a cheaper brush.",
      "Fewer brushes bought in the wrong size, which can’t come back once used.",
      "Answers about the build in words your team approved.",
    ],
  },
  steps: [
    {
      title: "It notices the doubt",
      body: "When a shopper switches between sizes or stays on the price, Crossword’s message over the chat button offers to say which size suits them.",
    },
    {
      title: "It asks about their hair",
      body: "How long and thick it is, and whether they brush it wet or dry.",
    },
    {
      title: "It matches the size",
      body: "A card in the chat sets their hair against the tool, a row for each point, and its verdict names the size.",
    },
    {
      title: "It says what the price buys",
      body: "What the build does, in your words, and before checkout, what can come back: an unused brush, within 30 days.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Tool specialist",
    role: "Matches a hair tool’s size to the shopper’s hair, and explains what its build does for the price.",
    partners: [
      {
        name: "Returns policy advisor",
        role: "Says what can come back before the shopper buys: an unused tool within 30 days, not a used one.",
      },
      {
        name: "Technique coach",
        role: "After the order, shows how to clean the brush, and how to brush wet hair gently.",
      },
    ],
  },
  voices: {
    ask: "Which size should I get?",
    replies: [
      {
        brand: "swayloom",
        text: "Tell me how long and thick your hair is. The Full gets through long or thick hair faster, and the Mini suits short hair, or a gym bag.",
      },
      {
        brand: "melloa",
        text: "Petal Flush comes in one size, 8 ml. If you’re between two shades, tell me your undertone, and a wrong shade swaps free.",
      },
      {
        brand: "doseline",
        text: "Each of our serums comes in one size, 30 ml. Tell me how often you’ll use it, and I’ll say how long a bottle lasts.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your tool pages, on desktop and phone",
      when: ["Switches between a tool’s sizes", "Stays on its price", "Asks about price, size, wet hair or dye"],
    },
    welcome: "Choosing between the Full and the Mini, or wondering what the price buys? Tell me about your hair, and I’ll say which suits it.",
    starters: ["Full or Mini?", "Why the rounded tips?", "Can I use it on wet hair?", "Will hair dye stain it?"],
    proactive: [
      {
        when: "The shopper stays on the price",
        says: "Wondering what $34 buys? The pins bend at a knot instead of pulling, and their rounded tips are molded on, so none can come off.",
      },
      {
        when: "The shopper switches between the Full and the Mini",
        says: "Size goes by how much hair you have: the Full for long or thick hair, the Mini for short hair or a bag. With a sensitive scalp, either works, brushed gently.",
      },
      {
        when: "The shopper taps Can I use it on wet hair?",
        says: "Yes, gently, from the ends up: wet hair is delicate. Let straight hair dry a bit first. Thick, curly hair is best detangled in the shower, with conditioner in.",
      },
      {
        when: "The shopper taps Will hair dye stain it?",
        says: "Fresh dye can mark any brush, so rinse it in warm, soapy water after you brush newly colored hair.",
      },
      {
        when: "The shopper adds the brush to the bag",
        says: "Before you check out: the small smooth dot on the handle is where the mold was filled, not a flaw. Unused, the brush can come back within 30 days; used, it can’t.",
      },
    ],
    goal: "The shopper buys the size that suits their hair, knowing what the brush does for its price and what can come back.",
    handoff:
      "Before checkout, the returns policy advisor says what can come back: an unused tool, within 30 days. After the order, the technique coach shows how to clean the brush. A question about hair loss or the scalp goes to a person on your team.",
    platforms: ["The chat on your product pages, on desktop and phone", "A card in the chat that matches the size to the shopper’s hair"],
    data: [
      "Each tool’s sizes and prices, and which hair each size is for",
      "How the build works: the pins, their tips, the vents",
      "Your returns rule for tools, word for word",
      "How to clean each tool",
    ],
    controls: [
      "Which hair each size is for",
      "What it says about the build, and that it never names another brand",
      "When it brings up the returns rule",
    ],
  },
  related: ["apparel-size-fit-advisor", "apparel-compare-two-sneakers", "apparel-final-sale-explained"],
  faq: [
    {
      q: "Does it run down cheaper brushes?",
      a: "No. It says what your tool does, in words your team approved, and never names or judges another brand’s.",
    },
    {
      q: "How does it pick the size?",
      a: "From what the shopper says about their hair: how long and thick it is. Your team sets which hair each size is for.",
    },
    {
      q: "What does it say about wet hair?",
      a: "What the American Academy of Dermatology advises: wet hair is delicate, so straight hair should dry a bit first, and thick, curly hair is best detangled in the shower with conditioner in, from the ends up.",
    },
    {
      q: "Does it explain the returns rule?",
      a: "Yes, before they buy, in your words: an unused tool can come back within 30 days, and a used one can’t, for hygiene.",
    },
    {
      q: "Can it answer questions about the scalp?",
      a: "It can say how to brush gently. A question about hair loss or a scalp condition goes to a person on your team, and the chat suggests a dermatologist.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your tools, sizes and care notes with your team, checks every answer against them, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
