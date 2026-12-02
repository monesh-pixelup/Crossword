import type { JourneyPage } from "../../lib/types";

/**
 * Beauty TOFU-06, a limited shade launch (the board's "Seasonal Drop & Discovery Launch Queue", its "Seasonal Launch &
 * Limited-Edition Concierge", run by its Launch & Drop Concierge, AGENT-LAUNCH-01): Melloa's Winter Edit, three new
 * shades of Petal Flush, 3,000 bottles in all, goes on sale at noon on a Thursday. An hour in, a pharmacist in Denver's
 * Lincoln Park opens Fig on their lunch break. A banner counts down what's left and says orders ship within 3 business
 * days, and beside the shade the page says only 9 are left. Crossword's message over the chat button says Fig is
 * selling fastest and comes in the edition's minis too. They ask which to get, and the chat sets the full size beside
 * the minis. Before they choose, the last Fig bottles sell: the swatch fades, the button offers a text when it's back,
 * and the chat says so at once, offering a text first if Fig comes back, or Fig in the minis now. They text to join the
 * list; Melloa's answer links the minis, whose page shows their restock alerts on, and they add the set to the bag.
 * Shown on Melloa; every brand, product, person and number is made up.
 *
 * The board's live banner (stock left, time to ship, a restock switch), its three chips, its stock and shipping check,
 * its sell-out caught mid-visit with an instant sign-up, and its concierge are kept. Its examples are hairbrushes (an
 * acetate edition, a holiday mini), so the edition becomes three winter shades of Melloa's blush and the holiday mini a
 * set of three minis. Its welcome (a weight-loss clinic's) and its hand-offs (to intake for BMI and blood markers, and
 * to a safety screen) were pasted from a clinic's card, so both are written for the launch. Its sign-up by WhatsApp
 * number or email becomes one text or WhatsApp message, which gives the store the number with consent. Its craft story
 * is the message's second button and the setup's, and its early access for members is in the questions, not the demo.
 * The chat never promises a restock: Fig may come back, and the list hears first if it does.
 */
