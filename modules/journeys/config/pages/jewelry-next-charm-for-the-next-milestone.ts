import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry POST-04, the next charm for the next milestone (the board's "Gifting Milestones, Charm Expansions & Tier
 * Alerts", its Milestone Gifting & Stack Expansion Concierge, AGENT-MILESTONE-01): on Tuesday, December 1, Keepside
 * messages a park ranger in Denver's Athmar Park on WhatsApp, who asked last year for a reminder before their mom's
 * birthday on December 18, when they sent her the Birth Month Bangle with December's crystal. They tap Add a charm: the
 * bangle takes three charms, so there's room for two more, at $16 each. Their son Leo, born in March, is her first
 * grandchild, so the concierge sends a picture of her bangle as it is and with a Letter Charm L beside the crystal, and
 * offers March's crystal too. They ask for the L with a note from Leo. It ships to her address from last year in
 * Keepside's gift box, and their 100 points, worth $5, which run out on December 31, take it to $11. Checkout opens
 * with it all in: $16.96 with shipping and tax. Every brand, product and person is made up.
 *
 * Kept from the board: its two triggers, a saved birthday and points 30 days from expiring (here on the same day, in
 * one message), the message on WhatsApp (or by text), its welcome (made Keepside's: a new charm clips onto the piece
 * they gave), its three quick replies (cut to WhatsApp's 20 characters: "Add a charm", "Find a new gift" and "Remind me
 * later"), reading the past order to suggest a charm that clips onto the piece with no new chain, keeping near what
 * they spent, the points lever (Keepside's rewards program, 100 points worth $5 that expire at the year's end, as on
 * the free-shipping page), and its hand-offs: Find a new gift goes to the gift matchmaker (AGENT-QUIZ-01), and a charm
 * that needs engraving to the charm and engraving builder (AGENT-CUSTOM-01). Its cart and gift concierge
 * (AGENT-THRESHOLD-01) isn't needed, as the link opens checkout. Changed: its birthstone layers become month crystals,
 * as Keepside's crystals aren't mined (the FTC's jewelry guides, 16 CFR 23.25(b)); its Gold Charm Bracelet Base becomes
 * Keepside's Birth Month Bangle in gold tone; its Family and Compass Shaker charms become a Letter Charm, as a Shaker
 * Heart hangs from a chain (the builder page); its milestone card becomes a picture of the piece as it is and with the
 * charm on; its email isn't shown, and the hub's channels are WhatsApp and texts; its tier-lock renewal goes, as
 * Keepside has no tiers; and its seasons (Mother's Day, Valentine's, graduation, teacher thanks) are in the setup's
 * controls. Mine alone: the park ranger, their mom and son, the dates, the note, a month's crystal sold alone at $16,
 * as a letter is, and the bangle's three charms (the builder page's limit).
 */
export const jewelryNextCharmForTheNextMilestone: JourneyPage = {
  slug: "jewelry-next-charm-for-the-next-milestone",
  seo: {
    title: "Bring past buyers back for the next charm, by WhatsApp or text",
    description:
      "Before a birthday a customer saved, Crossword messages them about the bangle they gave last year, shows it with a new charm on, and uses their points before they expire.",
  },
  h1: "Bring buyers back before a saved birthday, with a charm for last year’s gift",
  answer:
    "Ahead of a date a customer saved, such as their mom’s birthday, Crossword messages them on WhatsApp or by text about the piece they gave last time, and suggests a charm that clips onto it. It shows the piece as it is and with the charm on, uses their points before they expire, and opens checkout with the address the last gift went to.",
  moment: {
    trigger: "On Tuesday, December 1, Keepside messages a park ranger in Denver’s Athmar Park on WhatsApp, who asked for a reminder before their mom’s birthday on December 18.",
    state: "They’d like to mark her first year as a grandma, and have forgotten 100 points that run out on December 31.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "keepside-letter-charm-l",
    badges: ["Clips onto any bangle", "Gift box included"],
    // No on-page component in this journey: the reminder comes in WhatsApp, or in Messages.
    inline: { title: "" },
    // The customer agreed to messages when they saved the date; the board's journey runs on WhatsApp.
    app: "whatsapp",
    // Keepside's line for free shipping ($4.95 under it), and the customer's points in its rewards program, which run
    // out at the year's end, as on the free-shipping page.
    freeShipping: 85,
    points: { count: 100, off: 5 },
    // The payment step that the link opens: the L, the points off, and the address last year's gift went to.
    checkout: {
      address: "Mom · Marston, Denver 80123",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: {
        order: "KS-43870",
        lines: ["Paid $16.96 by card", "$5 off with your points", "Ships tomorrow in our gift box, with your note"],
      },
    },
    placeholder: "Ask about charms or your order",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "On Tuesday, December 1, Keepside messages a park ranger in Denver’s Athmar Park on WhatsApp, with three buttons. They asked for a reminder before their mom’s birthday on the 18th, and last year sent her a bangle with December’s crystal.",
        },
        1: {
          caption:
            "They tap Add a charm. Her bangle takes up to three charms, the concierge says, so there’s room for two more, at $16 each: a letter for someone’s name, or a month’s crystal for someone born that month.",
        },
        4: {
          caption:
            "They tap Go to checkout. Keepside’s checkout opens on the payment step, with the L, their mom’s address and the points in: $16.96 with shipping and tax.",
        },
        5: { caption: "They pay $16.96 by card. The L ships tomorrow in Keepside’s gift box with the note from Leo, and the tracking comes on WhatsApp." },
      },
    },
    // The hero's loop: the room on her bangle, the picture of it with an L, then the points and the link to checkout.
    loop: { steps: [1, 2, 3], pace: 0.7 },
    // The still frame: her bangle as it is and with the L.
    poster: 2,
    steps: [
      {
        caption:
          "On Tuesday, December 1, Keepside texts a park ranger in Denver’s Athmar Park, who asked for a reminder before their mom’s birthday on the 18th. Last year they sent her a bangle with December’s crystal.",
        // No-break spaces keep the date and the bangle's name whole in the messages.
        agent:
          "Hi! You asked us to remind you before your mom’s birthday on **Friday, December\u00a018**. Last year you sent her the **Birth\u00a0Month\u00a0Bangle** with December’s crystal. A new charm clips right onto it, so it can grow each year. Want ideas?",
        chips: ["Add a charm", "Find a new gift", "Remind me later"],
        page: { screen: "messages" },
        day: "Tuesday",
        time: "7:10 PM",
        hold: 3400,
      },
      {
        caption:
          "They reply 1. Her bangle takes up to three charms, the concierge says, so there’s room for two more, at $16 each: a letter for someone’s name, or a month’s crystal for someone born that month.",
        shopper: "1",
        agent:
          "Her bangle takes up to three charms, so there’s room for two more, at $16 each: a letter for someone’s name, or a month’s crystal for someone born that month. What’s new for her this year?",
        time: "7:14 PM",
        hold: 4200,
      },
      {
        caption:
          "She became a grandma in March, when their son Leo was born. The concierge sends a picture of her bangle as it is and with an L beside her crystal, and offers March’s crystal too.",
        shopper: "She became a grandma in March! My son Leo.",
        agent: "Congratulations! An **L** for Leo would sit beside her December crystal:",
        card: {
          type: "milestone",
          title: "Her bangle, with an L",
          // Close on the bangle's front, where its charms hang, so the crystal and the L read in the picture.
          crop: [112, 100, 176, 120],
          rows: [
            { product: "keepside-birth-month-bangle-december", tag: "Hers now", line: "December’s crystal, from last year" },
            { product: "keepside-birth-month-bangle-december-l", tag: "With an L", line: "a Letter Charm, $16, clipped on beside it" },
          ],
        },
        chips: ["Send her the L", "March’s crystal"],
        time: "7:16 PM",
        hold: 4800,
      },
      {
        caption:
          "They ask for the L, with a note from Leo. It ships tomorrow to her address from last year and arrives by Wednesday the 9th. Their 100 points, worth $5, run out on December 31, so the concierge uses them.",
        shopper: "Yes, send her the L! Note: Happy birthday, Grandma! Love, Leo",
        agent:
          "Lovely! It ships tomorrow to her address from last year, in our gift box with your note, and arrives by Wednesday the 9th. Your **100\u00a0points**, worth $5, run out on December\u00a031, so I’ve used them: $11 for the L, $16.96 with shipping and tax.",
        link: { title: "Your bag: Letter Charm L", product: "keepside-letter-charm-l", button: "Go to checkout" },
        page: { points: true },
        time: "7:19 PM",
        hold: 4600,
      },
      {
        caption:
          "They tap the link. Keepside’s checkout opens on the payment step, with the L, their mom’s address and the points in: $16.96 with shipping and tax.",
        tap: "Your bag: Letter Charm L",
        page: { screen: "checkout", pay: "Card" },
        time: "7:20 PM",
        hold: 3000,
      },
      {
        caption: "They pay $16.96 by card. The L ships tomorrow in Keepside’s gift box with the note from Leo, and the tracking comes by text.",
        tap: "Pay $16.96",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A reminder before a date they care about, with what they gave last time.",
      "A charm that fits the piece they gave, shown on it before they buy.",
      "Their points used before they run out.",
    ],
    brand: [
      "Past buyers back for the next gift, a year on.",
      "Charms sold onto pieces your customers already own.",
      "Points spent on your pieces, not lost at the year’s end.",
    ],
  },
  steps: [
    {
      title: "It remembers the date",
      body: "Two to three weeks before a date a customer saved, such as their mom’s birthday, it messages them on WhatsApp or by text, with what they gave last time.",
    },
    {
      title: "It suggests what fits",
      body: "From the past order it knows what the piece holds and how much room is left, and suggests a charm that clips on, near what they spent before.",
    },
    {
      title: "It shows the piece with it",
      body: "A picture of the piece as it is and with the new charm on, so the customer sees what they’re giving before they buy.",
    },
    {
      title: "It uses their points",
      body: "Where you run a rewards program, it says when their points run out and puts them toward the order. Checkout opens with the address the last gift went to.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Milestone gifting concierge",
    role: "Messages past buyers before a date they saved, suggests a piece that fits what they gave last time, and uses their points before they expire.",
    partners: [
      {
        name: "Gift matchmaker",
        role: "Takes over when the customer wants a new gift, with the past order, what they spent and who it’s for.",
      },
      {
        name: "Charm and engraving builder",
        role: "Takes over when the new charm needs engraving, or a new piece is built around the old one.",
      },
    ],
  },
  voices: {
    ask: "Can you remind me before her birthday next year?",
    replies: [
      {
        brand: "keepside",
        text: "Yes. We’ll message you two weeks before, with the bangle you gave her and a charm that would clip onto it. One reply stops the reminders.",
      },
      {
        brand: "orewild",
        text: "Of course. We’ll message you two weeks before, with what you gave her last time and a piece that suits it, such as hoops to go with her pendant.",
      },
      {
        brand: "arvell",
        text: "Yes. We’ll message you a month before, with the metal and ring size from her last piece, so the next one matches.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: [
        "Two to three weeks before a date the customer saved, such as a birthday",
        "30 days before their points expire",
        "Has agreed to get WhatsApp messages or texts from you",
      ],
    },
    welcome:
      "Hi! You asked us to remind you before your mom’s birthday on Friday, December 18. Last year you sent her the Birth Month Bangle with December’s crystal. A new charm clips right onto it, so it can grow each year. Want ideas?",
    starters: ["Add a charm", "Find a new gift", "Remind me later"],
    proactive: [
      {
        when: "They tap Add a charm",
        says: "Her bangle takes up to three charms, so there’s room for two more, at $16 each. What’s new for her this year?",
      },
      {
        when: "They tap Find a new gift",
        says: "Let’s find one in about a minute. Last time you spent $36 on gold tone, so I’ll start near there.",
      },
      {
        when: "They tap Remind me later",
        says: "I’ll message you on Monday, December 7, still in time for standard shipping. Your points still run out on December 31.",
      },
      {
        when: "Their points expire within 30 days, with no date coming up",
        says: "Your 100 points, worth $5, run out on December 31. Put them toward a charm for a piece you have?",
      },
    ],
    goal: "A past buyer comes back for the next gift, with a piece that adds to the last one and their points used.",
    handoff:
      "Find a new gift goes to the gift matchmaker, with the past order, what they spent and who it’s for. A charm that needs engraving goes to the charm and engraving builder. Crossword logs each reminder and order on the customer’s profile.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your store, for past orders and where each went",
      "Your rewards program",
      "Your checkout",
    ],
    data: [
      "Dates customers saved, and who each is for",
      "Past orders: each piece, its charms and finish",
      "Which charms fit which pieces, and how many each takes",
      "Points balances, and when they expire",
    ],
    controls: [
      "Which dates it messages before: saved birthdays and anniversaries, and seasons such as Mother’s Day",
      "How long before a date it messages, and at what time",
      "Which pieces it suggests for each past order, and at what prices",
      "Whether it mentions points, and when",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-charm-and-engraving-builder", "jewelry-gift-finder-quiz", "beauty-refill-timing"],
  faq: [
    {
      q: "How does it know the date?",
      a: "The customer saves it, as this one did with last year’s order, or tells the chat. It only messages people who agreed to WhatsApp messages or texts from you, and one reply stops them.",
    },
    {
      q: "What does it suggest?",
      a: "A piece that fits what the customer gave or bought before: here, a charm that clips onto that bangle, and not one it has already. It stays near what they spent last time unless they ask for more.",
    },
    {
      q: "Does it mention points?",
      a: "Only if you run a rewards program, and only to customers with points. It says what they’re worth and when they run out, and uses them only when the customer orders.",
    },
    {
      q: "Can the gift go straight to the person?",
      a: "Yes. It offers the address the last gift went to, and the customer sees it at checkout, where they can change it. Your gift box and their note go with it.",
    },
    {
      q: "What if they’d rather wait?",
      a: "Remind me later sets a new message nearer the date, still in time for your standard shipping, and says if their points run out before then.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store, your messages and your rewards program, sets which pieces fit which, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
