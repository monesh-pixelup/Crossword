import type { JourneyPage } from "../../lib/types";

/**
 * Apparel OMNI-02, the stores' café, events and run club (the board's "Culture & Community Concierge",
 * AGENT-COMMUNITY-01): a shopper in Denver's Five Points opens Stillblock's stores page, where Crossword's Ask Block
 * under the heading lists questions about the stores, their cafés and what's on. They ask about RiNo, the store nearest
 * them, then this week's events, and join Sunday's run club by text or WhatsApp, with a reminder on Saturday. Shown on
 * Stillblock, a made-up Denver store with four made-up stores drawn on the page; the shoe on `product` doesn't show.
 * The board's hub page, its welcome (made Stillblock's own), its four chips (now the Ask Block's questions), its
 * flagship overview (three floors, a garden stage, a terrace café, open 11 AM to 9 PM), its runs and weekend music
 * nights, its café menu and the sign-ups saved to the CRM are kept. Its real store and architects are left out, its
 * community tab becomes an ordinary stores page, its "drop your city and phone number" becomes a message to the store,
 * by text or WhatsApp (which gives the number and the shopper's consent at once), a reminder the evening before is
 * added, and its "come for the kicks, stay for the coffee" is dropped.
 */
export const apparelStoreEventsAndCafe: JourneyPage = {
  slug: "apparel-store-events-and-cafe",
  seo: {
    title: "Bring shoppers to your store’s café, events and run club",
    description:
      "On your stores page, Crossword tells shoppers about a store, its café and this week’s events, and signs them up for runs and music nights by text or WhatsApp.",
  },
  h1: "Turn shoppers into regulars at your stores",
  answer:
    "On your stores page, Crossword’s Ask AI questions offer to tell shoppers about each store, its café and what’s on this week. It answers from your own store details and events calendar. When the shopper wants to join a run or a music night, it signs them up by text or WhatsApp and reminds them the evening before.",
  moment: {
    trigger: "On a Thursday evening, a shopper in Denver’s Five Points opens Stillblock’s stores page.",
    state: "Wants to meet other sneaker fans, and is curious about the RiNo store.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
    },
    badges: ["Bestseller"],
    inline: { title: "", at: "stores" },
    // Under the heading, the questions shoppers ask about the stores, each opening the chat.
    askBlock: ["What’s at RiNo?", "What’s at South Broadway?", "What’s on this week?", "When’s the next drop?"],
    stores: {
      title: "Four stores, one club",
      intro: "Every store has a café. Most weekends there’s a run, a music night or a show.",
      list: [
        { name: "RiNo", street: "Larimer & 27th", has: "Terrace café · Garden stage", hours: "11 AM to 9 PM", look: { floors: 3, tone: "#4a5578", extra: "terrace" } },
        { name: "South Broadway", street: "Broadway & Bayaud", has: "Café · Listening room", hours: "11 AM to 9 PM", look: { floors: 2, tone: "#cf6d4f", extra: "arches" } },
        { name: "LoHi", street: "15th & Central", has: "Café · Courtyard", hours: "10 AM to 9 PM", look: { floors: 1, tone: "#7fae93", extra: "tree" } },
        { name: "Cherry Creek", street: "2nd & Fillmore", has: "Café · Gallery", hours: "11 AM to 9 PM", look: { floors: 2, tone: "#deab45", extra: "balcony" } },
      ],
    },
    context: "Store visit · RiNo",
    placeholder: "Ask about a store or an event",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the store's details, this week's events, then the run club joined by text.
    loop: { steps: [1, 2, 3], pace: 0.83 },
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        3: { caption: "They tap Join Sunday’s run. WhatsApp opens with the message written, and they send it. The store confirms the time and place." },
        5: { caption: "They tap I’ll be there. Their name is on the list at the front desk, and the sign-up is saved in Stillblock’s CRM." },
      },
    },
    steps: [
      {
        caption: "On a Thursday evening, a shopper in Denver’s Five Points opens Stillblock’s stores page. Under the heading, Crossword’s Ask AI block lists questions about the stores and what’s on.",
        page: { screen: "stores" },
        time: "7:40 PM",
        hold: 2400,
      },
      {
        caption: "RiNo is the store nearest them, so they tap What’s at RiNo? The chat opens with what’s there and when it’s open.",
        tap: "What’s at RiNo?",
        shopper: "What’s at RiNo?",
        agent: "RiNo is our biggest store. Here’s what’s there:",
        card: {
          type: "note",
          title: "Stillblock RiNo, Larimer & 27th",
          lines: ["Three floors of sneakers and clothes", "A café on the roof terrace", "A garden with a small stage for events", "Open 11 AM to 9 PM, every day"],
        },
        chips: ["What’s on this week", "The café menu"],
        page: { panel: "open" },
        hold: 3000,
      },
      {
        caption: "They ask what’s on. The chat lists this week’s events at that store.",
        tap: "What’s on this week",
        agent: "Here’s what’s on at RiNo:",
        card: {
          type: "note",
          title: "This week at RiNo",
          lines: ["Friday, 7 PM: a sneaker art show opens", "Saturday, 7 PM: vinyl night on the terrace", "Sunday, 6:30 AM: run club, a 5K, then coffee"],
        },
        chips: ["Join Sunday’s run", "The café menu"],
        hold: 3200,
      },
      {
        caption: "They tap Join Sunday’s run. Messages opens with the text written, and they send it. The store confirms the time and place.",
        tap: "Join Sunday’s run",
        shopper: "Count me in for Sunday’s run club at RiNo",
        agent: "You’re in! Meet us at the front steps at **6:30\u00a0AM** on Sunday for an easy 5K on the river trail, with coffee on the terrace after. I’ll remind you on Saturday evening.",
        page: { screen: "messages", panel: "closed" },
        day: "Thursday",
        time: "7:43 PM",
      },
      {
        caption: "On Saturday evening the reminder arrives, with a way to say they can’t make it.",
        agent: "See you tomorrow at **6:30\u00a0AM** at Stillblock RiNo. Bring water, and stay for coffee on the terrace.",
        chips: ["I’ll be there", "I can’t make it"],
        day: "Saturday",
        time: "7:00 PM",
      },
      {
        caption: "They reply 1. Their name is on the list at the front desk, and the sign-up is saved in Stillblock’s CRM.",
        shopper: "1",
        agent: "Great, you’re on the list. See you on the steps!",
        time: "7:02 PM",
        hold: 2400,
      },
    ],
  },
  value: {
    shopper: [
      "What each store has, and when it’s open, before they make the trip.",
      "This week’s events at the store near them.",
      "A place at the run club in one message, with a reminder the evening before.",
    ],
    brand: [
      "More people at your store events, signed up from your website.",
      "A reason to visit between drops: the café, music nights and runs.",
      "Each sign-up in your CRM, with the shopper’s phone number.",
    ],
  },
  steps: [
    {
      title: "It opens on the stores page",
      body: "Under your stores page’s heading, Crossword’s Ask AI questions offer to tell shoppers about each store, its café and what’s on. A tap opens the chat with the answer.",
    },
    {
      title: "It answers from your details",
      body: "Each store’s hours and what it has come from the details you keep, so the answer matches what the shopper will find there.",
    },
    {
      title: "It lists what’s on",
      body: "This week’s events come from your calendar, by store: runs, music nights, shows and launches, each with its day and time.",
    },
    {
      title: "It signs them up",
      body: "One tap opens the shopper’s texts or WhatsApp with the message written. Crossword confirms the time and place, sends a reminder and saves the sign-up to your CRM.",
    },
  ],
  agents: {
    cluster: "drops",
    specialist: "Community concierge",
    role: "Tells shoppers about your stores, their cafés and events, and signs them up for runs and music nights.",
    partners: [
      {
        name: "Store concierge",
        role: "Says what’s in stock at the store before the shopper visits, and holds their size to try on.",
      },
      {
        name: "Drop concierge",
        role: "Takes questions about launch dates and runs the queue on launch day.",
      },
    ],
  },
  voices: {
    ask: "What’s on at your store this weekend?",
    replies: [
      {
        brand: "stillblock",
        text: "Vinyl night on the RiNo roof terrace on Saturday at 7, and the run club on Sunday at 6:30 AM. Want a spot on the run?",
      },
      {
        brand: "sera-vale",
        text: "On Saturday afternoon our Larimer Square atelier holds a session on printing silk scarves by hand. There are twelve places. May I keep one for you?",
      },
      {
        brand: "mileward",
        text: "Sunday, 6 AM: a 6-mile tempo run on the Boulder Creek Path at 8:30 per mile. Saturday, 7 AM: an easy 3 miles for new runners. Which one?",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your stores page, under its heading",
      when: ["Taps a question in the Ask Block on your stores page", "Asks about a store, its café or an event in the chat"],
    },
    welcome: "Thinking of a visit? I can tell you about each store, its café and what’s on this week.",
    starters: ["What’s at RiNo?", "What’s at South Broadway?", "What’s on this week?", "When’s the next drop?"],
    proactive: [
      {
        when: "The shopper asks about the café",
        says: "The café on our RiNo roof terrace serves pour-over coffee, espresso and baked goods, 11 AM to 9 PM every day.",
      },
      {
        when: "The shopper asks about runs or music nights",
        says: "We run from RiNo every other Sunday, and host music nights most weekends at RiNo and South Broadway. Which store is nearest you?",
      },
      {
        when: "The shopper taps Join Sunday’s run",
        says: "You’re in! Meet us at the front steps at 6:30 AM on Sunday for an easy 5K on the river trail, with coffee on the terrace after. I’ll remind you on Saturday evening.",
      },
    ],
    goal: "The shopper comes to a store event, and comes back.",
    handoff:
      "Sign-ups go to your CRM with the shopper’s number and the event. Questions about stock at a store go to the store concierge, and launch dates to the drop concierge.",
    platforms: ["The Ask Block on your stores page, on desktop and phone", "Your site’s chat", "iMessage and WhatsApp, from your business number"],
    data: ["Each store’s hours and what it has", "Your events calendar, by store", "The café’s menu and hours", "Your CRM, to save sign-ups"],
    controls: ["Which stores and events it talks about", "How far ahead it lists events", "When the reminder goes out", "Its tone, and the words it uses and avoids"],
  },
  related: ["apparel-reserve-in-store", "apparel-four-hour-store-hold", "apparel-care-tips-and-drops"],
  faq: [
    {
      q: "Where do the store details come from?",
      a: "From the details you keep for each store: its hours and what it has, such as a café or a stage. Change them once, and every answer changes with them.",
    },
    {
      q: "Where do the events come from?",
      a: "From your events calendar: runs, music nights, shows and launches, each with its store, day and time. Crossword lists only what’s in it.",
    },
    {
      q: "How do shoppers sign up?",
      a: "One tap opens the shopper’s texts or WhatsApp with the message written. When they send it, Crossword confirms the time and place, and saves the sign-up to your CRM with their number.",
    },
    {
      q: "Does it send reminders?",
      a: "Yes, one the evening before, with buttons to say they’re coming or can’t make it. You choose when it goes out.",
    },
    {
      q: "Can it answer questions about the café?",
      a: "Yes, from the menu and hours you share, such as what the café serves and when it opens. It doesn’t take café orders.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team gathers your store details and events calendar, writes the questions and replies with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
