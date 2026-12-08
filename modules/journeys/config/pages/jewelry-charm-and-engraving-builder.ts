import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-04, the charm and engraving builder (the board's "Custom Charm Station, Engraving & Shaker Builder", its
 * Custom Charm & Engraving Architect, AGENT-CUSTOM-01): on a Sunday afternoon, a school bus driver in Denver's
 * Sunnyside builds a gift for their mom on Keepside's personalize page, a Charm Bangle with an M and a J for their
 * kids, Maya and Jonah, and two lines for its tag. They ask the chat to fill a Shaker Heart: it hangs from a chain, so
 * it goes on the necklace, and the chat moves the letters over, the heart between them. They give the kids' birth
 * months, and a March crystal and an October one go in the heart. At Add to bag, the chat reads the piece back before
 * it's made, as engraved pieces are final sale: the tag says Jonnah, but they wrote Jonah. They pick Jonah, the tag's
 * line on the page changes, they lock it in, and the bag opens with the necklace, engraved and marked final sale. Shown
 * on Keepside; every brand, product and person is made up.
 *
 * Kept from the board: its trigger (the personalize page, a charm or a base, the engraving, a shaker), its previewer's
 * three steps (base, charms, engraving), its welcome's promise that everything will fit together, its three starters
 * (the base, the shaker, ideas for the engraving), its rule that a charm must suit its base, its engraving ideas (a
 * date, a short signature, a word), its check on spelling and dates before a piece is made, as it's final sale, with
 * "Ready to lock this text in?", and its hand-offs (a person for a chain the builder doesn't offer, the bag with the
 * final-sale tag). Its "Shaker Birthstones" become month crystals: Keepside's crystals aren't stones, and the FTC
 * counts "birthstone" for an imitation as deceptive unless "imitation" or "simulated" comes right before it (16 CFR
 * 23.25(b)). Its Heart & Butterfly, Hamsa & Evil Eye and Compass lockets become one Shaker Heart, and its crystal paw,
 * birthstone disc and charm bundles go, as does Ananda Soul, a real brand. Mine alone: the people, the prices, which
 * charm suits which base, the 14 characters a line, the tag on each piece, and the read-back that sets the tag against
 * what the shopper wrote in the chat. Keepside's final-sale rule for engraved pieces is its own, set on the brand.
 */
