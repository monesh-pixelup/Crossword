import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-03, metals and stones explained (the board's "Metal Purity, Waterproofing & Gemstone Variance", its
 * Metal Purity & Gemstone Specialist, AGENT-MATERIAL-01): on a Tuesday evening, a swim coach in Denver's Globeville
 * reads what Orewild's River Pendant is made of. Beside the list, Crossword's Ask Block holds the questions people ask
 * about it. They ask whether they can swim in it, and the chat opens with the answer: best not, as chlorine, salt water
 * and sweat wear vermeil's gold and darken the silver under it; the finish is ringed on the list. Their last necklace
 * turned their neck green, so they ask about that: it can happen, from the copper in sterling silver and in 14k gold,
 * it's harmless and washes off, and there's no nickel in Orewild's silver or under its gold. Then whether their stone
 * will look like the photo: no two labradorites match, so the chat shows the four at Orewild's bench this week. They
 * pick No. 2, the page shows it, and it goes in the bag. Shown on Orewild; every brand, product and person is made up.
 *
 * Kept from the board: its trigger (25 seconds on the materials, or a question like "Can I shower in this?"), its four
 * starters (vermeil against plated and solid gold, water and sweat, sensitive skin and nickel, whether stones vary),
 * its welcome's question on how hard the shopper wears jewelry and any allergy, its point that vermeil should come off
 * to shower, swim or work out, its stones each their own, and its hand-offs (care, warranty, the bag). Its material
 * badge becomes the list of what the piece is made of, with Storybook's Ask Block beside it from the start, as on the
 * supplement label page. Its 22kt vermeil becomes Orewild's 14k (the maker's story page), and its "2.5 microns" goes
 * from the page: the FTC counts vermeil's 2.5 microns in pure gold, so a 14k coat must be thicker than that, and its
 * "standard 22kt gold-plated silver uses 1.5 microns" goes too, as no standard sets it (the FTC's gold electroplate
 * needs 0.175 microns). Its "completely nickel-free" 925 becomes Orewild's own alloy: sterling may hold copper or
 * nickel (Jewelers Mutual), and jewelers sometimes lay nickel under gold. Its "brass, stainless steel, sterling silver,
 * and gold vermeil are hypoallergenic and nickel-free" goes: Orewild sells neither brass nor steel, stainless steel can
 * hold nickel, and the chat never calls a piece hypoallergenic. Its copper-based pieces go, with the real brands they
 * name and their "trace skin absorption of copper", a health claim. Its "sterling silver resist water" goes: Jewelers
 * Mutual says to take silver off to shower or swim. Mine alone: the swim coach and their green neck, the River
 * Pendant's price, chain and sizes, and the four stones to pick from, which a store can offer when it photographs the
 * stones it has. Sources, read 3 Dec 2026: the FTC's Guides for the Jewelry Industry (16 CFR 23.3 to 23.5), Jewelers
 * Mutual on sterling silver, gold-plated jewelry, jewelry safety and labradorite, GIA on labradorite's play of colour,
 * and Nebraska Medicine on why jewelry turns skin green.
 */
