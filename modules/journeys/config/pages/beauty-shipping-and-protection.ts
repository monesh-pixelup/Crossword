import type { JourneyPage } from "../../lib/types";

/**
 * Beauty BOFU-04, shipping costs and package protection (the board's "Processing SLA, Shipping Protection & Duties
 * Clarity", its "Shipping & Protection Concierge", AGENT-SHIP-01): at 1:15 PM on a Wednesday, a paralegal in Denver's
 * Harvey Park reaches the shipping step of Melloa's checkout with Cloud Tint in Shade 4 and Petal Flush in Terracotta,
 * $58, for a wedding on Saturday where they're a bridesmaid. They pick Express, reading 2 business days as Friday.
 * Over the ways to ship, Crossword's AI summary counts the packing first: ordered after noon, the bag is packed
 * tomorrow, so Express arrives Monday and only Overnight arrives by Friday. Show more unfolds the day each way arrives
 * and what Melloa's package protection covers for $1.95. They ask about it in the chat, since packages go missing from
 * their building's lobby: Overnight makes it, and protection covers the bag until it's in their hands, with no claim
 * to file with the carrier. They set Overnight with protection from the chat and pay $89.26 with Apple Pay. Every
 * brand, product and person is made up.
 *
 * Kept from the board: its trigger (the shipping step, and the protection toggle), a breakdown above the ways to ship
 * (its "Inline Shipping & Perks Breakdown Card", as Storybook's AI Summary, which unfolds into the breakdown), packing
 * time kept apart from the carrier's time (paying for faster shipping speeds up the carrier, not the packing), the
 * same-day cutoff at noon, what protection covers (lost, stolen or damaged, and a free return label on unused returns,
 * in the setup) and what happens without it (a claim with the carrier first), duties and fees charged at checkout for
 * orders abroad, the addresses it can't ship to, its three chips, plainer, and the hand-offs to the minis and payment
 * advisor (its AGENT-MINI-PAY-01) and, once paid, to the order concierge (its AGENT-WISMO-01). Changed: its "Checkout
 * with Perks" is Melloa's own package protection, a switch on the shipping step, and its cosmetics brand's 3 to 5 day
 * transit becomes Melloa's 2 to 4, with Express and Overnight. Its tools brand's 3 days of packing is Swayloom's voice.
 * Its "international sales are final" goes, since Melloa's swap promise is on every Melloa page. Its order abroad is in
 * the setup and the FAQ, not the demo. Mine alone: the shopper and the wedding, the lobby, the prices of Express ($12),
 * Overnight ($24) and protection ($1.95), the 7 days to report a problem, and the checkout at the end.
 */
