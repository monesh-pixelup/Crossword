import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry POST-06, repair and replating after the first year (the board's "Out-of-Warranty Thread Repair & Gold
 * Replating Loop", its Repair & Gold Replating Concierge, AGENT-REPAIR-01): at lunch on Thursday, December 3, a piano
 * teacher in Denver's Hampden South messages Orewild on WhatsApp about the River Pendant they bought in August last
 * year. They send a photo, and the repair and replating concierge finds the order and says what it sees: one claw, at
 * the lower right, has lifted, so the stone moves, and the gold has worn through to the silver on the bail and the
 * rim. Don't bend the claw back, it says, keep it off for now, and send a close-up of the claw. From the close-up the
 * stone looks whole and the other five claws hold, so Orewild would mend just that claw, not make a new pendant, then
 * put fresh gold over all of it, so the claw and the rim match the rest. It's past its first year, so there's a fee,
 * from Orewild's prices: $20 for the claw, $40 for fresh 14k gold as thick as new, so it's still vermeil, and an
 * insured mailer free both ways; the bench confirms the $60 before any work starts. They take the mailer, and the
 * photos and the order go to the bench, where Ruth and Dev set the stone. On Tuesday it arrives, Dev finds the stone
 * unchipped, and the concierge asks before starting: $60, as quoted. They say yes, and it ships back in about a week,
 * with a link to pay. Every brand, product and person is made up.
 *
 * Kept from the board: its trigger (a question 6 to 18 months after buying; here 16), WhatsApp (or texts), its welcome
 * (made Orewild's: a piece you love should stay with you, even past its first year), its three starters cut to
 * WhatsApp's 20 characters ("Request 22kt Gold Replating" is "Fresh gold", "Replace Frayed Bracelet / Necklace Cord"
 * is "A new chain", "Metalwork Assessment (Out of Warranty)" is "Mend the metal"), its two photos sent in the chat, its
 * repair of just the part that failed, its fresh plating after a repair, its fee and shipping settled before any work,
 * and its hand-offs: each repair goes to the bench through the escalation agent, with the photos and the order
 * (AGENT-ESCALATE-01), and a piece that can't be mended or isn't made anymore goes to the gift matchmaker
 * (AGENT-QUIZ-01), both in the setup. Changed: its 22kt gold becomes Orewild's 14k (the maker's story and metals
 * pages), and its cords go, as Orewild sells none: a claw and a chain stand in. Its six-month warranty is two real
 * brands' terms, so Orewild's own first year applies (the trust and metals pages). Its "affordable" fee becomes
 * Orewild's own prices, given in the chat and confirmed at the bench. Its in-app chat becomes WhatsApp and texts, as on
 * the care page. Mine alone: the piano teacher, the dates, the lifted claw and the worn gold (drawn, as the demos use
 * no photos), the prices, the free mailer and the link to pay. Sources, read 3 Dec 2026: Jewelers Mutual on what to do
 * if you need a ring repair (Jun 2024: a loose stone is often fixed by tightening the prongs that hold it; don't keep
 * wearing it, and keep it safe until a jeweler sees it), six warning signs a piece is about to break (Mar 2024: a bent
 * prong or a shifted stone; don't bend a prong back yourself) and labradorite (Jan 2026: it can chip or crack on
 * impact), JCK on restorative plating (May 2005: a piece is repaired and prepared before it's plated), and the FTC's
 * jewelry guides on vermeil (16 CFR 23.5).
 */
export const jewelryRepairAndReplating: JourneyPage = {
  slug: "jewelry-repair-and-replating",
  seo: {
    title: "Repair and replating after the warranty, priced before any work starts",
    description:
      "When a piece has worn or come loose after its first year, Crossword collects two photos on WhatsApp or by text, says what your bench would mend, and confirms the price before any work starts.",
  },
  h1: "Quote repairs and replating from two photos, and agree the price before any work starts",
  answer:
    "When a customer asks about mending a piece, Crossword asks for two photos on WhatsApp or by text: the whole piece, then a close-up of what’s wrong. It says what your bench would mend, just the part that failed where it can, and quotes from your repair and replating prices. Your bench confirms the price when the piece arrives, and no work starts until the customer says yes.",
  moment: {
    trigger: "At lunch on Thursday, a piano teacher in Denver’s Hampden South messages Orewild about the River Pendant they bought last August.",
    state: "The stone moves and the gold is wearing off. It’s past its first year, and they don’t know if it’s worth mending.",
    step: 3,
  },
  demo: {
    kind: "pdp",
    product: "orewild-river-pendant",
    badges: ["Set by hand in Denver"],
    // No on-page component in this journey: the customer writes on WhatsApp, or in Messages.
    inline: { title: "" },
    // The board's journey runs on WhatsApp, where the customer sends their photos.
    app: "whatsapp",
    placeholder: "Ask about repairs, care or your order",
    note: "Free shipping over $100, in 3 to 5 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "At lunch on Thursday, a piano teacher in Denver’s Hampden South messages Orewild on WhatsApp about the River Pendant they bought last August. The repair and replating concierge answers with three buttons.",
        },
        4: {
          caption:
            "They tap Send a mailer. An insured mailer goes out that day, and the concierge passes the photos and the order to Orewild’s bench, where Ruth and Dev set the stone.",
        },
        6: {
          caption: "They tap Yes, start. Dev tightens the claw first, then the gold goes on. It ships back insured in about a week, with a link to pay the $60.",
        },
      },
    },
    // The hero's loop: the photo read, the close-up and the repair of just that claw, then the price before any work.
    loop: { steps: [1, 2, 3], pace: 0.7 },
    // The still frame: the close-up, and the claw mended rather than a new pendant.
    poster: 2,
    steps: [
      {
        caption:
          "At lunch on Thursday, a piano teacher in Denver’s Hampden South texts Orewild about the River Pendant they bought last August. The repair and replating concierge answers with three choices.",
        shopper: "Hi! Can you repair a pendant I bought from you last year?",
        agent:
          "Of course! A piece you love should stay with you, even past its first year. We can mend the metal, put it on a new chain, or give vermeil fresh gold. What does yours need?",
        chips: ["Fresh gold", "A new chain", "Mend the metal"],
        page: { screen: "messages" },
        day: "Thursday",
        time: "12:40 PM",
        hold: 3400,
      },
      {
        caption:
          "They send a photo: the stone moves, and the gold is wearing off. The concierge finds the order and sees a lifted claw and gold worn through to the silver. It asks for a close-up of the claw.",
        photo: {
          product: "orewild-river-pendant",
          damage: "lifted-claw",
          alt: "the River Pendant on a counter, its gold worn through to the silver in patches on the bail and the rim, and one claw at the lower right bent out, off the stone.",
        },
        shopper: "It’s my River Pendant from last August. The stone moves, and the gold’s wearing off.",
        // No-break spaces keep the date and the pendant's name whole in the messages.
        agent:
          "Thank you! I see it on your order from August\u00a014 last year. One claw, bottom right, has lifted, so the stone moves, and the gold has worn through to the silver on the bail and rim. Please don’t bend the claw back yourself, and keep it off for now. Could you send a close-up of that claw?",
        time: "12:42 PM",
        hold: 4600,
      },
      {
        caption:
          "From the close-up, the stone looks whole and the other five claws hold. So Orewild would mend just that claw, then put fresh gold over the whole pendant, so it all matches.",
        photo: {
          product: "orewild-river-pendant",
          damage: "lifted-claw",
          close: true,
          alt: "the foot of the pendant, close up, with the claw at the lower left still over the stone, the one at the lower right bent out, and a dark gap where it held the stone.",
        },
        shopper: "Here’s the claw.",
        agent:
          "That’s clear, thank you. The stone looks whole from here, and the other five claws hold, so we’d mend just that claw, not make you a new pendant. Then fresh gold over the whole pendant, so the claw and the rim match the rest.",
        time: "12:44 PM",
        hold: 4400,
      },
      {
        caption:
          "It’s past its first year, so there’s a fee, from Orewild’s prices: $20 for the claw and $40 for fresh gold, with an insured mailer free both ways. The bench confirms the $60 before any work starts.",
        shopper: "What would that cost?",
        agent: "It’s past its first year, so there’s a fee, from our price list:",
        card: {
          type: "fit",
          title: "Your River Pendant",
          rows: [
            ["The claw", "$20 to tighten it, and the other five checked"],
            ["Fresh gold", "$40 for 14k over the whole pendant, as thick as new, so it’s still vermeil"],
            ["Insured mailer", "Free, both ways"],
          ],
          verdict: "$60 in all. Our bench confirms it before any work starts.",
        },
        chips: ["Send a mailer", "I’ll drop it off"],
        time: "12:45 PM",
        hold: 5000,
      },
      {
        caption:
          "They reply 1. An insured mailer goes out that day, and the concierge passes the photos and the order to Orewild’s bench, where Ruth and Dev set the stone.",
        shopper: "1",
        agent:
          "An insured mailer goes out today, with a paid label back to us. Keep the pendant in its pouch till then. I’ve passed your photos to Ruth and Dev at our bench, who set your stone.",
        time: "12:46 PM",
        hold: 3800,
      },
      {
        caption:
          "On Tuesday the pendant reaches the bench, and Dev checks it: the stone has no chips, and it needs just what the photos showed. The concierge asks before any work starts: $60, as quoted.",
        agent:
          "Your **River\u00a0Pendant** reached our bench this morning. Dev checked it: the stone has no chips, and it needs just the claw and fresh gold, **$60** as we said. Shall we start? It’s back with you in about a week.",
        chips: ["Yes, start", "Not yet"],
        day: "Tuesday",
        time: "11:20 AM",
        hold: 4200,
      },
      {
        caption: "They reply 1. Dev tightens the claw first, then the gold goes on. It ships back insured in about a week, with a link to pay the $60.",
        shopper: "1",
        agent: "Started! Dev tightens the claw first, then the gold goes on. When it’s ready, I’ll send a link to pay the $60, and it ships back insured.",
        time: "11:24 AM",
        hold: 3400,
      },
    ],
  },
  value: {
    shopper: [
      "The piece they love, mended and back with them.",
      "The price before any work starts, from two photos.",
      "An insured mailer both ways, with nothing to arrange.",
    ],
    brand: [
      "Repairs that reach your bench with the photos, the order and an agreed price.",
      "Buyers who come back long after their first year.",
      "Fewer emails back and forth over quotes.",
    ],
  },
  steps: [
    {
      title: "It asks for two photos",
      body: "When a customer asks about a repair, it finds the order and asks for a photo of the whole piece, then a close-up of what’s wrong.",
    },
    {
      title: "It says what needs mending",
      body: "It reads the photos for what failed and what wore, such as a lifted claw or gold worn through to the silver, and says what your bench would mend: just that part, where it can.",
    },
    {
      title: "It gives the price first",
      body: "It quotes from your repair and replating prices, says what’s free, and has your bench confirm the price before any work starts.",
    },
    {
      title: "It sends the piece to your bench",
      body: "Each repair reaches your bench with both photos, the order and the agreed price, and the customer hears when it ships back.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Repair and replating concierge",
    role: "Collects photos of a worn or broken piece, says what your bench would mend, and confirms the price before any work starts.",
    partners: [
      {
        name: "Escalation agent",
        role: "Sends each repair to your bench through your helpdesk, with both photos, the order and the agreed price.",
      },
      {
        name: "Gift matchmaker",
        role: "Suggests the closest piece you make now, when one can’t be mended or isn’t made anymore.",
      },
    ],
  },
  voices: {
    ask: "Can you fix my piece after its first year?",
    replies: [
      {
        brand: "keepside",
        text: "Often, yes! We can swap a clasp, a jump ring or a charm for a small fee, though we don’t redo gold tone. Send me a photo, and I’ll say what we can do.",
      },
      {
        brand: "orewild",
        text: "Most likely! We mend just the part that failed, and fresh 14k gold on vermeil is $40. Send me two photos, and you’ll have the price before we start.",
      },
      {
        brand: "arvell",
        text: "Always. We repair defects free for as long as you own it, and keep up its wear free too, from prong checks to replating white gold once a year.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages to your business number, on WhatsApp or by iMessage",
      when: ["Asks to mend a piece, or to replate one whose gold has worn", "Sends a photo of a piece that broke or wore thin", "Asks about a piece past its first year"],
    },
    welcome: "A piece you love should stay with you, even past its first year. We can mend the metal, put it on a new chain, or give vermeil fresh gold. What does yours need?",
    starters: ["Fresh gold", "A new chain", "Mend the metal"],
    proactive: [
      {
        when: "They tap Fresh gold",
        says: "Send me a photo of the piece in daylight, with the worn part close. Fresh 14k gold goes on as thick as new, so vermeil stays vermeil, and I’ll give you the price before we start.",
      },
      {
        when: "They tap A new chain",
        says: "Send me a photo of the chain and its clasp. If it’s the chain that failed, a new one goes on, and I’ll give you the price before we start.",
      },
      {
        when: "A piece is still in its first year",
        says: "Your hoops are from March, so this one’s free: if the gold wears through in the first year, we replate it free. I’ll pass you to our warranty team with your photo.",
      },
      {
        when: "A piece can’t be mended as it was",
        says: "I’m sorry: the stone has cracked across, so we can’t set it again. We can set a new labradorite in your pendant, with the price first, or I can show you pieces we make now.",
      },
    ],
    goal: "The piece mended and back with its owner, at a price they agreed before any work started.",
    handoff:
      "Each repair goes to your bench through the escalation agent, in your helpdesk, with both photos, the order and the agreed price. A piece still in its first year goes to the warranty and returns specialist. A piece that can’t be mended, or isn’t made anymore, goes to the gift matchmaker, for the closest piece you make now.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your store, for each order and what each piece is made of",
      "Your helpdesk, where each repair is a ticket with its photos",
    ],
    data: [
      "Orders, with each piece, its metal and stone, and the date",
      "Your repair and replating prices, and what your bench mends",
      "Your guarantee: what it covers, and for how long",
      "The customer’s photos, kept with the repair",
    ],
    controls: [
      "The prices it may quote from photos, and when your bench quotes instead",
      "Which repairs your bench takes on, and which pieces it would make again",
      "Free mailers, drop-offs, and how long repairs take",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-warranty-or-normal-wear", "jewelry-care-and-storage", "jewelry-metals-and-stones-explained"],
  faq: [
    {
      q: "Can it price a repair from a photo?",
      a: "It quotes from your own repair and replating prices for what the photos show, and says your bench will confirm the price when the piece arrives. No work starts until the customer agrees to it.",
    },
    {
      q: "What if the photos aren’t clear?",
      a: "It asks once for another, closer or in daylight. If that doesn’t settle it, it offers your mailer, so your bench can see the piece and quote.",
    },
    {
      q: "Does it mend just the part that broke?",
      a: "Where your bench can, yes, such as a claw tightened or a clasp swapped. Where a repair would leave the finish uneven, it says fresh gold goes on after, so it all matches.",
    },
    {
      q: "What about a piece still in its first year?",
      a: "It checks the order date against your guarantee. A piece inside it goes to the warranty and returns specialist, and is mended free, as your guarantee says.",
    },
    {
      q: "Is replated vermeil still vermeil?",
      a: "Only if the new coat is 10k gold or better and holds as much gold as 2.5 microns of pure gold would, as the FTC’s jewelry guides set out. It says what your bench puts on.",
    },
    {
      q: "What if a piece can’t be mended?",
      a: "It says why, plainly, and offers what you allow: making it again, with the price first, or the closest piece you make now, through the gift matchmaker.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store, your messages and your helpdesk, loads your repair and replating prices with your bench, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
