import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-07, the sustainability claims (the board's "Sustainability & Social Impact Concierge", AGENT-IMPACT-01):
 * at 4:11 PM on a Sunday, a vet tech in Denver’s Regis opens Melloa’s Cloud Tint to buy another bottle in Shade 3.
 * Melloa stopped taking empties back by mail in May, and they wonder whether its badges still mean much. They tap 40%
 * recycled glass beside the price, and the page goes down to Our impact, where Crossword’s impact card shows the figure
 * behind each badge, from Melloa’s 2025 report, and what Melloa hasn’t done yet: a refill for Cloud Tint. They ask why
 * mail-back ended, and the chat gives Melloa’s reason plainly. Asked where the empties go, the sustainability guide
 * answers for Denver: the box in the purple cart, flattened, and the bottle only once the city says so, since its list
 * names drink bottles and glass jars, not makeup bottles. Asked how the 40% is checked, the chat shows the report an
 * outside auditor checked. They add Shade 3 to the bag. Every brand, figure, report and person is made up.
 *
 * Kept from the board: its trigger (a tap on a sustainability badge on the product page), its impact card with the
 * figure behind each badge, its welcome, its three starters (how a figure works, the ended mail-back, and the empties,
 * for the guide), the candid answer on mail-back, and its hand-offs to the recycling guide and to checkout. Changed:
 * the board’s seals and partners (Plastic Negative through rePurpose Global, FSC, Leaping Bunny, TerraCycle and Pact
 * bins at two named stores) are real ones a made-up brand can’t hold, and the site names no real brands, so Melloa’s
 * badges carry its own figures, checked by an outside auditor it doesn’t name. The board’s brush-for-brush giving line
 * suits a tool brand, so Swayloom says it in the voices. The city answers follow Denver’s recycling page, read on 2 Dec
 * 2026 (glass: beverage bottles and glass jars; caps only on a bottle; paperboard boxes flattened), and the claim rules
 * follow the FTC’s Green Guides (16 CFR 260.4, 260.12 and 260.13): a recycled share stated by weight, no broad claim
 * such as “eco-friendly”, and no plain “recyclable” unless recycling that takes the item reaches at least 60 percent of
 * the people or places where it’s sold. Mine alone: Melloa’s figures, its report and auditor, the end of mail-back and
 * the reason for it, the refill, and the story.
 */
export const beautySustainabilityProof: JourneyPage = {
  slug: "beauty-sustainability-proof",
  seo: {
    title: "Back up sustainability badges on product pages",
    description:
      "When a shopper taps a green badge, Crossword shows the figure and the source behind it, answers hard questions plainly, and claims nothing you can’t back.",
  },
  h1: "Show shoppers the figures behind your sustainability badges",
  answer:
    "When a shopper taps a sustainability badge, Crossword opens a card on the product page with the figure behind each badge, where it comes from, and what you haven’t done yet. In the chat, it answers hard questions plainly, such as why a program ended, and checks the shopper’s city rules before it says a part can be recycled.",
  moment: {
    trigger:
      "At 4:12 PM on a Sunday, a vet tech in Denver’s Regis taps 40% recycled glass beside the price of Melloa’s Cloud Tint. Melloa stopped taking empties back by mail in May.",
    state: "Loyal to the tint, but unsure the badges still mean much now that mail-back is gone.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-3",
    sizes: {
      label: "Shade",
      options: ["1", "2", "3", "4", "5", "6"],
      swatches: { "1": "#f3d7c0", "2": "#e9bf9b", "3": "#dda77e", "4": "#c98a5a", "5": "#a8693c", "6": "#6e3b22" },
      guide: "Find your shade",
    },
    badges: ["40% recycled glass", "Vegan", "Cruelty-free"],
    inline: {
      title: "Our impact",
      at: "below",
      line: "What each badge on this page means",
      more: "Read the 2025 report",
    },
    impact: {
      title: "Behind the badges",
      line: "From Melloa’s 2025 impact report, checked by an outside auditor in March 2026.",
      figures: [
        { name: "Recycled glass", value: "40%", line: "of each bottle’s glass, by weight" },
        { name: "Cruelty-free", value: "31 of 31", line: "suppliers confirmed no animal tests" },
        { name: "Vegan", value: "0", line: "animal ingredients, in any shade" },
      ],
      yet: "Not yet: a refill for Cloud Tint. It’s due in 2027.",
    },
    // Beside the impact card (under it on the phone), the questions shoppers ask about the badges, each opening the
    // chat.
    askBlock: ["Why stop taking empties back?", "How is the 40% checked?", "Where do my empties go?"],
    context: "Our impact · Cloud Tint",
    placeholder: "Ask about our packaging or sourcing",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the badge tapped and the card behind it, then the plain answer on mail-back.
    loop: { steps: [1, 2], pace: 1 },
    // The still frame: the answer on mail-back in the chat, the impact card beside it.
    poster: 2,
    steps: [
      {
        caption:
          "At 4:11 PM on a Sunday, a vet tech in Denver’s Regis opens Melloa’s Cloud Tint to buy another bottle in Shade 3, $34. Melloa stopped taking empties back by mail in May, and they wonder whether its badges still mean much.",
        page: { items: 0, size: "3" },
        time: "4:11 PM",
        hold: 2600,
      },
      {
        caption:
          "They tap 40% recycled glass beside the price. The page goes down to Our impact, where Crossword’s card shows the figure behind each badge, from Melloa’s 2025 report, and what Melloa hasn’t done yet. Ask AI questions stand beside it.",
        tap: "40% recycled glass",
        page: { fit: "ask" },
        time: "4:12 PM",
        hold: 3200,
      },
      {
        caption:
          "They tap Why stop taking empties back? The chat opens and gives Melloa’s reason plainly: mailing empties back one at a time put out more carbon than recycling them saved, so the money goes into a refill instead.",
        tap: "Why stop taking empties back?",
        shopper: "Why stop taking empties back?",
        agent:
          "Fair question. Most empties came back one at a time, and our **2025 report** found that mailing them put out more carbon than recycling them saved. So we stopped in May, and that money goes into a **refill for Cloud Tint**, due in 2027.",
        chips: ["Where do my empties go?", "How is the 40% checked?"],
        page: { panel: "open" },
        time: "4:13 PM",
      },
      {
        caption:
          "They tap Where do my empties go? Melloa’s sustainability guide answers for Denver, where their orders go: the box in the purple cart, flattened, and the bottle only once the city says so, since its list names drink bottles and glass jars.",
        tap: "Where do my empties go?",
        agent:
          "In Denver, flatten the box for your **purple cart**. For the bottle, check with the city first: its list names drink bottles and glass jars, not makeup bottles. It’s why we don’t print “recyclable” on it.",
        chips: ["How is the 40% checked?", "And the cap?"],
        time: "4:14 PM",
      },
      {
        caption:
          "They tap How is the 40% checked? The chat shows Melloa’s 2025 report: the glass maker records each batch, and an outside auditor checked those records in March 2026.",
        tap: "How is the 40% checked?",
        agent: "Our glass maker records the recycled share of every batch. An outside auditor checked those records, with our other figures, for the **2025 report**:",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "report",
          title: "Impact report 2025",
          batch: "Melloa · every product",
          lab: "Outside auditor · March 2026",
          rows: [
            ["Recycled glass, by weight", "40%"],
            ["Suppliers, no animal tests", "31 of 31"],
            ["Ingredients from animals", "None"],
          ],
          button: "Read the report",
        },
        chips: ["Add Shade 3 · $34", "When’s the refill out?"],
        match: "Add Shade 3 · $34",
        time: "4:15 PM",
      },
      {
        caption: "They tap Add Shade 3 · $34. The chat closes, and the bag opens with Cloud Tint in Shade 3, their usual shade.",
        tap: "Add Shade 3 · $34",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The figure behind each badge, and where it comes from.",
      "A plain answer when a program ends, and what took its place.",
      "What their own city takes, part by part, not a guess.",
    ],
    brand: [
      "Claims that hold up when a shopper checks them.",
      "Fewer “is this greenwashing?” emails for your team.",
      "Shoppers who care how a product is made stay to buy it.",
    ],
  },
  steps: [
    {
      title: "It opens on a badge",
      body: "When a shopper taps a sustainability badge, Crossword’s impact card opens on the page: the figure behind each badge, where it comes from, and what you haven’t done yet.",
    },
    {
      title: "It answers from your records",
      body: "Questions go to the sustainability concierge, which answers from your impact report, supplier statements and policies, and shows the report when asked.",
    },
    {
      title: "It says what changed, and why",
      body: "Asked why a program ended, it gives your reason and what took its place, in plain words, with no sales pitch.",
    },
    {
      title: "It hands off the rest",
      body: "Questions about empties go to the sustainability guide, which follows the shopper’s city rules for each part. When they’re ready to buy, the bag takes over.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Sustainability concierge",
    role: "Answers questions about your green and ethical claims with the figure behind each one and where it comes from, and says plainly what you haven’t done yet.",
    partners: [
      {
        name: "Sustainability guide",
        role: "Says where each part of the pack goes once it’s empty, by the rules of the shopper’s city.",
      },
      {
        name: "Cart value concierge",
        role: "In the bag, shows how far the order is from free shipping once the shopper is ready to buy.",
      },
    ],
  },
  voices: {
    ask: "How do I know your green claims are real?",
    replies: [
      {
        brand: "melloa",
        text: "Tap any badge and I’ll show the figure behind it, from our 2025 report, which an outside auditor checked. I’ll tell you what we haven’t done yet, too.",
      },
      {
        brand: "doseline",
        text: "Each claim comes with its figure and its source. Ask about one, and I’ll show you both, and say plainly where we fall short.",
      },
      {
        brand: "swayloom",
        text: "Tap any badge and I’ll show you the number behind it. Our giving one is easy to check: a brush to a Denver women’s shelter for each one sold, counted every quarter.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product and about pages, where your sustainability or giving badges show, and the chat, on desktop and phone",
      when: ["Taps a sustainability or giving badge", "Taps a question beside the impact card", "Asks about packaging, sourcing or animal tests in the chat"],
    },
    welcome: "Checking how our badges hold up? Here’s the figure behind each one, where it comes from, and what we haven’t done yet.",
    starters: ["Why stop taking empties back?", "How is the 40% checked?", "Where do my empties go?"],
    proactive: [
      {
        when: "The shopper taps Why stop taking empties back?",
        says: "Fair question. Most empties came back one at a time, and our 2025 report found that mailing them put out more carbon than recycling them saved. So we stopped in May, and that money goes into a refill for Cloud Tint, due in 2027.",
      },
      {
        when: "The shopper in Denver taps And the cap?",
        says: "Leave it on the bottle. Denver takes caps that are on a bottle, but a loose cap goes in the trash. So it goes in the purple cart only if the bottle does.",
      },
      {
        when: "The shopper asks if Cloud Tint is cruelty-free",
        says: "Yes. No animal tests on Cloud Tint or its ingredients, by us or by our suppliers. All 31 of them confirmed it in writing for 2025, and the outside auditor checked their statements.",
      },
    ],
    goal: "The shopper knows what each badge means and where its figure comes from, gets a plain answer about what changed, and buys without doubting the claims.",
    handoff:
      "Questions about empties go to the sustainability guide, which follows the shopper’s city rules for each part of the pack. When the shopper is ready to buy, the cart value concierge takes over in the bag. A question your records don’t answer goes to a person on your team.",
    platforms: [
      "The impact card in your badges’ section, with Ask AI questions beside it",
      "Your impact report as a card in the chat",
      "The chat on your product and about pages",
    ],
    data: [
      "Your impact report and the figures in it",
      "Supplier statements, and who checked them",
      "What each badge means, as your team words it",
      "What changed and why, such as a program you ended",
    ],
    controls: [
      "Which figures the card shows, and their wording",
      "What it says about a program you ended",
      "When it hands a question to a person",
    ],
  },
  related: ["beauty-ingredient-list-decoder", "apparel-authenticity-proof", "wellness-ingredient-proof"],
  faq: [
    {
      q: "What if we don’t have a certification?",
      a: "Then Crossword doesn’t mention one. It shows the figures from your own records and says who checked them. If nobody has, it says that too.",
    },
    {
      q: "Can it make a claim we can’t back?",
      a: "No. It answers only from your records, and it won’t call a product “eco-friendly” on its own. The FTC’s Green Guides tell brands not to make broad claims like that without saying what they mean.",
    },
    {
      q: "Will it call our packaging recyclable?",
      a: "Only where your records back it. Under the FTC’s Green Guides, a plain “recyclable” needs recycling that takes the item for at least 60 percent of the people or places where it’s sold. Otherwise Crossword says which parts recycle, and where.",
    },
    {
      q: "What about a program we ended?",
      a: "Give Crossword your reason, and it says it plainly when asked, with what took the program’s place. It doesn’t hide the change or dress it up.",
    },
    {
      q: "Does it work for giving programs?",
      a: "Yes. A badge such as “buy one, give one” opens the same card, with what you gave, to whom and when, from your own records.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your impact report, supplier statements and badge wording with your team, checks every answer against them, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
