import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry POST-02, a warranty claim or normal wear (the board's "Warranty Claims, Returns & Photo Assessment", its
 * "Warranty, Claims & Returns Specialist", AGENT-WARRANTY-01): at 7:48 AM on a Monday, a bike mechanic in Denver's
 * College View finds that the crystal on the Birth Month Bangle they've worn every day since February came off in the
 * night. On the bangle's page on Keepside's site, signed in, they tap "Something broke", and the warranty and returns
 * specialist finds their February order and asks for a photo. They send one: the jump ring that held the crystal has
 * opened, and the crystal is whole, a part that failed, so it's covered. They ask if it is, even though they wear it at
 * work: yes, a jump ring should stay shut through everyday wear, and the bangle is covered until February 9. They ask
 * for a new one: it ships that day, free, they keep the old one, and the claim goes to Keepside's helpdesk with the
 * photo. A stud's lost back isn't covered, as nothing broke, but two spare backs go in the box, free. Every brand,
 * product and person is made up.
 *
 * Kept from the board: its ways in (a broken clasp or a piece that came loose, or a return), its photo taken in the
 * chat, its welcome (in the setup), its three starters cut to fit ("Broken Clasp / Loose Stone / Defect" is "Something
 * broke", "Return or Exchange Unworn Piece (30 Days)" is "Return or exchange", "Tarnish or Fading Gold Plating" is
 * "Gold tone looks worn"), its triage by cause and date, said plainly, and its hand-offs: each claim filed in the
 * brand's helpdesk with its photos (AGENT-ESCALATE-01), and a piece past its cover to the repair and replating
 * concierge (AGENT-REPAIR-01). Changed: the board's terms are two real brands' (a guarantee by name, a six-month
 * warranty, return fees, a gift with purchase sent back, orders abroad final sale), so Keepside's are its own, as the
 * trust and care pages set them: a year's cover on plating and clasps, a jump ring that opens and a crystal that falls
 * out, with a new piece or a repair, free. Its "stone" is a crystal, as Keepside's pieces hold crystals (FTC, 16 CFR
 * 23.25(b)). Its stretch bracelets and resin go, as Keepside sells neither, and its packaging photos for returns go
 * with the return, which the demo doesn't show (returns are in the starters and the FAQ, as on the final-sale page).
 * Mine alone: the bike mechanic, the dates, the order, the photo (drawn, as the demos use no photos), the wording on
 * wear and the spare backs.
 */
