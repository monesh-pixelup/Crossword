import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-02, ring sizing help (the board's "Ring, Wrist & Necklace Sizing Concierge", its "Ring, Wrist & Length
 * Sizing Specialist", AGENT-SIZING-01): on a Sunday evening, a firefighter in Denver's Harvey Park opens Arvell's Oval
 * Solitaire, planning to propose next month. Above the sizes, Crossword's AI summary gives the UK letters for Arvell's
 * US sizes, when to measure a finger and the free resizing. They switch between US 6 and US 7, twice, and Crossword's
 * message rises over the chat button. Their partner's only ring fits the US 7 circle on Arvell's printable sizer, but
 * she wears it on her right hand, so the chat allows for the hand: for someone right-handed, the left ring finger is
 * usually about half a size smaller (GIA). It suggests US 6.5, selects it on the page, says resizing is free within
 * 60 days if it's off, and the ring goes in the bag. Shown on Arvell; every brand, product and person is made up.
 *
 * Kept from the board: its triggers (switching between two sizes, twice; the size guide; a question on measuring),
 * its note above the sizes with its US and UK pairs (US 6 is a UK L 1/2, 7 an N 1/2, 8 a P 1/2), its surprise and the
 * borrowed ring, measuring the finger the ring goes on, and a person from the store when a ring can't be resized. The
 * note becomes Storybook's AI Summary, and its hesitation intercept the message over the chat button. Its "measure
 * warm hands at end of day" becomes midday at room temperature, as Jewelers Mutual advises (fingers swell in the
 * morning and evening; GIA: they shrink in the cold). Its paper strip goes: GIA advises against string and paper,
 * which stretch or curl, so the ways to measure at home are a ring that fits, laid on the printable sizer, Arvell's
 * free ring sizer by mail, or the inside of a ring traced on paper. Its "most women fall between US 6 and US 7" goes,
 * as the chat never guesses from averages, and so does its "cut returns by up to 65%". Its charm bangle's 7.25" wire
 * is Keepside's sort of piece, not Arvell's; Arvell's line bracelet is sized by the wrist (in the questions). UK charts
 * don't agree (GIA pairs US 6 with L, a UK high-street jeweler with M), so the letters follow the British standard's
 * millimeters, as the board's do, and the chat converts by millimeters. Sources, read 3 Dec 2026: GIA's "How to
 * Determine Ring Size", Jewelers Mutual's guides to measuring ring and bracelet size, to how a bracelet should fit, to
 * resizing and to a ring size in secret, and Wikipedia's "Ring size" on the US and UK scales.
 */