export const beautyLimitedShadeLaunch: JourneyPage = {
  slug: "beauty-limited-shade-launch",
  seo: {
    title: "Show what’s left of a limited makeup launch, with minis and restock texts",
    description:
      "On a limited launch, Crossword counts down what’s left of each shade, offers minis when one runs low, and takes restock sign-ups by text or WhatsApp as soon as a shade sells out.",
  },
  h1: "Show what’s left of a launch, and keep the fans who miss a shade",
  answer:
    "On a limited launch, Crossword shows each shopper what’s left: a banner counts the edition down, and the page says when a shade is nearly gone. Its message offers to compare the full size with a set of minis. If the shade sells out while they look, Crossword says so at once and offers a text when it’s back, or the minis now.",
  moment: {
    trigger: "At 1:04 PM on a Thursday, an hour after Melloa’s Winter Edit went on sale, a pharmacist in Denver’s Lincoln Park opens Petal Flush in Fig. Only 9 bottles are left.",
    state: "Wants Fig before it’s gone, but isn’t sure about a full bottle of a shade they’ve never tried.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-petal-flush-fig",
    sizes: {
      label: "Shade",
      options: ["Ember", "Fig", "Frost"],
      swatches: { Ember: "#b0442f", Fig: "#7a2e4a", Frost: "#e3a1b0" },
      guide: "Find your shade",
      stock: { Ember: 377, Fig: 9, Frost: 820 },
    },
    badges: ["Limited edition", "Vegan"],
    inline: { title: "" },
    edition: { name: "Winter Edit", made: 3000, left: 1206, ships: "Ships within 3 business days", alerts: "Restock alerts" },
    // A few seconds in, Crossword's message rises over the chat's orb, with the board's first two chips.
    nudge: { text: "Fig is selling fastest today:\njust 9 bottles left. It comes in the Winter Edit Minis too.", ctas: ["Full or minis?", "What’s Fig like?"], at: 1 },
    waitlist: "Text me when it’s back",
    context: "Winter Edit · Petal Flush · Fig",
    placeholder: "Ask about the Winter Edit",
    note: "Free shipping over $40",
    // The hero's loop: from the message over the orb, the two side by side, Fig selling out, and the text that joins
    // the list.
    loop: { steps: [2, 3, 4], pace: 0.8 },
    // The still frame: Fig sold out on the page, and the chat offering a text or the minis.
    poster: 3,
    // The words that change when the messages come by WhatsApp (see forApp).
    whatsapp: {
      waitlist: "Message me when it’s back",
      steps: {
        3: {
          caption:
            "Before they choose, the last 9 bottles of Fig sell. Its swatch fades, the count drops, and the add-to-bag button now offers a WhatsApp message when it’s back. The chat says so at once, and offers to message them first if Fig comes back, or Fig in the minis now.",
          agent: "**Fig in full size just sold out**, sorry: the last 9 went this minute. If we make more, I’ll message you on WhatsApp before it goes back on sale. Fig is still in the minis, **$30** for all three.",
          chips: ["Message me first", "Add the minis · $30"],
        },
        4: {
          caption: "They tap Message me first. WhatsApp opens with the message written, and they send it. Melloa answers at once, with a link to the minis.",
          tap: "Message me first",
          shopper: "Message me if Petal Flush in Fig comes back",
        },
        5: { caption: "They tap See the minis, and the minis’ page opens. The chat steps aside, and in the banner their restock alerts are now on." },
      },
    },
    steps: [
      {
        caption:
          "At noon on a Thursday, Melloa’s Winter Edit went on sale: three new shades of Petal Flush, 3,000 bottles in all. At 1:04 PM, a pharmacist in Denver’s Lincoln Park opens Fig on their lunch break. A banner counts what’s left of the edition, and beside Fig the page says only 9 are left.",
        page: { items: 0, size: "Fig" },
        time: "1:04 PM",
        hold: 2400,
      },
      {
        caption: "A few seconds in, Crossword’s message rises over the chat button: Fig is selling fastest, with 9 bottles left, and it comes in the edition’s minis too.",
        page: { left: 1199 },
        hold: 3000,
      },
      {
        caption: "They ask which to get. The chat sets the two side by side: Fig alone in a full 8 ml bottle for $24, or all three shades in 3 ml minis for $30.",
        tap: "Full or minis?",
        agent: "Full size gives you more Fig; the minis let you try all three shades first.",
        card: {
          type: "compare",
          products: ["melloa-petal-flush-fig", "melloa-winter-minis"],
          rows: [
            { label: "Shades", values: ["Fig", "Ember, Fig and Frost"] },
            { label: "Size", values: ["8 ml", "3 ml each"] },
            { label: "Left", values: ["9 bottles", "Plenty"] },
          ],
        },
        chips: ["Fig, full size · $24", "The minis · $30"],
        page: { panel: "open", left: 1188 },
        time: "1:05 PM",
      },
      {
        caption:
          "Before they choose, the last 9 bottles of Fig sell. Its swatch fades, the count drops, and the add-to-bag button now offers a text when it’s back. The chat says so at once, and offers to text them first if Fig comes back, or Fig in the minis now.",
        agent: "**Fig in full size just sold out**, sorry: the last 9 went this minute. If we make more, I’ll text you before it goes back on sale. Fig is still in the minis, **$30** for all three.",
        chips: ["Text me first", "Add the minis · $30"],
        page: { soldOut: ["Fig"], bag: "waitlist", left: 1171 },
        hold: 3600,
      },
      {
        caption: "They tap Text me first. Messages opens with the text written, and they send it. Melloa answers at once, with a link to the minis.",
        tap: "Text me first",
        shopper: "Text me if Petal Flush in Fig comes back",
        // No-break spaces keep the names whole in the texts.
        agent: "You’re on the list for **Petal Flush in Fig**. If it comes back, you’ll hear here first, with a bottle held for you for 30 minutes. Fig is in the **Winter Edit Minis** too, and they’re still in stock:",
        link: { title: "Winter Edit Minis", product: "melloa-winter-minis", button: "See the minis" },
        page: { screen: "messages" },
        day: "Thursday",
        time: "1:06 PM",
        hold: 3000,
      },
      {
        caption: "They tap the link, and the minis’ page opens. The chat steps aside, and in the banner their restock alerts are now on.",
        tap: "Winter Edit Minis",
        page: { screen: "site", product: "melloa-winter-minis", panel: "closed", bag: "idle", alerts: true, left: 1150 },
        time: "1:06 PM",
        hold: 2600,
      },
      {
        caption: "They tap Add to bag, and the bag opens with the minis: all three shades, Fig among them, for $30.",
        tap: "Add to bag",
        page: { cart: "open", items: 1 },
        time: "1:07 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "What’s left of each shade, as it sells, with no guessing.",
      "A way to try the shade that sold out, in the minis.",
      "First word, and a bottle held for them, if the shade comes back.",
    ],
    brand: [
      "Launch-day sales that go on when a shade sells out.",
      "Fewer launch-day questions about what’s left and when it ships.",
      "A list of who wants which shade, before you plan the next batch.",
    ],
  },
  steps: [
    {
      title: "It shows what’s left",
      body: "Your edition’s banner counts down what’s left as orders come in and says how soon orders ship. Beside each shade, the page says when ten or fewer are left.",
    },
    {
      title: "It speaks first",
      body: "When a shopper opens a shade that’s running low, Crossword’s message over the chat button says so, and offers to compare the full size with the minis.",
    },
    {
      title: "It catches the sell-out",
      body: "If the shade sells out while the shopper is on its page, Crossword tells them at once. The add-to-bag button and the chat offer a text when it’s back, and the chat offers the minis now.",
    },
    {
      title: "It signs them up",
      body: "The shopper joins the list with one text or WhatsApp message. If the shade comes back, they hear first, with a bottle held for them for 30 minutes.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Launch concierge",
    role: "Counts down what’s left of a limited launch, offers the minis when a shade runs low, and takes sign-ups for restock texts when one sells out.",
    partners: [
      {
        name: "Shade specialist",
        role: "Takes over when the shopper asks which of the new shades suits their skin.",
      },
      {
        name: "Checkout agent",
        role: "Takes the bag to payment, and says how long the edition takes to ship before the shopper picks a delivery speed.",
      },
    ],
  },
  voices: {
    ask: "Will it come back once it sells out?",
    replies: [
      {
        brand: "melloa",
        text: "Maybe! If we make more, you’ll hear first. Text us to join the list, and we’ll hold a bottle for you for 30 minutes.",
      },
      {
        brand: "doseline",
        text: "This batch is limited. If we make another, the restock list is told first, with a 30-minute hold. You can join it by text.",
      },
      {
        brand: "swayloom",
        text: "Could be! Limited runs sometimes come back. Join the list by text, and if it does, we’ll hold one for you for 30 minutes.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The pages of a limited edition or a seasonal launch, on desktop and phone",
      when: ["The shopper opens a shade with ten or fewer left", "A shade sells out while the shopper is on its page"],
    },
    welcome: "Hi! The Winter Edit is moving fast, and I can see what’s left of each shade. Want to compare the full size with the minis, or a text if a shade sells out?",
    starters: ["Full or minis?", "What’s Fig like?", "Text me if it sells out"],
    proactive: [
      {
        when: "The shopper opens a shade with ten or fewer left",
        says: "Fig is selling fastest today: just 9 bottles left. It comes in the Winter Edit Minis too.",
      },
      {
        when: "The shopper asks what Fig is like",
        says: "A deep berry with cool undertones and a soft sheen. One dot gives a sheer flush, and a second builds it up.",
      },
      {
        when: "The shopper picks express shipping at checkout",
        says: "Winter Edit orders take up to 3 business days to pack, even with express shipping, so express speeds it up only once it ships.",
      },
      {
        when: "A shade sells out while the shopper is on its page",
        says: "Fig in full size just sold out, sorry: the last 9 went this minute. If we make more, I’ll text you before it goes back on sale. Fig is still in the minis.",
      },
      {
        when: "The shopper texts to hear when it’s back",
        says: "You’re on the list for Petal Flush in Fig. If it comes back, you’ll hear here first, with a bottle held for you for 30 minutes.",
      },
    ],
    goal: "The shopper buys a Winter Edit shade or the minis, and joins the list for a shade that sold out.",
    handoff:
      "A question on which shade suits their skin goes to the shade specialist. The bag’s agent takes over at checkout. Each sign-up goes to your restock list, with the shade and the time they joined.",
    platforms: ["Your product pages, with the edition’s banner, on desktop and phone", "Your chat", "iMessage and WhatsApp, from your business number"],
    data: [
      "Live stock for each shade, as orders come in",
      "Which products are in the edition, and how many you made",
      "How long orders take to pack and ship",
      "Your business number for iMessage and WhatsApp",
    ],
    controls: [
      "When the banner shows, and how few left counts as low",
      "What it offers when a shade sells out, such as the minis or another shade",
      "How long a bottle is held when a shade comes back, and who in line hears first",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-sold-out-size-waitlist", "apparel-drop-day-queue", "beauty-creator-look-matcher"],
  faq: [
    {
      q: "Where does the banner’s count come from?",
      a: "From your store’s stock, live. Crossword counts down what’s left of the edition as orders come in, and beside each shade the page says when ten or fewer are left. You choose what counts as low.",
    },
    {
      q: "What happens when a shade sells out during a visit?",
      a: "Crossword tells the shopper at once, on the page and in the chat. The shade’s swatch fades, the add-to-bag button offers a text when it’s back, and the chat offers what’s still in stock, such as the minis.",
    },
    {
      q: "Does the shopper have to type their number?",
      a: "No. The button, or the chat, opens Messages or WhatsApp with the message written, so joining takes one tap on send. That message gives you their number and their permission to write to them.",
    },
    {
      q: "Does it promise a restock?",
      a: "No. It says a shade may come back, never that it will. If you make more, or canceled orders free some, it tells the list first, in the order they joined, and holds a bottle for each shopper for 30 minutes.",
    },
    {
      q: "Can loyalty members shop the launch early?",
      a: "Yes, if you run early access. Crossword tells members when their window opens and greets them on the edition’s pages while it lasts.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your stock and your number for iMessage and WhatsApp, writes the banner and the messages with you, and tests the journey before launch day. Your part is about 30 minutes a week.",
    },
  ],
};
