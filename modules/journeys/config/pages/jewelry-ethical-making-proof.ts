import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-06, proof of how a piece is made (the board's "Ethical Provenance & Impact Concierge", AGENT-IMPACT-01):
 * at 12:40 PM on a Thursday, a public defender in Denver's Whittier opens Orewild's Moss Signet, $138, in US 7. They
 * like it, but they've stopped trusting brands that call themselves ethical without showing how. They tap Hammered in
 * Denver beside the price, and the page goes down to How it's made, where Crossword's card follows the ring from its
 * silver and its stone to the bench and what it gives, and ends on what Orewild doesn't know yet: the mine behind each
 * stone. Asked if $27 an hour is fair, the sourcing guide sets it beside Denver's minimum wage and MIT's living wage
 * for one adult in Denver County: above both, the living wage by 37 cents. Asked where the $10 goes, it names
 * Firstfire, free jewelry-making classes for Denver teens, and gives how much, for how long and the cap. Asked what the
 * silver was recycled from, it shows the refiner's certificate for the ring's lot. They add the ring in US 7. Every
 * brand, record and person is made up, except the two wage figures.
 *
 * Kept from the board: its trigger (a tap on a badge for how a piece is made or what it gives), its impact card on the
 * product page with where the materials come from and what each order gives, its three starters (where the silver comes
 * from, the makers, the giving), its proactive facts as answers, and its hand-offs (returns to the policy agent, the
 * bag to the cart value concierge). Changed: the priest's blessing goes, as a real brand's practice and a Balinese rite
 * that a made-up studio in Denver can't claim, and its starter gives way to the makers' pay, the board's "fairly paid"
 * silversmiths; "Made in Bali" becomes Hammered in Denver, at Orewild's own bench (the maker's story page), a badge for
 * the work done there, as the agate is cut in India; the German refinery's "conflict-free" and "zero new mining" go, as
 * absolutes nobody can prove, and so do a real brand's copper cores and "eco-friendly", so the silver's claim is the
 * share by weight on the refiner's certificate (FTC Green Guides, 16 CFR 260.4 and 260.13, read 3 Dec 2026); "10% of
 * profits" becomes $10 from every piece sold in 2026, with no cap, as the BBB Wise Giving Alliance's Standard 19 asks
 * for the portion, the dates and any cap, and says "profits" alone falls short; Threads of Impact, a real charity,
 * gives way to Firstfire. The reminder that charity pieces are final sale has no piece to apply to, as every piece
 * gives the same $10, so the policy agent says instead that a return doesn't take the $10 back. Wage figures read 3 Dec
 * 2026: Denver's minimum wage for 2026, $19.29 an hour (denvergov.org), and MIT's living wage for one adult with no
 * children in Denver County, $26.63 (livingwage.mit.edu). Mine alone: the pay, the certificate and its lot, the
 * workshop, the charity and what it has had so far, and the story.
 */
