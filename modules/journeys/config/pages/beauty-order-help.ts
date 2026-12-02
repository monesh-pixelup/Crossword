import type { JourneyPage } from "../../lib/types";

/**
 * Beauty POST-01, order status, address fixes and missing packages (the board's "WISMO, Pre-Fulfillment Edit &
 * 'Delivered' Triage", its "Order & Delivery Concierge", AGENT-WISMO-01): on a Wednesday, the carrier marks a Melloa
 * order delivered at 2:48 PM, left in the mailroom of an apartment building in Denver's East Colfax. At 6:40 PM the
 * customer, a brewer, gets home to an empty mailroom and opens the chat on Melloa's site. The order concierge finds
 * the order, shows the carrier's steps and where it left the package, and asks them to check with the front desk and
 * their neighbours. Nobody has seen it. The order has Melloa's package protection, so the concierge gives it until
 * Friday morning, in case it turns up late, then checks in on WhatsApp at the number given at checkout. They tap Send
 * a new one, and a new Cloud Tint ships that day at no cost. Every brand, product, person, order number and tracking
 * number is made up.
 *
 * Kept from the board: the question in the site's chat or on WhatsApp, its three starters ("Track My Order", "Cancel or
 * Modify Pre-Shipment" and "Says Delivered, Not Received", cut to "Track my order", "Change my order" and "Says
 * delivered, not here"), its welcome's lookup by order number or email, the card with the carrier's steps, its check
 * for a package marked delivered (the mailroom, the front desk, the neighbours), the claim under the order's package
 * protection, and its hand-offs: the returns specialist (AGENT-RETURNS-01) for a damaged package, and Melloa's team in
 * its helpdesk (AGENT-ESCALATE-01) for claims past Melloa's rules. The story follows the missing package; the change
 * before packing (the address, a shade, or cancelling) is in the starters, the setup and the FAQ, and tracking alone
 * has the apparel and wellness order pages. Changed: its five days' wait, with its line that carriers mark packages
 * delivered up to five days early, becomes Melloa's wait to Friday morning, about two days, and the page says only that
 * such a package sometimes turns up a day late; its "Perks Shipping Protection" is Melloa's package protection ($1.95,
 * as on the shipping and protection page); its customers without protection, sent to the postal service, get a claim
 * filed with the carrier and passed to Melloa's team (in the setup and the FAQ); its brands' real helpdesk addresses
 * go; its "orders before noon EST often ship same day" becomes Melloa's own rule, as on the shipping and protection
 * page: orders by noon are packed that business day. Mine alone: the brewer, the days, the check-in on Friday with its
 * three buttons, and the new order.
 */
