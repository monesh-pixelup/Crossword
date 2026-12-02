import type { JourneyPage } from "../../lib/types";

/**
 * Beauty TOFU-05, match the creator's look (the board's "Creator / GRWM Video & Unboxing Inbound", its "Creator Look &
 * Variant Matcher", run by its Creator Look Matcher, AGENT-CREATOR-01): on a Wednesday morning in Denver's Athmar Park,
 * a court reporter getting ready for work watches Mara Quill's "My 5-minute face" on YouTube and taps the link under
 * it. Cloud Tint's page opens in Mara's shade, Shade 1, with a banner naming her look, and under the stars Storybook's
 * Review Line sums up what buyers say. A few seconds in, a message over the chat button offers Mara's shades as they
 * are or matched to the viewer's skin. They tap Match my skin; the chat names the three products from the video and
 * asks about their skin. Medium with olive undertones: most buyers with that skin chose Shade 4 and like Petal Flush in
 * Rose on it, so the page switches to Shade 4, the Review Line reads the reviews again for buyers with their skin, and
 * the chat sets out the look in their shades. One tap puts all three in the bag. Shown on Melloa; every brand,
 * product, person and video is made up.
 *
 * The board's link from a creator's video, read as the page opens, its banner naming the look, its welcome and first
 * two chips, its shade change for a viewer whose skin differs from the creator's, its reviews filtered by skin tone
 * (the board's table) and its hand-offs are kept. Its products become Melloa's three (Melloa sells no sunscreen,
 * highlighter or mascara); its warm and neutral sets of blush and gloss become a shade of tint, the one shade that
 * must match skin, with the blush kept; its welcome becomes the message over the chat button; its sizing chip goes,
 * since Melloa sells these three in one size; and its kit (five products, $144 for $120, with a choice of mascara)
 * goes, since this look has three products and Melloa makes no mascara: one tap adds the three at their own prices.
 */