export const jewelryMetalsAndStonesExplained: JourneyPage = {
  slug: "jewelry-metals-and-stones-explained",
  seo: {
    title: "Explain vermeil, tarnish and natural stones to shoppers",
    description:
      "When a shopper reads what a piece is made of, Crossword answers what water, sweat and skin do to it, and shows the natural stones in stock to pick from.",
  },
  h1: "Explain metals and stones honestly, and let shoppers pick their stone",
  answer:
    "Beside what a piece is made of, Crossword’s Ask Block lists the questions shoppers ask about it, from swimming in vermeil to green skin. Each opens the chat with a plain answer, and the part of the piece it’s about is ringed on the page. When natural stones vary, the chat shows the ones in stock, and the shopper picks the one they’ll get.",
  moment: {
    trigger: "On a Tuesday evening, a swim coach in Denver’s Globeville reads what Orewild’s River Pendant is made of.",
    state: "Wants a necklace to wear every day. Their last one turned their neck green.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "orewild-river-pendant",
    badges: ["Set by hand"],
    inline: { title: "Ask about the materials", at: "label" },
    // Beside what the piece is made of, the questions shoppers ask about it, each opening the chat.
    askBlock: ["What’s gold vermeil?", "Can I swim in it?", "Will it turn my skin green?", "Will my stone look like this?"],
    // The page's list of what the pendant is made of: Orewild's sterling (copper, no nickel), its 14k vermeil, the
    // stone and the chain, made at the bench of the maker's story page.
    label: {
      title: "What it’s made of",
      line: "Sterling silver under 14k gold vermeil, set with a natural labradorite.",
      materials: [
        { name: "Metal", value: "925 sterling silver", line: "92.5% silver, 7.5% copper" },
        { name: "Finish", value: "14k gold vermeil", line: "A thick coat of gold over the silver" },
        { name: "Stone", value: "Natural labradorite", line: "About 14 by 10 mm, each one its own" },
        { name: "Chain", value: "Gold vermeil, 18 in", line: "With a ring to wear it at 16 in" },
        { name: "Nickel", value: "None added", line: "Not in our silver or under the gold" },
        { name: "Made", value: "By hand in Denver", line: "At our bench on Santa Fe Drive" },
      ],
      side: [
        { title: "Set by hand", text: "Ruth Okafor and Dev Lindqvist set every stone at our bench." },
        { title: "Free replating", text: "If the gold wears through in its first year, we replate it free." },
        { title: "Ready to give", text: "Every piece ships in our linen pouch." },
      ],
    },
    context: "River Pendant · What it’s made of",
    placeholder: "Ask about the metal, the stone or care",
    note: "Free shipping over $100, in 3 to 5 business days",
    // The hero's loop: the four stones in the chat, the one picked, then the bag with it.
    loop: { steps: [3, 4, 5], pace: 0.8 },
    // The still frame: the four stones in the chat, the stone ringed on the list.
    poster: 3,
    steps: [
      {
        caption:
          "On a Tuesday evening, a swim coach in Denver’s Globeville reads what Orewild’s River Pendant is made of. Their last necklace turned their neck green. Crossword’s Ask AI block lists the questions people ask about it.",
        page: { items: 0 },
        time: "8:52 PM",
        hold: 2400,
      },
      {
        caption:
          "They tap Can I swim in it? The chat opens with a straight answer: best not, as chlorine, salt water and sweat can wear the gold. The finish is ringed on the list.",
        tap: "Can I swim in it?",
        shopper: "Can I swim in it?",
        agent:
          "Best not. Chlorine, salt water and sweat can wear the gold away and darken the silver under it, so take it off to swim, shower or work out. It’s **14k gold vermeil**, a thick coat of gold over sterling silver, and if it wears through in its first year, we replate it free.",
        chips: ["Will it turn my skin green?", "Will my stone look like this?"],
        page: { panel: "open", proof: "Finish" },
        time: "8:53 PM",
        hold: 3800,
      },
      {
        caption:
          "They tap Will it turn my skin green? The answer rings the metal: there’s a little copper in sterling silver and in 14k gold, and the green it can leave is harmless.",
        tap: "Will it turn my skin green?",
        agent:
          "It can, for some people. There’s a little copper in sterling silver, and in 14k gold too, and copper can leave a green mark where it meets sweat or lotion. The mark is harmless and washes off with soap and water. If nickel bothers your skin, there’s **no nickel** in our silver or under the gold.",
        chips: ["Will my stone look like this?", "How do I clean it?"],
        page: { proof: "Metal" },
        hold: 3800,
      },
      {
        caption: "They tap Will my stone look like this? No two labradorites match, so the chat shows the four at Orewild’s bench this week.",
        tap: "Will my stone look like this?",
        agent: "Not quite: no two labradorites match. Each has a gray body and its own flash of color, which shifts as it moves. These four are at our bench this week. Pick yours, and it’s the one we send.",
        // Its card fills the demo's window: rating buttons under it would push the question under the head.
        rating: false,
        card: {
          type: "styles",
          // Each tile shows the stone close up, in its rim: the whole pendant is too small to read on a tile.
          crop: [158, 94, 84, 112],
          options: [
            { name: "No. 1", product: "orewild-river-pendant", line: "Blue, as in the photo" },
            { name: "No. 2", product: "orewild-river-pendant-no2", line: "Green into gold" },
            { name: "No. 3", product: "orewild-river-pendant-no3", line: "Gold and orange" },
            { name: "No. 4", product: "orewild-river-pendant-no4", line: "Blue with violet" },
          ],
        },
        page: { proof: "Stone" },
        time: "8:54 PM",
        hold: 4000,
      },
      {
        caption: "They tap No. 2. The pendant beside the list turns to No. 2, the stone Orewild will send.",
        tap: "No. 2",
        shopper: "No. 2",
        agent: "Good choice. **No. 2** is on the page now, and it’s the stone we’ll send.",
        chips: ["Add it to my bag", "How do I clean it?"],
        page: { product: "orewild-river-pendant-no2", bag: "ready" },
        hold: 3200,
      },
      {
        caption: "They tap Add it to my bag. The chat steps aside, and the bag opens with the River Pendant, stone No. 2: $128.",
        tap: "Add it to my bag",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Plain answers on water, sweat and green skin, before they buy.",
      "The part of the piece each answer is about, ringed on the page.",
      "The stone they’ll get, picked from the ones in stock.",
    ],
    brand: [
      "Fewer returns from stones that didn’t look like the photo.",
      "Fewer “Can I shower in it?” emails, and fewer pieces back for replating.",
      "Every answer drawn from your materials and care guide, so none promises more than the metal can do.",
    ],
  },
  steps: [
    {
      title: "It sits beside the materials",
      body: "Next to what a piece is made of, Crossword’s Ask Block lists the questions shoppers ask about it. A tap opens the chat with the answer, from your materials and care guide.",
    },
    {
      title: "It answers plainly",
      body: "What chlorine, salt water and sweat do to vermeil and silver, why skin can turn green, and where nickel can hide, with the part it’s talking about ringed on the page.",
    },
    {
      title: "It shows the stones",
      body: "When no two stones match, it shows the ones in stock this week, from your photos, and the shopper picks the one they’ll get. The page shows it, and it goes in the bag.",
    },
    {
      title: "It hands off",
      body: "Questions on cleaning go to the care coach, and on how a finish wears and what replating covers, to the trust and warranty specialist.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Metals and stones specialist",
    role: "Explains what each piece is made of, from your materials list, says what water, sweat and skin do to it, and shows the natural stones in stock to pick from.",
    partners: [
      {
        name: "Care coach",
        role: "Takes questions on cleaning and storing a piece, such as how to clean labradorite without harming it.",
      },
      {
        name: "Trust and warranty specialist",
        role: "Takes questions on how a finish wears over the years, and what your replating promise covers.",
      },
      {
        name: "Cart and gift concierge",
        role: "Takes over in the bag once the shopper has picked, with free shipping and gift wrap.",
      },
    ],
  },
  voices: {
    ask: "Can I wear it in the shower?",
    replies: [
      {
        brand: "orewild",
        text: "Best take it off. Showers, pools and sweat wear the gold on vermeil and darken sterling silver over time. If the gold wears through in its first year, we replate it free.",
      },
      {
        brand: "keepside",
        text: "Yes. Our pieces are stainless steel, in gold tone or silver tone, and water won’t hurt the steel. Rinse it and dry it after a swim to keep it bright.",
      },
      {
        brand: "arvell",
        text: "Solid 14k gold takes water well, but soap and lotion leave a film that dulls a diamond, so take it off when you can. We clean it free whenever you visit.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Product pages, beside what each piece is made of, on desktop and phone",
      when: ["25 seconds or more on the materials", "A tap on a question in the Ask Block", "A question about water, skin or stones in the chat"],
    },
    welcome: "Comparing sterling silver, vermeil and solid gold? Tell me how you wear your jewelry and whether any metal bothers your skin, and I’ll say how this piece will hold up.",
    starters: ["What’s gold vermeil?", "Can I swim in it?", "Will it turn my skin green?", "Will my stone look like this?"],
    proactive: [
      {
        when: "The shopper taps What’s gold vermeil?",
        says: "Sterling silver coated in gold. In the US, a piece can only be called vermeil if the gold is 10k or more and holds as much gold as 2.5 microns of pure gold would. Ordinary gold plate can be far thinner.",
      },
      {
        when: "The shopper taps How do I clean it?",
        says: "Wash it in lukewarm water with a drop of mild soap, and dry it with a soft cloth. Never use an ultrasonic or steam cleaner, as labradorite can chip, and keep it in its pouch.",
      },
      {
        when: "The shopper has an allergy to a metal",
        says: "There’s no nickel in our silver, which is 92.5% silver and 7.5% copper, or under the gold. If you react to other metals, your doctor can tell you which are safe for you.",
      },
      {
        when: "The shopper wants it in solid gold",
        says: "We don’t make the River Pendant in solid gold. Vermeil looks the same at first; solid gold won’t wear through, but would cost several times as much.",
      },
    ],
    goal: "The shopper knows what the piece is made of, how to wear it, and which stone they’ll get.",
    handoff:
      "Questions on cleaning go to the care coach, and on how a finish wears and what replating covers, to the trust and warranty specialist. Once the shopper picks, the cart and gift concierge takes over in the bag.",
    platforms: ["The Ask Block beside the materials, on product pages", "Your chat, for answers and the stones in stock", "Your site’s bag"],
    data: [
      "Each piece’s materials: its metal, finish, stone and chain",
      "Your care guide and your replating promise",
      "Photos of the natural stones in stock, piece by piece",
      "Which stone goes with which order",
    ],
    controls: [
      "Which questions the Ask Block shows beside each piece",
      "What the chat may say about skin and allergies, word for word",
      "Whether shoppers can pick their stone, and for which pieces",
      "When it hands a question to a person on your team",
    ],
  },
  related: ["jewelry-shop-the-makers-story", "wellness-ingredient-proof", "beauty-ingredient-list-decoder"],
  faq: [
    {
      q: "What does it say vermeil is?",
      a: "What US rules say: sterling silver coated in gold of at least 10 karat, holding as much gold as a layer of pure gold 2.5 microns thick, about 100 millionths of an inch. Gold-plated pieces can carry far less, and solid gold is the same gold all the way through.",
    },
    {
      q: "Will it call a piece waterproof?",
      a: "No. It says what water does to each metal: chlorine, salt water and sweat can wear the gold on vermeil and plated pieces and darken silver, so it suggests taking them off to swim, shower or work out. Stainless steel takes water well, and a rinse after a swim keeps it bright.",
    },
    {
      q: "What does it say about sensitive skin?",
      a: "What your materials list shows, and no more. It names the metals in a piece, says where nickel can hide, such as in some sterling silver or under gold plating, and says which of your pieces hold none. It never calls a piece hypoallergenic, and suggests asking a doctor about an allergy.",
    },
    {
      q: "Why does jewelry turn skin green?",
      a: "Copper, which is in brass, in sterling silver and in most gold below 24 karat, can leave a green mark where it meets sweat or lotion. The mark is harmless and washes off with soap and water. Clear nail polish on the inside of a piece can stop it.",
    },
    {
      q: "Can shoppers pick their stone?",
      a: "If you photograph the stones you have, the chat shows them when a shopper asks whether theirs will match the photo, and the one they pick goes in their bag, so it’s the one you send. Without photos, it explains how natural stones vary.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team builds the journey from your materials, care guide and stone photos, checks every answer against them, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
