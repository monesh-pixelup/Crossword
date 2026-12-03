import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry BOFU-01, the gap to free shipping and a note for the gift (the board's "Free-Shipping Bar, Gift Wrap &
 * Conditional Loyalty", its "Cart Threshold & Gift Concierge", AGENT-THRESHOLD-01): at 6:20 PM on a Sunday, a letter
 * carrier in Denver's Wellshire puts a Birth Month Drop with September's blue crystal in Keepside's bag beside a
 * Four-Leaf Clover Bangle, holiday gifts for their mother. Keepside's bar at the top of the bag says they're $9 from
 * free shipping, and Crossword's message over the chat button offers to put the $9 toward the gift. The chat shows a
 * $16 letter charm that clips onto the bangle, and says shipping is $4.95 without it. They ask for an M, for Maria: it
 * joins the bag, and the bar fills. Every Keepside order comes in a gift box, so the chat offers a note in it; they
 * type the note, and the bag's gift switch turns on with the note under it and no prices on the slip. The chat steps
 * aside on the bag: $92, shipping free. Every brand, product, price and person is made up.
 *
 * Kept from the board: its trigger (the bag opens under the free-shipping line, the shopper signed in with points), the
 * bar at the top of the bag and the gift toggle in it, its welcome's idea (the money goes into the gift, not the
 * shipping) and its three starters (gift packaging, charms under $25, checkout), the exact gap, one charm under $25
 * that crosses the line, the gift check before checkout, points offered only where the brand runs a program and the
 * shopper has some, with when they expire (in the setup), and the hand-offs to the add-on advisor and, at checkout, the
 * delivery concierge and the returns policy advisor. Changed: its lines are two real brands' ($85, and $175 for
 * international delivery), so the demo uses Keepside's own, $85, set on the first jewelry page from the board's first
 * example; international delivery has its own page. Its giftable favorite with a minimum spend, its travel case and its
 * cotton pouch are a real brand's, so the add is Keepside's letter charm. Its gift box to add becomes the box Keepside
 * puts in every order, so the toggle adds the note and leaves prices off the slip. Storybook has no bar or gift toggle
 * of Crossword's for the bag, so both are Keepside's own, and Crossword speaks through its message over the chat button
 * and the chat, as on the beauty free-shipping page. That page shows points used in the bag, and this bag has no room
 * for a points line beside the gift switch, so its points stay in the setup, with its e-gift card for a near deadline;
 * its VIP tier lever is in the controls. Mine alone: the shopper, the bag, the charm's price, the note, and Keepside's
 * rewards program in the setup (100 points worth $5, expiring at the year's end).
 */
export const jewelryFreeShippingAndGiftWrap: JourneyPage = {
  slug: "jewelry-free-shipping-and-gift-wrap",
  seo: {
    title: "Close the free-shipping gap with a charm and a gift note",
    description:
      "When a bag is just short of free shipping, Crossword offers a charm under $25 that gets it there, says what shipping costs without it and puts a note in the gift box.",
  },
  h1: "Turn the gap to free shipping into part of the gift",
  answer:
    "When a shopper’s bag is just under your free-shipping line, Crossword’s message over the chat button offers to put the difference toward the gift. The chat names one small piece that gets there, and says what shipping costs without it. Then it offers your gift box with the shopper’s note and no prices on the slip, and, where you run a rewards program, their points, saying first whether shipping stays free.",
  moment: {
    trigger:
      "At 6:20 PM on a Sunday, a letter carrier in Denver’s Wellshire opens Keepside’s bag with two holiday gifts for their mother: $76, with free shipping over $85.",
    state: "Would rather not pay $4.95 to ship two small gifts, and hasn’t thought about a note for the box.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-birth-month-drop-september",
    badges: ["Birth months", "Gift box included"],
    inline: { title: "" },
    // Keepside's line for free shipping, which its own bar at the top of the bag counts down to, and the bag's own
    // gift option, which the chat fills in.
    freeShipping: 85,
    gift: { label: "This is a gift", off: "Add a note, and no prices on the slip", on: "In the gift box, no prices on the slip" },
    // The bag opens $9 under the line: a message rises.
    nudge: { text: "Hi!\nYou’re $9 from free shipping. Put it toward the gift instead?", ctas: ["Ask me anything", "See charms"], at: 1 },
    context: "Your bag · 2 gifts",
    placeholder: "Ask about shipping or gift notes",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: the M added as the bar fills, the note in the gift box, then the bag as the chat steps aside.
    // The hero is a phone, where the chat covers the bag, so the loop ends on the bag to show the bar and the note.
    loop: { steps: [3, 4, 5], pace: 0.95 },
    // The still frame: the bag once the chat steps aside, with the three pieces, the note and the bar full.
    poster: 5,
    steps: [
      {
        caption:
          "At 6:20 PM on a Sunday, a letter carrier in Denver’s Wellshire puts a Birth Month Drop with September’s blue crystal in Keepside’s bag, beside a Four-Leaf Clover Bangle: holiday gifts for their mother. Keepside’s bar at the top of the bag says they’re $9 away from free shipping.",
        tap: "Add to bag",
        page: { cart: "open", added: ["keepside-clover-bangle"], items: 2 },
        time: "6:20 PM",
        hold: 2600,
      },
      {
        caption: "Crossword reads the bag: $76, under Keepside’s $85 line, so shipping would cost $4.95. Its message rises over the chat button.",
        hold: 2800,
      },
      {
        caption:
          "They tap See charms. The chat opens on a $16 letter charm that clips onto the bangle and takes the bag past $85, and says what shipping costs without it.",
        tap: "See charms",
        agent: "Your bag is $76, so shipping is **$4.95**. A **Letter Charm**, $16, clips onto the clover bangle and takes it to $92, which ships free.",
        card: { type: "product", product: "keepside-letter-charm", note: "Clips onto any Keepside bangle" },
        chips: ["Add a letter · $16", "Add a gift note", "Go to checkout"],
        match: "Add a letter · $16",
        page: { panel: "open" },
        time: "6:21 PM",
        hold: 3400,
      },
      {
        caption:
          "They type “It’s for my mom, Maria. An M, please.” The M joins the bag, and Keepside’s bar fills: $92, free shipping. Every order comes in a gift box, so the chat offers to put a note in it.",
        shopper: "It’s for my mom, Maria. An M, please.",
        agent: "Added an **M** for Maria! Your bag is $92, so it ships free, in a Keepside gift box. Want a note inside? Type it here, and we’ll leave prices off the slip.",
        page: { added: ["keepside-clover-bangle", "keepside-letter-charm-m"], items: 3 },
        hold: 3600,
      },
      {
        caption:
          "They type the note. Keepside’s gift switch in the bag turns on, with the note under it, and the chat says the slip will show no prices.",
        shopper: "Happy holidays, Mom! Love, Sam",
        agent: "Done! Your note goes in the gift box, and the slip shows no prices. Your bag is $92, with free shipping.",
        chips: ["Go to checkout"],
        match: "Go to checkout",
        page: { gift: "Happy holidays, Mom! Love, Sam" },
        time: "6:22 PM",
        hold: 3400,
      },
      {
        caption: "The chat steps aside. The bag holds the necklace, the bangle and the M, with the note under the gift switch: $92, and Keepside’s bar full.",
        page: { panel: "closed" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Free shipping on a piece that becomes part of the gift.",
      "What shipping costs without it, so the choice stays theirs.",
      "A note in the box and no prices on the slip, set from the chat.",
    ],
    brand: [
      "Bigger gift orders, made of pieces shoppers chose.",
      "Gift notes written before checkout, not forgotten after it.",
      "Fewer bags left behind over a shipping fee.",
    ],
  },
  steps: [
    {
      title: "It reads the bag",
      body: "When the bag opens under your free-shipping line, Crossword reads its subtotal and how far it is from the line: the same numbers as the bar in your bag, if you have one.",
    },
    {
      title: "It names one small piece",
      body: "Its message over the chat button offers to put the gap toward the gift. The chat names one piece under your price limit that crosses the line, and says what shipping costs without it.",
    },
    {
      title: "It gets the gift ready",
      body: "It offers your gift box and a note, and writes the shopper’s note into your bag’s gift option, so the slip shows no prices.",
    },
    {
      title: "It offers their points",
      body: "Where you run a rewards program and the shopper is signed in, it offers their points before checkout, with when they expire, and says whether shipping stays free once they’re used.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Cart and gift concierge",
    role: "Reads how far the bag is from free shipping, offers one small piece, readies the gift note and offers the shopper’s points.",
    partners: [
      {
        name: "Care and add-on advisor",
        role: "Takes over if the shopper wants more add-ons, from a polishing cloth to a second charm.",
      },
      {
        name: "Delivery and duties concierge",
        role: "Takes the bag to checkout, with the add, the note and the points in it.",
      },
    ],
  },
  voices: {
    ask: "How far am I from free shipping?",
    replies: [
      {
        brand: "keepside",
        text: "Just $9! Shipping’s free over $85. A letter charm for the bangle is $16 and gets you there, or it’s $4.95 to ship your bag as it is.",
      },
      {
        brand: "orewild",
        text: "You’re $12 away, as shipping is free from $100. A sterling polishing cloth, at $14, would cover it, and keeps the silver bright between wears.",
      },
      {
        brand: "arvell",
        text: "Every Arvell order ships free, insured and signed for, so there’s nothing to add. Would you like a note in the box?",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your bag drawer, on desktop and phone",
      when: ["The bag opens under your free-shipping line", "The shopper is signed in with points to spend", "Asks about shipping or gift wrap in the chat"],
    },
    welcome: "Your bag is $9 from free shipping! Want a charm under $25 that gets you there, so the money goes into the gift instead of the shipping?",
    starters: ["Add a gift note", "See charms under $25", "Go to checkout"],
    proactive: [
      {
        when: "The bag opens under your free-shipping line",
        says: "You’re $9 from free shipping. Put it toward the gift instead?",
      },
      {
        when: "An add takes the bag over the line",
        says: "Added! Your bag is $92, so it ships free, in a Keepside gift box. Want a note inside?",
      },
      {
        when: "The shopper is signed in with points, before checkout",
        says: "You also have 100 points, worth $5, and they expire on December 31. Use them now? Your bag stays over $85, so it still ships free.",
      },
      {
        when: "The gift date is closer than shipping allows",
        says: "Shipping may not make it by Saturday. A Keepside e-gift card goes by email at the time you choose. Want one instead?",
      },
    ],
    goal: "A gift order the shopper is glad of: a piece that adds to the gift, free shipping, their note in the box and their points used.",
    handoff:
      "If the shopper wants more add-ons, the care and add-on advisor takes over. At checkout, the delivery and duties concierge takes the bag, with the add, the note and the points in it, and the returns policy advisor answers questions on final sale.",
    platforms: ["Your bag drawer, with its free-shipping bar and gift option", "The chat on every page", "Your rewards program", "Your checkout"],
    data: [
      "The bag’s subtotal and your free-shipping line",
      "Your gift options: the box, the note and the slip",
      "The shopper’s points, what they’re worth and when they expire",
      "Your products and their prices",
    ],
    controls: [
      "How far under the line it speaks up",
      "Which products it may offer, and the most an add may cost",
      "Whether it offers points, says when they expire, or names a rewards tier",
      "What it says about shipping without the add",
    ],
  },
  related: ["beauty-free-shipping-and-rewards", "jewelry-charm-and-engraving-builder", "jewelry-stacks-and-bridal-sets"],
  faq: [
    {
      q: "What does it offer to close the gap?",
      a: "One piece under your price limit that crosses the line, such as a charm for something already in the bag. You choose which products it may offer, and the most an add may cost.",
    },
    {
      q: "Does it say what shipping costs without the add?",
      a: "Yes, in its first answer: the shipping fee and how far the bag is from your line, so saying no is easy.",
    },
    {
      q: "How does the gift note reach the order?",
      a: "Crossword writes it into your bag’s gift option, where the shopper would type it, so it goes on the order and the slip shows no prices.",
    },
    {
      q: "Does it offer points to everyone?",
      a: "Only where you run a rewards program and the shopper is signed in with points. It says when they expire, and whether shipping stays free once they’re used.",
    },
    {
      q: "What if the gift date is too close?",
      a: "If your shipping can’t make the date, it says so before checkout, and offers an e-gift card if you sell them.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your bag, your gift options and your rewards program, picks with you the products it may offer, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
