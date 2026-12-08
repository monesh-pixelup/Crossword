import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-07, warranty and trust for a big purchase (the board's "High-Ticket Trust & Warranty Specialist",
 * AGENT-TRUST-01): at 9:12 PM on a Tuesday, an air traffic controller in Denver's Hampden opens Arvell's Diamond Line
 * Bracelet, $2,400 in 14k white gold, for the third time this week. It's a gift to themselves for ten years in the
 * tower, and they keep wondering what happens if a stone falls out. Under Add to bag, Arvell's own line names its
 * warranty, with a link to the terms. After 30 seconds, Crossword's message rises over the chat button: back for
 * another look, here's what covers the bracelet, and what doesn't. In the chat, a card from Arvell's terms sets out
 * what the warranty covers (defects, free, for as long as they own it), what Arvell's care keeps up free (cleaning,
 * checks, replating) and what isn't covered (loss, theft and accidents, which are for insurance). Asked whether a lost
 * diamond is replaced, the specialist says when it's a defect and when it isn't, and offers free checks every six
 * months. Asked whether the white wears off, it says yes, slowly, and that the care replates it free once a year. They
 * add the bracelet in 7 inches. Every brand, term and person is made up.
 *
 * Kept from the board: its triggers (a return visit, 30 seconds on a high-priced piece), its welcome and three starters
 * (what the warranty covers, plating wearing off, repairs later), its multi-visit message, its honest line between wear
 * and defects with the store's repairs and replating beside it, and its hand-offs (paying over time to the installments
 * advisor, claims and repairs after the sale to the repairs desk). Changed: the two real brands' terms (a one-year
 * guarantee, a six-month warranty, 22kt replating) give way to Arvell's own; its "Trust & Warranty Pill" under the
 * add-to-cart button is Arvell's own line on its warranty, with the link to its terms that a buyer should be able to
 * read before buying (FTC, 16 CFR 239.2), and Crossword speaks in its message over the chat button, as Storybook has
 * every behaviour trigger do; the message's "inspected before dispatch, ships tracked" becomes Arvell's own delivery
 * line, insured and signed for. Arvell's warranty says whose life its "lifetime" is, as the FTC asks of such claims
 * (16 CFR 239.4: "for as long as you own it"), and is titled limited, since a full warranty must also cover later
 * owners (15 USC 2304(b)(4) and 2301(3)). "Investment piece" goes, as the chat shouldn't suggest a piece holds its
 * value. The facts behind the answers, read 3 Dec 2026: GIA's advice to have prongs checked every six months and a line
 * bracelet's clasp, safety catch and mountings checked routinely, and that rhodium plating on white gold wears away
 * and needs replating (GIA's 4Cs blog; Jewelers Mutual). Mine alone: the people, the day, the bracelet and its price,
 * Arvell's terms and care, its appraisal in the box, and the story.
 */
export const jewelryTrustForABigPurchase: JourneyPage = {
  slug: "jewelry-trust-for-a-big-purchase",
  seo: {
    title: "Explain your jewelry warranty before a big purchase",
    description:
      "When a shopper keeps coming back to a costly piece, Crossword sets out what your warranty covers, what you keep up free and what needs insurance.",
  },
  h1: "Show shoppers exactly what your jewelry warranty covers",
  answer:
    "When a shopper comes back to a costly piece and lingers, Crossword’s message offers to say what covers it. In the chat, a card from your terms sets out what the warranty covers, what your care keeps up free and what needs insurance, and the specialist says plainly when a lost stone is covered and when it isn’t.",
  moment: {
    trigger: "At 9:13 PM on a Tuesday, on their third visit this week, an air traffic controller in Denver’s Hampden has spent 30 seconds on Arvell’s Diamond Line Bracelet.",
    state: "They want it, but $2,400 is a lot to spend online, and they keep wondering what happens if a stone falls out.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "arvell-line-bracelet",
    sizes: { label: "Select length (in)", options: ["6.5", "7", "7.5"] },
    badges: ["Natural diamonds"],
    // Arvell's own line under Add to bag: its warranty, by its title and how long it lasts, with the link to its terms.
    storeLine: { text: "Limited warranty, for as long as you own it", icon: "shield", at: "bag", link: "Terms" },
    inline: { title: "" },
    // Once the shopper is back for a third time and has stayed 30 seconds, Crossword's message rises over the orb.
    nudge: { text: "Back for another look?\nHere’s what covers this bracelet, and what doesn’t.", ctas: ["Ask me anything", "What’s covered?"], at: 1 },
    context: "Warranty · Diamond Line Bracelet",
    placeholder: "Ask about our warranty and care",
    note: "Free insured delivery, signature required",
    // The hero's loop: the message over the chat button, the card of what covers the bracelet, the lost stone.
    loop: { steps: [1, 2, 3], pace: 0.85 },
    // The still frame: the card in the chat, beside the bracelet.
    poster: 2,
    steps: [
      {
        caption:
          "At 9:12 PM on a Tuesday, an air traffic controller in Denver’s Hampden opens Arvell’s Diamond Line Bracelet, in 7 inches, for the third time this week. It’s $2,400, a gift to themselves for ten years in the tower, and they keep wondering what happens if a stone falls out.",
        page: { items: 0, size: "7" },
        time: "9:12 PM",
        hold: 2600,
      },
      {
        caption: "After 30 seconds on the page, Crossword’s message rises over the chat button: back for another look, here’s what covers the bracelet, and what doesn’t.",
        time: "9:13 PM",
        hold: 3000,
      },
      {
        caption:
          "They tap What’s covered? The chat opens on a card from Arvell’s terms: defects repaired free for as long as they own it, wear kept up free, and loss, theft and accidents left to insurance.",
        tap: "What’s covered?",
        agent: "Here’s what we cover, and what we don’t:",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "cover",
          title: "How your bracelet is covered",
          line: "Limited warranty, for as long as you own it",
          rows: [
            { name: "Defects", is: "covered", tag: "Free", text: "A failed clasp, link or setting, and stones it loses" },
            { name: "Wear", is: "care", tag: "Kept up free", text: "Cleaning, prongs and clasp checked, white replated" },
            { name: "Loss, theft or accidents", is: "not", tag: "Not covered", text: "That’s for insurance: your appraisal is in the box" },
          ],
          button: "Read the full warranty",
        },
        chips: ["Will the white wear off?", "Can I return it?"],
        page: { panel: "open" },
        time: "9:13 PM",
      },
      {
        caption:
          "They type “So if a diamond falls out, you replace it?” If the setting failed, yes, the chat says. If a prong wore thin or caught on something, the warranty doesn’t cover it, so Arvell checks every prong and the clasp free, every six months.",
        shopper: "So if a diamond falls out, you replace it?",
        agent:
          "If its setting failed, yes, free. If a prong wore thin or caught on something, the warranty doesn’t cover it. So bring it in every six months, and we’ll check each prong and the clasp, **free**.",
        chips: ["Will the white wear off?", "Add 7 in · $2,400"],
        time: "9:14 PM",
      },
      {
        caption:
          "They tap Will the white wear off? Slowly, the chat says: white gold gets its bright white from a thin coat of rhodium, which wears away. That’s wear, but Arvell’s care replates it free once a year.",
        tap: "Will the white wear off?",
        agent:
          "Slowly, yes. White gold gets its bright white from a thin coat of rhodium, which wears away with time. That’s wear, so the warranty doesn’t cover it, but our care does: we replate it **free once a year**.",
        chips: ["Add 7 in · $2,400", "Can I pay over time?"],
        match: "Add 7 in · $2,400",
        time: "9:15 PM",
      },
      {
        caption: "They tap Add 7 in · $2,400. The chat closes, and the bag opens with the bracelet, which ships insured and needs a signature.",
        tap: "Add 7 in · $2,400",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "What the warranty covers, in plain words, before they pay.",
      "Which wear the store keeps up free, and what needs insurance.",
      "A straight answer to the worry that kept them coming back.",
    ],
    brand: [
      "Shoppers who keep coming back to a big piece get their answer, and buy.",
      "Fewer emails asking what the warranty covers.",
      "Answers that match your written terms, so no claim surprises a customer later.",
    ],
  },
  steps: [
    {
      title: "It notices a shopper coming back",
      body: "When a shopper returns to a costly piece and stays 30 seconds, Crossword’s message rises over the chat button and offers to say what covers it.",
    },
    {
      title: "It sets out the cover plainly",
      body: "The trust and warranty specialist shows a card from your terms: what the warranty covers, what your care keeps up free and what it doesn’t cover, with a link to the full text.",
    },
    {
      title: "It answers the hard questions",
      body: "Asked what happens if a stone falls out, it says when that’s a defect and when it isn’t, and what the shopper can do about it.",
    },
    {
      title: "It hands off the rest",
      body: "Questions on paying over time go to the installments advisor. After the sale, claims and repairs go to your repairs desk.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Trust and warranty specialist",
    role: "Answers what your warranty covers, what your care keeps up free and what needs insurance, from your terms as written, for shoppers weighing a big purchase.",
    partners: [
      {
        name: "Installments advisor",
        role: "Takes questions on paying over time, and sets out each payment before the shopper agrees to it.",
      },
      {
        name: "Repairs desk",
        role: "Takes claims and repairs after the sale, with the order and photos of the piece.",
      },
    ],
  },
  voices: {
    ask: "What does your warranty cover?",
    replies: [
      {
        brand: "arvell",
        text: "Any defect, for as long as you own the piece: a clasp, link or setting that fails, and any diamond lost when it does. We clean and check it free whenever you visit.",
      },
      {
        brand: "orewild",
        text: "A year, on how we made it: if a solder gives or a clasp fails, we fix it free. If the gold on vermeil wears through in that year, we replate it free too.",
      },
      {
        brand: "keepside",
        text: "Every piece has a year’s cover! If a clasp breaks, a jump ring opens or a crystal falls out, we’ll fix it or send a new one, free.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages for pieces over $1,000, and the chat, on desktop and phone",
      when: ["Comes back to the same piece on another day", "Stays 30 seconds or more on a piece over $1,000", "Taps your warranty’s terms under Add to bag"],
    },
    welcome: "Thinking it over? I can tell you exactly what our warranty covers, what we keep up free, and what it doesn’t cover.",
    starters: ["What does the warranty cover?", "Will the white wear off?", "Can you repair it later?"],
    proactive: [
      {
        when: "The shopper asks what “limited” means",
        says: "That it covers you, as its first owner, and not someone you give or sell it to later. What it covers, it covers free, for as long as you own it.",
      },
      {
        when: "The shopper asks if they must bring it in to keep the warranty",
        says: "No. Our checks are free, and worth having every six months, but your warranty doesn’t depend on them.",
      },
      {
        when: "The shopper asks if they can send it back",
        says: "Yes, within 30 days, unworn, for a full refund. We send a prepaid label, and it travels back insured.",
      },
    ],
    goal: "The shopper knows what the warranty covers, what the store keeps up free and what needs insurance, and buys the piece they kept coming back to.",
    handoff:
      "Questions about paying over time go to the installments advisor. After the sale, a claim or a repair goes to your repairs desk, with the order and photos of the piece. A question your terms don’t answer goes to a person on your team.",
    platforms: [
      "The message over the chat button, for shoppers who keep coming back",
      "Your warranty and care as a card in the chat, with a link to the full terms",
      "The chat on your product pages",
    ],
    data: [
      "Your written warranty and care plan, as published",
      "What you repair free, and what you charge for",
      "Your return window, and how pieces ship",
      "How many visits, how long on a page and what price set off the message",
    ],
    controls: ["When the message shows: after how many visits, and from what price", "How the card words each kind of trouble", "When it hands a question to a person"],
  },
  related: ["apparel-final-sale-explained", "jewelry-ethical-making-proof", "jewelry-ring-and-bracelet-sizing"],
  faq: [
    {
      q: "Will it promise more than our warranty says?",
      a: "No. It answers from your written terms and links to the full text. Where your terms say nothing, it says so and offers a person on your team.",
    },
    {
      q: "Why does the card say “limited”?",
      a: "US law makes a written warranty on a product over $10 call itself “full” or “limited”. A full warranty must also cover anyone who owns the product later in its term, so one that covers only the first owner is limited. Crossword uses the title your terms use.",
    },
    {
      q: "Can it say “lifetime”?",
      a: "Only if it says whose life. The FTC’s guides on advertising warranties ask a “lifetime” claim to say which life it means, so Crossword uses your terms’ own words, such as “for as long as you own it”.",
    },
    {
      q: "How does it know a shopper has come back?",
      a: "The browser has a record of their earlier visits to the page. The message says only “Back for another look?”, never how many times or when.",
    },
    {
      q: "Does it tell shoppers what isn’t covered?",
      a: "Yes, as plainly as what is, so nothing surprises a customer later. The card names wear and loss, and the chat says what to do about each: free checks of the prongs, which GIA advises every six months, or insurance.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your warranty, care plan and repair prices with your team, checks every answer against them, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
