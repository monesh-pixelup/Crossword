import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry TOFU-02, a landing page for the piece in the ad (the board's "Paid Social Campaign Inbound (Magic Landing
 * Page)", its "Campaign Continuity & Finish Switcher", run by its Campaign Continuity Specialist, AGENT-CAMP-01): on a
 * Sunday morning before their shift, a dog groomer in Denver's Mar Lee stops on Keepside's Instagram Reels ad for the
 * Four-Leaf Clover Bangle in gold tone. They tap Shop now, and Crossword opens a page built from the ad, as Storybook's
 * adaptive page draws it: the ad's words in its colours over the gold-tone bangle, a pill with its price and stock, its
 * two finishes, then Keepside's chat set into the page. Asked if they'd like it in silver tone, they type that they
 * only wear silver, and that their hands are wet all day at work. The page switches to silver tone in place, and the
 * chat says how that finish wears: it's the steel's own colour, with no plating to wear thin, and water and shampoo
 * won't hurt it. They buy it and pay with Apple Pay. Shown on Keepside; every brand, product, ad and order is made up.
 *
 * Kept from the board: its trigger (a click from a Meta, Instagram or Pinterest ad, read from its tags), its page in
 * the ad's look with the finishes, the price and live stock, its welcome (from the ad, offering the other finish), its
 * two quick questions (water, sizing), its switch to another finish in place with a word on how that finish wears, and
 * its hand-offs: fit to the sizing specialist (AGENT-SIZING-01), metals to the metals and stones specialist
 * (AGENT-MATERIAL-01), the bag to the cart and gift concierge (AGENT-THRESHOLD-01). Changed: its four finish chips (two
 * golds, a silver and a vermeil) become the page's two finish pills, as Keepside sells gold tone and silver tone; its
 * "on-body scale" isn't drawn, as the demos draw pieces, not wrists; its installment tags go, and its line on free
 * shipping over $85 is in the setup, as the shopper buys one $34 bangle and the checkout shows the shipping; its
 * holiday and fine-jewelry greetings are in the setup and the voices; and its named brands, collabs and carrier go, as
 * the site names no real brands. The wording says gold tone and silver tone, never bare gold or silver, as jewelry
 * TOFU-01 does (the FTC's jewelry guides, 16 CFR 23.3 and 23.5). How each finish wears, from Jewelers Mutual, "Does
 * gold-plated jewelry tarnish?" (2 Dec 2024: a plating thins with friction and wear) and Blue Nile, "All About
 * Waterproof Jewelry" (stainless steel pieces resist water), both read 3 Dec 2026. Mine alone: the groomer, the ad, the
 * prices and the words.
 */
export const jewelryAdMatchedLandingPage: JourneyPage = {
  slug: "jewelry-ad-matched-landing-page",
  seo: {
    title: "Landing pages for jewelry ads, with every finish a tap away",
    description:
      "When a shopper taps your jewelry ad, Crossword opens a page on the piece from the ad, with each finish a tap away and a chat that says how each one wears.",
  },
  h1: "Send jewelry ad clicks to the piece they saw, in the finish they wear",
  answer:
    "When a shopper taps one of your Instagram, Meta or Pinterest ads, Crossword opens a page that matches it: the ad’s words and colors, on the piece and finish from the ad, with your chat set into the page. When the shopper asks for another finish, the page switches to it in place, and the chat says how it wears.",
  moment: {
    trigger:
      "On a Sunday morning before their shift, a dog groomer in Denver’s Mar Lee taps Shop now on Keepside’s Instagram Reels ad for the Four-Leaf Clover Bangle in gold tone.",
    state: "Loves the clover, but only wears silver, and their hands are wet all day at work.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-clover-bangle",
    badges: ["Best seller", "Expandable"],
    inline: { title: "" },
    landing: {
      ad: {
        handle: "keepside",
        kicker: "Four-Leaf Clover Bangle",
        title: "A little luck, every day",
        line: "A green enamel clover. Slides to fit.",
        cta: "Shop now",
        video: {
          site: "instagram.com",
          caption: "Our Four-Leaf Clover Bangle: one clover in green enamel, on a bangle that slides to fit.",
          sound: "keepside · Original audio",
          counts: ["12.4K", "386", "1,092", "2,415"],
          reels: true,
        },
      },
      // The ad's colors, Keepside's own: its deep red and its red, the blush of the tray its pieces sit on, and a
      // deeper blush for the backdrop.
      palette: { ink: "#4a1714", accent: "#c5443b", accent2: "#ecc0bd", paper: "#fdf6f4", soft: "#f5dcdd" },
      path: "a-little-luck?utm_content=clover_bangle_gold",
      pills: ["$34 · In stock"],
      shades: [
        { name: "Gold tone", product: "keepside-clover-bangle", color: "#d9ad3c" },
        { name: "Silver tone", product: "keepside-clover-bangle-silver", color: "#c3c7cc" },
      ],
    },
    checkout: {
      address: "Home · Mar Lee, Denver 80219",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "KS-41862", lines: ["Paid $42.06 with Apple Pay", "Ships in 3 to 5 business days", "In a Keepside gift box"] },
    },
    context: "A little luck, every day · Four-Leaf Clover Bangle",
    placeholder: "Ask about finishes, fit or delivery",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: the ad, the page built from it with the chat, the switch to silver tone.
    loop: { steps: [0, 1, 2], pace: 0.75 },
    // The still frame: the page in silver tone, with the chat's word on how it wears.
    poster: 2,
    steps: [
      {
        caption:
          "On a Sunday morning before their shift, a dog groomer in Denver’s Mar Lee scrolls Instagram Reels and stops on Keepside’s ad: the Four-Leaf Clover Bangle in gold tone, its clover in green enamel.",
        page: { screen: "ad", items: 0 },
        time: "9:10 AM",
        hold: 2200,
      },
      {
        caption:
          "They tap Shop now. Keepside’s site opens on a page built from the ad, in its words and colors, with the price, Gold tone picked and Silver tone beside it. Under it, Keepside’s chat is set into the page and greets them.",
        tap: "Shop now",
        agent: "Hi! Spotted this on Instagram? Here’s the **Four-Leaf Clover Bangle** from the video. Want to see it in silver tone?",
        chips: ["Can I wear it in water?", "Will it fit me?", "Buy gold tone · $34"],
        match: "Buy gold tone · $34",
        page: { screen: "landing", panel: "open" },
      },
      {
        caption:
          "They type that they only wear silver, and that grooming dogs keeps their hands wet all day. The page switches to Silver tone in place, and the chat says how that finish wears: it’s the steel’s own color, with no plating to wear thin.",
        shopper: "Silver, please. I groom dogs, so my hands are wet all day. Will it hold up?",
        agent: "Here it is in **silver tone**, the steel’s own color, so there’s no plating to wear thin. Water and shampoo won’t hurt it: rinse it and dry it after work, and it keeps its shine.",
        chips: ["Will it fit me?", "Back to gold tone", "Buy silver tone · $34"],
        match: "Buy silver tone · $34",
        page: { product: "keepside-clover-bangle-silver" },
      },
      {
        caption: "They tap Buy silver tone. The checkout opens at payment, with the silver-tone bangle at $34, and shipping, since the order is under $85.",
        tap: "Buy silver tone · $34",
        page: { screen: "checkout", pay: "Apple Pay", panel: "closed" },
        hold: 2400,
      },
      {
        caption: "They pay with Apple Pay. Three minutes after they tapped the ad, the order is placed, to ship in a Keepside gift box.",
        tap: "Pay $42.06",
        page: { placed: true },
        time: "9:13 AM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "The piece from the ad, on a page in its words and colors.",
      "Each finish a tap away, without leaving the page.",
      "How a finish wears, before they buy it.",
    ],
    brand: [
      "More ad clicks that end in an order, not a bounce.",
      "Fewer returns, since shoppers know how a finish wears before they buy.",
      "Sales you can trace to each campaign and finish, since every visit carries its tags.",
    ],
  },
  steps: [
    {
      title: "It reads the ad",
      body: "Each link in your Instagram, Meta and Pinterest ads carries campaign tags. When a shopper taps one, Crossword reads them and knows which ad they saw, and which piece and finish it showed.",
    },
    {
      title: "It builds the page",
      body: "The page opens in the ad’s words and colors, on the piece from the ad, with its price, its stock and its finishes, and your chat set into the page. Your team approves each page before it goes live.",
    },
    {
      title: "It switches the finish",
      body: "When the shopper asks for another finish, the page shows it in place, and the chat says how it wears and how to care for it, from your product details.",
    },
    {
      title: "It hands over",
      body: "Fit questions go to the sizing specialist, and questions about metals to the metals and stones specialist. Once the shopper buys, the cart and gift concierge takes over with the piece, its finish and the ad’s campaign.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Campaign specialist",
    role: "Builds the page each ad leads to, in the ad’s words and colors, on the piece and finish it showed, and switches the finish when the shopper asks.",
    partners: [
      {
        name: "Sizing specialist",
        role: "Takes over when the shopper asks about fit: which wrists a bangle fits, or a ring size.",
      },
      {
        name: "Metals and stones specialist",
        role: "Takes over for deeper questions about what a piece is made of, such as allergies to a metal.",
      },
    ],
  },
  voices: {
    ask: "Is this the one from the ad?",
    replies: [
      {
        brand: "keepside",
        text: "Yes, that’s the Four-Leaf Clover Bangle from our video, in gold tone. It comes in silver tone too, if you’d like to see it.",
      },
      {
        brand: "orewild",
        text: "Yes, that’s the Moonstone Ring from our post, made by hand in sterling silver. Each moonstone is natural, so yours will glow a little differently from the one in the photo.",
      },
      {
        brand: "arvell",
        text: "Yes, that’s the Oval Solitaire from our ad: a 0.75-carat diamond in 14k yellow gold, with its grading report. Resizing is free within 60 days.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each of your Instagram, Meta and Pinterest ads, on desktop and phone",
      when: ["A shopper taps one of your ads, read from its campaign tags", "The ad shows a piece from your catalog"],
    },
    welcome: "Hi! Spotted this on Instagram? Here’s the Four-Leaf Clover Bangle from the video. Want to see it in silver tone?",
    starters: ["Can I wear it in water?", "Will it fit me?", "Buy gold tone · $34"],
    proactive: [
      {
        when: "The shopper asks to see another finish",
        says: "Here it is in silver tone, the steel’s own color, so there’s no plating to wear thin. Gold tone is plated, and our guarantee covers the plating for a year.",
      },
      {
        when: "The shopper taps Can I wear it in water?",
        says: "Yes. It’s stainless steel under the gold tone, so water won’t hurt it. Dry it after, and the gold tone stays bright longer.",
      },
      {
        when: "The shopper comes from a holiday gift ad",
        says: "Shopping for the holidays? Our bangles start at $34, in gold tone or silver tone, and every order comes in a gift box.",
      },
      {
        when: "The shopper picks a finish",
        says: "Ready when you are. Orders over $85 ship free, and every order comes in a gift box.",
      },
    ],
    goal: "The shopper goes from the ad to the piece they saw, in the finish they want, and buys it.",
    handoff:
      "Fit questions go to the sizing specialist, and questions about metals and allergies to the metals and stones specialist. Once the shopper buys, the cart and gift concierge takes over with the piece, its finish and the ad’s campaign.",
    platforms: ["A page for each ad, built from your catalog, on desktop and phone", "Your chat, set into that page", "Your site’s checkout"],
    data: [
      "Your Instagram, Meta and Pinterest campaigns: their tags, videos and words",
      "Your catalog, with each piece’s finishes and what they’re made of",
      "Live stock, by finish",
      "Your care notes and your plating guarantee",
    ],
    controls: [
      "Which campaigns get a page, and what it shows",
      "The words and colors it takes from each ad",
      "What it says about each finish and its care",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-styling-video-to-stack", "jewelry-metals-and-stones-explained", "beauty-shade-matched-landing-page"],
  faq: [
    {
      q: "How does it know which ad a shopper came from?",
      a: "From the campaign tags in the ad’s link, such as utm_content. Crossword matches them to your campaign on Instagram, Meta or Pinterest, and to the piece and finish the ad shows.",
    },
    {
      q: "Can the page show the piece in another finish?",
      a: "Yes. When the shopper asks, the page switches to that finish in place, with its picture, and the chat carries on.",
    },
    {
      q: "What does it say about how each finish wears?",
      a: "Only what your product details say: what each finish is made of, which ones are plated, how to care for them and what your guarantee covers. For pieces that aren’t solid gold or silver, it says gold tone or silver tone.",
    },
    {
      q: "What if the piece in the ad sells out?",
      a: "The page opens on the same piece in another finish, or on the closest piece in stock, and says so. The chat offers to message the shopper by text or WhatsApp when it’s back.",
    },
    {
      q: "Can it help with sizing?",
      a: "Yes. Asked about fit, it hands the chat to the sizing specialist, who says which wrists a bangle fits, or how to measure a ring size at home.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your ad accounts and your catalog, writes the chat’s words and your notes on each finish with you, builds the first pages, tests the journey, then turns it on for a share of your ad traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
