import type { JourneyPage } from "../../lib/types";

/**
 * Wellness POST-03, the check-ins on day 7 and day 28 of a new routine (the board's "Adaptogenic Compound Onset
 * Milestones", its "Adaptogen Habit & Onset Milestone Guide", AGENT-HABIT-01): in early March, a week after their Pause
 * Spray arrived, Daygrove asks a tax preparer in Denver's Montbello on WhatsApp how the afternoons are going. They've
 * felt nothing yet and ask whether four sprays would work better than two. The routine guide keeps them to the label's
 * two, promises nothing, and suggests four weeks before they decide. On day 28, with the bottle running out about
 * Wednesday, it asks again. Better, they think: they've skipped their 3 PM coffee most days. The chat offers the next
 * bottle, once or on a plan, and they start a plan from a link to checkout with their details filled in: $31.86 with
 * shipping and tax. Shown on Daygrove, a Denver brand; every brand, product and person is made up.
 *
 * Kept from the board: the check-ins on day 7 and day 28 after delivery, on WhatsApp, the question about the
 * afternoons, three buttons, an answer for someone who hasn't noticed a difference, the four weeks, the day 28
 * check-in, and the offer of an evening reishi formula. Its SuperMush Energy Mouth Spray is Daygrove's Pause Spray. Its
 * day 7 question about "daily energy levels and afternoon focus" asks how the afternoons are going. Its buttons are cut
 * to WhatsApp's 20 characters and promise nothing: "Feeling a Clean Lift!" becomes "Going well", "Haven't Noticed a
 * Difference Yet" becomes "No change yet", and "Review How to Take It" becomes "How to take it". Its answer from an
 * "Adaptogen Science RAG", that adaptogens "rebuild depleted adrenal reserves" and that a "cellular transformation"
 * comes in weeks 3 and 4 as compounds "reach physiological saturation", goes: no study we know of backs it, and adrenal
 * fatigue isn't a recognized condition (Endocrine Society). The chat answers from Daygrove's label instead: no
 * caffeine, so it won't feel like coffee, no promise of a change or when, and four weeks before deciding. Its "4 daily
 * sprays" are the label's two, and the customer's own question, whether to take four, gets the label's answer. Its day
 * 28 message, that lion's mane and rhodiola have "built up their adaptogenic foundation", asks how the afternoons have
 * been and says when the bottle runs out; Pause holds cordyceps and rhodiola, not lion's mane. Its "baseline vitality
 * is now stabilized" goes, and the chat offers the next bottle, since the first runs out in two days. Its evening
 * reishi formula "to complete your full circadian loop" is a button, One for evenings, for Settle Gummies, with no
 * claim. Its in-app questionnaire goes: the buttons and a typed reply do that job. Its agent, the Adaptogen Adherence
 * Coach, is the Routine guide here, in the cluster for habits and care; AGENT-STACK-01 is the add-on advisor. The
 * messages play by text too, from the App switch; WhatsApp comes first here, as on the board. Mine alone: the tax
 * preparer, tax season, both typed questions, the skipped coffee, the plan and the checkout.
 */