export const beautyShippingAndProtection: JourneyPage = {
  slug: "beauty-shipping-and-protection",
  seo: {
    title: "Show arrival days and package protection at checkout",
    description:
      "When a shopper picks a faster way to ship, Crossword counts your packing time, gives the day each way arrives, and explains what package protection covers.",
  },
  h1: "Show the day an order arrives, and what protection covers",
  answer:
    "When a shopper picks a faster way to ship, Crossword’s AI summary over your shipping options counts your packing time first and gives the day each way arrives. Unfolded, it adds what your package protection covers. In the chat, it answers the shopper’s own deadline and worries, explains duties on orders abroad, and sets the way to ship they choose.",
  moment: {
    trigger: "At 1:15 PM on a Wednesday, a paralegal in Denver’s Harvey Park picks Express on Melloa’s shipping step, for a wedding on Saturday.",
    state: "They read 2 business days as Friday, and packages have gone missing from their building’s lobby before.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-4",
    badges: ["Best seller", "Vegan"],
    // Storybook's AI Summary over the ways to ship, from the step where the shopper picks Express; Show more unfolds
    // the day each way arrives, with Melloa's package protection.
    inline: {
      title: "",
      kind: "summary",
      at: "ship",
      unfold: {
        title: "Delivery dates and protection",
        points: [
          "Standard, free: Monday to Wednesday",
          "Express, $12: Monday",
          "Overnight, $24: Friday by 8 PM",
          "Package protection, $1.95: lost, stolen or damaged, we reship it free",
        ],
      },
    },
    // Melloa's shipping step: its ways to ship count from the day it packs (by noon, the same business day), then its
    // own package protection, off until the shopper adds it.
    checkout: {
      address: "Home · Harvey Park, Denver 80219",
      methods: [
        { label: "Standard", note: "2 to 4 business days", price: 0 },
        { label: "Express", note: "2 business days", price: 12 },
        { label: "Overnight", note: "Next business day", price: 24 },
      ],
      protection: { label: "Package protection", note: "Lost, stolen or damaged", price: 1.95 },
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: {
        order: "ML-53388",
        lines: ["Paid $89.26 with Apple Pay", "Overnight: arrives Friday by 8 PM", "Protected until it’s in your hands"],
      },
    },
    context: "Checkout · Shipping",
    placeholder: "Ask about shipping or protection",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the summary counting the packing, unfolded, then the chat's answer on Saturday and the lobby.
    loop: { steps: [1, 2, 3], pace: 0.72 },
    // The still frame: the summary unfolded over the ways to ship.
    poster: 2,
    steps: [
      {
        caption:
          "At 1:15 PM on a Wednesday, a paralegal in Denver’s Harvey Park reaches the shipping step of Melloa’s checkout with Cloud Tint and Petal Flush, $58. Standard is free; Express costs $12 for 2 business days. They’re a bridesmaid on Saturday.",
        page: { screen: "checkout", shipping: true, added: ["melloa-petal-flush-terracotta"], items: 2 },
        time: "1:15 PM",
        hold: 3200,
      },
      {
        caption:
          "They pick Express, reading 2 business days as Friday. Over the ways to ship, Crossword’s summary counts the packing first: it ships tomorrow, so Express arrives Monday.",
        tap: "Express",
        agent:
          "Ordered after noon, your bag is packed tomorrow, Thursday. Express then takes 2 business days, so it arrives Monday. Overnight arrives Friday by 8 PM.",
        page: { ship: "Express", fit: "ask" },
        hold: 3600,
      },
      {
        caption: "They tap Show more. The summary unfolds with the day each way arrives, and what package protection covers for $1.95.",
        tap: "Show more",
        page: { fit: "done" },
        hold: 4200,
      },
      {
        caption:
          "They ask about it: the wedding is Saturday, and packages go missing from their lobby. Overnight makes it, and protection covers the bag until it’s in their hands.",
        tap: "Ask about this",
        shopper: "It’s for a wedding on Saturday. Will Overnight really make it? Packages keep going missing from our lobby, too.",
        agent:
          "Overnight will: we pack your bag tomorrow morning, and it arrives **Friday by 8 PM**. For the lobby, package protection covers it until it’s in your hands. Without it, a missing package starts as a claim with the carrier.",
        card: {
          type: "fit",
          title: "Package protection · $1.95",
          rows: [
            ["Lost or stolen", "Reshipped or refunded"],
            ["Arrives damaged", "Reshipped free"],
            ["Unused return", "Free return label"],
            ["Time to tell us", "7 days from delivery"],
          ],
          verdict: "No claim to file with the carrier",
        },
        chips: ["Overnight with protection", "Overnight only"],
        match: "Overnight with protection",
        page: { panel: "open" },
        time: "1:16 PM",
        hold: 5200,
      },
      {
        caption: "They tap Overnight with protection, and the checkout behind the chat follows: $24 to ship, $1.95 for protection, $89.26 with tax.",
        tap: "Overnight with protection",
        agent: "Done: Overnight, with package protection. It arrives Friday by 8 PM, and with tax, your total is **$89.26**.",
        chips: ["Continue to payment"],
        match: "Continue to payment",
        page: { ship: "Overnight", protect: true },
        time: "1:17 PM",
        hold: 3400,
      },
      {
        caption: "They go on to payment and pick Apple Pay. Overnight shows under the address.",
        tap: "Continue to payment",
        page: { shipping: false, panel: "closed", pay: "Apple Pay" },
        hold: 2600,
      },
      {
        caption: "They pay $89.26. The confirmation says Overnight arrives Friday by 8 PM, and that the bag is protected until it’s in their hands.",
        tap: "Pay $89.26",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The day each way to ship arrives, with the packing counted.",
      "What package protection covers, and what happens without it.",
      "The way to ship and the protection, set from the chat.",
    ],
    brand: [
      "Fewer paid upgrades that still arrive late, and the refunds that follow.",
      "Fewer bags left at the shipping step over a doubt.",
      "Protection bought by shoppers who know what it covers.",
    ],
  },
  steps: [
    {
      title: "It counts the packing",
      body: "When a shopper picks a faster way to ship, Crossword checks your packing cutoff: after it, the order ships the next business day, and each way’s days start then.",
    },
    {
      title: "It gives real days",
      body: "Its AI summary over your shipping options gives the day each one arrives, and unfolds to add what your package protection covers.",
    },
    {
      title: "It answers the worry",
      body: "In the chat, it answers the shopper’s own deadline and doubts in your words: what protection covers, what happens without it, and duties on orders abroad.",
    },
    {
      title: "It sets the way",
      body: "The shopper picks a way to ship and protection from the chat, and the checkout behind it follows.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Shipping concierge",
    role: "Gives the day an order arrives with the packing counted, explains package protection and duties abroad in your words, and sets the way to ship from the chat.",
    partners: [
      {
        name: "Minis and payment advisor",
        role: "Takes over if the shopper stalls at the total.",
      },
      {
        name: "Order concierge",
        role: "Takes the order once it’s paid, with its delivery day and protection.",
      },
    ],
  },
  voices: {
    ask: "When will my order arrive?",
    replies: [
      {
        brand: "melloa",
        text: "Order by noon and we pack it the same day; after noon, the next business day. Then Standard takes 2 to 4 business days, Express 2 and Overnight 1.",
      },
      {
        brand: "doseline",
        text: "We pack orders within one business day. Standard then takes 2 to 4 business days, and the tracking link comes as soon as it ships.",
      },
      {
        brand: "swayloom",
        text: "Allow up to 3 business days for us to pack your brush. Express speeds up the carrier after that, not the packing.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your checkout’s shipping step, over the ways to ship, and the chat, on desktop and phone",
      when: [
        "The shopper picks a faster way to ship after your packing cutoff",
        "Rests on your package protection",
        "Enters an address outside the US",
        "Asks about shipping times, costs or protection in the chat",
      ],
    },
    welcome: "Want to know when your order leaves us, or what package protection covers? Ask about your city or how fast it ships.",
    starters: ["Does faster shipping pack sooner?", "What does protection cover?", "Do you ship to Canada?"],
    proactive: [
      {
        when: "The shopper picks a faster way to ship after your packing cutoff",
        says: "Ordered after noon, your bag is packed tomorrow, Thursday. Express then takes 2 business days, so it arrives Monday. Overnight arrives Friday by 8 PM.",
      },
      {
        when: "The shopper rests on your package protection",
        says: "Package protection covers your bag until it’s in your hands: lost, stolen or damaged, we reship it free or refund it, and unused returns get a free label. Without it, a missing package starts as a claim with the carrier.",
      },
      {
        when: "An address outside the US",
        says: "Orders to Canada leave us within 3 business days, by DHL. Duties and fees are in your total here, so there’s nothing to pay at the door.",
      },
      {
        when: "A P.O. box or a freight forwarder in the address",
        says: "We can’t ship to P.O. boxes or freight forwarders. A street address, home or work, will do.",
      },
      {
        when: "On a store that packs in up to 3 business days, with Express picked",
        says: "Express speeds up the carrier once your order ships, not the up to 3 business days we take to pack it.",
      },
    ],
    goal: "No surprises at the last step: the shopper knows when the order arrives, what it costs, and what protection covers.",
    handoff:
      "A shopper who stalls at the total goes to the minis and payment advisor. Once the order is paid, the order concierge takes it, with its delivery day and protection. A lost or stolen package goes to the order concierge, and a damaged one to the returns specialist, who settle claims within your rules and pass the rest to your team.",
    platforms: ["Your checkout’s shipping step, with the AI summary over the ways to ship", "The chat on every page", "Your checkout"],
    data: [
      "Your packing cutoff and the days you pack",
      "Your carriers’ times by ZIP code, and holidays",
      "What your package protection covers, word for word",
      "Duties and fees by country, from your checkout",
    ],
    controls: [
      "The words in the summary over your shipping options",
      "Which ways to ship it compares",
      "Whether it mentions package protection",
      "What goes to your team instead",
    ],
  },
  related: ["beauty-free-shipping-and-rewards", "apparel-delivery-date-by-zip-code", "wellness-heat-safe-shipping"],
  faq: [
    {
      q: "Where do the arrival days come from?",
      a: "From your packing cutoff and the days you pack, your carriers’ times for the shopper’s ZIP code, and holidays. Crossword counts the packing first, so a faster carrier never looks faster than it is.",
    },
    {
      q: "Does it promise a delivery date?",
      a: "It gives the day your carriers give for that ZIP code, and calls it an estimate where they do. It never promises more than your carrier does.",
    },
    {
      q: "Does it push package protection?",
      a: "No. It says what protection covers and what happens without it, in your words, and the shopper decides. It brings it up when the shopper raises a worry it covers, such as a lobby where packages go missing.",
    },
    {
      q: "What does it say about orders abroad?",
      a: "What your rules say: how soon an order abroad leaves you, the carrier, and that duties and fees are in the total at checkout, so nothing is due at the door. It also names addresses you can’t ship to, such as P.O. boxes or freight forwarders.",
    },
    {
      q: "Can the shopper change the way it ships from the chat?",
      a: "Yes. A tap in the chat sets the way to ship and the protection on your checkout, and the total there follows, before the shopper goes on to pay.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes your shipping rules, cutoffs and protection terms into it with you, places the summary over your shipping options, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
