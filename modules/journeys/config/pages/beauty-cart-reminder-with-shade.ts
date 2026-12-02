import type { JourneyPage } from "../../lib/types";

/**
 * Beauty BOFU-06, the cart reminder with the saved shade (the board's "WhatsApp / SMS Abandoned Cart & Quiz-Profile
 * Recovery", its "WhatsApp Cart Recovery Concierge", AGENT-WA-CART-01): at 2:10 PM on a Saturday, a physical therapist
 * in Denver's Virginia Village, signed in to Melloa, takes its quiz (combination skin, a warm flush) and puts their
 * match, Petal Flush in Terracotta, in the bag. They ask for their results on WhatsApp, then close the tab. 45 minutes
 * later, Melloa messages them: their match, still in the bag, and three buttons. They never wear foundation, so they
 * ask if the blush works without it: yes, on bare skin or over sunscreen once it has set. They check the shade:
 * Terracotta is the warmer of the two, which fits the flush they picked in the quiz, and Melloa swaps a wrong shade
 * free. A button opens checkout with their details filled in, and they pay $31.15 with Apple Pay. Every brand, product
 * and person is made up.
 *
 * Kept from the board: its trigger (a bag left for 45 minutes after the quiz, with a number given and consent to
 * messages), WhatsApp first with texts beside it (the App switch), the message naming the match and the quiz answers
 * behind it (skin type and flush), its three quick replies cut to WhatsApp's 20 characters ("Confirm Shade / Fit" is
 * "Is it my shade?", "Ask an Ingredient or Care Question" is "Ask a question", "Complete Checkout (1-Tap)" is "Check
 * out"), its doubt answered in the messages without a trip to the FAQ (does the blush work without foundation? yes,
 * tapped over set sunscreen with clean fingertips), the link back to checkout with the bag as it was, its optional
 * points line (in the setup) and its hand-offs: the shade specialist (AGENT-SHADE-01) or a makeup artist through the
 * specialist router (AGENT-ESCALATE-01) for a closer match, and the order concierge (AGENT-WISMO-01) once paid.
 * Changed: its cream blush is Melloa's Petal Flush; its "before it clears" goes, since Melloa doesn't empty bags; its
 * tools brand's question on washing a brush goes, and Swayloom's voice speaks for a brush instead. Mine alone: the
 * shopper and the Saturday, the shade answer (with Melloa's free swap, as on the shade guarantee page) and the order.
 */