export const beautyOrderHelp: JourneyPage = {
  slug: "beauty-order-help",
  seo: {
    title: "Missing package claims and order changes, in chat and on WhatsApp",
    description:
      "Crossword finds an order, changes it before it’s packed and, when a package marked delivered isn’t there, checks the carrier’s scan and settles the claim under your package protection.",
  },
  h1: "Sort out missing packages and order changes without a ticket",
  answer:
    "When a customer asks about an order, in your site’s chat or on WhatsApp, Crossword finds it and reads your carrier’s tracking. Before the order is packed, it changes the address or a shade. When a package is marked delivered but isn’t there, it shows where the carrier left it, waits the time you set, then sends a new one or a refund under the order’s package protection.",
  moment: {
    trigger: "At 6:40 PM on a Wednesday, a brewer in Denver’s East Colfax gets home to no package, though the carrier marked their Melloa order delivered at 2:48 PM.",
    state: "It isn’t in the mailroom, where the carrier says it left it.",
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
    // No on-page component in this journey: the customer asks in the chat.
    inline: { title: "" },
    // The check-in on Friday comes on WhatsApp, at the number given at checkout, as the board's journey runs there.
    app: "whatsapp",
    placeholder: "Type an order number or a question",
    starters: ["Track my order", "Change my order", "Says delivered, not here"],
    note: "Free shipping over $40, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        4: { caption: "On Friday at 9 AM, with no package yet, Melloa messages them on WhatsApp, at the number on the order, with three buttons." },
        5: { caption: "They tap Send a new one. A new Cloud Tint ships that day at no cost, due by Thursday." },
      },
    },
    // The hero's loop: the carrier's steps and the check, the claim promised, the check-in on Friday, the new order.
    loop: { steps: [2, 3, 4, 5], pace: 0.7 },
    // The still frame: the order found, with where the carrier left it.
    poster: 2,
    steps: [
      {
        caption:
          "At 2:48 PM on a Wednesday, the carrier marks a Melloa order delivered to an apartment building in Denver’s East Colfax. At 6:40 PM the customer, a brewer, gets home, finds nothing in the mailroom and opens Melloa’s site.",
        page: { size: "5", items: 0 },
        time: "6:40 PM",
        hold: 2400,
      },
      {
        caption: "They tap Says delivered, not here over the chat button. The chat opens, and the order concierge asks for the order.",
        tap: "Says delivered, not here",
        shopper: "Says delivered, not here",
        agent: "I’m sorry! Let’s find it. What’s your order number, or the email you used at checkout?",
        page: { panel: "open" },
        time: "6:41 PM",
      },
      {
        caption:
          "They give the order number. The concierge finds the carrier’s scan, delivered at 2:48 PM and left in the mailroom, and asks them to check with the front desk and their neighbors.",
        shopper: "ML-53902. It’s not in the mailroom.",
        // The card names the order and the shade, so the words don't. No-break spaces keep times whole. Every step is
        // done (`at` past the last), as the carrier has it; the words say what the customer found.
        agent:
          "Found it. The carrier marked it delivered today at **2:48\u00a0PM**, in your building’s mailroom, at the address on your order. Could you ask the front desk and your neighbors? A package marked delivered sometimes turns up a day late, too.",
        card: {
          type: "track",
          title: "Order ML-53902",
          product: "melloa-cloud-tint-5",
          note: "Shade 5",
          steps: [
            ["Ordered", "Sun"],
            ["Packed", "Mon"],
            ["Shipped", "Mon"],
            ["Out for delivery", "Today, 7:55\u00a0AM"],
            ["Delivered", "Today, 2:48\u00a0PM"],
          ],
          at: 5,
          lines: ["Left in the mailroom, the carrier says", "Tracking number 58204716"],
        },
        time: "6:42 PM",
        hold: 4200,
      },
      {
        caption:
          "Nobody has seen it. The order has Melloa’s package protection, so if it hasn’t turned up by Friday morning, Melloa sends a new one at no cost, or refunds them.",
        shopper: "The front desk hasn’t seen it, and neither have my neighbors.",
        agent:
          "Thanks for checking. Your package protection covers this: if it hasn’t turned up by Friday morning, I’ll send a new one at no cost, or refund you. I’ll check in then, at the number on your order.",
        time: "7:05 PM",
      },
      {
        caption: "On Friday at 9 AM, with no package yet, Melloa texts them, at the number on the order, with three choices.",
        agent: "Good morning! Did your order **ML-53902** turn up? If not, your package protection covers it.",
        chips: ["It turned up", "Send a new one", "Refund me"],
        page: { screen: "messages" },
        day: "Friday",
        time: "9:00 AM",
      },
      {
        caption: "They reply 2, to send a new one. A new Cloud Tint ships that day at no cost, due by Thursday.",
        shopper: "2",
        agent: "Done, and sorry for the wait. Your new **Cloud\u00a0Tint** ships today, and tracking comes here once it does.",
        card: {
          type: "note",
          // iMessage leaves a note's title out after the words, so the new order's number goes in a line.
          title: "Claim settled",
          lines: ["New order ML-54126: Cloud Tint, Shade 5", "No charge, under your package protection", "Due by Thursday"],
        },
        time: "9:02 AM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Where the order is, or a change before it’s packed, at any hour.",
      "A clear check when a package marked delivered isn’t there.",
      "A new one or a refund, with no form to fill in.",
    ],
    brand: [
      "Fewer “where is my order?” and missing package tickets.",
      "Wrong addresses fixed before the order ships.",
      "Claims settled within your rules, and the rest sent to your team.",
    ],
  },
  steps: [
    {
      title: "It finds the order",
      body: "A customer asks in your site’s chat or on WhatsApp and gives an order number or email. It reads the order, its address and your carrier’s tracking.",
    },
    {
      title: "It changes what it can",
      body: "Until the order is packed, it changes the address or a shade, or cancels the order, within the limits you set.",
    },
    {
      title: "It checks a missing package",
      body: "When a package is marked delivered but isn’t there, it shows where the carrier left it and asks the customer to check the likely spots.",
    },
    {
      title: "It settles the claim",
      body: "After the wait you set, it checks in by WhatsApp or text, then sends a new one or a refund under the order’s package protection, or passes the claim to your team.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Order concierge",
    role: "Finds orders, changes them before they’re packed, and settles missing packages within your rules.",
    partners: [
      {
        name: "Returns specialist",
        role: "Takes over when a package arrives damaged, with the customer’s photos, in the same chat.",
      },
      {
        name: "Escalation agent",
        role: "Passes a claim past your rules to your team in your helpdesk, with the carrier’s scan and what the customer checked.",
      },
    ],
  },
  voices: {
    ask: "It says delivered, but it isn’t here.",
    replies: [
      {
        brand: "melloa",
        text: "I’m sorry! The carrier says it left it in your building’s mailroom at 2:48 PM. Could you ask the front desk? If it hasn’t turned up by Friday, your package protection sends a new one at no cost.",
      },
      {
        brand: "doseline",
        text: "Your refill was marked delivered at 11:20 AM, by your side door. Could you look there? If it hasn’t turned up by tomorrow, I’ll send another, so your serum doesn’t run out.",
      },
      {
        brand: "swayloom",
        text: "The carrier left your Easy Brush on the front porch at 4:15 PM. Could you check by the side door and with your neighbors? If it’s still missing in two days, we’ll send another, free.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your site, and messages from your business number on WhatsApp or by iMessage",
      when: [
        "Asks where an order is, or for a change before it’s packed",
        "Says a package marked delivered never came",
        "Hasn’t found a missing package by the end of the wait you set",
      ],
    },
    welcome: "Checking on an order? Give me your order number or email, and I’ll show you where it is, or check whether it can still be changed.",
    starters: ["Track my order", "Change my order", "Says delivered, not here"],
    proactive: [
      {
        when: "A change asked for before the order is packed",
        says: "Your order hasn’t been packed yet, so I can still change it. What’s the new address?",
      },
      {
        when: "A package marked delivered that the customer can’t find",
        says: "The carrier marked it delivered at 2:48 PM, in your building’s mailroom. Could you ask the front desk and your neighbors? A package marked delivered sometimes turns up a day late, too.",
      },
      {
        when: "The end of the wait, for an order with package protection",
        says: "Good morning! Did your order turn up? If not, your package protection covers it: a new one at no cost, or a refund.",
      },
      {
        when: "The end of the wait, for an order without package protection",
        says: "I’m sorry it hasn’t turned up. I’ve filed a claim with the carrier and passed it to our team, who’ll write to you by tomorrow.",
      },
    ],
    goal: "The order found, changed or replaced, with no ticket.",
    handoff:
      "If the package arrives damaged, the returns specialist takes over in the same chat. Claims past your rules, such as a large order or a customer’s second claim, go to your team in your helpdesk, with the carrier’s scan and what the customer checked.",
    platforms: [
      "Your site’s chat, and WhatsApp and iMessage from your business number",
      "Your store’s orders, to read them and change them before they’re packed",
      "Your carriers’ tracking, and your package protection’s claims",
      "Your helpdesk, for the claims your team decides",
    ],
    data: [
      "Orders, with the address, the phone number and consent to messages given at checkout",
      "Live tracking from your carriers, with where each package was left",
      "Which orders have package protection",
      "Your rules for changes before packing, and for claims",
    ],
    controls: [
      "How long it waits after a package marked delivered before a claim",
      "Which claims it settles itself, and which go to your team",
      "What can change before packing: the address, a shade, or the whole order",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-order-tracking", "wellness-order-tracking", "beauty-shipping-and-protection"],
  faq: [
    {
      q: "Can it change an order after checkout?",
      a: "Yes, until your warehouse starts packing it. It changes the address or a shade, or cancels the order, within the limits you set, and says so if packing has already started.",
    },
    {
      q: "What does it do when a package says delivered but isn’t there?",
      a: "It reads the carrier’s scan: when and where the package was left, and the address on the order. It asks the customer to check the likely spots, waits the time you set, then checks in by WhatsApp or text before any claim.",
    },
    {
      q: "What if the order had no package protection?",
      a: "It files a claim with the carrier, with the order and the carrier’s scan, and passes it to your team in your helpdesk, so the customer hears what happens next from a person.",
    },
    {
      q: "Who decides who gets a new package?",
      a: "You do. You set which claims it settles itself, such as orders under a set amount and a customer’s first claim. The rest go to your team, with the carrier’s scan and what the customer checked.",
    },
    {
      q: "How does it reach the customer after they leave the chat?",
      a: "At the phone number on the order, on WhatsApp or by text, and only if they agreed to messages at checkout. Otherwise it writes by email.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store, carriers, package protection and helpdesk, writes the answers and your claim rules with you, connects your WhatsApp and texts, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