export const beautyCreatorLookMatcher: JourneyPage = {
  slug: "beauty-creator-look-matcher",
  seo: {
    title: "Match a creator’s makeup look to each viewer’s skin",
    description:
      "When a viewer taps the link under a creator’s video, Crossword names the look on your page, matches its shades to their skin from reviews by people who share it, and adds the whole look to the bag.",
  },
  h1: "Match the look from a creator’s video to each viewer’s skin",
  answer:
    "When a viewer taps the link under a creator’s video, Crossword puts a banner on your product page naming the look. Its message offers the creator’s shades, or shades for the viewer’s skin. The chat finds the shades buyers with that skin chose, the line under your stars sums up their reviews, and one tap adds the whole look to the bag.",
  moment: {
    trigger: "On a Wednesday morning in Denver’s Athmar Park, a court reporter getting ready for work taps the link under Mara Quill’s “My 5-minute face” on YouTube.",
    state: "Wants the look from the video, but Mara’s skin is fairer than theirs, and they can’t tell how her shades would look on them.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-1",
    sizes: {
      label: "Shade",
      options: ["1", "2", "3", "4", "5", "6"],
      swatches: { "1": "#f3d7c0", "2": "#e9bf9b", "3": "#dda77e", "4": "#c98a5a", "5": "#a8693c", "6": "#6e3b22" },
      guide: "Find your shade",
    },
    badges: ["Best seller", "Vegan"],
    inline: { title: "" },
    video: { channel: "Mara Quill", length: "8:14", look: "5-minute face" },
    reviews: { rating: 4.7, count: 2086, line: "Buyers say it’s sheer, never cakey" },
    // A few seconds in, Crossword's message rises over the chat's orb, with the board's first two chips.
    nudge: { text: "Coming from Mara’s video?\nShe wears Shade 1, our fairest. Want her look matched to your skin?", ctas: ["Keep her shades", "Match my skin"], at: 1 },
    context: "Mara Quill’s 5-minute face · Cloud Tint · Shade 1",
    placeholder: "Ask about Mara’s look",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the message over the orb, the question about their skin, the look in their shades.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: the look in their shades in the chat, beside the page in Shade 4.
    poster: 3,
    steps: [
      {
        caption:
          "On a Wednesday morning in Denver’s Athmar Park, a court reporter getting ready for work watches Mara Quill’s “My 5-minute face” on YouTube and taps the link under it. Cloud Tint’s page opens in Mara’s shade, with a banner naming her look, and under the stars Crossword sums up what buyers say.",
        page: { items: 0, size: "1" },
        time: "7:20 AM",
        hold: 2400,
      },
      {
        caption:
          "A few seconds in, Crossword’s message rises over the chat button: Mara wears Shade 1, the fairest, and it offers her shades as they are or matched to the viewer’s skin.",
        hold: 3000,
      },
      {
        caption: "They tap Match my skin. The chat names the three products from the video and asks about their skin.",
        tap: "Match my skin",
        agent: "In the video, Mara wears **Cloud Tint in Shade 1**, **Petal Flush in Rose** and **Soft Glaze**. What’s your skin like? I’ll check what buyers who share it say.",
        chips: ["Medium, olive", "Deep, warm", "Fair, like Mara’s"],
        page: { panel: "open" },
        time: "7:21 AM",
      },
      {
        caption:
          "They tap Medium, olive. Buyers with that skin mostly chose Shade 4 and like Rose on it, so the chat sets out Mara’s look in those shades. The page switches to Shade 4, and the line under the stars now sums up what those buyers say.",
        tap: "Medium, olive",
        shopper: "Medium, with olive undertones",
        agent: "Buyers with skin like yours mostly chose **Shade 4**, and like **Rose** on it. Here’s Mara’s look in your shades:",
        // Its card fills the demo's window: rating buttons under it would push the shopper's words under the head.
        rating: false,
        card: { type: "look", title: "Mara’s 5-minute face, your shades", products: ["melloa-cloud-tint-4", "melloa-petal-flush-rose", "melloa-soft-glaze"] },
        chips: ["Add all three · $78", "How did Mara put it on?"],
        match: "Add all three · $78",
        page: { product: "melloa-cloud-tint-4", size: "4", review: "Medium, olive skin: Shade 4 blends in" },
        time: "7:21 AM",
        hold: 3600,
      },
      {
        caption: "They tap Add all three. The chat steps aside, and the bag opens with Mara’s look in their shades: $78, with free shipping.",
        tap: "Add all three · $78",
        page: { panel: "closed", cart: "open", items: 3, added: ["melloa-petal-flush-rose", "melloa-soft-glaze"] },
        time: "7:22 AM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The products from the video, named on the page, with nothing to search for.",
      "Shades matched to their skin, from buyers who share it.",
      "What people with their skin say, right under the stars.",
    ],
    brand: [
      "Viewers from a creator’s video who buy the whole look, not one product.",
      "Fewer wrong-shade returns, since the shade comes from buyers with the same skin.",
      "Sales you can trace to each creator and video, since every visit carries the link it came from.",
    ],
  },
  steps: [
    {
      title: "It reads the link",
      body: "The link under each creator’s video carries the video and the shades in it. When a viewer taps it, Crossword opens the product in the creator’s shade, with a banner naming the look.",
    },
    {
      title: "It speaks first",
      body: "A few seconds in, its message over the chat button offers the creator’s shades as they are, or matched to the viewer’s skin.",
    },
    {
      title: "It matches from reviews",
      body: "It asks about the viewer’s skin, then finds the shades buyers who share it chose and how they rated them. The line under your stars sums up their reviews.",
    },
    {
      title: "It adds the look",
      body: "The chat sets out the creator’s look in the viewer’s shades, and one tap puts it all in the bag.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Look matcher",
    role: "Names the creator’s look on the page, and matches its shades to the viewer’s skin from reviews by buyers who share it.",
    partners: [
      {
        name: "Shade specialist",
        role: "Takes questions on finish and texture, or a photo of the viewer’s skin in daylight, when they want a closer match.",
      },
      {
        name: "Routine builder",
        role: "Takes over when the viewer wants the look changed: a product swapped, left out or added.",
      },
    ],
  },
  voices: {
    ask: "Will it look like the video on me?",
    replies: [
      {
        brand: "melloa",
        text: "Maybe in another shade! Tell me your skin and undertone, and I’ll find the shade people like you chose, and how it wears on them.",
      },
      {
        brand: "doseline",
        text: "Skin can respond differently. The video shows Niacinamide 5% morning and night. Patch-test it on your jaw for three days, then start once a day.",
      },
      {
        brand: "swayloom",
        text: "Depends on your hair! Hers is fine and straight. Tell me your hair type, and I’ll show you how to use the brush on yours.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages, from a creator’s link, on desktop and phone",
      when: ["The link under a creator’s video carries the video and the shades in it", "The viewer has been on the page for 5 seconds"],
    },
    welcome: "Coming from Mara’s video? I’ve pulled up the three products she used. Want her shades as they are, or ones matched to your skin?",
    starters: ["Keep her shades", "Match my skin", "How did Mara put it on?"],
    proactive: [
      {
        when: "The viewer taps Match my skin",
        says: "In the video, Mara wears Cloud Tint in Shade 1, Petal Flush in Rose and Soft Glaze. What’s your skin like? I’ll check what buyers who share it say.",
      },
      {
        when: "The viewer says their skin is medium with olive undertones",
        says: "Buyers with skin like yours mostly chose Shade 4, and say it blends in with no orange cast. They like Rose on it too.",
      },
      {
        when: "The viewer taps Keep her shades",
        says: "Here’s Mara’s look as she wore it: Cloud Tint in Shade 1, Petal Flush in Rose and Soft Glaze, $78 together, with free shipping.",
      },
      {
        when: "The viewer asks how Mara put it on",
        says: "With her fingers. Two dots of Cloud Tint on each cheek, pressed out from the middle, one dot of Petal Flush blended up toward the temple, then Soft Glaze on its own.",
      },
    ],
    goal: "The viewer buys the creator’s look, in shades that suit their skin.",
    handoff:
      "A question on finish or texture, or a photo of their skin, goes to the shade specialist. A viewer who wants the look changed goes to the routine builder. The bag’s agent takes over at checkout, and every sale is counted for the creator’s video.",
    platforms: ["Your product pages, on desktop and phone", "Your chat", "Your site’s bag and checkout"],
    data: [
      "Each creator’s link, with the video and the shades it shows",
      "Your reviews, with the skin each buyer describes",
      "Your shade chart and product pages",
      "Stock for each shade",
    ],
    controls: [
      "Which creators and videos get a banner, and what it says",
      "The shades it may suggest for each skin",
      "The reviews it sums up, and the words it uses for skin",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-shade-matched-landing-page", "beauty-shade-and-undertone-match", "apparel-video-review-to-product"],
  faq: [
    {
      q: "How does it know which video the viewer watched?",
      a: "The link under each creator’s video carries the video and the shades it shows. Crossword reads it as the page opens, shows the product in the creator’s shade and puts a banner on the page naming the look.",
    },
    {
      q: "Where do the shade matches come from?",
      a: "From your reviews. Crossword groups them by the skin buyers describe, its depth and undertone, and checks which shade each group chose and how they rated it. Your team sets which shades it may suggest for each skin.",
    },
    {
      q: "What does the line under the stars show?",
      a: "One line on what buyers say in their reviews. Once a viewer tells the chat about their skin, it reads the reviews again and sums up those from buyers who share it. See more asks the chat for the rest.",
    },
    {
      q: "What if the viewer wants the creator’s exact shades?",
      a: "They tap Keep her shades, and the chat sets out the look as the creator wore it, with one tap to add it all.",
    },
    {
      q: "What if the shade still isn’t right?",
      a: "Melloa swaps a wrong shade free within 30 days, even if it’s been opened. The chat says so when a viewer is unsure.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your catalog, your reviews and your creators’ links, writes the banner and the messages with you, tests the journey, then turns it on for a share of your traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
