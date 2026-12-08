import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-05, stacks, layers and bridal party sets (the board's "Stacking, Layering & Bridal Party Bundle
 * Stylist", its Layering & Bundle Stylist, AGENT-STACK-01): at 8:40 PM on a Monday, a sign language interpreter in
 * Denver's Lowry has two of Keepside's Story Bangles in their bag, gifts for the two bridesmaids at their wedding in
 * June. They scroll down the bangle's page to Keepside's bridal party sets, 20% off three pieces or more, and a message
 * rises over the chat's button: a third piece takes 20% off all three. They tap to see the math: $76 for two, or $91.20
 * for three, so the third costs $15.20, and the order ships free. They'd like one for themselves, but they wear silver,
 * as their ring is white gold. The chat says the same bangle in silver tone still reads as a set and counts toward the
 * 20%, and rings that set on the page. One tap adds it, and the bag opens with all three, the 20% on a line of its own
 * and a gift box for each. Shown on Keepside; every brand, product and person is made up.
 *
 * Kept from the board: its trigger (two pieces that count in the bag, and the bridal party offer on the page), its tray
 * of the store's sets below the fold, its offer (20% off three bridal party pieces or more), its proactive message on
 * the promo math, its pairing of gold and silver, its one tap that adds the set with gift boxes, and its hand-offs (a
 * person for a custom chain length, the bag's agent once the set is in). Its wrist stack and layered necklaces stay in
 * the starters, the setup and the FAQ, as the styling video page already shows a stack to scale. Changed: the charms'
 * "Buy More, Save More" of up to 25% goes, to keep one offer; Stranded, a real brand, goes, as does the two-tone steel,
 * which Keepside doesn't make, so the same bangle in silver tone pairs the two finishes; the welcome and the starters
 * give way to the proactive message, as two bangles in the bag already point to the bridal party; the rewards points
 * go, as Keepside has no program. Mine alone: the people, the day, the sets and their prices, and a gift box for each
 * piece in a set.
 */
export const jewelryStacksAndBridalSets: JourneyPage = {
  slug: "jewelry-stacks-and-bridal-sets",
  seo: {
    title: "Show what a bridal party set saves, and pair its finishes",
    description:
      "When a shopper’s bag is one piece from your set price, Crossword shows the math once, pairs gold and silver so the pieces still match, and adds the set in one tap.",
  },
  h1: "Help shoppers turn two gifts into a set, and show what it saves",
  answer:
    "When a shopper’s bag is one piece from a set price, Crossword shows the math once: what the bag costs now, and what one more piece adds with the set’s saving. It pairs finishes so mixed metals still read as a set, rings that set on your page, and adds the rest in one tap, with the saving and the gift boxes in the bag.",
  moment: {
    trigger: "At 8:41 PM on a Monday, a sign language interpreter in Denver’s Lowry scrolls down Keepside’s Story Bangle page to its bridal party sets, two of the bangles in their bag.",
    state: "They’re buying gifts for the two bridesmaids at their wedding in June, and the set price starts at three pieces.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-story-bangle",
    // Two of the bangle in the bag from the start, one for each bridesmaid.
    qty: 2,
    badges: ["Best seller", "Expandable"],
    // Keepside's own sets below the fold, its examples of the bridal party price: 20% off three pieces or more. The
    // chat rings the set it puts together, and the bag names the offer on the set's line.
    inline: {
      title: "Bridal party sets",
      at: "below",
      line: "20% off 3 pieces or more, each in its own gift box",
      more: "See all sets",
      sets: [
        { name: "All gold tone", products: ["keepside-story-bangle", "keepside-story-bangle", "keepside-story-bangle"], price: 91.2 },
        { name: "Mixed metals", products: ["keepside-story-bangle", "keepside-story-bangle", "keepside-story-bangle-silver"], price: 91.2 },
        { name: "Party of four", products: ["keepside-story-bangle", "keepside-story-bangle", "keepside-story-bangle", "keepside-story-bangle"], price: 121.6 },
      ],
      offer: { name: "Bridal party, 20% off", note: "A gift box for each piece" },
    },
    // Rises once the shopper reaches the sets with two pieces in the bag: the board's promo math, in a line.
    nudge: { text: "Hi!\nShopping for a bridal party? A third piece takes 20% off all three.", ctas: ["Ask me anything", "Show me the math"], at: 1 },
    // Keepside's promo line: free shipping over $85.
    freeShipping: 85,
    context: "Bridal party sets · Story Bangle",
    placeholder: "Ask about sets, finishes or gift boxes",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: the math, the silver one paired with the gold, then the bag.
    loop: { steps: [2, 3, 4], pace: 0.8 },
    // The still frame: the set in the chat, the silver one beside the two in the bag.
    poster: 3,
    steps: [
      {
        caption:
          "At 8:40 PM on a Monday, a sign language interpreter in Denver’s Lowry has two of Keepside’s Story Bangles in their bag, $38 each, gifts for the two bridesmaids at their wedding in June.",
        page: { items: 2 },
        time: "8:40 PM",
        hold: 2600,
      },
      {
        caption:
          "They scroll down to Keepside’s bridal party sets: 20% off three pieces or more, each in its own gift box. With two pieces in the bag, a message rises over the chat’s button: a third takes 20% off all three.",
        page: { fit: "ask" },
        time: "8:41 PM",
        hold: 3400,
      },
      {
        caption: "They tap Show me the math. The chat opens with it: $76 for two, or $91.20 for three, so the third costs $15.20, and the order ships free.",
        tap: "Show me the math",
        agent:
          "Your two Story Bangles come to $76. Add a third, and all three are **20% off**: $91.20, so the third costs you **$15.20**. Over $85, the order ships free, and each piece comes in its own gift box.",
        chips: ["Add a third", "Just the two"],
        page: { panel: "open" },
        hold: 3800,
      },
      {
        caption:
          "They’d like one too, but they wear silver: their ring is white gold. The same bangle in silver tone still reads as a set, the chat says, and counts toward the 20%. It rings that set on the page.",
        shopper: "One for me too! But I wear silver, my ring’s white gold. Will mine look odd?",
        agent:
          "Not at all. It’s the same bangle and charms, so the three still read as a set, and silver tone, the steel’s own color, sits close to white gold. It counts toward the 20%:",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "set",
          title: "Your bridal party set",
          rows: [
            { product: "keepside-story-bangle", qty: 2, who: "Your bridesmaids", bag: true },
            { product: "keepside-story-bangle-silver", who: "You" },
          ],
          offer: "Bridal party, 20% off",
          off: 0.2,
          button: "Add the silver one",
        },
        page: { set: "Mixed metals" },
        time: "8:42 PM",
        hold: 4200,
      },
      {
        caption:
          "They tap Add the silver one. The chat steps aside, and the bag opens with all three: the 20% on a line of its own, a gift box for each piece, and $91.20 with free shipping.",
        tap: "Add the silver one",
        page: { panel: "closed", cart: "open", items: 3, added: ["keepside-story-bangle-silver"] },
        hold: 3200,
      },
    ],
  },
  value: {
    shopper: [
      "The set price worked out for what’s already in their bag, before checkout.",
      "Gold and silver paired so the pieces still look like a set.",
      "The rest of the set in the bag in one tap, each piece boxed to give.",
    ],
    brand: [
      "Bigger orders that shoppers choose, from a price they can see.",
      "Your set offer in front of the shoppers it’s for, at the moment it applies.",
      "One message when a set is in reach, not a run of pop-ups.",
    ],
  },
  steps: [
    {
      title: "It sees a set taking shape",
      body: "With two pieces that count toward a set in the bag, and the shopper at your sets, one message rises over the chat’s button.",
    },
    {
      title: "It shows the math",
      body: "What the bag costs now, what one more piece adds at your set price, and whether shipping turns free, in plain numbers.",
    },
    {
      title: "It pairs the finishes",
      body: "When a shopper wants another finish, it says how the pieces still go together, and rings that set on your page.",
    },
    {
      title: "It adds the set",
      body: "One tap puts the rest in the bag, the saving on a line of its own and a gift box for each piece. The cart value concierge takes over from there.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Layering stylist",
    role: "Pairs pieces that go together, for a wrist stack, layered chains or a bridal party, from your catalog. It works out what your set price saves on what’s in the bag, and adds the set in one tap.",
    partners: [
      {
        name: "Escalation agent",
        role: "Hands a request the stylist can’t settle, such as a custom chain length, to a person on your team, with the pieces picked so far.",
      },
      {
        name: "Cart value concierge",
        role: "Takes over in the bag once the set is in, with its saving, the gift boxes and how far the order is from free shipping.",
      },
    ],
  },
  voices: {
    ask: "Can I mix gold and silver?",
    replies: [
      {
        brand: "keepside",
        text: "Yes! Our bangles come in gold tone and silver tone, and the same bangle in both still looks like a set. Stack one of each, or give your bridesmaids each their own.",
      },
      {
        brand: "orewild",
        text: "Yes. Our vermeil is 14k gold over the same sterling as our silver pieces, so the two wear alike and sit well together on one hand.",
      },
      {
        brand: "arvell",
        text: "Yes. Many of our clients wear yellow gold beside white gold or platinum, and a two-tone band joins the two. We can show you both side by side before you choose.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages and your section of sets, on desktop and phone",
      when: ["Two pieces that count toward a set in the bag", "Reaching your sets below the fold", "Looking at chains of more than one length"],
    },
    welcome: "Building a wrist stack, layering chains, or gifting a bridal party? Tell me who it’s for, and I’ll pair pieces that go together, at your set price when it applies.",
    starters: ["Build a 3-piece wrist stack", "Layer necklaces without tangling", "Bridal party sets"],
    proactive: [
      {
        when: "Two pieces that count toward a set are in the bag, and the shopper reaches your sets",
        says: "Shopping for a bridal party? A third piece takes 20% off all three.",
      },
      {
        when: "The shopper taps Build a 3-piece wrist stack",
        says: "Start with the bangle you love most, then add two with fewer charms, so the stack doesn’t look bulky. The same bangle in gold and silver tone still looks like a set.",
      },
      {
        when: "The shopper taps Layer necklaces without tangling",
        says: "Pick different lengths, such as 16 and 18 inches, and different chains, so each one hangs on its own and they tangle less. Put the piece you love most on the longest.",
      },
      {
        when: "The shopper adds a set",
        says: "All three are in your bag at 20% off, each in its own gift box, and the order ships free.",
      },
    ],
    goal: "The shopper leaves with pieces that go together at your set price, often one more than they came for, because they chose it.",
    handoff:
      "A request the stylist can’t settle, such as a custom chain length, goes to a person on your team. Once a set is in the bag, the cart value concierge takes over, with the saving and the gift boxes.",
    platforms: ["The chat’s button on your product pages", "Your section of sets below the fold", "Your site’s bag, with the set’s saving"],
    data: [
      "Your sets and the rule behind your set price, such as 20% off three pieces or more",
      "Which pieces come in which finishes",
      "Your chain lengths and bangle sizes",
      "Your gift box rule",
    ],
    controls: [
      "When the set’s math shows, and how often",
      "Which pieces the chat pairs, and in which finishes",
      "Whether it suggests one more piece at all",
      "When it hands a request to a person on your team",
    ],
  },
  related: ["jewelry-styling-video-to-stack", "beauty-morning-and-night-routine", "jewelry-gift-finder-quiz"],
  faq: [
    {
      q: "Does it push shoppers to buy more?",
      a: "It shows the math once, when the bag is one piece from your set price, and the shopper decides. If they want just the two, it doesn’t ask again.",
    },
    {
      q: "Which pieces count toward a set?",
      a: "Whatever your offer says. Keepside’s counts any three pieces or more in one order, so the chat works out the price from what’s already in the bag, and the bag takes the saving off on a line of its own.",
    },
    {
      q: "Can it mix gold and silver?",
      a: "Yes, from what you sell. It pairs the same piece in two finishes, so they still read as a set, and says which finish suits a shopper who tells it what they wear, such as a white gold ring.",
    },
    {
      q: "Does it build wrist stacks and layered necklaces too?",
      a: "Yes. For a wrist, it starts from one bangle and adds lighter ones. For necklaces, it pairs different lengths and chains, so each one hangs on its own and they tangle less. A custom chain length goes to a person on your team.",
    },
    {
      q: "What about gift boxes?",
      a: "The chat says what your rule is. Keepside puts each piece in a bridal party set in its own gift box, and the bag says so under the set’s saving.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team builds the journey from your catalog, sets and offers, checks every answer against them, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