export const jewelryRingAndBraceletSizing: JourneyPage = {
  slug: "jewelry-ring-and-bracelet-sizing",
  seo: {
    title: "Ring size help on product pages, even for a surprise",
    description:
      "When a shopper wavers between two ring sizes, Crossword gives UK sizes and when to measure, and works out a surprise size from a ring the person wears.",
  },
  h1: "Help shoppers order the right ring size, even for a surprise",
  answer:
    "Above the sizes, Crossword’s AI summary gives the UK letters for the store’s US sizes, when to measure a finger, and the store’s resizing promise. When a shopper switches between two sizes, twice, its message over the chat button offers help, and the chat works out the size: for a surprise, from a ring the person wears, allowing for the hand it’s worn on. With the shopper’s yes, it selects the size on the page.",
  moment: {
    trigger: "On a Sunday evening, a firefighter in Denver’s Harvey Park switches Arvell’s Oval Solitaire between US 6 and US 7, twice.",
    state: "Planning to propose next month. Their partner’s only ring fits a US 7, but she wears it on her right hand.",
    step: 3,
  },
  demo: {
    kind: "pdp",
    product: "arvell-solitaire",
    sizes: {
      label: "Select size (US)",
      options: ["5", "5.5", "6", "6.5", "7", "7.5", "8"],
    },
    badges: ["Best seller"],
    // Storybook's AI Summary above the sizes, from Arvell's size chart: the board's sizing note.
    inline: { title: "", kind: "summary" },
    // Once the shopper has switched between two sizes twice, Crossword's message rises over the chat's orb.
    nudge: { text: "Hi!\nTorn between 6 and 7? I can help, even for a surprise.", ctas: ["Ask me anything", "Help me size it"], at: 3 },
    context: "Size check · Oval Solitaire",
    placeholder: "Ask about sizes, diamonds or delivery",
    note: "Free insured shipping, signed for on delivery",
    // The hero's loop: the shopper's answer, the size worked out for the hand, then set on the page.
    loop: { steps: [5, 6], pace: 0.9 },
    // The still frame: the size worked out, with the reason, in the chat over the page.
    poster: 5,
    steps: [
      {
        caption:
          "On a Sunday evening, a firefighter in Denver’s Harvey Park opens Arvell’s Oval Solitaire. They plan to propose next month, and they aren’t sure of their partner’s ring size.",
        page: { items: 0 },
        time: "8:40 PM",
        hold: 2400,
      },
      {
        caption:
          "A moment later, Crossword’s AI summary appears above the sizes, from Arvell’s size chart: the UK letters for its US sizes, when to measure a finger, and free resizing.",
        agent:
          "**US 6 is a UK L½**, US 7 an N½ and US 8 a P½. Measuring a finger? Do it at midday, at room temperature. This ring can be resized up or down two sizes, **free within 60 days**.",
        page: { fit: "ask" },
        hold: 3600,
      },
      {
        caption: "They tap US 6.",
        tap: "6",
        // The summary read, the chat's orb, which stood aside for it on a phone, comes back there, so the message has
        // its button to rise over.
        page: { size: "6", fit: "done" },
        hold: 1200,
      },
      {
        caption: "Then US 7, then 6 and 7 again. Crossword sees the doubt, and its message rises over the chat button.",
        tap: "7",
        page: { size: "7" },
        hold: 3000,
      },
      {
        caption: "They tap Help me size it. The chat opens, knowing which ring they’re on, and asks whether it’s for them or a surprise.",
        tap: "Help me size it",
        agent: "Happy to help. Is the ring for you, or a surprise?",
        chips: ["It’s for me", "It’s a surprise", "I have a UK size"],
        page: { panel: "open" },
        time: "8:41 PM",
      },
      {
        caption:
          "They type it: a surprise, and their partner’s ring fits the US 7 circle on Arvell’s printable sizer, but she wears it on her right hand. Crossword allows for the hand.",
        shopper: "A surprise! Her ring fits the US 7 circle on your printable sizer, but she wears it on her right hand.",
        agent: "Good thing you checked. For someone right-handed, the left ring finger is usually about **half a size smaller**, so I’d choose **US 6.5**.",
        card: {
          type: "fit",
          title: "Her size",
          rows: [
            ["Her ring, right hand", "US 7"],
            ["Left ring finger", "About ½ size smaller"],
          ],
          verdict: "Choose US 6.5",
        },
        chips: ["Choose 6.5", "She’s left-handed"],
        hold: 3600,
      },
      {
        caption: "They tap Choose 6.5. Crossword selects US 6.5 on the page, and says that if it’s off after the proposal, Arvell resizes it free within 60 days.",
        tap: "Choose 6.5",
        agent: "Done: **US 6.5** is selected. If it’s off after you propose, we’ll resize it free within 60 days.",
        chips: ["Add it to my bag", "Ask about the diamond"],
        page: { size: "6.5", bag: "ready" },
        hold: 3000,
      },
      {
        caption: "They tap Add it to my bag. The chat steps aside, and the bag opens with the Oval Solitaire in US 6.5.",
        tap: "Add it to my bag",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A size for the hand the ring goes on, not the hand it was measured on.",
      "UK sizes and when to measure, above the sizes, before they guess.",
      "The resizing promise before they pay, for a surprise that might be off.",
    ],
    brand: [
      "Fewer engagement rings sent back to resize.",
      "Fewer “what size should I get?” emails before a proposal.",
      "The size, and how it was worked out, travels with the order.",
    ],
  },
  steps: [
    {
      title: "It answers above the sizes",
      body: "Crossword’s AI summary gives the UK letters for your US sizes, when to measure a finger, and your resizing promise, from your size chart.",
    },
    {
      title: "It notices the doubt",
      body: "When a shopper switches between two sizes, twice, or opens the size guide, its message over the chat button offers help.",
    },
    {
      title: "It allows for the hand",
      body: "For a surprise, it works from a ring the person wears, and from the hand it’s on: the left ring finger of someone right-handed is usually about half a size smaller.",
    },
    {
      title: "It sets the size",
      body: "With the shopper’s yes, it selects the size on the page, and the size, with how it was worked out, goes with the order.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Sizing specialist",
    role: "Works out a ring or bracelet size from a ring that fits, a free sizer or a wrist measured at home, and allows for the hand a ring was measured on.",
    partners: [
      {
        name: "Bridal consultant",
        role: "A person on your team, offered before checkout when a ring can’t be resized and the shopper is still unsure.",
      },
      {
        name: "Checkout agent",
        role: "Takes over in the bag, with the size and how it was worked out.",
      },
    ],
  },
  voices: {
    ask: "It’s a surprise. How do I find out her ring size?",
    replies: [
      {
        brand: "arvell",
        text: "Borrow a ring she wears on a ring finger, and lay it on our printable sizer. If it’s from her right hand, her left is likely half a size smaller. Resizing is free within 60 days.",
      },
      {
        brand: "keepside",
        text: "Our Birth Month Ring comes in US 5 to 8. If you can’t borrow one of her rings to check, the bangle with the same crystal slides to fit wrists 6 to 8 inches around, so the surprise stays a surprise.",
      },
      {
        brand: "orewild",
        text: "Trace the inside of a ring she wears on paper, and send me a photo with a ruler beside it. Each of our rings is made by hand, so I’ll check the size with our maker.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Ring and bracelet product pages, on desktop and phone",
      when: ["Switches between two sizes, twice", "Opens the size guide", "Asks how to measure, or how to size a surprise"],
    },
    welcome: "Happy to help. Is the ring for you, or a surprise?",
    starters: ["It’s for me", "It’s a surprise", "I have a UK size"],
    proactive: [
      {
        when: "The shopper switches between two sizes, twice",
        says: "Torn between 6 and 7? I can help, even for a surprise.",
      },
      {
        when: "The ring is for them",
        says: "Lay a ring that fits that finger on our printable sizer, printed at 100%, or we’ll mail you a free ring sizer. Measure at midday, at room temperature.",
      },
      {
        when: "They have a UK size",
        says: "A UK N½ is 54.4 mm around the inside: a US 7 on our chart.",
      },
      {
        when: "Their partner is left-handed",
        says: "Then her left ring finger is likely about half a size larger than her right, so I’d choose US 7.5.",
      },
      {
        when: "They have no ring to borrow",
        says: "Ask a friend or family member who can keep it quiet, or choose your best guess: we resize it free within 60 days.",
      },
      {
        when: "They’re buying a line bracelet",
        says: "Wrap a soft tape snugly around the wrist, then add a quarter to half an inch for a close fit. It should leave room for one finger.",
      },
    ],
    goal: "The shopper orders the right size, knowing resizing is free if it’s off.",
    handoff:
      "Once the size is set, the checkout agent takes over in the bag, with the size and how it was worked out. If a ring can’t be resized, such as a full eternity band, and the shopper is still unsure, the chat offers your bridal consultant before checkout.",
    platforms: ["Crossword’s AI summary above the sizes, on product pages", "A message over your chat button, and your chat", "Your site’s bag"],
    data: [
      "Your size chart: US sizes, UK letters and millimeters around the inside",
      "Which rings can be resized, by how much, and your resizing policy",
      "Your printable sizer, and your free ring sizer offer",
      "Live stock by size",
    ],
    controls: [
      "When the message rises, and on which pages",
      "The ways to measure it suggests",
      "What it may promise about resizing and returns",
      "When it offers a person from your team",
    ],
  },
  related: ["apparel-size-fit-advisor", "jewelry-gift-finder-quiz", "apparel-size-exchange"],
  faq: [
    {
      q: "Where do the UK sizes come from?",
      a: "From your own size chart, in millimeters around the inside. UK charts don’t all agree: the same US 6 is an L, an L½ or an M, depending on whose chart you read. So Crossword converts by the millimeters on your chart, not by letters.",
    },
    {
      q: "Why does it ask about the hand?",
      a: "A ring from the other hand can be off by about half a size. For someone right-handed, the left ring finger is usually about half a size smaller than the right, and the other way around for someone left-handed. So the chat asks which hand a borrowed ring comes from.",
    },
    {
      q: "Does it tell shoppers to measure with string or paper?",
      a: "No. String can stretch and paper can curl, so it suggests a ring that fits, laid on your printable sizer, or your free ring sizer. It says to measure at midday, at room temperature: fingers swell in the morning and evening, and shrink in the cold.",
    },
    {
      q: "What if they can’t find out the size?",
      a: "It suggests asking a friend or family member who can keep it quiet, or choosing the likeliest size, as you resize free within 60 days. For a gift that needn’t be a ring, it can suggest pieces that need no size, such as studs.",
    },
    {
      q: "Can it size bracelets too?",
      a: "Yes. It asks for the wrist measured snugly with a soft tape, then adds a quarter to half an inch for a close fit, or three quarters to an inch for an easier one. A line bracelet should leave room for one finger.",
    },
    {
      q: "What about rings that can’t be resized?",
      a: "It says so before checkout. A full eternity band, with stones all the way around, usually can’t be resized, so if the shopper is still unsure, the chat offers your bridal consultant.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team builds and tests the journey from your size chart and policies, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
