import type { JourneyPage } from "../../lib/types";

/**
 * Beauty BOFU-01, the gap to free shipping and the shopper's points (the board's "Cart Threshold Progress & Conditional
 * Loyalty Redemption", its "Cart Threshold & Value Concierge", AGENT-THRESHOLD-01): at 12:35 PM on a Wednesday, an
 * architect in Denver's City Park West, signed in to Melloa, puts Cloud Tint in Shade 3 in the bag. Melloa's bar at the
 * top of the bag says they're $6 from free shipping, and Crossword's message over the chat button names the Soft Glaze
 * in Honey they saved to their favourites. The chat shows it, says what shipping costs without it ($4.95, and no
 * slower), and adds it in one tap: the bag is $54 and the bar fills. Signed in with 120 points worth $6, they're
 * offered them before paying, with the bag still over $40 once they're used; a line in the bag takes the $6 off, and
 * the payment step shows $48, shipping free and $52.39 with tax. Every brand, product and person is made up.
 *
 * Kept from the board: its trigger (the bag opens under the free-shipping line, with the shopper signed in and holding
 * points), the live bar at the top of the bag ("You're $X away from free shipping"), its three chips (top-ups under
 * $25, what shipping costs under the line, and checkout), the one-tap add that confirms free shipping at once, the
 * points offered only because the brand runs a rewards program, before payment, and the hand-offs to the minis and
 * payment advisor and the shipping concierge. Changed: its lines at two real brands ($50 and $99) become Melloa's own
 * $40, and its line for tools goes. Storybook has no bar of Crossword's for the bag, so the bar is Melloa's own, and
 * Crossword speaks through its message over the chat button and the chat, as on the pages whose board drew a module
 * in the bag. Its welcome's lip gloss or travel item becomes the Soft Glaze the shopper saved, and its "tap to redeem
 * at checkout" becomes points used in the chat, on a line of their own in the bag and the order summary. Its VIP tier
 * lever isn't built. Mine alone: the shopper, Melloa's rewards program (120 points worth $6), the favourites, the check
 * that the points leave the bag over the line, and the checkout at the end.
 */
