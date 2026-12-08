import type { JourneyPage } from "../../lib/types";

/**
 * Apparel MOFU-07, complete the look (the board's "Streetwear Stylist & Wardrobe Builder", AGENT-STYLE-01): a shopper
 * in Denver's Cheesman Park who has picked a size scrolls past the add-to-bag button to a styling section, where
 * Crossword's Ask Block stands beside the looks. A question there opens a look in the chat, and they size the tee and
 * add it with the shoe. Shown on Stillblock with the Halcyon Terrace 78 in black and Stillblock's own clothes; every
 * brand, shoe, piece and price is made up. The board's chips (relaxed fit, clean fit, socks and care, match a photo)
 * become the Ask Block's questions, and its proportion advice, tee sizing and bundle offer are kept; the board names a
 * parachute pant, shown here as Stillblock's Studio Cargo in stone ripstop.
 */
export const apparelCompleteTheLook: JourneyPage = {
  slug: "apparel-complete-the-look",
  seo: {
    title: "Complete the look: an AI stylist on product pages",
    description:
      "Crossword shows outfits from your own label around the shoe a shopper picked, explains the fit, sizes each piece and adds the look to the bag.",
  },
  h1: "Complete the look around the shoe a shopper picks",
  answer:
    "When a shopper picks a size and scrolls on, Crossword shows outfits built around that shoe from your own label, with Ask AI questions about them. A tap on one opens that look in the chat, with why it works and which size to take in each piece. The pieces they choose go in the bag with the shoe, to ship together.",
  moment: {
    trigger: "A shopper in Denver’s Cheesman Park picks US 9 on the Halcyon Terrace 78, a $110 terrace shoe, and scrolls past the add-to-bag button.",
    state: "Likes the shoe, but can’t picture what to wear it with.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "halcyon-terrace-78-black",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["7"],
    },
    badges: ["Bestseller"],
    inline: {
      title: "Complete the fit",
      at: "below",
      looks: [
        { name: "The relaxed fit", products: ["stillblock-boxy-tee", "stillblock-studio-cargo"] },
        { name: "The clean fit", products: ["stillblock-everyday-tee", "stillblock-straight-chino"] },
        { name: "Socks and suede care", products: ["stillblock-crew-socks", "stillblock-suede-care-kit"] },
      ],
    },
    // Beside the looks (under them on the phone), the questions shoppers ask about them, each opening the chat; a
    // question that names a look rings it.
    askBlock: ["Show me the relaxed fit", "Show me the clean fit", "Which socks go with these?", "Match a photo"],
    context: "Complete the fit · Terrace 78",
    placeholder: "Ask about styling, sizes or delivery",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the size picked, the scroll down to the styling section, the relaxed fit in the chat, the tee's
    // size.
    loop: { steps: [0, 1, 2, 3], pace: 0.85 },
    steps: [
      {
        caption: "A shopper in Denver’s Cheesman Park opens the Halcyon Terrace 78, a $110 terrace shoe, and picks US 9.",
        page: { size: "9", bag: "ready", items: 0 },
        time: "8:10 PM",
        hold: 1200,
      },
      {
        caption: "They scroll past the add-to-bag button to Stillblock’s styling section: the shoe in three outfits, with Crossword’s Ask AI questions about them.",
        page: { fit: "ask" },
        hold: 2400,
      },
      {
        caption: "They tap Show me the relaxed fit. The chat opens with the look, and the stylist explains the proportions.",
        tap: "Show me the relaxed fit",
        shopper: "Show me the relaxed fit",
        agent: "To balance a low shoe, we go roomy: the **Boxy Tee** and our **Studio Cargo**, which falls on the shoe without bunching.",
        card: { type: "look", title: "The relaxed fit", products: ["halcyon-terrace-78-black", "stillblock-boxy-tee", "stillblock-studio-cargo"] },
        chips: ["Add the tee", "Add the whole look"],
        page: { panel: "open" },
      },
      {
        caption: "They add the tee. The stylist explains how it fits before asking for a size.",
        tap: "Add the tee",
        agent: "It’s **320 GSM** cotton with a dropped shoulder. Take your usual size for a straight drape, or one size up to wear it boxy, as in the look.",
        chips: ["S", "M", "L", "XL"],
      },
      {
        caption: "They take L. The tee goes in the bag, and the stylist offers to add the shoe with it.",
        tap: "L",
        shopper: "L, I’ll wear it boxy.",
        agent: "The **Boxy Tee in L** is in your bag. Want the **Terrace 78 in US 9** with it? They’d ship together, and shipping is free.",
        chips: ["Add the shoe too", "Just the tee"],
        page: { items: 1 },
      },
      {
        caption: "They add the shoe. The checkout agent puts both in one order.",
        tap: "Add the shoe too",
        agent: "Done. Both are in your bag: **$155**, with free shipping in 2 to 4 business days.",
        page: { items: 2 },
        time: "8:12 PM",
      },
      {
        caption: "The chat steps aside. The relaxed fit is still ringed in the styling section, and the bag shows the two pieces.",
        page: { panel: "closed", fit: "done" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Outfits built around the shoe they picked, from pieces the store sells.",
      "A stylist’s reason for each look, and the size to take in each piece.",
      "The pieces and the shoe in one order, delivered together.",
    ],
    brand: [
      "More of your own label sold with each pair.",
      "Bigger orders that come from advice, not discounts.",
      "Your stylists’ looks on every product page.",
    ],
  },
  steps: [
    {
      title: "It sees the shopper look further",
      body: "When a shopper picks a size and scrolls past the add-to-bag button, Crossword shows a styling section built around that shoe, with Ask AI questions about the looks.",
    },
    {
      title: "It builds looks from your store",
      body: "The stylist puts outfits together from your lookbooks and your own label, using only pieces with stock in the common sizes.",
    },
    {
      title: "It explains the fit",
      body: "A question opens the look in the chat, with why the proportions work and which size to take in each piece.",
    },
    {
      title: "It fills one bag",
      body: "The checkout agent adds the pieces the shopper picks with the shoe, so they arrive in one delivery.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Stylist",
    role: "Builds outfits around the shoe a shopper is looking at, and sizes each piece.",
    partners: [
      {
        name: "Fit specialist",
        role: "Answers how the shoe itself fits, when the shopper asks about its size.",
      },
      {
        name: "Checkout agent",
        role: "Adds the pieces and the shoe to the bag as one order.",
      },
    ],
  },
  voices: {
    ask: "What would you wear these with?",
    replies: [
      {
        brand: "stillblock",
        text: "Go roomy up top. Our stylists pair these with the Boxy Tee and our Studio Cargo, and the hem sits right on the shoe. Want to see the look?",
      },
      {
        brand: "sera-vale",
        text: "A low shoe sits best under a straight trouser that just touches it. Our stylists would add a linen shirt in a soft tone and let the shoe lead. May I show you the full look?",
      },
      {
        brand: "mileward",
        text: "For runs, our split shorts and a mesh tee that dries fast. After, the relaxed jogger, cut to clear the shoe’s collar. Want the full kit?",
      },
    ],
  },
  setup: {
    entry: {
      where: "Footwear product pages, in a section under the add-to-bag button",
      when: ["Picks a size, scrolls past the add-to-bag button and taps a question about the looks", "Asks what to wear with the shoe in the chat"],
    },
    welcome: "Nice pick. Want to see how our stylists wear the Terrace 78 with pieces from our own line?",
    starters: ["Show me the relaxed fit", "Show me the clean fit", "Which socks go with these?", "Match a photo"],
    proactive: [
      {
        when: "The shopper opens a look",
        says: "To balance a low shoe, we go roomy: the Boxy Tee and our Studio Cargo, which falls on the shoe without bunching.",
      },
      {
        when: "The shopper adds a piece",
        says: "It’s 320 GSM cotton with a dropped shoulder. Take your usual size for a straight drape, or one size up to wear it boxy, as in the look.",
      },
      {
        when: "A piece is in the bag and the shoe isn’t",
        says: "The Boxy Tee in L is in your bag. Want the Terrace 78 in US 9 with it? They’d ship together, and shipping is free.",
      },
    ],
    goal: "The shopper buys a piece from the look along with the shoe.",
    handoff: "When the shopper adds pieces, the checkout agent puts them in the bag with the shoe as one order. Questions about the shoe’s own fit go to the fit specialist.",
    platforms: ["A styling section on footwear product pages, with the Ask Block beside its looks", "Crossword’s chat on your site"],
    data: [
      "Your lookbooks, or the outfits your stylists put together",
      "Your own label’s products, with live stock by size",
      "Fit notes for each piece: fabric, cut and how it runs",
    ],
    controls: [
      "Which shoes get a styling section, and which looks it shows",
      "Which labels and pieces it may suggest",
      "Whether it offers to add the shoe with a piece",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-shop-by-aesthetic", "apparel-sneaker-care-add-on", "apparel-size-fit-advisor"],
  faq: [
    {
      q: "Where do the looks come from?",
      a: "From your lookbooks and the outfits your stylists put together. Crossword suggests only pieces you sell, and only in sizes you have in stock.",
    },
    {
      q: "Will it push extra pieces on every shopper?",
      a: "No. The section shows only once a shopper has picked a size and scrolled on, the chat opens only when they tap a question, and nothing goes in the bag until they ask.",
    },
    {
      q: "How does it know which size to suggest in clothes?",
      a: "From your fit notes for each piece: the fabric, the cut and whether it runs large. It tells the shopper how each size will sit, so they choose with the look in mind.",
    },
    {
      q: "Can a shopper match a look from a photo?",
      a: "Yes. They tap “Match a photo” and share a picture of an outfit they like. The stylist finds the closest pieces in your store and builds the look around the shoe they picked.",
    },
    {
      q: "Can it pair other labels’ shoes with our own clothes?",
      a: "Yes. A store that sells other labels’ sneakers can dress them in its own clothes, and you choose which labels and pieces it may suggest.",
    },
    {
      q: "What happens at checkout?",
      a: "The checkout agent puts the pieces and the shoe in one order, so they arrive in one delivery, with free shipping once the order passes your threshold.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your catalog and lookbooks, writes the fit notes with your stylists, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
