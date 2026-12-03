import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry BOFU-02, final-sale rules (the board's "Final-Sale Rules (Engraved, Pierced, International)", its "Return &
 * Final-Sale Policy Advisor", AGENT-POLICY-01): at 9:15 PM on a Thursday, a court reporter in Denver's Berkeley puts
 * Birth Month Studs with December's sky blue crystal in Keepside's bag, for their wife's birthday, beside a Message
 * Cuff engraved "Always you", which Keepside's bag marks final sale, and a Four-Leaf Clover Bangle: $98. Earrings are
 * final sale too, for hygiene, but the bag doesn't say so, so Crossword's button rises under Checkout to say it.
 * Tapped, the chat goes through the bag piece by piece in a card: the cuff and the studs are final sale, the clover
 * bangle can come back until January 15 (Keepside's holiday window), and a refund costs the $5 return label, unless a
 * piece arrives damaged or wrong. They ask what happens if the studs bother her ears: they couldn't come back, so the
 * chat offers her December crystal on a Birth Month Bangle, which can. They swap, the button folds away, and the bag is
 * $106, with only the cuff final sale. Every brand, product, price and person is made up.
 *
 * Kept from the board: its triggers (earrings or an engraved piece in the bag; the store's returns link stays at the
 * bag's foot, and an address abroad is in the setup), its badge under the checkout button, made Storybook's Button and
 * written from what this bag holds, honest terms piece by piece, the hygiene and engraving exclusions, the return fee
 * said before payment, its welcome and three starters (in the setup), and the hand-offs to the charm and engraving
 * builder and the sizing specialist when an engraving or a size is in doubt (its AGENT-CUSTOM-01 and AGENT-SIZING-01),
 * and to the delivery and duties concierge at checkout (its AGENT-SHIP-01). Changed: its badge's words ("30-Day Returns
 * on Eligible Items | Final-Sale Exceptions Apply") become a line on the one final-sale piece the bag doesn't mark. Its
 * international rules and return fees are two real brands', so Keepside's are its own: a $5 label off a refund, free
 * for a damaged or wrong piece, and store credit for orders abroad (in the setup and the FAQ, as international delivery
 * has its own page). Keepside's holiday window (orders from Nov 1 to Dec 15 come back until Jan 15) was set on the
 * limited drops page from the board's first brand. Clearance, body jewelry and charity pieces aren't in this bag, so
 * they stay in the rules and the FAQ. Mine alone: the shopper, the bag, the studs and their drawing, the label fee, and
 * the swap to a piece that can come back.
 */
export const jewelryFinalSaleRules: JourneyPage = {
  slug: "jewelry-final-sale-rules",
  seo: {
    title: "Say which pieces are final sale before the shopper pays",
    description:
      "Crossword reads the bag before checkout and says which pieces are final sale and why, until when the rest can come back, and what a return costs.",
  },
  h1: "Say what can’t come back before the shopper pays",
  answer:
    "When a shopper’s bag holds a final-sale piece your bag doesn’t mark, such as earrings, Crossword’s button under Checkout says so in a line. Tapped, the chat goes through the bag piece by piece: what can’t come back and why, until when the rest can, and what a return costs. If the shopper has doubts about a final-sale piece, it offers one that can come back.",
  moment: {
    trigger:
      "At 9:15 PM on a Thursday, a court reporter in Denver’s Berkeley has three birthday gifts for their wife in Keepside’s bag, one an engraved cuff the bag marks final sale.",
    state: "Hasn’t read Keepside’s returns policy, and assumes the studs can go back if she doesn’t like them.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-birth-month-studs-december",
    badges: ["Birth months", "Gift box included"],
    inline: { title: "" },
    // Keepside's own link at the foot of the bag and its tag on the engraved cuff, and Crossword's button that rises
    // under Checkout for the one final-sale piece the bag doesn't mark: the studs, as earrings.
    returnsLink: "Returns and exchanges",
    checkoutDoor: "The studs are final sale too. Why?",
    bagTags: { "keepside-message-cuff": "Final sale" },
    context: "Your bag · 3 pieces",
    placeholder: "Ask about returns or final sale",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: Crossword's button rising under Checkout, the bag piece by piece in the chat, then the shopper's
    // doubt and the piece that can come back. The swap and the bag after it are too long for the loop's 15 seconds.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: what can come back, in the chat.
    poster: 2,
    steps: [
      {
        caption:
          "At 9:15 PM on a Thursday, a court reporter in Denver’s Berkeley puts Birth Month Studs with December’s sky blue crystal in Keepside’s bag, for their wife’s birthday. The bag holds a Message Cuff engraved “Always you”, which Keepside marks final sale, and a Four-Leaf Clover Bangle: $98.",
        tap: "Add to bag",
        page: { cart: "open", added: ["keepside-message-cuff", "keepside-clover-bangle"], items: 3 },
        time: "9:15 PM",
        hold: 3000,
      },
      {
        caption:
          "Crossword reads the bag. Earrings can’t come back once they ship, so the studs are final sale too, but the bag doesn’t say so. Its button rises under Checkout to say it.",
        page: { fit: "ask" },
        hold: 3000,
      },
      {
        caption:
          "They tap it. The chat goes through the bag piece by piece: the cuff and the studs are final sale, the clover bangle can come back until January 15, and a refund costs the $5 return label.",
        tap: "The studs are final sale too. Why?",
        agent:
          "Earrings can’t come back once they ship, for hygiene, even unworn, so your **studs** are final sale, like the engraved **cuff**. The **clover bangle** can come back until **Jan 15**, as you’re ordering before Dec 15:",
        card: {
          type: "fit",
          title: "What can come back",
          rows: [
            ["Message Cuff, engraved", "Final sale"],
            ["Birth Month Studs", "Final sale"],
            ["Four-Leaf Clover Bangle", "Until Jan 15"],
            ["A refund", "Less the $5 label"],
          ],
          verdict: "Damaged or wrong pieces come back free",
        },
        chips: ["Can she exchange them?", "Check my engraving", "Check out · $98"],
        match: "Check out · $98",
        page: { panel: "open", fit: "done" },
        time: "9:16 PM",
        hold: 4200,
      },
      {
        caption:
          "They type that she has never worn gold tone: what if the studs bother her ears? They couldn’t come back, the chat says, and it offers her December crystal on a bangle that can.",
        shopper: "She’s never worn gold tone. What if the studs bother her ears?",
        agent:
          "Then I’m sorry, but they couldn’t come back. If you’re not sure, her December crystal also comes on our **Birth Month Bangle**, $36, and that one can come back until Jan 15. Swap the studs for it?",
        card: { type: "product", product: "keepside-birth-month-bangle-december", note: "Can come back until Jan 15" },
        chips: ["Swap for the bangle · $36", "Keep the studs"],
        match: "Swap for the bangle · $36",
        time: "9:17 PM",
        hold: 4400,
      },
      {
        caption:
          "They swap. The bangle takes the studs’ place in the bag, and Crossword’s button folds away. The chat sums up: $106, and only the engraved cuff is final sale.",
        tap: "Swap for the bangle · $36",
        agent: "Swapped! Her December crystal is on the bangle now. Your bag is **$106**: the engraved cuff is final sale, and both bangles can come back until Jan 15.",
        chips: ["Check out · $106"],
        match: "Check out · $106",
        page: { product: "keepside-birth-month-bangle-december", fit: "hidden" },
        hold: 3600,
      },
      {
        caption: "The chat steps aside. The bag holds the December bangle, the cuff marked final sale and the clover bangle: $106, with free shipping.",
        page: { panel: "closed" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Each piece’s return rule, read from their own bag before they pay.",
      "Why a piece is final sale, and what a return costs, in plain words.",
      "A piece that can come back, offered when they doubt one that can’t.",
    ],
    brand: [
      "Fewer refund disputes over rules the shopper never read.",
      "Final-sale pieces sold to shoppers who know it, or swapped for ones that can come back.",
      "Fewer tickets after the holidays about fees and final sale.",
    ],
  },
  steps: [
    {
      title: "It reads the bag",
      body: "When the bag holds a piece your rules make final sale, Crossword checks whether your bag already says so: an engraved piece you tag, say, or earrings you don’t.",
    },
    {
      title: "It says so in a line",
      body: "Its button under your Checkout button names what your bag doesn’t, here that the studs are final sale too, and folds away if that piece leaves the bag.",
    },
    {
      title: "It goes through the bag",
      body: "Tapped, the chat lists each piece with its rule, the date the rest can come back by and what a return costs, from the rules you set.",
    },
    {
      title: "It offers a way out",
      body: "If the shopper doubts a final-sale piece, it offers one like it that can come back, from the products you allow, and swaps it in the bag.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Returns policy advisor",
    role: "Reads the bag against your final-sale rules and says, before payment, what can’t come back and why, until when the rest can, and what a return costs.",
    partners: [
      {
        name: "Charm and engraving builder",
        role: "Takes over if the shopper wants to check an engraving before paying, as an engraved piece can’t come back.",
      },
      {
        name: "Delivery and duties concierge",
        role: "Takes the bag to checkout once the shopper knows the rules.",
      },
    ],
  },
  voices: {
    ask: "Can I send it back if she doesn’t like it?",
    replies: [
      {
        brand: "keepside",
        text: "Most pieces, yes: holiday orders can come back until Jan 15, less a $5 label. Engraved pieces and earrings can’t, so I’ll tell you which in your bag are final sale.",
      },
      {
        brand: "orewild",
        text: "Unworn, within 30 days, yes. A ring we cast to your size is final sale, as we make it just for you, so let’s check the size together first.",
      },
      {
        brand: "arvell",
        text: "Within 30 days, unworn, for a full refund, on our insured label. An engraved ring can’t come back, but we resize any ring free within 60 days.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your bag drawer and checkout, on desktop and phone",
      when: ["The bag holds a piece your rules make final sale", "The shopper opens your returns policy", "The shipping address is outside the US"],
    },
    welcome: "Want a quick check on returns before you check out? I can tell you exactly what can come back, for the pieces in your bag and where they’re going.",
    starters: ["Can engraved pieces come back?", "Can I return earrings?", "Is there a return fee?"],
    proactive: [
      {
        when: "The bag holds a final-sale piece the bag doesn’t mark",
        says: "The studs are final sale too. Why?",
      },
      {
        when: "The shopper opens your returns policy from the bag",
        says: "Want me to check your bag? Two of your pieces are final sale, and the rest can come back until Jan 15.",
      },
      {
        when: "The shipping address is outside the US",
        says: "Sending it abroad? A piece can come back within 30 days for store credit, and the postage back and any customs are yours.",
      },
      {
        when: "The shopper doubts an engraving",
        says: "Engraved pieces can’t come back, so let’s read yours again before you pay. Want to see it?",
      },
    ],
    goal: "The shopper pays knowing which pieces can come back, and nothing about returns surprises them later.",
    handoff:
      "If the shopper doubts an engraving or a size, the charm and engraving builder or the sizing specialist takes over before payment. Once the shopper knows the rules, the delivery and duties concierge takes the bag to checkout.",
    platforms: ["Your bag drawer and checkout", "The chat on every page", "Your returns policy", "Your product tags"],
    data: [
      "The pieces in the bag, with their tags and engravings",
      "Your final-sale rules, return windows and fees",
      "The order date and the shipping country",
      "Products that can stand in for a final-sale piece",
    ],
    controls: [
      "Which pieces it calls final sale, and the reason it gives",
      "Whether it speaks up on pieces your bag already marks",
      "What it says about fees, windows and orders abroad",
      "Whether it may offer a piece that can come back instead",
    ],
  },
  related: ["beauty-shade-guarantee", "jewelry-charm-and-engraving-builder", "jewelry-limited-and-charity-drops"],
  faq: [
    {
      q: "Which pieces does it call final sale?",
      a: "The ones your rules name, such as engraved, custom and charity pieces, earrings and anything on sale, in your policy’s words. You set the list, and the reason it gives for each.",
    },
    {
      q: "When does its button show under Checkout?",
      a: "Only when the bag holds a final-sale piece your bag doesn’t already mark, such as earrings. It names that piece, and folds away if the piece leaves the bag.",
    },
    {
      q: "Does it say what a return costs?",
      a: "Yes, before payment: any fee or label taken from a refund, and when a return is free, as for a damaged or wrong piece.",
    },
    {
      q: "Will it talk shoppers out of buying?",
      a: "It states your rules and answers the shopper’s doubt. It offers a piece that can come back only when they doubt a final-sale one, and only from the products you allow.",
    },
    {
      q: "What about orders sent abroad?",
      a: "When the shipping address is outside your home country, it says what changes before payment, such as store credit in place of a refund, and who pays the postage back and any customs.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team reads your returns policy with you, matches your final-sale rules to your products and tags, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
