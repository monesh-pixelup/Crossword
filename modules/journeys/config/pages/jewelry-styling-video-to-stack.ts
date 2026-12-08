import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry TOFU-05, from a styling video to the exact stack (the board's "Creator Unboxing & Wrist/Neck Stack
 * Inbound", its "Creator Stack & Unboxing Matcher", run by its Creator Stack Matcher, AGENT-CREATOR-01; its table's
 * "Video Styling, Scale & Unboxing Inbound"): on a Thursday evening in Denver's Clayton, a bookkeeper watches Tess
 * Calder's "Unboxing my everyday stack" on YouTube and taps the link under it. Keepside's Story Bangle page opens with
 * a banner naming Tess and her video. A few seconds in, a message over the chat button says it has pinned her three
 * pieces and offers them to scale. They tap See them to scale: the chat says these are the three from the video, in
 * gold tone, and how big each is in words they know, and its card shows the two bangles on a 6-inch wrist, like
 * Tess's, and the Birth Month Drop on a neck at 16 inches, with where 18 falls. Their own wrist is about 7 1/2 inches:
 * both bangles fit, and a second card sets Tess's wrist beside theirs, the charms the same size on both. One tap puts
 * all three in the bag, $114 with free shipping, in the gift box Tess opens in the video. Shown on Keepside; every
 * brand, product, person and video is made up.
 *
 * Kept from the board: the link from a creator's video, read as the page opens; the banner and its "As stacked by";
 * the pieces pinned; the welcome's offer of the whole stack; the sizing chip, as the viewer's question about their
 * wrist; the unboxing's gift box; and the hand-offs. From its table: the pieces' real size on a wrist and a neck.
 * Changed: the board's charm bangle, set of bangles and initial pendant become Keepside's Story Bangle, Four-Leaf
 * Clover Bangle and Birth Month Drop (Keepside sells a letter charm but no letter necklace, and the hub card asks how
 * big the stone is, which on Keepside is the drop's crystal); the pieces are pinned in the chat, not below, since a
 * product page shows one piece; its swap to silver or 22k vermeil goes (Keepside sells no vermeil, and switching to
 * silver tone is TOFU-02's page); its cotton pouch goes (every Keepside order comes in a gift box); its ring fit and
 * on-face pictures go (no ring or earrings in this stack); and the wrist and the neck are a display form's, photos made
 * to scale, standing in for the store's photos of each piece at known sizes.
 */
export const jewelryStylingVideoToStack: JourneyPage = {
  slug: "jewelry-styling-video-to-stack",
  seo: {
    title: "Show viewers from a creator’s video the pieces at their real size",
    description:
      "When a viewer taps the link under a creator’s styling video, Crossword pins the pieces from it, shows them to scale on a wrist and neck, and adds the whole stack to the bag.",
  },
  h1: "Show viewers from a creator’s video the exact pieces, at their real size",
  answer:
    "When a viewer taps the link under a creator’s video, Crossword names the video on your product page and pins its pieces in the chat. It confirms they’re the ones in the video, shows them to scale on a wrist and neck, and says how big each is in words people know. Given a wrist size, it shows the pieces on that wrist too, and one tap adds the whole stack to the bag.",
  moment: {
    trigger: "On a Thursday evening in Denver’s Clayton, a bookkeeper taps the link under Tess Calder’s “Unboxing my everyday stack” on YouTube.",
    state: "Wants the three pieces Tess stacks, but can’t tell from her close-ups how big they are, or how they’d look on a wrist bigger than hers.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "keepside-story-bangle",
    sizes: {
      label: "Finish",
      options: ["Gold tone", "Silver tone"],
      swatches: { "Gold tone": "#d9ad3c", "Silver tone": "#c3c7cc" },
      guide: "Will it fit?",
    },
    badges: ["Best seller", "Expandable"],
    inline: { title: "" },
    video: { channel: "Tess Calder", length: "9:12", look: "Unboxing my everyday stack", stack: true },
    // A few seconds in, Crossword's message rises over the chat's orb, offering the board's whole stack or its sizes.
    nudge: { text: "Coming from Tess’s video?\nI’ve pinned her three pieces. Want them to scale, on a wrist and neck?", ctas: ["Shop her stack", "See them to scale"], at: 1 },
    context: "Tess Calder’s everyday stack · Story Bangle · Gold tone",
    placeholder: "Ask about Tess’s stack",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: the message over the orb, the stack to scale, Tess's wrist beside theirs.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: the stack to scale in the chat, beside the bangle's page.
    poster: 2,
    steps: [
      {
        caption:
          "On a Thursday evening in Denver’s Clayton, a bookkeeper watches Tess Calder’s “Unboxing my everyday stack” on YouTube and taps the link under it. Keepside’s Story Bangle page opens, with a banner naming Tess and her video.",
        page: { items: 0, size: "Gold tone" },
        time: "9:05 PM",
        hold: 2400,
      },
      {
        caption: "A few seconds in, Crossword’s message rises over the chat button: it has pinned the three pieces Tess stacks, and offers to show them to scale.",
        hold: 3000,
      },
      {
        caption:
          "They tap See them to scale. The chat says these are the three pieces from the video, in gold tone, and how big each one is. Its card shows the two bangles on a 6-inch wrist, like Tess’s, and the drop on a neck at 16 inches, with where 18 falls.",
        tap: "See them to scale",
        agent: "The same three as in the video, all gold tone. Each charm is half an inch, about a fingernail, and the crystal is 6 mm, about a pencil eraser.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "scale",
          title: "Tess’s stack, to scale",
          panels: [
            { tag: "6-inch wrist", wrist: 6, products: ["keepside-story-bangle", "keepside-clover-bangle"], caption: "Story Bangle, Four-Leaf Clover Bangle" },
            { tag: "13-inch neck", neck: [16, 18], products: ["keepside-birth-month-drop-may"], caption: "Birth Month Drop, May" },
          ],
        },
        chips: ["Shop her stack · $114", "Will it fit my wrist?"],
        page: { panel: "open" },
        time: "9:06 PM",
        hold: 3600,
      },
      {
        caption:
          "They type that their wrist is about 7½ inches. Both bangles fit, and a second card sets Tess’s wrist beside theirs: the charms are the same size on both, so they look a little smaller on the bigger wrist.",
        shopper: "My wrist is about 7½ inches. Will they look like they do on her?",
        agent: "They’ll fit: both slide to fit wrists from 6 to 8 inches. The charms stay half an inch, so on you they’ll look a little smaller than on Tess.",
        rating: false,
        card: {
          type: "scale",
          title: "Tess’s wrist and yours, to scale",
          panels: [
            { tag: "Tess · 6 in", wrist: 6, products: ["keepside-story-bangle", "keepside-clover-bangle"] },
            { tag: "You · 7½ in", wrist: 7.5, products: ["keepside-story-bangle", "keepside-clover-bangle"] },
          ],
        },
        chips: ["Shop her stack · $114", "The drop in my month"],
        match: "Shop her stack · $114",
        time: "9:07 PM",
        hold: 3600,
      },
      {
        caption: "They tap Shop her stack. The chat steps aside, and the bag opens with all three: $114, with free shipping, in the gift box Tess opens in her video.",
        tap: "Shop her stack · $114",
        page: { panel: "closed", cart: "open", items: 3, added: ["keepside-clover-bangle", "keepside-birth-month-drop-may"] },
        time: "9:08 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The pieces from the video, pinned, with nothing to search for.",
      "Their real size on a wrist and neck, not the size a close-up gives them.",
      "How they’ll look on their own wrist, before they buy.",
    ],
    brand: [
      "Viewers from a creator’s video who buy the whole stack, not one piece.",
      "Fewer returns from pieces that looked bigger in the video.",
      "Sales you can trace to each creator and video, since each visit carries the link it came from.",
    ],
  },
  steps: [
    {
      title: "It reads the link",
      body: "The link under each creator’s video carries the video and the pieces in it. When a viewer taps it, Crossword opens the first piece, with a banner naming the creator and the video.",
    },
    {
      title: "It pins the stack",
      body: "A few seconds in, its message over the chat button says it has the pieces from the video, and offers to show them to scale or add them all.",
    },
    {
      title: "It shows their real size",
      body: "Its card sets the pieces on a wrist and a neck, from your photos at known sizes, and the chat says how big each one is, in words people know: a fingernail, a pencil eraser.",
    },
    {
      title: "It fits them to the viewer",
      body: "Given a wrist size, it says whether the pieces fit, and shows them on that wrist beside the creator’s. One tap adds the whole stack to the bag.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Creator stack matcher",
    role: "Pins the pieces from a creator’s video, confirms they’re the ones in it, and shows them to scale on a wrist and neck.",
    partners: [
      {
        name: "Sizing specialist",
        role: "Takes over when a viewer isn’t sure of their size: how to measure a wrist at home, or which chain length suits them.",
      },
      {
        name: "Layering stylist",
        role: "Takes over when a viewer wants the stack changed: a drop in another month, a chain at another length, or one piece swapped.",
      },
    ],
  },
  voices: {
    ask: "Is it as big as it looks in the video?",
    replies: [
      {
        brand: "keepside",
        text: "Smaller! Close-ups make charms look big. Each one is half an inch, about a fingernail. Want to see them on a wrist?",
      },
      {
        brand: "orewild",
        text: "Close to it. The Moss Signet’s face is about half an inch long, and its agate is its own, with more or less moss than the one in the video.",
      },
      {
        brand: "arvell",
        text: "Its diamond is 0.75 carat, about 5.8 mm across, a little narrower than a pencil. I can show it on a hand at its real size.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages, from a creator’s link, on desktop and phone",
      when: ["The link under a creator’s video carries the video and the pieces in it", "The viewer has been on the page for 5 seconds"],
    },
    welcome: "Coming from Tess’s unboxing? I’ve pinned the three pieces she stacks. Want to shop her stack, or see them to scale first?",
    starters: ["See them to scale", "Shop her stack", "Will it fit my wrist?"],
    proactive: [
      {
        when: "The viewer taps See them to scale",
        says: "The same three as in the video, all gold tone. Each charm is half an inch, about a fingernail, and the crystal is 6 mm, about a pencil eraser.",
      },
      {
        when: "The viewer gives their wrist size",
        says: "They’ll fit: both slide to fit wrists from 6 to 8 inches. The charms stay half an inch, so on you they’ll look a little smaller than on Tess.",
      },
      {
        when: "The viewer asks if these are the pieces in the video",
        says: "They are. Tess wears the Story Bangle and the Four-Leaf Clover Bangle in gold tone, and the Birth Month Drop for May, at 16 inches.",
      },
      {
        when: "The viewer asks how it arrives",
        says: "In the gift box Tess opens in her video. Every order comes in one, and shipping is free over $85.",
      },
    ],
    goal: "The viewer buys the pieces they saw, sure of their size and finish.",
    handoff:
      "A question about wrist size or chain length goes to the sizing specialist, and a viewer who wants the stack changed goes to the layering stylist. The bag’s agent takes over at checkout, and every sale is counted for the creator’s video.",
    platforms: ["Your product pages, on desktop and phone", "Your chat", "Your site’s bag and checkout"],
    data: [
      "Each creator’s link, with the video and the pieces in it",
      "Photos of each piece on a wrist and a neck, at known sizes",
      "Each piece’s measurements: its charms, the wrists it fits, its chain’s lengths",
      "Stock for each piece",
    ],
    controls: [
      "Which creators and videos get a banner, and the pieces each one pins",
      "The wrist sizes and chain lengths it shows",
      "What it says about size and fit",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-ad-matched-landing-page", "beauty-creator-look-matcher", "apparel-video-review-to-product"],
  faq: [
    {
      q: "How does it know which pieces were in the video?",
      a: "From the link under it. Each creator’s link carries the video and the pieces in it, down to the finish and the month. Crossword reads it as the page opens, names the video in a banner and pins the pieces in the chat.",
    },
    {
      q: "Where do the to-scale pictures come from?",
      a: "From your photos of each piece on a wrist and a neck, taken at known sizes, and each piece’s measurements. Crossword shows the wrist size nearest the viewer’s, and says each size in plain words.",
    },
    {
      q: "What if a bangle won’t fit the viewer’s wrist?",
      a: "The chat says so before they buy, and the sizing specialist suggests a piece that fits. Nothing goes in the bag on a guess.",
    },
    {
      q: "Can the viewer change one piece?",
      a: "Yes. The layering stylist swaps it, for a drop in their own month or a chain at another length, and the rest of the stack stays as it was in the video.",
    },
    {
      q: "Does it work for Reels and TikTok links too?",
      a: "Yes, for any link that carries your campaign tags. Without them, Crossword can tell which site sent the viewer but not which video, so it starts from the page their link opened.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your catalog, your size photos and your creators’ links, writes the banner and the messages with you, tests the journey, then turns it on for a share of your traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