export const beautyCartReminderWithShade: JourneyPage = {
  slug: "beauty-cart-reminder-with-shade",
  seo: {
    title: "WhatsApp cart reminders that recall the shopper’s quiz match",
    description:
      "When a shopper leaves their quiz match in the bag, Crossword messages them on WhatsApp or by text, answers the doubt that stopped them, and links back to checkout.",
  },
  h1: "Remind shoppers of their quiz match, and answer the last question",
  answer:
    "When a shopper leaves their quiz match in the bag, Crossword messages them on WhatsApp or by text 45 minutes later. The message names the shade and why the quiz picked it, answers the question that stopped them from your product notes, and links back to checkout with their details filled in.",
  moment: {
    trigger: "45 minutes ago, a physical therapist in Denver’s Virginia Village left their quiz match, Petal Flush in Terracotta, in Melloa’s bag.",
    state: "They never wear foundation, and aren’t sure a blush works without it.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-petal-flush-terracotta",
    sizes: {
      label: "Shade",
      options: ["Rose", "Terracotta"],
      swatches: { Rose: "#d9706d", Terracotta: "#c55a3c" },
      guide: "Find your shade",
    },
    badges: ["Clean", "Vegan"],
    inline: { title: "" },
    // The shopper asked for their quiz results on WhatsApp, and agreed to messages; the board's journey runs there.
    app: "whatsapp",
    // The payment step that the button opens, with their details filled in; under $40, shipping is $4.95.
    checkout: {
      address: "Home · Virginia Village, Denver 80222",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "ML-53641", lines: ["Paid $31.15 with Apple Pay", "Ships Monday", "Tracking by text once it ships"] },
    },
    placeholder: "Ask about Petal Flush or your shade",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "At 2:10 PM on a Saturday, a physical therapist in Denver’s Virginia Village, signed in to Melloa, takes its quiz and puts their match, Petal Flush in Terracotta, in the bag. They ask for their results on WhatsApp, then close the tab.",
        },
        1: { caption: "45 minutes later, Melloa messages them on WhatsApp: their quiz match, still in the bag, and three buttons." },
        3: {
          caption:
            "They tap Is it my shade? Terracotta is the warmer of the two, which fits the flush they picked in the quiz, and Melloa swaps a wrong shade free. A button opens checkout with their details filled in.",
        },
        4: {
          caption:
            "They tap Go to checkout. Melloa’s checkout opens on the payment step with their address filled in, and they pick Apple Pay: $31.15 with shipping and tax.",
        },
        5: { caption: "They pay $31.15. It ships Monday, and the tracking comes on WhatsApp." },
      },
      placed: ["Paid $31.15 with Apple Pay", "Ships Monday", "Tracking on WhatsApp once it ships"],
    },
    // The hero's loop: the reminder, the answer on foundation, then the shade and the button to checkout.
    loop: { steps: [1, 2, 3], pace: 0.75 },
    // The still frame: the answer on wearing it without foundation.
    poster: 2,
    steps: [
      {
        caption:
          "At 2:10 PM on a Saturday, a physical therapist in Denver’s Virginia Village, signed in to Melloa, takes its quiz and puts their match, Petal Flush in Terracotta, in the bag. They ask for their results by text, then close the tab.",
        page: { size: "Terracotta", cart: "open", items: 1 },
        time: "2:10 PM",
        hold: 2400,
      },
      {
        caption: "45 minutes later, Melloa texts them: their quiz match, still in the bag, and three choices.",
        agent:
          "Hi! **Petal Flush in Terracotta**, your quiz match for combination skin and a warm flush, is still in your bag. Want a tip on wearing it, or help checking out?",
        card: { type: "product", product: "melloa-petal-flush-terracotta", note: "In your bag" },
        chips: ["Is it my shade?", "Ask a question", "Check out"],
        page: { screen: "messages", cart: "closed" },
        day: "Saturday",
        time: "2:55 PM",
        hold: 3400,
      },
      {
        caption:
          "They never wear foundation, so they ask if the blush works without it. Yes: tapped onto bare skin, or over sunscreen once it has set, one dot on each cheek to start.",
        shopper: "Does it work without foundation? I never wear any.",
        agent:
          "Yes! Tap it onto bare skin with clean fingertips, or over sunscreen once it has set. Start with one dot on each cheek and blend up; you can always add more. It’s mostly water and glycerin, so it sinks in instead of sitting on top.",
        chips: ["Is it my shade?", "Check out"],
        time: "3:01 PM",
        hold: 4600,
      },
      {
        caption:
          "They reply 1 to check the shade. Terracotta is the warmer of the two, which fits the flush they picked in the quiz, and Melloa swaps a wrong shade free. A link opens checkout with their details filled in.",
        shopper: "1",
        agent:
          "Terracotta is the warm one of our two Petal Flush shades, a soft brick red, so it fits the warm flush you picked in the quiz. If it’s wrong on you, we swap the shade free within 30 days of delivery, even opened. Your details are saved, so checkout is one step.",
        link: { title: "Your bag: Petal Flush", product: "melloa-petal-flush-terracotta", button: "Go to checkout" },
        time: "3:02 PM",
        hold: 4400,
      },
      {
        caption:
          "They tap the link. Melloa’s checkout opens on the payment step with their address filled in, and they pick Apple Pay: $31.15 with shipping and tax.",
        tap: "Your bag: Petal Flush",
        page: { screen: "checkout", pay: "Apple Pay" },
        time: "3:03 PM",
        hold: 3000,
      },
      {
        caption: "They pay $31.15. It ships Monday, and the tracking comes by text.",
        tap: "Pay $31.15",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Their match, and why the quiz picked it, in the app they already use.",
      "An answer to the doubt that stopped them, right in the messages.",
      "One tap back to checkout, with their details filled in.",
    ],
    brand: [
      "Orders won back from bags left after the quiz.",
      "Quiz answers that keep working after the shopper leaves.",
      "Shade doubts settled before they turn into returns.",
    ],
  },
  steps: [
    {
      title: "It sees the left bag",
      body: "When a shopper who took your quiz or picked a shade leaves the bag for 45 minutes, with a phone number given, Crossword sends one message, on WhatsApp or by text.",
    },
    {
      title: "It names the match",
      body: "The message names the shade and the quiz answers behind it, with three buttons: check the shade, ask a question, or check out.",
    },
    {
      title: "It answers in the messages",
      body: "Questions about wearing it, the shade or what’s in it get answers from your product notes, with no trip back to an FAQ page.",
    },
    {
      title: "It opens checkout",
      body: "A button opens checkout with the shopper’s details filled in, and the order concierge takes over once it’s paid.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Cart concierge",
    role: "Writes to shoppers who left a bag after the quiz or a shade pick, answers what stopped them and links back to checkout.",
    partners: [
      {
        name: "Shade specialist",
        role: "Takes over in the same chat, with the quiz answers, when the shopper wants a closer match.",
      },
      {
        name: "Order concierge",
        role: "Takes the order over once it’s paid.",
      },
    ],
  },
  voices: {
    ask: "Will it suit me?",
    replies: [
      {
        brand: "melloa",
        text: "Your quiz said a warm flush, and Terracotta is the warm one of our two Petal Flush shades. If it’s wrong on you, we swap it free, even opened.",
      },
      {
        brand: "doseline",
        text: "Your quiz said oily skin with marks left by breakouts. Niacinamide 5% is where we’d start: a few drops each morning, before the Barrier Cream.",
      },
      {
        brand: "swayloom",
        text: "Your quiz said thick, curly hair, and the Easy Brush’s bendy bristles are made for it. Use it in the shower with conditioner in, from the ends up.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: [
        "Leaves a bag for 45 minutes after your quiz or a shade pick",
        "Has given a phone number and agreed to get WhatsApp messages or texts from you",
      ],
    },
    welcome:
      "Hi! Petal Flush in Terracotta, your quiz match for combination skin and a warm flush, is still in your bag. Want a tip on wearing it, or help checking out?",
    starters: ["Is it my shade?", "Ask a question", "Check out"],
    proactive: [
      {
        when: "The shopper asks if it works without foundation",
        says: "Yes! Tap it onto bare skin with clean fingertips, or over sunscreen once it has set. Start with one dot on each cheek and blend up; you can always add more.",
      },
      {
        when: "The shopper asks if it’s their shade",
        says: "Terracotta is the warm one of our two Petal Flush shades, so it fits the warm flush you picked in the quiz. If it’s wrong on you, we swap the shade free within 30 days of delivery, even opened.",
      },
      {
        when: "A shade picked without the quiz, left in the bag",
        says: "Hi! Cloud Tint in Shade 3 is still in your bag. Not sure it’s your shade? Tell me how your skin looks in daylight, and we’ll check it together.",
      },
      {
        when: "If you turn it on, for a shopper with points",
        says: "You also have 120 points, worth $6 off this order at checkout.",
      },
    ],
    goal: "The shopper comes back and buys, with the doubt that stopped them answered.",
    handoff:
      "If the shopper wants a closer shade match, the shade specialist takes over in the same chat, with their quiz answers, or the specialist router brings in one of your makeup artists. Once the order is paid, the order concierge takes over.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your quiz, for the shopper’s answers and match",
      "Your site’s checkout, opened from the link with the shopper’s details filled in",
    ],
    data: [
      "Bags left with a phone number, and the shopper’s consent to WhatsApp messages or texts",
      "Quiz answers and matches, and shades picked on your site",
      "Your product notes: how to wear each product, what’s in it, and your rules for swapping a shade",
      "Points balances, if you turn that line on",
    ],
    controls: [
      "How long after a shopper leaves the message goes out",
      "Which questions it offers as buttons",
      "Whether it mentions points or a welcome credit",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-cart-reminder-whatsapp", "apparel-cart-reminder-text", "beauty-find-my-match-quiz"],
  faq: [
    {
      q: "Who gets the message?",
      a: "Only shoppers who gave a phone number and agreed to get WhatsApp messages or texts from you. Each bag gets one reminder, and a shopper who checks out first gets none.",
    },
    {
      q: "How does it know the shopper’s shade?",
      a: "From what they did on your site: their quiz answers and match, or the shade they picked. The message names the match and the answers behind it, so the shopper doesn’t start again.",
    },
    {
      q: "Can it answer questions inside WhatsApp?",
      a: "Yes. It answers from your product notes, such as how to wear a product, what’s in it or which shade fits, right in the messages, with no link to an FAQ page.",
    },
    {
      q: "What if the shopper wants a closer shade match?",
      a: "The shade specialist takes over in the same chat, with the quiz answers, or one of your makeup artists joins if the shopper asks for a person.",
    },
    {
      q: "Can the reminder mention points or a welcome credit?",
      a: "If you turn it on. It adds one line, such as the points waiting at checkout, and only for shoppers who have them. Here the shopper has none, so the message leaves it out.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your quiz, loads your product notes, writes the reminder and the answers with you, connects your WhatsApp and texts, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
