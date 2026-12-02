import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-02, a shade matcher on a product page (the board's "Page-Aware Shade, Undertone & Look-Twin UGC", its
 * "Shade, Undertone & Finish Specialist", AGENT-SHADE-01): on a Monday off, a sous chef in Denver's Montclair opens
 * Melloa's Cloud Tint with Shade 5 picked, taps Shade 6 to compare, then goes back to 5. After the second switch,
 * Crossword's message rises over the chat button and says how the two differ on skin. They ask for help, and write that
 * their skin is deep with a warm undertone and oily by noon, and ask whether 5 will look grey. The chat says it may,
 * and the page moves to Shade 6, our deepest; under the delivery line, Crossword's filter for the buyers' photos and
 * reviews narrows to buyers with deep, warm, oily skin, most of whom wear 6. They look, then add Shade 6 to the bag.
 * Shown on Melloa; every brand, product and person is made up.
 */
export const beautyShadeAndUndertoneMatch: JourneyPage = {
  slug: "beauty-shade-and-undertone-match",
  seo: {
    title: "Shade matching by skin tone and undertone on product pages",
    description:
      "When a shopper switches between two shades, Crossword says how each looks on skin, moves the page to the one that suits their tone and undertone, and shows photos from buyers who share it.",
  },
  h1: "Show a shopper which of two close shades suits their skin",
  answer:
    "When a shopper switches between two shades on a product page, Crossword’s message says how the two differ on skin. In the chat, the shopper names their skin tone and undertone, or asks for a warmer shade, and Crossword moves the page to the shade that suits them, then narrows the buyers’ photos and reviews to people who share their skin.",
  moment: {
    trigger: "On a Monday off, a sous chef in Denver’s Montclair switches Melloa’s Cloud Tint from Shade 5 to 6, then back to 5.",
    state: "Has deep skin with a warm undertone, gets oily by noon, and worries the wrong shade will look grey or cake.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-5",
    sizes: {
      label: "Shade",
      options: ["1", "2", "3", "4", "5", "6"],
      swatches: { "1": "#f3d7c0", "2": "#e9bf9b", "3": "#dda77e", "4": "#c98a5a", "5": "#a8693c", "6": "#6e3b22" },
      guide: "Find your shade",
    },
    badges: ["Best seller", "Vegan"],
    inline: { title: "" },
    reviews: { rating: 4.7, count: 2086, line: "Buyers say it’s sheer, never cakey" },
    twins: {
      title: "Wear photos and reviews",
      filters: ["Skin tone", "Undertone", "Skin type"],
      set: ["Deep", "Warm", "Oily"],
      all: {
        photos: [
          { skin: "#efd0b8", shade: "1" },
          { skin: "#d4a17a", shade: "3" },
          { skin: "#b27a4c", shade: "5" },
          { skin: "#6c4029", shade: "6" },
        ],
        line: "640 photos and 2,086 reviews, from every skin tone",
      },
      matched: {
        photos: [
          { skin: "#6e4229", shade: "6" },
          { skin: "#5f3822", shade: "6" },
          { skin: "#7a4b2e", shade: "6" },
          { skin: "#674027", shade: "6" },
        ],
        line: "38 photos and 112 reviews from deep, warm, oily skin: most wear Shade 6, and say it doesn’t go grey or cake",
      },
    },
    // After the second switch, Crossword's message rises over the chat's orb, comparing the two on skin.
    nudge: {
      text: "Between Shade 5 and 6?\nOn skin, 5 suits tan skin, and 6 deep skin with a warm undertone.",
      ctas: ["Find my shade", "Text a makeup artist"],
      at: 2,
    },
    context: "Cloud Tint · Shade 5 or 6",
    placeholder: "Ask about your shade",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the chat asking about their skin, the answer, then the page in Shade 6 with the photos narrowed.
    loop: { steps: [3, 4, 5], pace: 0.8 },
    // The still frame: the answer in the chat, beside the page in Shade 6 with the photos narrowed.
    poster: 4,
    steps: [
      {
        caption: "On a Monday off, a sous chef in Denver’s Montclair opens Melloa’s Cloud Tint, with Shade 5 picked.",
        page: { size: "5", items: 0 },
        time: "2:10 PM",
        hold: 2400,
      },
      {
        caption: "They tap Shade 6 to compare.",
        tap: "6",
        page: { product: "melloa-cloud-tint-6", size: "6" },
        hold: 1600,
      },
      {
        caption:
          "They go back to Shade 5. After the second switch, Crossword’s message rises over the chat button: on skin, 5 suits tan skin, and 6 deep skin with a warm undertone.",
        tap: "5",
        page: { product: "melloa-cloud-tint-5", size: "5" },
        hold: 3000,
      },
      {
        caption: "They tap Find my shade. The chat opens and asks about their skin.",
        tap: "Find my shade",
        agent: "Tell me your skin tone and undertone, or a shade you wear from another brand, and I’ll find your closest match.",
        chips: ["Compare 5 and 6", "How does it wear on oily skin?", "Text a makeup artist"],
        page: { panel: "open" },
      },
      {
        caption:
          "They write that their skin is deep with a warm undertone and oily by noon, and ask if 5 will look grey. The chat says it may, and moves the page to Shade 6. Under it, the buyers’ photos and reviews narrow to people with deep, warm, oily skin.",
        shopper: "Deep, with a warm undertone, and oily by noon. Will 5 look grey on me?",
        agent:
          "It may: on deep, warm skin, 5 can sit a little grey. **Shade 6** is our deepest, on a golden base. I’ve set the photos on the page to buyers with your skin, and most of them wear 6.",
        chips: ["Add Shade 6 · $34", "See the photos", "Will it cake by noon?"],
        match: "Add Shade 6 · $34",
        page: { product: "melloa-cloud-tint-6", size: "6", twins: true },
        time: "2:12 PM",
      },
      {
        caption: "They tap See the photos. The chat closes, and the page shows Shade 6 on buyers with skin like theirs.",
        tap: "See the photos",
        page: { panel: "closed" },
        hold: 3200,
      },
      {
        caption: "They tap Add to bag. The bag opens with Cloud Tint in Shade 6: $34.",
        tap: "Add to bag",
        page: { cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The shade that suits their skin, out of two that look alike in the bottle.",
      "Photos and reviews from buyers who share their skin tone, undertone and skin type.",
      "A straight answer to the worry behind the choice: a grey cast, or caking on oily skin.",
    ],
    brand: [
      "Fewer swaps and returns from shades that don’t suit.",
      "Your buyers’ photos and reviews, put in front of the shoppers they speak to.",
      "Shade questions settled on the page, before they reach your team.",
    ],
  },
  steps: [
    {
      title: "It sees the shopper switch",
      body: "When a shopper switches between two shades twice, Crossword’s message rises over the chat button and says how the two differ on skin, not in the bottle.",
    },
    {
      title: "It asks about their skin",
      body: "Their skin tone and undertone, or a shade they wear from another brand. A shopper can also just ask for a warmer or deeper shade.",
    },
    {
      title: "It moves the page",
      body: "Crossword switches the page to the shade that suits them, and says why the other may not, such as a grey cast on deep skin.",
    },
    {
      title: "It shows skin like theirs",
      body: "Under the delivery line, the buyers’ photos and reviews narrow to people with the same skin tone, undertone and skin type, so the shopper sees the shade on someone like them.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Shade specialist",
    role: "Sees a shopper switch between shades, asks about their skin, and moves the page to the shade that suits them, with photos and reviews from buyers who share it.",
    partners: [
      {
        name: "Routine builder",
        role: "Builds the rest of the routine around the shade once it’s settled, such as a powder for oily skin.",
      },
      {
        name: "Checkout agent",
        role: "Takes the bag to payment, and says what would pass free shipping.",
      },
    ],
  },
  voices: {
    ask: "Will this one suit me, or the other?",
    replies: [
      {
        brand: "melloa",
        text: "Tell me your skin tone and undertone. On deep, warm skin, 6 blends in where 5 can look grey, and I’ll show you photos from buyers like you.",
      },
      {
        brand: "doseline",
        text: "Tell me your skin type, and I’ll show you reviews from buyers who share it, with the strength they started on and how their skin took it.",
      },
      {
        brand: "swayloom",
        text: "Tell me your hair type and length, and I’ll show you reviews from people with the same hair, and whether they brush it wet or dry.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages with shade swatches, on desktop and phone",
      when: ["Switches between two shades twice", "Stays on the shade picker a while", "Asks in the chat for a warmer or deeper shade"],
    },
    welcome: "Comparing shades? Tell me your skin tone and undertone, or a shade you wear from another brand, and I’ll find your closest match.",
    starters: ["Compare these two shades", "Will it look grey on me?", "How does it wear on oily skin?", "Text a makeup artist"],
    proactive: [
      {
        when: "The shopper switches between two shades twice",
        says: "Between Shade 5 and 6? On skin, 5 suits tan skin, and 6 deep skin with a warm undertone.",
      },
      {
        when: "The shopper asks for a warmer or deeper shade",
        says: "Here’s Shade 6, our deepest, on a golden base. I’ve set the photos on the page to buyers with deep skin, so you can see it on them.",
      },
      {
        when: "The shopper asks how it wears on oily skin",
        says: "It’s sheer, so there’s little to cake. Most buyers with oily skin say it doesn’t, and some press on a little Skin Veil at midday.",
      },
      {
        when: "The shopper is still unsure after two answers",
        says: "Want a second opinion? One of our makeup artists can text you, with the shades we’ve looked at. Send a photo in daylight if you like.",
      },
    ],
    goal: "The shopper buys the shade that suits them, the first time.",
    handoff:
      "If the shopper is still unsure after two answers, or wants a person to see a photo of their skin, Crossword hands the chat to one of your makeup artists by text, with every shade compared so far. Once the shade is settled, the routine builder can add the rest of the routine, and the checkout agent takes the bag to payment.",
    platforms: ["Your product pages, with the photo filter under the delivery line", "Your chat", "Your site’s bag", "Texts, for your makeup artists"],
    data: [
      "Your shades, each with its depth and undertone",
      "Your reviews and buyers’ photos, with the skin tone, undertone and skin type each buyer gives",
      "Which shade buyers with each skin chose, and how they rated it",
    ],
    controls: [
      "Which shades it may suggest for each skin tone and undertone",
      "Whether it may switch the page to another shade",
      "How many switches before the message rises",
      "When it hands a shopper to your makeup artists",
      "Which reviews and photos it may show",
    ],
  },
  related: ["beauty-creator-look-matcher", "beauty-shade-matched-landing-page", "beauty-find-my-match-quiz"],
  faq: [
    {
      q: "What makes the message rise?",
      a: "A shopper switching between two shades twice, or staying on the shade picker a while. You choose how many switches. A shopper can also ask in the chat for a warmer or deeper shade.",
    },
    {
      q: "Where do the photos and reviews come from?",
      a: "From your reviews app, where buyers can give their skin tone, undertone and skin type with a review. Crossword sets the filter to the shopper’s answers, and never shows a review you’ve hidden.",
    },
    {
      q: "Does it change the shade on the page?",
      a: "Yes. When the chat suggests a shade, the page moves to it, so Add to bag adds that one. The shopper can switch back at any time, and you can turn this off.",
    },
    {
      q: "What if the shopper is still unsure?",
      a: "After two answers, or whenever they ask for a person, Crossword hands them to one of your makeup artists by text, with every shade compared so far. They can send a photo of their skin in daylight.",
    },
    {
      q: "Can it work from a shade in another brand?",
      a: "Yes. Your team maps the shades shoppers mention most to yours. Crossword uses that map, and says when it isn’t sure.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team maps your shades and reviews with you, writes the answers, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
