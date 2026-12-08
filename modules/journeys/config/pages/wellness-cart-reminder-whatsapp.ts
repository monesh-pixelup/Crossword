import type { JourneyPage } from "../../lib/types";

/**
 * Wellness BOFU-07, the cart reminder that answers the last question (the board's "Proactive WhatsApp Cart Abandonment
 * Recovery", its "WhatsApp Lifecycle Cart Concierge", AGENT-RECOVERY-01): on a Tuesday evening in early October, a
 * dental hygienist in Denver's Harvey Park puts Daygrove's Pause Spray in the bag, enters their phone number at
 * checkout, then closes the tab. 45 minutes later, Daygrove messages them on WhatsApp: the spray in their bag, and
 * three buttons. Asked when they'll feel it, the answer names no time: it gives the dose, four weeks to judge it and
 * the doctor line. Asked about the taste, it answers and sends a button to checkout, where their details are filled in.
 * They pay $36.60 with Apple Pay. Shown on Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: the trigger (a bag left for 45 minutes after the shopper gave a phone number), WhatsApp, its
 * three buttons (how fast, complete the order, ask a question), the link to a checkout with the details filled in, the
 * order shipping tomorrow, and the hand-off of medical questions to the safety agent in the same chat. Its energy spray
 * with cordyceps and rhodiola is Daygrove's Pause Spray, which holds the same two. Its buttons are cut to WhatsApp's 20
 * characters: "How Fast Will I Feel It?" becomes "When will I feel it?", and "Ask a Wellness Question" becomes "Ask a
 * question". Its welcome asks about "ingredients, absorption" before "we release your reserved batch"; here the message
 * names the spray and offers help with the dose, the taste or what to expect, since Daygrove holds no batch for anyone.
 * Its answer on speed ("absorb in minutes to deliver smooth, clean stamina right away", "By Week 4, daily use builds a
 * stable baseline of focus") goes: Daygrove hasn't measured how fast the spray works, as on the spray or gummies page,
 * so the answer gives the dose, four weeks to judge it and the doctor line. Its "temperature-protective packaging"
 * goes, since a spray doesn't melt and Daygrove's insulated mailer is for its gummies in summer. Its "symptom-specific
 * reassurance" goes: the message names the product, not a symptom. The messages play by text too, from the App switch,
 * as on every page that messages shoppers; WhatsApp comes first here, as on the board. Mine alone: the hygienist, the
 * Tuesday in October, the taste question and the order.
 */