export const wellnessDay7And28CheckIns: JourneyPage = {
  slug: "wellness-day-7-and-28-check-ins",
  seo: {
    title: "Day 7 and day 28 check-ins for supplements, on WhatsApp",
    description:
      "A week and four weeks after delivery, Crossword checks in with new customers on WhatsApp or by text, answers from your label, and offers the next bottle before the first runs out.",
  },
  h1: "Check in with new customers on day 7 and day 28",
  answer:
    "A week after a new customer’s first order arrives, Crossword asks on WhatsApp or by text how it’s going, and answers from your label: the dose, when to take it and how long to try it. It never promises a feeling. At four weeks, as the bottle runs low, it asks again and offers the next one, once or on a plan.",
  moment: {
    trigger: "A week after their Pause Spray arrived, Daygrove checks in on WhatsApp with a tax preparer in Denver’s Montbello.",
    state: "Hasn’t felt a change yet, and wonders whether four sprays would work better than two.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-pause-spray",
    // The ways to buy, for the checkout: the plan they start on day 28 is Daygrove's 15% off, every 30 days.
    plans: {
      label: "Buy once or subscribe",
      pick: "One-time purchase",
      options: [
        { name: "Subscribe and save 15%", line: "Every 30 days. Skip or cancel any time.", save: 0.15, short: "Every 30 days" },
        { name: "One-time purchase", line: "One bottle, no subscription." },
      ],
    },
    badges: ["No caffeine", "Lab tested"],
    // No on-page component in this journey: the check-ins happen in WhatsApp, or in Messages.
    inline: { title: "" },
    // A Pause Spray every 30 days at 15% off: $24.65, $4.95 shipping under $50, and Denver's 9.15% on the spray.
    checkout: {
      address: "Home · Montbello, Denver 80239",
      shipping: 4.95,
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: {
        order: "DG-35214",
        lines: ["Paid $31.86 with Apple Pay", "Ships tomorrow; the next in 30 days, at $24.65", "We’ll text you 5 days before each one ships"],
      },
    },
    // The customer agreed to messages when they ordered; the board's journey runs on WhatsApp.
    app: "whatsapp",
    placeholder: "Ask about your routine, the dose or a refill",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "In early March, a week after their Pause Spray arrived, Daygrove messages a tax preparer in Denver’s Montbello on WhatsApp to ask how the afternoons are going, with three buttons.",
        },
        2: { caption: "On day 28, Daygrove messages again: the bottle runs out about Wednesday, so how have the afternoons been?" },
        4: { caption: "They tap Start a plan. A button opens Daygrove’s checkout with the plan and their details filled in." },
        5: {
          caption:
            "They tap Check out. Daygrove’s checkout opens on the payment step: a Pause Spray every 30 days, $31.86 with shipping and tax. They pick Apple Pay.",
        },
        6: { caption: "They pay $31.86. The bottle ships tomorrow, the next comes in 30 days, and a WhatsApp message comes 5 days before each one." },
      },
      placed: ["Paid $31.86 with Apple Pay", "Ships tomorrow; the next in 30 days, at $24.65", "We’ll message you on WhatsApp 5 days before each one ships"],
    },
    // The hero's loop, from the day 7 check-in (in place as it starts): the answer about four sprays, the day 28
    // check-in, then the next bottle.
    loop: { steps: [1, 2, 3], pace: 0.75 },
    steps: [
      {
        caption:
          "In early March, a week after their Pause Spray arrived, Daygrove texts a tax preparer in Denver’s Montbello to ask how the afternoons are going, with three choices.",
        agent: "Hi! Your **Pause\u00a0Spray** arrived a week ago. How are your afternoons going?",
        chips: ["Going well", "No change yet", "How to take it"],
        page: { screen: "messages" },
        day: "Tue, Mar 9",
        time: "2:30 PM",
        hold: 3200,
      },
      {
        caption:
          "Nothing yet, they say, and ask if four sprays would work better. The chat keeps them to the label’s two, promises nothing and suggests four weeks before they decide.",
        shopper: "Nothing yet. Would four sprays work better than two?",
        // The label's dose, never more; no promise of a feeling or a time, as on every Daygrove page.
        agent:
          "Please keep to two sprays under the tongue after lunch: that’s the dose on the label, and we haven’t tested a higher one. There’s no caffeine, so it won’t feel like coffee, and we can’t promise you’ll feel a change, or when. We suggest four weeks before you decide. I’ll check in again then.",
        time: "2:38 PM",
        hold: 5000,
      },
      {
        caption: "On day 28, Daygrove texts again: the bottle runs out about Wednesday, so how have the afternoons been?",
        // Two sprays (1 ml) a day from a 30 ml bottle that arrived Tuesday, March 2: the last is on Wednesday, March 31.
        agent:
          "Hi again! It’s been four weeks since your **Pause\u00a0Spray** arrived, and at two sprays a day, the bottle runs out about Wednesday. How have your afternoons been?",
        chips: ["Going well", "Not sure yet", "Not for me"],
        day: "Tue, Mar 30",
        time: "2:30 PM",
        hold: 3800,
      },
      {
        caption:
          "Better, they think: they’ve skipped their 3 PM coffee most days. The chat offers the next bottle: $29, or $24.65 every 30 days on a plan they can skip or cancel.",
        shopper: "Better, I think, even in tax season. I’ve skipped my 3 PM coffee most days.",
        agent: "Glad to hear it! Want the next bottle? It’s $29, or **$24.65** every 30 days on a plan you can skip or cancel any time.",
        card: { type: "product", product: "daygrove-pause-spray" },
        chips: ["Start a plan", "Just one bottle", "One for evenings"],
        time: "2:44 PM",
        hold: 4200,
      },
      {
        caption: "They reply 1 to start a plan. A link opens Daygrove’s checkout with the plan and their details filled in.",
        shopper: "1",
        agent: "Here’s your plan, with your details filled in: a **Pause\u00a0Spray** every 30 days, at $24.65. We’ll message you 5 days before each one ships.",
        link: { title: "Your plan: Pause Spray", button: "Check out" },
        time: "2:45 PM",
        hold: 3600,
      },
      {
        caption:
          "They tap the link. Daygrove’s checkout opens on the payment step: a Pause Spray every 30 days, $31.86 with shipping and tax. They pick Apple Pay.",
        tap: "Your plan: Pause Spray",
        page: { screen: "checkout", plan: "Subscribe and save 15%", pay: "Apple Pay" },
        time: "2:46 PM",
        hold: 3000,
      },
      {
        caption: "They pay $31.86. The bottle ships tomorrow, the next comes in 30 days, and a text comes 5 days before each one.",
        tap: "Pay $31.86",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A check-in a week in, with a straight answer on what to expect.",
      "The dose on the label, not a guess, when they wonder about taking more.",
      "The next bottle offered before the first runs out, with the plan’s terms up front.",
    ],
    brand: [
      "Fewer new customers who quit in the first week, or double the dose.",
      "Reorders at the moment the first bottle runs low.",
      "What new customers say at one week and four weeks, in their own words.",
    ],
  },
  steps: [
    {
      title: "It checks in on day 7",
      body: "A week after delivery, the customer gets a message on WhatsApp or by text asking how it’s going, with three buttons.",
    },
    {
      title: "It answers from your label",
      body: "Asked whether to take more, or when they’ll feel it, the chat gives your label’s dose and the time you suggest before deciding. It never promises a feeling, or when.",
    },
    {
      title: "It checks in again on day 28",
      body: "Four weeks in, as the bottle runs low, it asks how it went and offers the next bottle, once or on a plan.",
    },
    {
      title: "It takes the order, or the no",
      body: "A reorder opens your checkout with their details filled in. For a no, it thanks them, passes the reason to your team and stops writing.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Routine guide",
    role: "Checks in on day 7 and day 28 of a new routine, answers from the label, and offers the next bottle before the first runs out.",
    partners: [
      {
        name: "Safety guardrail",
        role: "Takes over when a customer mentions a side effect, a medicine, pregnancy or a health condition.",
      },
      {
        name: "Add-on advisor",
        role: "Takes over when a customer asks about adding another product, such as the evening formula.",
      },
    ],
  },
  voices: {
    ask: "Should I take more if I don’t feel it yet?",
    replies: [
      {
        brand: "daygrove",
        text: "Please keep to the label: two sprays, or two gummies, once a day. We haven’t tested a higher dose. Give it four weeks before you decide.",
      },
      {
        brand: "tendloop",
        text: "Please keep to 15 minutes a session, as the guide says, even when it feels good. If it still doesn’t help after two weeks, you have 30 days to send it back.",
      },
      {
        brand: "alderday",
        text: "One scoop a day is the serving on the tub. It’s food, not medicine, so there’s nothing to speed up: judge it over a few weeks of meals.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: ["7 days and 28 days after the first order is delivered", "Has agreed to get WhatsApp messages or texts from you"],
    },
    welcome: "Hi! Your Pause Spray arrived a week ago. How are your afternoons going?",
    starters: ["Going well", "No change yet", "How to take it"],
    proactive: [
      {
        when: "They tap How to take it",
        says: "Two sprays under the tongue after lunch, once a day. A bottle lasts 30 days.",
      },
      {
        when: "28 days after delivery",
        says: "Hi again! It’s been four weeks since your Pause Spray arrived, and at two sprays a day, the bottle runs out about Wednesday. How have your afternoons been?",
      },
      {
        when: "They tap Not for me",
        says: "Thanks for giving it four weeks. We won’t message you about it again. If you tell us what didn’t suit you, we’ll pass it on to the team.",
      },
      {
        when: "They tap One for evenings",
        says: "That’s Settle Gummies, our evening formula: reishi and L\u2011theanine, two after dinner, $34 a pouch. Pregnant, nursing or on medication? Check with your doctor first.",
      },
    ],
    goal: "More new customers give the routine four weeks at the label’s dose, and reorder before the first bottle runs out.",
    handoff:
      "A customer who mentions a side effect, a medicine, pregnancy or a health condition goes to the safety guardrail. A question about adding a product goes to the add-on advisor, and a reply it can’t read goes to your customer care team, with the thread so far.",
    platforms: ["WhatsApp and iMessage, from your business number", "Your store, for delivery dates and reorders", "Your subscription app, for a new plan"],
    data: [
      "Delivery dates for each first order",
      "Your labels: the dose, when to take it and how long a bottle lasts",
      "Your notes, such as how long you suggest before deciding",
      "Your prices, once and on a plan",
    ],
    controls: [
      "Which days it checks in, and at what time",
      "What it says to someone who hasn’t felt a change",
      "Whether it offers the next bottle, a plan or another product",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-refill-reminder", "wellness-subscribe-without-the-trap", "wellness-cart-reminder-whatsapp"],
  faq: [
    {
      q: "When do the check-ins go out?",
      a: "Seven days and 28 days after the first order is delivered, at a time you choose. You can change the days, say to day 25 for a bottle that lasts a month.",
    },
    {
      q: "What does it say to someone who hasn’t felt anything?",
      a: "What your label and your notes say: the dose, when to take it and how long you suggest before deciding. It never promises a feeling, or when.",
    },
    {
      q: "What if a customer wants to take more?",
      a: "It gives the dose on your label and never suggests more. Anyone who mentions a side effect, a medicine or pregnancy goes to the safety guardrail.",
    },
    {
      q: "Does it push a reorder?",
      a: "It offers the next bottle once, on day 28, with the price and the plan’s terms. If they say it isn’t for them, it thanks them, asks what didn’t suit them and stops.",
    },
    {
      q: "Do customers have to agree to the messages?",
      a: "Yes. It only writes to customers who agreed to WhatsApp messages or texts from you, and one reply stops them.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store and your messages, writes the check-ins with you, tests the journey, then turns it on for a share of your new customers first. Your part is about 30 minutes a week.",
    },
  ],
};