export const jewelryEthicalMakingProof: JourneyPage = {
  slug: "jewelry-ethical-making-proof",
  seo: {
    title: "Back up recycled, handmade and giving claims on jewelry",
    description:
      "When a shopper taps a sourcing badge, Crossword shows where the metal and stone come from, what the makers earn and what each piece gives, from your records.",
  },
  h1: "Show shoppers the proof behind how your jewelry is made",
  answer:
    "When a shopper taps a badge such as recycled silver, Crossword opens a card on the product page that follows the piece from its metal and stone to your bench and what it gives. In the chat, it compares your pay with the city’s figures, says what each sale gives, to whom and for how long, and shows the certificate behind the metal.",
  moment: {
    trigger: "At 12:41 PM on a Thursday, a public defender in Denver’s Whittier taps Hammered in Denver beside the price of Orewild’s Moss Signet.",
    state: "They like the ring, but they’ve stopped trusting brands that call themselves ethical without showing how.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "orewild-moss-signet",
    sizes: { label: "Select size (US)", options: ["5", "6", "7", "8", "9", "10"] },
    badges: ["Recycled silver", "Hammered in Denver", "$10 to Firstfire"],
    inline: {
      title: "How it’s made",
      at: "below",
      line: "The records behind each badge on this page",
      more: "See our Giving page",
    },
    // The ring's way to the shopper, stop by stop, from Orewild's records for its batch, and what Orewild can't trace.
    impact: {
      title: "Where this ring comes from",
      line: "From our records for this ring’s batch, made in October.",
      trail: true,
      figures: [
        { name: "Silver", value: "100% recycled", line: "by weight, from used silver, lot 26-118" },
        { name: "Stone", value: "Moss agate", line: "cut in India by a family workshop" },
        { name: "Bench", value: "$27 an hour", line: "at least, for everyone at our Denver studio" },
        { name: "Giving", value: "$10", line: "to Firstfire, per piece sold in 2026" },
      ],
      yet: "Not yet: the mine behind each stone. We know who cuts it, but not where it was dug.",
    },
    // Beside the card (under it on the phone), the questions buyers ask about the badges, each opening the chat.
    askBlock: ["Is $27 an hour fair?", "Where does the $10 go?", "Where does the silver come from?"],
    context: "How it’s made · Moss Signet",
    placeholder: "Ask how our pieces are made",
    note: "Free shipping over $100, in 3 to 5 business days",
    // The hero's loop: the badge tapped and the ring's trail, the pay beside the city's figures, then the certificate.
    loop: { steps: [1, 2, 4], pace: 0.8 },
    // The still frame: the pay beside the city's figures in the chat, the ring's trail beside it.
    poster: 2,
    steps: [
      {
        caption:
          "At 12:40 PM on a Thursday, a public defender in Denver’s Whittier opens Orewild’s Moss Signet, $138, in US 7. They like it, but they’ve stopped trusting brands that call themselves ethical without showing how.",
        page: { items: 0, size: "7" },
        time: "12:40 PM",
        hold: 2600,
      },
      {
        caption:
          "They tap Hammered in Denver beside the price. The page goes down to How it’s made, where Crossword’s card follows the ring from its silver and stone to the bench and what it gives, and says what Orewild doesn’t know yet.",
        tap: "Hammered in Denver",
        page: { fit: "ask" },
        time: "12:41 PM",
        hold: 3200,
      },
      {
        caption:
          "They tap Is $27 an hour fair? The chat opens and sets Orewild’s lowest pay beside Denver’s minimum wage and MIT’s living wage for one adult in Denver County. It’s above both, and the living wage by 37 cents.",
        tap: "Is $27 an hour fair?",
        shopper: "Is $27 an hour fair?",
        agent:
          "Fair question. No one at our studio earns under **$27 an hour**. Here’s how that compares in Denver County, for one adult with no children:",
        // Its card and the chips fill the demo's window: rating buttons would push the question under the head.
        rating: false,
        card: {
          type: "fit",
          title: "Pay per hour",
          rows: [
            ["Our lowest pay", "$27.00"],
            ["MIT living wage, one adult", "$26.63"],
            ["Denver minimum wage, 2026", "$19.29"],
          ],
          verdict: "Above both, 37¢ over the living wage",
        },
        chips: ["Where does the $10 go?", "Where does the silver come from?"],
        page: { panel: "open" },
        time: "12:42 PM",
      },
      {
        caption:
          "They tap Where does the $10 go? The chat names Firstfire, which runs free jewelry-making classes for Denver teens, and gives the terms in full: $10 from every piece sold in 2026, no cap, paid each quarter, with receipts on Orewild’s Giving page.",
        tap: "Where does the $10 go?",
        agent:
          "To **Firstfire**, which runs free jewelry-making classes for teens in Denver. We give $10 from every piece we sell in 2026, with no cap, and pay it each quarter. The receipts are on our Giving page: **$4,870** so far this year.",
        chips: ["Where does the silver come from?", "Add US 7 · $138"],
        time: "12:43 PM",
      },
      {
        caption:
          "They type “Recycled from what? Old jewelry?” Partly, the chat says: the refiner turns used silver, from old jewelry and flatware to parts from electronics, into the wire Orewild hammers. It shows the certificate for the ring’s lot: 100% recycled, by weight.",
        shopper: "Recycled from what? Old jewelry?",
        agent:
          "Partly. Our refiner turns used silver, from old jewelry and flatware to parts from electronics, into the wire we hammer. Here’s its certificate:",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "report",
          title: "Refiner’s certificate",
          batch: "Lot 26-118 · sterling silver wire",
          lab: "Recycled content · issued 2 Oct 2026",
          rows: [
            ["Recycled content, by weight", "100%"],
            ["Source", "Used silver goods"],
          ],
          button: "Open the certificate",
        },
        chips: ["Add US 7 · $138", "Where’s the agate from?"],
        match: "Add US 7 · $138",
        time: "12:44 PM",
      },
      {
        caption: "They tap Add US 7 · $138. The chat closes, and the bag opens with the Moss Signet in US 7, which ships free.",
        tap: "Add US 7 · $138",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Where the metal and the stone come from, with the records to check.",
      "What the people who make it earn, beside the city’s own figures.",
      "How much of the price goes to charity, to whom and for how long.",
    ],
    brand: [
      "Claims such as recycled or handmade that hold up when a buyer checks.",
      "Fewer emails asking what “recycled” or “gives back” means.",
      "Buyers who doubt ethical claims get proof, and stay to buy.",
    ],
  },
  steps: [
    {
      title: "It opens on a badge",
      body: "When a shopper taps a badge such as recycled silver, Crossword’s card opens on the page and follows the piece from its metal and stone to your bench and what it gives.",
    },
    {
      title: "It answers from your records",
      body: "Questions go to the sourcing guide, which answers from your refiner’s certificates, pay records and giving receipts, and shows the document when asked.",
    },
    {
      title: "It puts figures side by side",
      body: "Asked whether your pay is fair, it sets your lowest pay beside the city’s minimum wage and a living wage, and says how close it is.",
    },
    {
      title: "It hands off the rest",
      body: "Questions about returns go to the policy agent. When the shopper is ready to buy, the cart value concierge takes over in the bag.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Sourcing guide",
    role: "Answers questions about where a piece’s metal and stone come from, who makes it and what they earn, and what each sale gives, from your records. It says plainly what you don’t know yet.",
    partners: [
      {
        name: "Policy agent",
        role: "Answers return questions from your policy as you wrote it, including that a return doesn’t take back what the piece gave.",
      },
      {
        name: "Cart value concierge",
        role: "Takes over in the bag once the shopper is ready to buy, and says how far the order is from free shipping.",
      },
    ],
  },
  voices: {
    ask: "Is your jewelry ethically made?",
    replies: [
      {
        brand: "orewild",
        text: "Here’s what we can show you: silver that’s 100% recycled, on our refiner’s certificate, and no one at our studio paid under $27 an hour. We don’t know yet which mine our moss agate comes from.",
      },
      {
        brand: "keepside",
        text: "Ask about any piece, and I’ll show you what it’s made of. Our giving is easy to check: $10 from each Holiday Wishbone Bangle goes to the Birthday Porch, for kids in foster care in Denver, up to $20,000.",
      },
      {
        brand: "arvell",
        text: "Each diamond comes with its grading report and its supplier’s statement of the country where it was mined. Ask about any ring, and I’ll show you both.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product and about pages, where badges on materials, making or giving show, and the chat, on desktop and phone",
      when: ["Taps a badge on how a piece is made or what it gives", "Taps a question beside the card", "Asks in the chat where a metal or stone comes from"],
    },
    welcome: "Wondering where this ring comes from? I can show you where its silver and stone start, who makes it and what they earn, and what your order gives.",
    starters: ["Where does the silver come from?", "Is $27 an hour fair?", "Where does the $10 go?"],
    proactive: [
      {
        when: "The shopper taps Where’s the agate from?",
        says: "From India, where a family workshop cuts it for us. We don’t know yet which mine each stone comes from, so we don’t say.",
      },
      {
        when: "The shopper asks if a return takes back the $10",
        says: "No. We count the $10 when your order ships, so Firstfire gets it even if you send the ring back.",
      },
      {
        when: "The shopper asks if the ring is conflict-free",
        says: "We don’t use that word, since we can’t prove it of every gram. What we can show is our refiner’s certificate for the silver, 100% recycled, and who cuts the stone.",
      },
    ],
    goal: "The shopper knows where the ring’s silver and stone come from, what its makers earn and what it gives, and buys without doubting the claims.",
    handoff:
      "Return questions go to the policy agent, which answers from your policy as written. When the shopper is ready to buy, the cart value concierge takes over in the bag. A question your records don’t answer goes to a person on your team.",
    platforms: [
      "The impact card under your badges, with Ask AI questions beside it",
      "Your certificates and pay figures as cards in the chat",
      "The chat on your product and about pages",
    ],
    data: [
      "Your refiner’s certificates, by lot",
      "Where your stones are cut, and what you don’t know yet",
      "Your lowest pay, and the wage figures you compare it with",
      "Your giving: to whom, how much a piece, for how long, and the receipts",
    ],
    controls: ["Which stops the card shows, and their wording", "Which wage figures it compares your pay with", "When it hands a question to a person"],
  },
  related: ["beauty-sustainability-proof", "jewelry-shop-the-makers-story", "apparel-authenticity-proof"],
  faq: [
    {
      q: "What if we can’t trace a material all the way?",
      a: "Then Crossword says so. The card ends with what you don’t know yet, such as the mine behind a stone, and the chat never guesses to fill the gap.",
    },
    {
      q: "Can we call our silver recycled?",
      a: "Only as your records back it. Under the FTC’s Green Guides, recycled content must come from material recovered or diverted from the waste stream, and a piece that’s only partly recycled should say how much, by weight. Crossword quotes the share on your refiner’s certificate.",
    },
    {
      q: "How should we word a giving claim?",
      a: "Say how much of the price goes to the charity, for how long, and any cap, where the shopper buys. The BBB Wise Giving Alliance’s standard for these offers says “proceeds” or “profits” alone doesn’t tell buyers enough. Crossword uses your figures as you give them.",
    },
    {
      q: "Which wage does it compare our pay with?",
      a: "The ones you choose, such as your city’s minimum wage and MIT’s living wage for your county. Crossword says where each figure comes from, and how close your pay is, even when it’s close.",
    },
    {
      q: "Will it call our jewelry ethical or eco-friendly?",
      a: "No. Broad words like those are hard to prove, and the FTC’s Green Guides tell brands not to make unqualified claims such as “eco-friendly”. Crossword names what each claim rests on instead.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your certificates, pay figures and giving records with your team, checks every answer against them, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