export const wellnessCartReminderWhatsapp: JourneyPage = {
  slug: "wellness-cart-reminder-whatsapp",
  seo: {
    title: "WhatsApp cart reminders that answer supplement questions",
    description:
      "When a shopper leaves a supplement in the bag, Crossword messages them on WhatsApp or by text, answers the dose, taste or timing question, and links back to checkout.",
  },
  h1: "Answer the question that stopped the order, on WhatsApp",
  answer:
    "When a shopper leaves a supplement in the bag after giving a phone number, Crossword messages them on WhatsApp or by text 45 minutes later. It offers the questions that stop orders and answers from your label, with the doctor line and no promise of how fast it works, then links back to checkout with their details filled in.",
  moment: {
    trigger: "45 minutes ago, a dental hygienist in Denver’s Harvey Park entered their phone number at checkout, then left the Pause Spray in the bag.",
    state: "Wanted to know how soon they’d feel it, and closed the tab to look it up.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-pause-spray",
    plans: {
      label: "Buy once or subscribe",
      pick: "One-time purchase",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15, short: "Every 30 days" },
        { name: "One-time purchase", line: "One bottle, no subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    inline: { title: "" },
    // The shopper gave their number at checkout and agreed to messages; the board's journey runs on WhatsApp.
    app: "whatsapp",
    // The payment step that the link opens, with their details filled in; under $50, shipping is $4.95.
    checkout: {
      address: "Home · Harvey Park, Denver 80219",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "DG-33561", lines: ["Paid $36.60 with Apple Pay", "Ships tomorrow", "Tracking by text once it ships"] },
    },
    placeholder: "Ask about Pause, the dose or shipping",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        1: { caption: "45 minutes later, Daygrove messages them on WhatsApp: the spray in their bag, and three buttons." },
        2: { caption: "They tap When will I feel it? The answer names no time: it gives the dose, four weeks to judge it and the doctor line." },
        3: { caption: "They tap How does it taste? Vanilla and orange blossom, with no sugar, and a button opens checkout with their details filled in." },
        4: {
          caption: "They tap Go to checkout. Daygrove’s checkout opens on the payment step with their address filled in, and they pick Apple Pay: $36.60 with shipping and tax.",
        },
        5: { caption: "They pay $36.60. The spray ships tomorrow, and the tracking comes on WhatsApp." },
      },
      placed: ["Paid $36.60 with Apple Pay", "Ships tomorrow", "Tracking on WhatsApp once it ships"],
    },
    // The hero's loop: the reminder, the answer on when they'll feel it, then the taste and the button to checkout.
    loop: { steps: [1, 2, 3], pace: 0.75 },
    // The still frame: the answer on when they'll feel it.
    poster: 2,
    steps: [
      {
        caption: "On a Tuesday evening in early October, a dental hygienist in Denver’s Harvey Park puts Daygrove’s Pause Spray in the bag for afternoons between patients, enters their phone number at checkout, then closes the tab.",
        page: { cart: "open", items: 1 },
        time: "7:30 PM",
        hold: 2400,
      },
      {
        caption: "45 minutes later, Daygrove texts them: the spray in their bag, and three choices.",
        agent: "Hi! You left the **Pause Spray** in your bag. Any questions before you order? We can help with the dose, the taste or what to expect.",
        card: { type: "product", product: "daygrove-pause-spray", note: "In your bag" },
        chips: ["When will I feel it?", "Complete my order", "Ask a question"],
        page: { screen: "messages", cart: "closed" },
        day: "Tuesday",
        time: "8:15 PM",
        hold: 3400,
      },
      {
        caption: "They reply 1 to ask when they’ll feel it. The answer names no time: it gives the dose, four weeks to judge it and the doctor line.",
        shopper: "1",
        agent:
          "We can’t promise a time: we haven’t measured how fast it works, and people differ. Take two sprays under the tongue after lunch, and give it four weeks before you decide. Pregnant, nursing or on medication? Check with your doctor first.",
        chips: ["How does it taste?", "Complete my order"],
        time: "8:21 PM",
        hold: 4800,
      },
      {
        caption: "They reply 1 to ask about the taste: vanilla and orange blossom, with no sugar. A link opens checkout with their details filled in.",
        shopper: "1",
        agent: "Vanilla and orange blossom, with no sugar. A bottle lasts a month at two sprays a day. Your details are filled in, so it’s one step to pay, and it ships tomorrow.",
        link: { title: "Your bag: Pause Spray", product: "daygrove-pause-spray", button: "Go to checkout" },
        time: "8:22 PM",
        hold: 4000,
      },
      {
        caption: "They tap the link. Daygrove’s checkout opens on the payment step with their address filled in, and they pick Apple Pay: $36.60 with shipping and tax.",
        tap: "Your bag: Pause Spray",
        page: { screen: "checkout", pay: "Apple Pay" },
        time: "8:23 PM",
        hold: 3000,
      },
      {
        caption: "They pay $36.60. The spray ships tomorrow, and the tracking comes by text.",
        tap: "Pay $36.60",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A reminder that names what they left, in the app they already use.",
      "A straight answer on when they’ll feel it: no promise, and four weeks to judge it.",
      "One tap back to checkout, with their details filled in.",
    ],
    brand: [
      "Orders won back from bags left over a question.",
      "No claim about speed or results that your label can’t back.",
      "Medical questions passed to the safety guardrail, never guessed at.",
    ],
  },
  steps: [
    {
      title: "It sees the left bag",
      body: "When a shopper gives a phone number and leaves the bag for 45 minutes, Crossword sends one message, on WhatsApp or by text.",
    },
    {
      title: "It names what they left",
      body: "The message shows what’s in the bag, with three buttons: when they’ll feel it, finish the order, or ask a question of their own.",
    },
    {
      title: "It answers without promises",
      body: "Answers come from your labels and notes: the dose, the taste and four weeks to judge it, with the doctor line. It never says how fast it works.",
    },
    {
      title: "It opens checkout",
      body: "A button opens checkout with the shopper’s details filled in, and the payment advisor takes it from there.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Cart concierge",
    role: "Writes to shoppers who left a bag, answers the question that stopped them and links back to checkout.",
    partners: [
      {
        name: "Safety guardrail",
        role: "Takes any question about medication, pregnancy or a health condition, in the same chat.",
      },
      {
        name: "Payment advisor",
        role: "Takes the order when the shopper opens the link.",
      },
    ],
  },
  voices: {
    ask: "How often should I use it?",
    replies: [
      {
        brand: "daygrove",
        text: "Just once a day! Two sprays under the tongue after lunch, so a bottle lasts a month. Give it four weeks before you decide.",
      },
      {
        brand: "tendloop",
        text: "A few times a week, ten minutes at a time on the sore spot. Start on the lowest setting, and skip it over broken skin or a fresh injury.",
      },
      {
        brand: "alderday",
        text: "Once a day is plenty: one scoop of Daily Greens in water or a smoothie. Have it with a meal, since it’s food, not a pill.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: ["Leaves a bag for 45 minutes after giving a phone number", "Has agreed to get WhatsApp messages or texts from you"],
    },
    welcome: "Hi! You left the Pause Spray in your bag. Any questions before you order? We can help with the dose, the taste or what to expect.",
    starters: ["When will I feel it?", "Complete my order", "Ask a question"],
    proactive: [
      {
        when: "The shopper asks when they’ll feel it",
        says: "We can’t promise a time: we haven’t measured how fast it works, and people differ. Take two sprays under the tongue after lunch, and give it four weeks before you decide. Pregnant, nursing or on medication? Check with your doctor first.",
      },
      {
        when: "The shopper asks about the taste",
        says: "Vanilla and orange blossom, with no sugar. A bottle lasts a month at two sprays a day. Your details are filled in, so it’s one step to pay, and it ships tomorrow.",
      },
      {
        when: "The shopper asks about medication, pregnancy or a health condition",
        says: "That’s one for your doctor or pharmacist. I can send the full label to show them, with what’s known about each ingredient.",
      },
    ],
    goal: "The shopper comes back and buys, with the question that stopped them answered.",
    handoff:
      "Questions about medication, pregnancy or a health condition go to the safety guardrail, in the same chat. When the shopper opens the link, the payment advisor takes the order.",
    platforms: ["WhatsApp and iMessage, from your business number", "Your site’s checkout, opened from the link with the shopper’s details filled in"],
    data: [
      "Bags left with a phone number, and the shopper’s consent to WhatsApp messages or texts",
      "Your labels and notes: the dose, the taste and how long a bottle lasts",
      "What you can and can’t say about results",
    ],
    controls: [
      "How long after a shopper leaves the message goes out",
      "Which questions it offers as buttons",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-spray-or-gummies", "wellness-coffee-alternative", "wellness-ingredient-proof"],
  faq: [
    {
      q: "Who gets the message?",
      a: "Only shoppers who gave a phone number and agreed to get WhatsApp messages or texts from you. Each bag gets one reminder, and a shopper who checks out first gets none.",
    },
    {
      q: "Will it tell shoppers how fast it works?",
      a: "No. It says what your label says and suggests four weeks before they decide. It names no time you haven’t measured.",
    },
    {
      q: "What if a shopper asks about medication?",
      a: "The safety guardrail takes it in the same chat: it names the known cautions for each ingredient and sends the shopper to their doctor or pharmacist.",
    },
    {
      q: "Can the reminder offer a discount?",
      a: "If you set one. Here Daygrove offers none: the message answers the question and links back to the bag.",
    },
    {
      q: "Why 45 minutes?",
      a: "It’s long enough that the shopper has left, and soon enough that they still remember the bag. You can change it.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your labels and notes, writes the reminder and the answers with you, connects your WhatsApp and texts, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