export const jewelryWarrantyOrNormalWear: JourneyPage = {
  slug: "jewelry-warranty-or-normal-wear",
  seo: {
    title: "Warranty claims or normal wear, settled from a photo in your chat",
    description:
      "Crossword checks a customer’s photo against your guarantee and the order’s date, says plainly what’s covered and what’s wear, and files the claim with the photo.",
  },
  h1: "Tell a part that failed from normal wear, and settle the claim in the chat",
  answer:
    "When a customer says a piece broke, Crossword asks for a photo in your site’s chat and checks it against your guarantee and the order’s date. A part that failed is covered, and it sends a new piece or a repair, as your rules allow. Wear, a knock or a lost piece isn’t, and it says why. Each claim reaches your helpdesk with the photo.",
  moment: {
    trigger: "At 7:48 AM on a Monday, the crystal on a bike mechanic’s Keepside bangle has come off in the night.",
    state: "They wear it at work every day, and fear the guarantee won’t cover what they did to it.",
    step: 3,
  },
  demo: {
    kind: "pdp",
    product: "keepside-birth-month-bangle-january",
    badges: ["Birth months", "Gift box included"],
    // No on-page component in this journey: the customer asks in the chat.
    inline: { title: "" },
    placeholder: "Tell me what happened",
    starters: ["Something broke", "Return or exchange", "Gold tone looks worn"],
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: the photo read, the worry about wear answered with what the guarantee covers, the new bangle.
    loop: { steps: [2, 3, 4], pace: 0.75 },
    // The still frame: the photo, and what it shows.
    poster: 2,
    steps: [
      {
        caption:
          "At 7:48 AM on a Monday, a bike mechanic in Denver’s College View picks up the Birth Month Bangle they’ve worn every day since February. Its crystal, in January’s deep red, came off in the night; they found it on the floor. Before work, they open the bangle’s page on Keepside’s site.",
        page: { items: 0 },
        time: "7:48 AM",
        hold: 2600,
      },
      {
        caption:
          "They tap Something broke over the chat button. They’re signed in, so the warranty and returns specialist finds their February order and asks what happened, with a photo.",
        tap: "Something broke",
        shopper: "Something broke",
        agent:
          "I’m sorry! I see your order from February\u00a09: the **Birth\u00a0Month\u00a0Bangle** in January’s red, and **Birth\u00a0Month\u00a0Studs**. What happened? A photo helps me check it.",
        page: { panel: "open" },
        time: "7:49 AM",
        hold: 3200,
      },
      {
        caption:
          "They send a photo of the bangle and its crystal. The jump ring that held the crystal has opened, the chat says, and the crystal is whole: a part that failed, which Keepside’s guarantee covers.",
        photo: {
          product: "keepside-birth-month-bangle-january",
          damage: "ring-open",
          alt: "the Birth Month Bangle on a counter, the small ring that held its crystal twisted open and empty, and the crystal lying in front of it, whole.",
        },
        shopper: "Its crystal fell off last night.",
        agent: "Thank you, that’s clear. The jump ring that held it has opened, and the crystal’s whole. That’s a part that failed, so it’s covered.",
        time: "7:50 AM",
        hold: 3800,
      },
      {
        caption:
          "They wear it at the bike shop every day, and ask if it’s covered even so. Yes, the chat says: a jump ring should stay shut through everyday wear, the shop included, and the bangle is covered until February 9.",
        shopper: "Even though I wear it at the bike shop every day?",
        agent:
          "Yes. A jump ring should stay shut through everyday wear, the shop included. Want a new one, or this one fixed?",
        card: {
          type: "fit",
          title: "Birth Month Bangle",
          rows: [
            ["Covered until", "Feb\u00a09, 2027"],
            ["Jump ring", "Opened"],
            ["Crystal", "Whole"],
          ],
          verdict: "Covered: a part that failed",
        },
        chips: ["Send a new one", "Fix this one"],
        time: "7:51 AM",
        hold: 4600,
      },
      {
        caption:
          "They tap Send a new one. A new bangle ships that day, free, due Thursday, and they keep the old one. The chat files the claim in Keepside’s helpdesk with the photo, and the details go to their email.",
        tap: "Send a new one",
        agent:
          "Done: a new **Birth\u00a0Month\u00a0Bangle** in January’s red ships today, free, and should reach you Thursday. Keep this one, crystal and all. I’ve filed your claim with the photo, and the details are in your email.",
        time: "7:52 AM",
        hold: 3600,
      },
      {
        caption:
          "One of their studs lost its back last week. Nothing broke, the chat says, so the guarantee doesn’t cover it, but backs go missing all the time: two spare backs go in the box with the bangle, free.",
        shopper: "Thank you! Also, one of my studs lost its back. Is that covered?",
        agent:
          "A lost back isn’t, as nothing broke: the guarantee covers parts that fail. But backs go missing all the time, so I’ve put two spare backs in the box with your bangle, free.",
        time: "7:53 AM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "A straight answer on what’s covered, from one photo, in minutes.",
      "A new piece on its way in the same chat, with nothing to send back.",
      "What isn’t covered, and why, said plainly.",
    ],
    brand: [
      "Claims that arrive complete: the photo, the order and what failed.",
      "Your guarantee applied the same way every time: parts that fail are covered, wear isn’t.",
      "Fewer claim emails back and forth for your team.",
    ],
  },
  steps: [
    {
      title: "It finds the order",
      body: "A customer says what broke in your site’s chat. If they’re signed in, it has the order and its date; if not, it asks for the order number or email.",
    },
    {
      title: "It reads the photo",
      body: "It asks for a photo and looks for what failed, such as a clasp or jump ring that opened or a crystal out of its setting, and for wear or a knock. Then it checks the date against your guarantee.",
    },
    {
      title: "It says what’s covered",
      body: "A part that failed inside your guarantee is covered: it offers a new piece or a repair, as your rules allow. Wear, a knock or a lost piece isn’t, and it says why.",
    },
    {
      title: "It files the claim",
      body: "Each claim reaches your helpdesk with the photo, the order and what it found. A photo that doesn’t settle it goes to your team.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Warranty and returns specialist",
    role: "Tells a part that failed from wear, files guarantee claims with the customer’s photos, and takes returns and exchanges, within your rules.",
    partners: [
      {
        name: "Escalation agent",
        role: "Takes a claim the photo doesn’t settle, or one past your limits, to a person on your team through your helpdesk.",
      },
      {
        name: "Repair and replating concierge",
        role: "Takes over when a piece is past its guarantee and worth repairing.",
      },
    ],
  },
  voices: {
    ask: "My clasp broke. Is that covered?",
    replies: [
      {
        brand: "keepside",
        text: "Within a year, yes! Send me a photo: a clasp or jump ring that fails is covered, and we’ll send a new piece or fix yours, free.",
      },
      {
        brand: "orewild",
        text: "In the first year, yes: if a clasp fails or a solder gives, we fix it free. Send me a photo, and I’ll start the claim.",
      },
      {
        brand: "arvell",
        text: "If it failed, yes, for as long as you own it. Send me a photo. If it caught on something, we’ll still check it free and quote the repair.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your site, on any page, with the customer signed in or giving an order number",
      when: ["Says a piece broke, a clasp failed or a crystal came off", "Asks whether something is covered", "Asks to return or exchange a piece"],
    },
    welcome: "Sorry something isn’t right with your piece! Tell me what happened, or share your order number, and I’ll check what your guarantee covers.",
    starters: ["Something broke", "Return or exchange", "Gold tone looks worn"],
    proactive: [
      {
        when: "A customer says something broke",
        says: "I’m sorry! I see your order from February 9: the Birth Month Bangle in January’s red, and Birth Month Studs. What happened? A photo helps me check it.",
      },
      {
        when: "The photo shows a part that failed, inside the year",
        says: "Thank you, that’s clear. The jump ring that held it has opened, and the crystal’s whole. That’s a part that failed, so it’s covered: your bangle’s year runs to Feb 9. Want a new one, or this one fixed?",
      },
      {
        when: "The photo shows wear or a knock",
        says: "Your chain broke partway along, where a link stretched, which happens when it catches on something. The guarantee doesn’t cover that, but your charms are fine: a new chain is $26, and we’ll move them over free.",
      },
      {
        when: "A piece is past its year",
        says: "Your studs are from October last year, so their year’s cover ended in October, and gold tone wearing thin after that is wear. Silver tone is the steel’s own color, with nothing to wear off, if you’d like a pair that lasts.",
      },
    ],
    goal: "The customer knows within minutes whether it’s covered, and why, and a covered piece is on its way.",
    handoff:
      "A claim the photo doesn’t settle, a replacement above your limit, or a customer who disagrees goes to a person on your team through the escalation agent, in your helpdesk, with the photo and the order. A piece past its guarantee goes to the repair and replating concierge.",
    platforms: ["The chat on your site, on desktop and phone", "Email, for the claim’s details and updates"],
    data: [
      "Orders, with what was bought and when",
      "Your guarantee and returns terms: what’s covered, for how long, and what’s final sale",
      "The customer’s photos, kept with the claim",
    ],
    controls: [
      "What your guarantee covers and for how long, and what counts as wear",
      "When it may send a new piece or a repair on its own, and when your team decides",
      "Free extras it may add, such as spare earring backs",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-trust-for-a-big-purchase", "beauty-returns-and-damage", "jewelry-repair-and-replating"],
  faq: [
    {
      q: "How does it tell a part that failed from wear?",
      a: "From the photo and your guarantee’s own terms. It looks for what failed, such as a clasp or jump ring that opened or a crystal out of its setting, and for signs of wear or a knock, such as scratches, a bend or a chip. If the photo doesn’t settle it, the claim goes to your team.",
    },
    {
      q: "What if the photo isn’t clear?",
      a: "It asks once for another, closer or in better light. After that, the claim goes to your team with what it has, and the customer hears when to expect an answer.",
    },
    {
      q: "Does it check the date?",
      a: "Yes. It reads when the order was placed or delivered, as your guarantee counts it, and says how long the cover runs. A piece past it goes to repair, if you offer it.",
    },
    {
      q: "Can it send a new piece on its own?",
      a: "Within the limits you set, by piece and price. Above them, or for a customer with several claims, it files the claim for your team to approve.",
    },
    {
      q: "What about returns and exchanges?",
      a: "It takes them in the same chat, within your window and rules: what can come back, what a return label costs, and what’s final sale.",
    },
    {
      q: "Where do the claims go?",
      a: "To your helpdesk, each with the photos, the order, what it found and what it offered, so your team can check any of them.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your orders and helpdesk, loads your guarantee and returns terms, writes the answers with you, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