export const jewelryCharmAndEngravingBuilder: JourneyPage = {
  slug: "jewelry-charm-and-engraving-builder",
  seo: {
    title: "Check charms and engraving before a custom piece is made",
    description:
      "When a shopper builds a charm piece, Crossword checks each charm fits the base, fills a Shaker Heart, and reads the engraving back before the piece is made.",
  },
  h1: "Help shoppers build a charm piece, and catch a typo before it’s engraved",
  answer:
    "On a store’s charm builder, Crossword checks that each charm fits the base, and offers to move the charms to a base that takes them. It fills a Shaker Heart with the months the shopper names. Before an engraved piece goes in the bag, it reads the piece back, rings any word that doesn’t match what the shopper wrote, and says it’s final sale.",
  moment: {
    trigger: "On a Sunday afternoon, a school bus driver in Denver’s Sunnyside builds a charm bangle on Keepside’s personalize page, a gift for their mom.",
    state: "Wants an M and a J for their kids, Maya and Jonah, and two lines engraved on the tag.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "keepside-charm-bangle-mj",
    badges: ["Made to order"],
    // No on-page component in this journey: the shopper starts at the chat's button.
    inline: { title: "" },
    // Keepside's personalize page builds the piece in three steps, in place of the sizes. Its prices are made up, in
    // the board's gift tiers: a base, then $16 a letter and $24 for a Shaker Heart.
    builder: {
      bases: [
        { name: "Bangle", price: 22, art: "bangle", where: "On the tag" },
        { name: "Necklace", price: 26, art: "charm-necklace", where: "On the tag by the clasp" },
      ],
      prices: { letter: 16, shaker: 24 },
      max: 3,
      engraving: ["Love, Maya", "& Jonnah"],
      limit: 14,
      fine: "Engraving is free. Engraved pieces are final sale.",
      tag: "Final sale",
    },
    // Keepside's promo line: free shipping over $85.
    freeShipping: 85,
    context: "Personalize · Charm builder",
    placeholder: "Ask about charms, crystals or engraving",
    starters: ["Will my charms fit?", "Fill a Shaker Heart", "Ideas for the engraving"],
    note: "Made to order, ships in 5 to 7 business days",
    // The hero's loop: the piece read back, the name put right, then the bag.
    loop: { steps: [4, 5, 6], pace: 0.8 },
    // The still frame: the piece read back, the misspelled name ringed on its tag.
    poster: 4,
    steps: [
      {
        caption:
          "On a Sunday afternoon, a school bus driver in Denver’s Sunnyside builds a gift for their mom on Keepside’s Charm Bangle: an M and a J for their kids, Maya and Jonah, and two lines for the tag.",
        page: { items: 0 },
        time: "3:40 PM",
        hold: 2600,
      },
      {
        caption:
          "They tap Fill a Shaker Heart. It’s a glass heart with a crystal inside for each month, the chat says, and it hangs from a chain, so it goes on the necklace. It offers to move the letters over.",
        tap: "Fill a Shaker Heart",
        shopper: "Fill a Shaker Heart",
        agent:
          "A **Shaker Heart** is a glass heart with a crystal loose inside for each month you pick, up to three, for $24. It’s made to hang from a chain, so it goes on our Charm Necklace, not the bangle. Shall I move your M and J to a necklace, with the heart between them? It comes to $82.",
        chips: ["Move them over", "Keep the bangle"],
        page: { panel: "open" },
        time: "3:41 PM",
        hold: 3800,
      },
      {
        caption: "They tap Move them over. The page turns to the Charm Necklace, $82: the M, an empty Shaker Heart and the J. The engraving moves to the tag by the clasp.",
        tap: "Move them over",
        agent: "Done. Your M and J are on the necklace, either side of the heart, and your engraving is on the tag by the clasp. Whose birth months go inside?",
        page: { product: "keepside-charm-necklace-mj" },
        hold: 3200,
      },
      {
        caption: "They write that Maya’s birthday is in March and Jonah’s is in October. The heart on the page fills with a pale blue crystal and a pink one.",
        shopper: "Maya’s birthday is in March, and Jonah’s is in October.",
        agent: "Both are in the heart now: March’s crystal is pale blue and October’s is pink, loose so they move when it does.",
        chips: ["Add it to my bag", "Ideas for the engraving"],
        page: { product: "keepside-charm-necklace-mj-march-october" },
        time: "3:42 PM",
        hold: 3200,
      },
      {
        caption:
          "They tap Add it to my bag. Before it’s made, the chat reads the piece back, since engraved pieces are final sale. The tag says Jonnah, but they wrote Jonah.",
        tap: "Add it to my bag",
        agent: "We make it just for you, so it’s final sale. Your tag says **Jonnah**, but you wrote Jonah. Which is right?",
        // Its card fills the demo's window: rating buttons under it would push the question under the head.
        rating: false,
        card: {
          type: "piece",
          product: "keepside-charm-necklace-mj-march-october",
          rows: [
            ["Charms", "M, Shaker Heart, J"],
            ["Inside", "March, October"],
          ],
          engraving: ["Love, Maya", "& Jonnah"],
          flag: "Jonnah",
          verdict: "Final sale once it’s made",
        },
        chips: ["Jonah", "Jonnah"],
        time: "3:43 PM",
        hold: 4200,
      },
      {
        caption: "They tap Jonah. The tag’s second line on the page reads & Jonah now, and the chat asks once more before it’s locked in.",
        tap: "Jonah",
        shopper: "Jonah",
        agent: "Fixed. The tag’s second line reads “& Jonah” now. Ready to lock it in?",
        chips: ["Lock it in", "Change something"],
        page: { engraving: ["Love, Maya", "& Jonah"], bag: "ready" },
        hold: 3000,
      },
      {
        caption: "They tap Lock it in. The chat steps aside, and the bag opens with the Charm Necklace, engraved and marked final sale: $82.",
        tap: "Lock it in",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Charms that suit the piece they build, with no surprise once it’s made.",
      "Their engraving read back before it’s cut, a misspelled name caught.",
      "Final sale made plain before they pay, not after.",
    ],
    brand: [
      "Fewer engraved pieces remade for a typo, which you can’t resell.",
      "No orders for a charm the base can’t hold.",
      "Final sale said in your words before checkout, so fewer disputes later.",
    ],
  },
  steps: [
    {
      title: "It knows what fits",
      body: "From your catalog, it knows which charms each base takes. When a shopper wants one their base can’t hold, it says why and offers to move their charms to a base that can.",
    },
    {
      title: "It fills the Shaker Heart",
      body: "It asks whose months go inside, and the heart on the page fills with those crystals.",
    },
    {
      title: "It reads the piece back",
      body: "Before an engraved piece goes in the bag, a card lists its parts and shows the engraving as it will be cut. A word that doesn’t match what the shopper wrote is ringed.",
    },
    {
      title: "It locks it in",
      body: "Once the shopper confirms, the piece goes in the bag marked final sale, and the cart value concierge takes over.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Charm and engraving builder",
    role: "Builds a piece with the shopper from your catalog: a base, charms that suit it and a Shaker Heart’s crystals. It reads the engraving back and says it’s final sale before the piece goes in the bag.",
    partners: [
      {
        name: "Escalation agent",
        role: "Hands a request the builder can’t make, such as a longer chain, to a person on your team before the order is placed, with the piece so far.",
      },
      {
        name: "Policy agent",
        role: "Quotes your final-sale rule for engraved and custom pieces as you wrote it, and marks the order final sale.",
      },
      {
        name: "Cart value concierge",
        role: "Takes over in the bag once the piece is locked in, and says how far the order is from free shipping.",
      },
    ],
  },
  voices: {
    ask: "Can you engrave a date on it?",
    replies: [
      {
        brand: "keepside",
        text: "Yes, on the tag that comes with every piece you build: two lines of up to 14 characters, free. Engraved pieces are final sale, so I’ll read it back to you before we make it.",
      },
      {
        brand: "orewild",
        text: "We stamp it by hand at our bench, up to 10 characters inside a ring or on the back of a pendant, for $15. A stamped piece can’t come back, so I’ll read it back to you first.",
      },
      {
        brand: "arvell",
        text: "Yes. We engrave inside the band, up to 20 characters, free with any ring. An engraved ring can still be resized but can’t be returned, so check the date before you order.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your personalize page and the pages of your bases and charms, on desktop and phone",
      when: ["Opening the personalize page", "Adding a charm the base can’t hold", "Typing an engraving, or tapping Add to bag with one"],
    },
    welcome: "Building something personal? Pick a base, add charms or a Shaker Heart, and tell me who it’s for. I’ll make sure it all fits together, and that the engraving reads the way you mean it.",
    starters: ["Will my charms fit?", "Fill a Shaker Heart", "Ideas for the engraving"],
    proactive: [
      {
        when: "The shopper taps Will my charms fit?",
        says: "All our charms fit both bases except the Shaker Heart, which hangs from a chain, so it goes on the necklace. A bangle or a necklace holds up to three charms.",
      },
      {
        when: "The shopper taps Ideas for the engraving",
        says: "Short lines read best on a small tag: a date like 07.18.26, a signature like Love, Mom, or one word that means something, like brave. Each line holds 14 characters.",
      },
      {
        when: "The shopper adds a charm the base can’t hold",
        says: "That one’s made to hang from a chain, so it goes on the necklace. I can move your charms over, or you can keep the bangle without it.",
      },
      {
        when: "The shopper taps Add to bag with an engraving",
        says: "A quick check on spelling and dates: we make it just for you, so it’s final sale and can’t be returned. Ready to lock it in?",
      },
    ],
    goal: "The piece is built to fit, its engraving reads as the shopper meant, and they know it’s final sale before it’s made.",
    handoff:
      "A request the builder can’t make, such as a longer chain, goes to a person on your team before the order is placed. Once the piece is locked in, the cart value concierge takes over in the bag, with the order marked final sale.",
    platforms: ["The chat’s button on your personalize page", "Your chat, for checks and ideas", "Your site’s bag, with the final-sale tag"],
    data: [
      "Your bases and charms, with their prices",
      "Which charms each base can hold",
      "How many characters each engraved line holds",
      "Your final-sale rule for engraved and custom pieces, word for word",
    ],
    controls: [
      "Which charms go on which base",
      "The engraving ideas the chat offers",
      "What it reads back before a piece is locked in",
      "When it hands a request to a person on your team",
    ],
  },
  related: ["jewelry-gift-by-meaning", "apparel-final-sale-explained", "jewelry-limited-and-charity-drops"],
  faq: [
    {
      q: "How does it know a charm won’t fit?",
      a: "From your catalog: you mark which charms each base can hold. When a shopper adds one that doesn’t fit, such as a Shaker Heart on a bangle, the chat says why, and offers to move their charms to a base that takes it.",
    },
    {
      q: "Does it correct the spelling of names?",
      a: "It can’t know how a name is spelled, so it never changes one on its own. It compares the engraving with what the shopper wrote in the chat, flags a difference or a date that can’t be right, such as 02.30, and asks which they meant.",
    },
    {
      q: "When does it bring up final sale?",
      a: "Before an engraved or custom piece goes in the bag, in your policy’s words, with the piece read back in a card. The bag marks the piece final sale too, and the order carries the mark to your team.",
    },
    {
      q: "Can it call the crystals birthstones?",
      a: "Only real stones. Keepside’s crystals go by their month and color, as the FTC’s jewelry guides call it misleading to call an imitation a birthstone without “imitation” or “simulated” right before the word.",
    },
    {
      q: "What happens to a request the builder can’t make?",
      a: "A longer chain, a charm you don’t list or a font you don’t offer goes to a person on your team, with the piece as built so far, before anything is ordered.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team builds the journey from your builder, catalog and policies, checks every answer against them, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