export const beautyFreeShippingAndRewards: JourneyPage = {
  slug: "beauty-free-shipping-and-rewards",
  seo: {
    title: "Close the free-shipping gap and spend rewards points",
    description:
      "When a bag is just short of free shipping, Crossword offers an add the shopper saved, says what shipping costs without it, and applies their rewards points.",
  },
  h1: "Close the gap to free shipping, then spend the shopper’s points",
  answer:
    "When a shopper’s bag is just under your free-shipping line, Crossword’s message over the chat button names something they saved that gets them there. The chat says what shipping costs without it and adds it in one tap. Where you run a rewards program, it then offers their points before they pay, and says whether shipping stays free once they’re used.",
  moment: {
    trigger:
      "At 12:35 PM on a Wednesday, an architect in Denver’s City Park West, signed in to Melloa, puts Cloud Tint in Shade 3 in the bag: $34, with free shipping over $40.",
    state: "Would rather not pay $4.95 to ship one bottle, and hasn’t thought about the 120 points from past orders.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-3",
    sizes: {
      label: "Shade",
      options: ["1", "2", "3", "4", "5", "6"],
      swatches: { "1": "#f3d7c0", "2": "#e9bf9b", "3": "#dda77e", "4": "#c98a5a", "5": "#a8693c", "6": "#6e3b22" },
      guide: "Find your shade",
    },
    badges: ["Best seller", "Vegan"],
    inline: { title: "" },
    // Melloa's line for free shipping, which its own bar at the top of the bag counts down to, and the points the
    // signed-in shopper holds in its rewards program (made up, as Melloa's program is).
    freeShipping: 40,
    points: { count: 120, off: 6 },
    // The bag opens $6 under the line, and the shopper saved a Soft Glaze to their favourites: a message rises.
    nudge: { text: "Hi!\nThe Soft Glaze you saved covers the $6 to free shipping.", ctas: ["Ask me anything", "See Soft Glaze"], at: 1 },
    // The payment step that Checkout opens: both products, the points off, and shipping free over $40.
    checkout: {
      address: "Home · City Park West, Denver 80218",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "ML-53094", lines: ["Paid $52.39 with Apple Pay", "$6 off with your points", "Ships free in 2 to 4 business days"] },
    },
    context: "Your bag · Cloud Tint",
    placeholder: "Ask about shipping or your points",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the message over the bag, the Soft Glaze in the chat, the points offered once it's added, then
    // the bag as the chat steps aside. The hero is a phone, where the chat covers the bag, so the loop ends on the bag
    // to show Melloa's bar full.
    loop: { steps: [1, 2, 4, 6], pace: 0.75 },
    // The still frame: the bag once the chat steps aside, with both products, the points line and the bar full.
    poster: 6,
    steps: [
      {
        caption:
          "At 12:35 PM on a Wednesday, an architect in Denver’s City Park West, signed in to Melloa, puts Cloud Tint in Shade 3 in the bag. Melloa’s bar at the top of the bag says they’re $6 away from free shipping.",
        tap: "Add to bag",
        page: { size: "3", cart: "open", items: 1 },
        time: "12:35 PM",
        hold: 2600,
      },
      {
        caption:
          "Crossword reads the bag: $34, under the $40 line, and a Soft Glaze in Honey they saved to their favorites. Its message rises over the chat button.",
        hold: 2800,
      },
      {
        caption: "They tap See Soft Glaze. The chat opens on the lip oil they saved, $20, and says it takes the bag past $40.",
        tap: "See Soft Glaze",
        agent: "Here’s the **Soft Glaze in Honey** you saved, $20. Add it, and your bag comes to $54, so it ships free.",
        card: { type: "product", product: "melloa-soft-glaze-honey", note: "Saved to your favorites" },
        chips: ["Add it · $20", "Shipping without it?", "Picks under $25"],
        match: "Add it · $20",
        page: { panel: "open" },
        time: "12:36 PM",
        hold: 3400,
      },
      {
        caption:
          "They ask what shipping costs without it. The chat says $4.95, in the same 2 to 4 business days, so adding the Soft Glaze saves money only if they’d buy it anyway.",
        tap: "Shipping without it?",
        agent: "**$4.95**, and it takes 2 to 4 business days either way. So if you’d buy the Soft Glaze anyway, adding it now saves you the $4.95.",
        chips: ["Add it · $20", "Just the Cloud Tint"],
        match: "Add it · $20",
        hold: 3600,
      },
      {
        caption:
          "They add it. The Soft Glaze joins the bag, and Melloa’s bar fills: free shipping. They’re signed in with 120 points, worth $6, so the chat offers them, and says the bag stays over $40 once they’re used.",
        tap: "Add it · $20",
        agent: "Added! Your bag is $54, so it ships free. You also have **120 points**, worth $6. Use them now? It comes to $48, still over $40, so shipping stays free.",
        chips: ["Use my points", "Save them for later"],
        match: "Use my points",
        page: { added: ["melloa-soft-glaze-honey"], items: 2 },
        time: "12:37 PM",
        hold: 3800,
      },
      {
        caption: "They use their points. A line in the bag takes $6 off, the bag comes to $48, and the bar still says free shipping.",
        tap: "Use my points",
        agent: "Done! $6 off with your points. Your bag is $48, and it still ships free.",
        page: { points: true },
        hold: 2800,
      },
      {
        caption: "The chat steps aside. The bag shows the Cloud Tint, the Soft Glaze and the points line: $48, with Melloa’s bar full.",
        page: { panel: "closed" },
        hold: 2600,
      },
      {
        caption: "They tap Checkout. The payment step shows the points off and shipping free: $52.39 with tax.",
        tap: "Checkout",
        page: { screen: "checkout" },
        time: "12:38 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Free shipping with something they wanted anyway.",
      "What shipping costs without the add, so the choice stays theirs.",
      "Their points used before they pay, with shipping still free.",
    ],
    brand: [
      "Bigger orders, made of products shoppers chose.",
      "A rewards program shoppers see and use, right before they pay.",
      "Fewer bags left behind over a shipping fee.",
    ],
  },
  steps: [
    {
      title: "It reads the bag",
      body: "When the bag opens under your free-shipping line, Crossword reads its subtotal and how far it is from the line: the same numbers as the bar in your bag, if you have one.",
    },
    {
      title: "It names one add",
      body: "Its message over the chat button names a product that closes the gap, starting with what the shopper saved. Asked, it says what shipping costs without it.",
    },
    {
      title: "It adds it in one tap",
      body: "The product joins the bag behind the chat, and the bag ships free. A no closes the offer for the visit.",
    },
    {
      title: "It offers their points",
      body: "Where you run a rewards program and the shopper is signed in, it offers their points before payment, and says whether shipping stays free once they’re used.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Cart value concierge",
    role: "Reads how far the bag is from free shipping, offers an add the shopper wants, and applies their rewards points.",
    partners: [
      {
        name: "Minis and payment advisor",
        role: "Takes over if the shopper would rather try a mini or split the payment.",
      },
      {
        name: "Shipping concierge",
        role: "Takes the bag to payment, with the add and the points in it.",
      },
    ],
  },
  voices: {
    ask: "How far am I from free shipping?",
    replies: [
      {
        brand: "melloa",
        text: "Just $6! Shipping’s free over $40. The Soft Glaze you saved is $20 and gets you there, or it’s $4.95 to ship your Cloud Tint on its own.",
      },
      {
        brand: "doseline",
        text: "Your bag is $38, and shipping is free from $45, so you are $7 short. Our Niacinamide 5% serum, at $22, would cover it.",
      },
      {
        brand: "swayloom",
        text: "Your Soft Wash is $22, so you’re $18 away. Add the Silk Rinse, the conditioner made for it, and your bag ships free at $44.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your bag drawer, on desktop and phone",
      when: ["The bag opens under your free-shipping line", "The shopper is signed in with points to spend", "Asks about shipping in the chat"],
    },
    welcome: "Your bag is $6 away from free shipping. Want an idea that gets you there, or to know what shipping costs as it is?",
    starters: ["Show me picks under $25", "What’s shipping under $40?", "Go to checkout"],
    proactive: [
      {
        when: "The bag opens under your free-shipping line",
        says: "The Soft Glaze you saved covers the $6 to free shipping.",
      },
      {
        when: "An add takes the bag over the line",
        says: "Added! Your bag is $54, so it ships free.",
      },
      {
        when: "The shopper is signed in with points, before payment",
        says: "You also have 120 points, worth $6. Use them now? It comes to $48, still over $40, so shipping stays free.",
      },
      {
        when: "Using the points would take the bag back under the line",
        says: "Your points take $6 off, but then your bag is under $40 and shipping is $4.95. Use them anyway, or save them for a bigger order?",
      },
    ],
    goal: "A slightly bigger order the shopper is glad of: something they wanted, free shipping and their points used.",
    handoff:
      "If the shopper would rather try a mini or split the payment, the minis and payment advisor takes over. At the payment step, the shipping concierge takes the bag, with the add and the points in it.",
    platforms: ["Your bag drawer, and its free-shipping bar if you have one", "The chat on every page", "Your rewards program", "Your checkout"],
    data: [
      "The bag’s subtotal and your free-shipping line",
      "What the signed-in shopper saved to their favorites",
      "The shopper’s points and what they’re worth",
      "Your products and their prices",
    ],
    controls: [
      "How far under the line it speaks up",
      "Which products it may offer, and the most an add may cost",
      "Whether it offers points, and when",
      "What it says about shipping without the add",
    ],
  },
  related: ["beauty-shipping-and-protection", "beauty-minis-and-split-pay", "beauty-morning-and-night-routine"],
  faq: [
    {
      q: "Do I need a free-shipping bar in my bag?",
      a: "No. Crossword reads the subtotal and your line itself, so its message says how far the bag is either way. If you have a bar, its words and the bar’s agree.",
    },
    {
      q: "What does it offer to close the gap?",
      a: "Something the shopper saved to their favorites first, then products that cost enough to pass the line. You choose which products it may offer, and the most an add may cost.",
    },
    {
      q: "What if the shopper says no?",
      a: "It has already said what shipping costs without the add. It takes the no and doesn’t offer again that visit.",
    },
    {
      q: "How does it know the shopper’s points?",
      a: "From your rewards program, once the shopper signs in. It offers points only where you run a program and they have points to spend.",
    },
    {
      q: "What if using the points takes the bag under the line?",
      a: "It says so before they’re used: the bag would drop under your line, and it names what shipping would cost. The shopper chooses.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your bag, your free-shipping line and your rewards program, picks with you the products it may offer, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
