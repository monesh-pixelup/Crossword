import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry BOFU-05, care add-ons and a gift ready to give (the board's "Polishing Cloth, Travel Case & Meaningful Add-On
 * Cross-Sell", its "Care Kit & Meaningful Add-On Advisor", AGENT-CROSSSELL-01): at 12:35 PM on a Tuesday, a speech
 * therapist in Denver's Valverde puts Keepside's Birth Month Drop in the bag, gold tone with May's green crystal, $42,
 * a holiday gift for their best friend. With one piece in the bag, Crossword's shelf rises under it with the care that
 * piece's finish needs: gold tone is a plating over steel and rubbing wears it, so a plain Care Cloth, $6, and a Travel
 * Case, $16, that keeps a chain from tangling. Their friend already has a polishing cloth, so they tap the shelf's
 * question on one: not on gold tone, the chat says, as the polish in it can rub a plating thin, and a card sets out how
 * to care for gold tone. They type that their friend is a travel nurse who changes cities every few months; for her the
 * case is worth it, and Keepside can pack the necklace in it, inside the gift box. They add both: $64, with $4.95
 * shipping. Every brand, product, price and person is made up.
 *
 * Kept from the board: its trigger (one piece in the bag drawer, a gift), its shelf of add-ons in the bag drawer, one
 * tap each (here Crossword's shelf, in the look of its dynamic components), care matched to what the piece is made of
 * and its reasons (wiping a piece after wearing lifts the oils that dull it; a case keeps it apart, cool and dry), its
 * welcome's idea and its first two chips (in the setup), and its hand-offs: the new subtotal to the cart and gift
 * concierge (its AGENT-THRESHOLD-01) and the delivery concierge (its AGENT-SHIP-01). Changed: its metals (sterling,
 * brass, vermeil) become Keepside's gold tone, a plating over steel, so the cloth is a plain one with no polish in it;
 * its gift box becomes the box Keepside puts in every order, so the gift-ready add is the case, with the necklace
 * packed in it; its $10 giftable favorites with a $35 spend are a real brand's, so they're left out, and the third
 * starter asks which care suits the piece. What a polishing cloth does to a plating, from Jewelers Mutual, "How to
 * Clean Gold-Plated Jewelry" (18 Oct 2024: treated cloths are mildly abrasive, so use light pressure on a plating; a
 * soft pouch or box keeps off scratches), Jewelers Mutual, "How to Store Jewelry" (22 Jul 2026: oils and sweat lead to
 * tarnish and discoloration; compartments keep pieces apart and untangled) and Fire Mountain Gems, "All You Need to
 * Know About Jewelry Cleaners and Polishers" (treated cloths aren't for plated pieces, as they can rub the finish off),
 * all read 3 Dec 2026. Mine alone: the shopper and their friend, the shelf's two questions, the cloth and the case and
 * their prices, the bar in the case, and the necklace packed in it.
 */
export const jewelryCareKitAndGiftReadyAddOn: JourneyPage = {
  slug: "jewelry-care-kit-and-gift-ready-add-on",
  seo: {
    title: "Care add-ons matched to the piece, and a gift ready to give",
    description:
      "When one piece is in the bag, Crossword offers the care its finish needs, warns before a cloth that would wear it, and gets the gift packed ready to give.",
  },
  h1: "Offer the care a piece needs, and send the gift ready to give",
  answer:
    "When a shopper has one piece in the bag, Crossword’s shelf under it offers what that piece’s finish needs: a plain cloth for a plated piece, a case for a chain. In the chat, it says what would wear the finish, and asks your team to pack the piece in its case, inside your gift box, so the gift arrives ready to give.",
  moment: {
    trigger: "At 12:35 PM on a Tuesday, a speech therapist in Denver’s Valverde has one piece in Keepside’s bag: a $42 gold-tone necklace for their best friend.",
    state: "They want it to arrive ready to give, and don’t know how gold tone should be cared for.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-birth-month-drop-may",
    badges: ["Birth months", "Gift box included"],
    // Crossword's shelf in the bag, under the one piece in it: the care its finish needs, each with an Add button, and
    // the line it folds to once they're in.
    inline: {
      title: "Keep it bright",
      at: "cart",
      addons: ["keepside-care-cloth", "keepside-travel-case"],
      done: "Care Cloth and Travel Case added. The necklace ships in its case.",
    },
    context: "Your bag · Birth Month Drop",
    placeholder: "Ask about care or cases",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: the shelf rising under the necklace, the answer on the polishing cloth, then the case.
    loop: { steps: [1, 2, 3], pace: 0.75 },
    // The still frame: the card on caring for gold tone in the chat, beside the bag and its shelf.
    poster: 2,
    steps: [
      {
        caption:
          "At 12:35 PM on a Tuesday, a speech therapist in Denver’s Valverde puts Keepside’s Birth Month Drop in the bag: gold tone, with May’s green crystal, $42, a holiday gift for their best friend.",
        tap: "Add to bag",
        page: { cart: "open", items: 1 },
        time: "12:35 PM",
        hold: 2800,
      },
      {
        caption:
          "With one piece in the bag, Crossword’s shelf rises under it with the care that finish needs. Gold tone is a plating, and rubbing wears it, so it offers a plain Care Cloth, $6, and a Travel Case, $16, that keeps a chain from tangling.",
        agent:
          "Gold tone is a plating, and rubbing wears it thin. A wipe with a soft cloth keeps it bright, and a case keeps the chain from tangling.",
        chips: ["Can I use a polishing cloth?", "About the case"],
        page: { fit: "ask" },
        hold: 3600,
      },
      {
        caption:
          "Their friend already has a polishing cloth, so they tap Can I use a polishing cloth? Not on gold tone, the chat says, as the polish in it can rub a plating thin. A card sets out how to care for gold tone, and that Keepside covers the plating for a year.",
        tap: "Can I use a polishing cloth?",
        agent:
          "Not on gold tone, I’m afraid. A polishing cloth has polish in it, which can rub a plating thin. Our **Care Cloth** is plain microfiber, with nothing in it, so it’s safe on gold tone:",
        card: {
          type: "fit",
          title: "Caring for gold tone",
          rows: [
            ["After wearing", "A wipe with a plain cloth"],
            ["Polishing cloths", "Not on gold tone"],
            ["Between wears", "In a case, on its own"],
          ],
          verdict: "Plating and clasps covered for a year",
        },
        chips: ["Add the cloth · $6", "About the case"],
        page: { panel: "open" },
        time: "12:36 PM",
        hold: 4600,
      },
      {
        caption:
          "They type that their friend is a travel nurse who changes cities every few months. For her, the case is worth it, the chat says: the chain hooks onto a bar inside, so it can’t knot, and Keepside can pack the necklace in it, inside the gift box.",
        shopper: "It’s for my best friend. She’s a travel nurse, so she changes cities every few months. Is the case worth it?",
        agent:
          "For her, yes. The chain hooks onto a bar inside, so it can’t knot, and the lining keeps the crystal off her other pieces. We can pack the necklace in the case, inside our gift box, so it’s ready to give.",
        chips: ["Add both · $22", "Just the cloth · $6"],
        match: "Add both · $22",
        time: "12:37 PM",
        hold: 4400,
      },
      {
        caption: "They tap Add both. The cloth and the case join the bag, and the chat confirms the necklace ships in its case: $64, with $4.95 shipping.",
        tap: "Add both · $22",
        agent: "Both are in your bag! We’ll pack the necklace in its case, inside the gift box. Your bag is **$64**, plus $4.95 shipping.",
        chips: ["Check out · $64"],
        match: "Check out · $64",
        page: { added: ["keepside-care-cloth", "keepside-travel-case"], items: 3, fit: "done" },
        hold: 3400,
      },
      {
        caption: "The chat steps aside. The bag holds the necklace, the cloth and the case, and Crossword’s shelf folds to one line: the necklace ships in its case.",
        page: { panel: "closed" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Care matched to what the piece is made of, before it’s worn.",
      "A warning before a cloth that would wear the finish.",
      "A gift that arrives in its case, ready to give.",
    ],
    brand: [
      "A little more in each gift bag, from things the piece needs.",
      "Fewer worn finishes in the first year.",
      "Your care advice, given at the bag.",
    ],
  },
  steps: [
    {
      title: "It reads what the piece is made of",
      body: "When a piece goes in the bag, Crossword reads its finish from your catalog: plated, solid metal or plain steel.",
    },
    {
      title: "It offers what that finish needs",
      body: "Its shelf in the bag offers the care to match, such as a plain cloth for a plating, and a case for a chain or a shopper who travels. A piece that needs nothing gets nothing.",
    },
    {
      title: "It answers care questions",
      body: "In the chat, it says what wears the finish and what doesn’t, from your care guide, and names the cloth that is safe on it.",
    },
    {
      title: "It gets the gift ready",
      body: "One tap adds an item. It can ask your team to pack the piece in its case, inside your gift box, and passes the new subtotal on for shipping.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Care and add-on advisor",
    role: "Reads what the piece in the bag is made of, offers the care that finish needs, answers care questions and gets the gift ready.",
    partners: [
      {
        name: "Cart and gift concierge",
        role: "Takes the new subtotal, and answers if the shopper asks how far they are from free shipping.",
      },
      {
        name: "Delivery and duties concierge",
        role: "Takes the bag to checkout, with the add-ons and the packing request in it.",
      },
    ],
  },
  voices: {
    ask: "Do I need a polishing cloth?",
    replies: [
      {
        brand: "keepside",
        text: "Not one with polish in it, as that can rub gold tone thin. A plain, soft cloth after wearing keeps it bright. Ours is $6, or any clean microfiber cloth will do.",
      },
      {
        brand: "orewild",
        text: "For sterling silver, yes: our polishing cloth, $14, lifts tarnish. Keep it off vermeil, though, as polish wears the gold. A plain soft cloth is best there.",
      },
      {
        brand: "arvell",
        text: "You don’t need one for solid gold. Bring it in when you visit, and we’ll clean it and check the setting for free.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your bag drawer, under the piece, and the chat, on desktop and phone",
      when: ["One piece in the bag, under your free-shipping line", "The bag’s gift option is on", "Asks about care, cases or gift boxes in the chat"],
    },
    welcome: "Want your new piece to stay bright longer, or to arrive in its own travel case, ready to give?",
    starters: ["Add a care cloth", "Add a travel case", "What care suits my piece?"],
    proactive: [
      {
        when: "A plated piece in the bag",
        says: "Gold tone is a plating over steel, and rubbing wears it thin. A wipe with a soft cloth after wearing keeps it bright.",
      },
      {
        when: "A chain or a gift in the bag",
        says: "A travel case keeps a chain from tangling, and we can pack the piece in it, inside our gift box.",
      },
      {
        when: "A silver-tone piece in the bag",
        says: "Silver tone is the steel’s own color, with no plating to wear, so it needs no special cloth. A case still keeps it from scratching.",
      },
      {
        when: "An add goes in",
        says: "Added! Your bag is $64, and shipping is $4.95, or free over $85.",
      },
    ],
    goal: "The gift arrives cared for and ready to give, and the bag grows by what the piece needs.",
    handoff:
      "Once an add goes in, the cart and gift concierge takes the new subtotal, and answers if the shopper asks how far they are from free shipping. At checkout, the delivery and duties concierge takes the bag, with the add-ons and the packing request in it.",
    platforms: ["Your bag drawer", "The chat on every page", "Your catalog, with each piece’s finish", "Your order notes, for packing"],
    data: [
      "What each piece is made of: plated, solid metal or plain steel",
      "Your care products and cases, with their prices",
      "Your care guide, in your words",
      "Your packing options: the gift box, and a piece packed in its case",
    ],
    controls: [
      "Which add-ons it may offer for each finish",
      "How many it shows at once, and the most an add may cost",
      "Whether it offers to pack the piece in its case",
      "What it says about care",
    ],
  },
  related: ["jewelry-free-shipping-and-gift-wrap", "beauty-minis-and-split-pay", "apparel-care-tips-and-drops"],
  faq: [
    {
      q: "How does it choose what to offer?",
      a: "From what the piece is made of and who it’s for: a plain cloth for a plated piece, a polishing cloth for sterling silver, a case for a chain or a shopper who travels. A piece that needs nothing gets nothing.",
    },
    {
      q: "Will it tell shoppers not to use a polishing cloth?",
      a: "Where your pieces are plated, yes: a cloth with polish in it can rub a plating thin. It says what to use instead, from your care guide.",
    },
    {
      q: "Can it ask us to pack the piece in its case?",
      a: "If your team packs that way, it adds the request to the order, so the gift arrives in its case, inside your gift box.",
    },
    {
      q: "Does it push shoppers toward free shipping?",
      a: "No. It says the new subtotal and what shipping costs. If the shopper asks how far they are from your free-shipping line, the cart and gift concierge answers.",
    },
    {
      q: "Where does the shelf appear?",
      a: "In your bag drawer, under the piece, on desktop and phone, when one piece is in the bag or the gift option is on. Each add-on goes in with one tap.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your bag, your catalog’s finishes and your care guide, picks with you the add-ons it may offer for each, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
