import type { JourneyPage } from "../../lib/types";

/**
 * Beauty TOFU-02, a landing page for the shade in the ad (the board's "Paid Social Campaign Inbound (Magic Landing
 * Page)", its "Ad Continuity & Variant Conversion Engine", run by its Campaign Continuity Specialist, AGENT-CAMP-01):
 * on a Tuesday evening, a flight attendant in Denver's Green Valley Ranch, home between trips, stops on Melloa's TikTok
 * ad for Petal Flush in Rose. They tap Shop now, and Crossword opens a page built from the ad, as Storybook's adaptive
 * page draws it: the ad's words in its colors over the Rose bottle, a pill with the reviews and the two shades, then
 * Melloa's chat set into the page. They ask whether Rose will show on their deep skin; the chat answers from reviews by
 * customers with deep skin: Rose shows as a soft glow, Terracotta as a flush. They tap See it in Terracotta, and the
 * page switches to it in place. They buy it and pay with Apple Pay. Shown on Melloa; every brand, product, ad, review
 * and order is made up.
 *
 * The board's trigger (a click from a Meta, Instagram or TikTok ad, read from its tags), its page in the ad's shade
 * with reviews and the shades a tap away, its welcome (from the ad, with wear notes for the shopper's skin), its two
 * quick questions (fair or deep skin, oily skin), its switch to another shade in place and both hand-offs are kept. Its
 * Rosewood Cream Blush at $32, with a mini and four other shades, becomes Melloa's Petal Flush at $24 in its two
 * shades; its switch from a bronzy shade to a pinker one runs the other way, from Rose to Terracotta, since deep skin
 * wants more color. Its offer to pass the free-shipping mark with a kit is left to the checkout agent, and its
 * hair-tool lines (Ballerina Pink, Tortoise, wet or dry detangling) go.
 */
export const beautyShadeMatchedLandingPage: JourneyPage = {
  slug: "beauty-shade-matched-landing-page",
  seo: {
    title: "TikTok ad landing pages that help shoppers pick a shade",
    description:
      "When a shopper taps your makeup ad, Crossword opens a page in the ad’s shade, with reviews from customers with their skin tone and every shade a tap away.",
  },
  h1: "Send makeup ad clicks to the shade that suits them",
  answer:
    "When a shopper taps one of your TikTok, Meta or Instagram ads, Crossword opens a page that matches it: the ad’s words and colors, on the shade from the video, with your chat set into the page. The chat answers from reviews by customers with the shopper’s skin tone, and switches the page to another shade in a tap.",
  moment: {
    trigger: "On a Tuesday evening, a flight attendant in Denver’s Green Valley Ranch, home between trips, taps Shop now on Melloa’s TikTok ad for Petal Flush in Rose.",
    state: "Loves the sheer look in the video, but wonders if a pink that soft will even show on their deep skin.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-petal-flush-rose",
    badges: ["Best seller", "Vegan"],
    inline: { title: "" },
    landing: {
      ad: {
        handle: "melloa",
        kicker: "Petal Flush",
        title: "One dot, tapped in",
        line: "A sheer liquid blush you blend in with a fingertip.",
        cta: "Shop now",
        video: {
          site: "tiktok.com",
          caption: "Petal Flush in Rose: one dot on each cheek, tapped in. That’s the whole routine.",
          sound: "Original sound · melloa",
          counts: ["48.2K", "1,204", "9,310", "2,876"],
        },
      },
      // The ad's colors, from the Rose bottle: its berry ink, its rose and the pale pink of its glass.
      palette: { ink: "#5b2430", accent: "#c0525a", accent2: "#f2c2bb", paper: "#fff5f2", soft: "#fbe0da" },
      path: "one-dot?utm_content=petal_flush_rose",
      pills: ["4.8 from 1,240 reviews"],
      shades: [
        { name: "Rose", product: "melloa-petal-flush-rose", color: "#d9706d" },
        { name: "Terracotta", product: "melloa-petal-flush-terracotta", color: "#c55a3c" },
      ],
    },
    checkout: {
      address: "Home · Green Valley Ranch, Denver 80249",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "ML-52816", lines: ["Paid $31.15 with Apple Pay", "Wrong shade? Swap it free within 30 days", "Ships in 2 to 4 business days"] },
    },
    context: "One dot, tapped in · Petal Flush",
    placeholder: "Ask about shades, wear or delivery",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the ad, the page built from it with the chat, the reviews, the switch to Terracotta.
    loop: { steps: [0, 1, 2, 3], pace: 0.74 },
    // The still frame: the answer from reviews, in the chat set into the page.
    poster: 2,
    steps: [
      {
        caption:
          "On a Tuesday evening, a flight attendant in Denver’s Green Valley Ranch, home between trips, scrolls TikTok and stops on Melloa’s ad: Petal Flush in Rose, one dot tapped in with a fingertip.",
        page: { screen: "ad", items: 0 },
        time: "8:40 PM",
        hold: 2200,
      },
      {
        caption:
          "They tap Shop now. Melloa’s site opens on a page built from the ad, in its words and colors, with Rose picked and Terracotta beside it. Under it, Melloa’s chat is set into the page and greets them.",
        tap: "Shop now",
        agent: "Hi! Saw us on TikTok? This is **Petal Flush in Rose**, the shade from the video. Ask me how it wears on skin like yours.",
        chips: ["Shows on deep skin?", "Lasts on oily skin?", "Buy Rose · $24"],
        match: "Buy Rose · $24",
        page: { screen: "landing", panel: "open" },
      },
      {
        caption:
          "They tap Shows on deep skin? The chat answers from reviews by customers with deep skin: Rose shows as a soft glow, and Terracotta as a flush you can see.",
        tap: "Shows on deep skin?",
        agent: "On deep skin, Rose shows as a soft glow more than a flush. For color you can see, customers with deep skin pick **Terracotta**:",
        card: {
          type: "reviews",
          title: "From customers with deep skin",
          rows: [
            { stars: 4, text: "More glow than blush on me.", who: "Rose · Deep, warm undertone" },
            { stars: 5, text: "Shows up on me, and never ashy.", who: "Terracotta · Deep, neutral undertone" },
          ],
          note: "From 212 reviews: Terracotta 4.8, Rose 4.1",
        },
        // Its card fills the phone's sheet: rating buttons under it would push the answer's start under the head.
        rating: false,
        chips: ["See it in Terracotta", "Buy Rose · $24"],
        match: "Buy Rose · $24",
      },
      {
        caption:
          "They tap See it in Terracotta. The page switches to Terracotta in place, and the chat says it’s the same sheer formula, in stock, and free to swap if it’s wrong.",
        tap: "See it in Terracotta",
        agent: "Here’s **Terracotta**: the same sheer formula, in a warm brick that shows on deep skin. It’s in stock, and if it’s not right, swap it free within 30 days, even opened.",
        chips: ["Back to Rose", "Buy Terracotta · $24"],
        match: "Buy Terracotta · $24",
        page: { product: "melloa-petal-flush-terracotta" },
      },
      {
        caption: "They tap Buy Terracotta. The checkout opens at payment, with Terracotta at $24, and shipping, since the order is under $40.",
        tap: "Buy Terracotta · $24",
        page: { screen: "checkout", pay: "Apple Pay", panel: "closed" },
        hold: 2400,
      },
      {
        caption: "They pay with Apple Pay. Three minutes after they tapped the ad, the order is placed.",
        tap: "Pay $31.15",
        page: { placed: true },
        time: "8:43 PM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "The shade from the video, on a page in the ad’s words and colors.",
      "How each shade wears on skin like theirs, from customers who bought it.",
      "Another shade a tap away, without leaving the page.",
    ],
    brand: [
      "More ad clicks that end in an order, not a bounce.",
      "Fewer wrong shades and swaps, since shoppers see how each one wears before they buy.",
      "Sales you can trace to each campaign and shade, since every visit carries its tags.",
    ],
  },
  steps: [
    {
      title: "It reads the ad",
      body: "Each link in your TikTok, Meta and Instagram ads carries campaign tags. When a shopper taps one, Crossword reads them and knows which ad they saw and which shade it showed.",
    },
    {
      title: "It builds the page",
      body: "The page opens in the ad’s words and colors, on the shade from the video, with your other shades beside it and your chat set into the page. Your team approves each page before it goes live.",
    },
    {
      title: "It answers from reviews",
      body: "Asked how a shade wears, the chat quotes reviews from customers who share the shopper’s skin tone or skin type, low stars too, and says how many there are.",
    },
    {
      title: "It switches the shade",
      body: "When the shopper asks to see another shade, the page shows it in place, with its reviews. Once they buy, the checkout agent takes over with the shade and the ad’s campaign.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Campaign specialist",
    role: "Builds the page each ad leads to, in the ad’s words, colors and shade, and answers from reviews by customers with the shopper’s skin tone.",
    partners: [
      {
        name: "Shade specialist",
        role: "Takes over when the shopper wants a closer match than reviews can give: undertone, finish and how a shade reads on them.",
      },
      {
        name: "Checkout agent",
        role: "Takes the order with the shade in the bag and the ad’s campaign, and says what would pass $40 for free shipping.",
      },
    ],
  },
  voices: {
    ask: "Is this the one from the video?",
    replies: [
      {
        brand: "melloa",
        text: "Yes, that’s Petal Flush in Rose, from our video. Tell me your skin tone, and I’ll show you how it wears on people who share it.",
      },
      {
        brand: "doseline",
        text: "Yes, that’s our Niacinamide 5%, the serum in the frosted pump. Want to see where it fits in the routine you have now?",
      },
      {
        brand: "swayloom",
        text: "Yes, that’s the Easy Brush from our video, the cocoa one with the bendy bristles. Want to see how it works on hair like yours?",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each of your TikTok, Meta and Instagram ads, on desktop and phone",
      when: ["A shopper taps one of your ads, read from its campaign tags", "The ad shows a shade from your catalog"],
    },
    welcome: "Hi! Saw us on TikTok? This is Petal Flush in Rose, the shade from the video. Ask me how it wears on skin like yours.",
    starters: ["Shows on deep skin?", "Lasts on oily skin?", "Buy Rose · $24"],
    proactive: [
      {
        when: "The shopper taps Shows on deep skin?",
        says: "On deep skin, Rose shows as a soft glow more than a flush. For color you can see, customers with deep skin pick Terracotta. Here’s what they say.",
      },
      {
        when: "The shopper taps Lasts on oily skin?",
        says: "Customers with oily skin rate how it lasts 4.5 out of 5. Most of them say a light press of Skin Veil over it keeps it past lunch.",
      },
      {
        when: "The shopper asks to see another shade",
        says: "Here’s Terracotta: the same sheer formula, in a warm brick. The page switches to it, with its reviews.",
      },
      {
        when: "The shade in the ad has sold out",
        says: "Rose is sold out right now. Here’s Terracotta, the closest shade in stock, or I can text you when Rose is back.",
      },
    ],
    goal: "The shopper goes from the ad to the shade that suits them, and buys it.",
    handoff:
      "Once the shopper buys, the checkout agent takes over with the shade and the ad’s campaign, and can say what would pass $40 for free shipping. A shopper who wants a closer match than reviews can give goes to the shade specialist.",
    platforms: ["A page for each ad, built from your catalog, on desktop and phone", "Your chat, set into that page", "Your site’s checkout"],
    data: [
      "Your TikTok, Meta and Instagram campaigns: their tags, videos and words",
      "Your reviews, with each reviewer’s skin tone, undertone and skin type",
      "Live stock, by shade",
      "Your shade-swap and return rules",
    ],
    controls: [
      "Which campaigns get a page, and what it shows",
      "The words and colors it takes from each ad",
      "How many reviews it quotes, and the skin details it matches them on",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-shade-and-undertone-match", "beauty-goal-finder", "apparel-ad-matched-landing-page"],
  faq: [
    {
      q: "How does it know which ad a shopper came from?",
      a: "From the campaign tags in the ad’s link, such as utm_content. Crossword matches them to your campaign on TikTok, Meta or Instagram, and to the shade the ad shows.",
    },
    {
      q: "Where do the reviews come from?",
      a: "From your own reviews. Where a reviewer gave their skin tone, undertone or skin type, Crossword quotes reviews from customers who share the shopper’s, with how many there are and each shade’s average.",
    },
    {
      q: "Will it hide low ratings?",
      a: "No. It quotes what customers like the shopper said, low stars too, so the shopper can trust the page and pick the shade that suits them.",
    },
    {
      q: "Can the page show another shade?",
      a: "Yes. When the shopper asks, the page switches to that shade in place, with its picture and its reviews, and the chat carries on.",
    },
    {
      q: "What if the shade in the ad sells out?",
      a: "The page opens on the closest shade in stock and says so, and the chat offers to message the shopper by text or WhatsApp when the shade is back.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your ad accounts, your catalog and your reviews, builds the first pages and writes the chat’s words with you, tests the journey, then turns it on for a share of your ad traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
