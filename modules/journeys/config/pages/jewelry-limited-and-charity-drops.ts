import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry TOFU-06, limited and charity drops (the board's "Limited Edition, Holiday Drop & Charity Collection Queue",
 * its "Limited Drop & Charity Release Concierge", run by its Limited Drop Concierge, AGENT-LAUNCH-01): Keepside's
 * Holiday Wishbone Bangle went on sale on Giving Tuesday, 2,000 made, with $10 of each for the Birthday Porch, a Denver
 * nonprofit that leaves birthday boxes for kids in foster care. On a Saturday morning, a school counselor in Denver's
 * Skyland taps Keepside's Instagram post about it. A banner counts what's left, live, and the silver tone swatch is
 * crossed out. Crossword's AI summary under the add-to-bag button says how many are left in gold tone, when silver
 * sold out, where the $10 goes and that it's final sale. Their mom only wears silver: they tap Silver tone, and the
 * button offers a message if one comes back. Before they sign up, Show more unfolds what the bangles have raised and
 * when Keepside pays it. On WhatsApp, Keepside says it won't make more, but a cancelled order can free one, held
 * for the first in line for a day. At 3:42 PM one comes back, and they buy it. Shown on Keepside; every brand,
 * product, person and charity is made up.
 *
 * Kept from the board: the banner's live stock with no timers, and its charity line; the welcome; its chips, as the
 * setup's starters; the charity's purpose and the final sale, said up front; the holiday returns window, as a
 * proactive line; the waitlist for a piece that sells out; and the hand-offs. Changed: the board's real charities
 * become the made-up Birthday Porch, and its finish names Keepside's gold and silver tone; its "100% purpose-led" says
 * what each bangle gives instead, in dollars, with the total and when it's paid; its VIP early access and double
 * points go (Keepside has neither); and the waitlist offers a piece back from a cancelled order, never a remake, as
 * a limited run isn't made again. So the banner has no switch for restock alerts, and the count holds still while the
 * summary that quotes it is on screen.
 */
export const jewelryLimitedAndCharityDrops: JourneyPage = {
  slug: "jewelry-limited-and-charity-drops",
  seo: {
    title: "Sell a limited or charity drop with live stock and clear rules",
    description:
      "When a shopper opens a limited or charity piece, Crossword counts what’s left live, says where the charity money goes and that it’s final sale, and runs a fair waitlist on WhatsApp.",
  },
  h1: "Sell a limited or charity drop with honest stock and no surprise about returns",
  answer:
    "When a shopper opens a limited or charity piece, Crossword’s summary under the add-to-bag button counts what’s left, live and with no timers, and says where the charity money goes and that charity pieces are final sale. When a finish sells out, it puts them on a waitlist by WhatsApp or text, and offers them the next piece that comes back.",
  moment: {
    trigger: "On a Saturday morning in Denver’s Skyland, a school counselor taps Keepside’s Instagram post about its Holiday Wishbone Bangle.",
    state: "Wants one for their mom, who only wears silver. Wants to know what’s really left, and where the $10 for charity goes.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-wishbone-bangle",
    sizes: {
      label: "Finish",
      options: ["Gold tone", "Silver tone"],
      swatches: { "Gold tone": "#d9ad3c", "Silver tone": "#c3c7cc" },
      guide: "Will it fit?",
    },
    badges: ["Limited edition", "$10 to charity"],
    // Storybook's AI Summary under the add-to-bag button, written from the live stock, and what Show more unfolds to.
    inline: {
      title: "",
      kind: "summary",
      at: "bag",
      unfold: {
        title: "Where your $10 goes",
        points: [
          "The Birthday Porch leaves birthday boxes for kids in foster care across Denver: a cake mix, candles, a card and a gift.",
          "$10 of each $38 bangle, up to $20,000: $16,140 so far.",
          "We pay it on the 1st of each month, and post the receipts on our Giving page.",
          "Final sale: charity pieces can’t be returned or exchanged.",
        ],
      },
    },
    // The banner counts the run live; on desktop its line after the count is the charity's, in place of shipping.
    edition: { name: "Holiday Wishbone Bangle", made: 2000, left: 386, ships: "$10 of each to the Birthday Porch" },
    waitlist: "Text me if one comes back",
    app: "whatsapp",
    placeholder: "Ask about the Wishbone Bangle",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: Silver tone tapped under the summary, where the $10 goes, and a silver one back from a cancelled
    // order.
    loop: { steps: [2, 3, 5], pace: 0.8 },
    // The still frame: where the $10 goes, unfolded under the waitlist button, the banner's count above.
    poster: 3,
    // The words that change when the messages come by WhatsApp (see forApp).
    whatsapp: {
      waitlist: "Message me if one comes back",
      steps: {
        2: {
          caption:
            "Their mom only wears silver. They tap Silver tone: it’s sold out, so the add-to-bag button offers a WhatsApp message if one comes back.",
        },
        4: {
          caption:
            "They tap the button. WhatsApp opens with the message written, and they send it. Keepside answers at once: it won’t make more, but if a silver one comes back from a cancelled order, they’ll hear first, and it’s held for them for a day.",
          tap: "Message me if one comes back",
          shopper: "Message me if the Wishbone Bangle in silver tone comes back",
        },
        6: { caption: "They tap Buy it. Keepside’s bag opens with the silver one in it, at $38." },
      },
    },
    steps: [
      {
        caption:
          "Keepside’s Holiday Wishbone Bangle went on sale on Giving Tuesday: 2,000 made, with $10 of each for the Birthday Porch, a Denver nonprofit. On Saturday morning, a school counselor in Denver’s Skyland taps Keepside’s Instagram post about it. A banner counts what’s left, live, and the silver tone swatch is crossed out.",
        page: { items: 0, size: "Gold tone", soldOut: ["Silver tone"] },
        time: "10:12 AM",
        hold: 2400,
      },
      {
        caption:
          "A moment later, Crossword’s AI summary appears under the add-to-bag button, written from the live stock: what’s left in gold tone, when silver tone sold out, where $10 of each goes, and that it’s final sale.",
        agent:
          "**386 of 2,000 left** in gold tone, counted live. Silver tone sold out at 9:40 this morning. **$10 of each** goes to the Birthday Porch, and like all our charity pieces, it’s **final sale**.",
        page: { fit: "ask" },
        hold: 3600,
      },
      {
        caption: "Their mom only wears silver. They tap Silver tone: it’s sold out, so the add-to-bag button offers a text if one comes back.",
        tap: "Silver tone",
        page: { product: "keepside-wishbone-bangle-silver", size: "Silver tone", bag: "waitlist" },
        time: "10:13 AM",
        hold: 2600,
      },
      {
        caption:
          "Before they sign up, they tap Show more. The summary unfolds to what the Birthday Porch does, what the bangles will raise and have raised so far, when Keepside pays it, and the final sale again, in plain words.",
        tap: "Show more",
        page: { fit: "done" },
        time: "10:14 AM",
        hold: 3600,
      },
      {
        caption:
          "They tap the button. Messages opens with the text written, and they send it. Keepside answers at once: it won’t make more, but if a silver one comes back from a cancelled order, they’ll hear first, and it’s held for them for a day.",
        tap: "Text me if one comes back",
        shopper: "Text me if the Wishbone Bangle in silver tone comes back",
        agent:
          "You’re on the list for the **Wishbone Bangle in silver tone**. We won’t make more, but if one comes back from a cancelled order, you’ll hear here first, and we’ll hold it for you for 24 hours.",
        page: { screen: "messages" },
        day: "Saturday",
        time: "10:15 AM",
        hold: 3000,
      },
      {
        caption: "At 3:42 PM, Keepside writes again: a silver one has come back from a cancelled order, held for them until the same time tomorrow. It’s still final sale, with $10 for the Birthday Porch.",
        agent:
          "Good news: a **silver tone Wishbone Bangle** just came back from a cancelled order, and it’s held for you until 3:42 PM tomorrow. As with every one, $10 goes to the Birthday Porch, and it’s final sale.",
        link: { title: "Wishbone Bangle, held for you", product: "keepside-wishbone-bangle-silver", button: "Buy it" },
        time: "3:42 PM",
        hold: 3600,
      },
      {
        caption: "They tap the link. Keepside’s bag opens with the silver one in it, at $38.",
        tap: "Wishbone Bangle, held for you",
        page: { screen: "site", fit: "hidden", soldOut: [], bag: "ready", cart: "open", items: 1, left: 142 },
        time: "3:43 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The real count, with no timer to rush them.",
      "Where the charity money goes, in dollars, before they buy.",
      "A fair place in line when a finish sells out.",
    ],
    brand: [
      "Limited runs that sell out without fake urgency.",
      "No surprise after the holidays about what can’t come back.",
      "A cancelled piece goes to the next person on the list, not back on the shelf for whoever looks first.",
    ],
  },
  steps: [
    {
      title: "It reads live stock",
      body: "Crossword reads each finish’s stock from your store as orders come in. The banner and the summary under the button count what’s left, with no timers.",
    },
    {
      title: "It explains the cause",
      body: "The summary says where each piece’s charity money goes, in dollars, the most the run will raise, what it has raised so far and when you pay it.",
    },
    {
      title: "It says the rules up front",
      body: "Before anyone buys, it says which pieces are final sale, and how long holiday orders can come back.",
    },
    {
      title: "It keeps a fair waitlist",
      body: "When a finish sells out, it signs people up by WhatsApp or text. A piece back from a cancelled order goes to the first in line, held for a day.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Drop concierge",
    role: "Counts what’s left of a limited run, explains where its charity money goes, and says up front what’s final sale.",
    partners: [
      {
        name: "Waitlist specialist",
        role: "Takes over when a finish sells out: signs people up, and offers each piece that comes back to the next in line.",
      },
      {
        name: "Checkout agent",
        role: "Takes over at the bag: what arrives before the holidays, and which pieces can come back.",
      },
    ],
  },
  voices: {
    ask: "Will you make more?",
    replies: [
      {
        brand: "keepside",
        text: "We won’t! These 2,000 are all there’ll be. A few orders get cancelled, though, so I can message you first if one comes back.",
      },
      {
        brand: "orewild",
        text: "Not this design. Ruth and Dev hammer each piece at their bench, and a run ends when they move on. I can tell you when their next pieces are out.",
      },
      {
        brand: "arvell",
        text: "Not this ring. Each one in the run has its own diamond and grading report. If one comes back unworn, the first on our list hears first.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your limited, holiday and charity product pages, on desktop and phone",
      when: ["The visitor opens a piece from a limited run or a charity drop", "Its stock changes while they’re on the page"],
    },
    welcome: "Here for the Wishbone Bangle? Here’s what’s left, counted live, and everything to know before it’s gone.",
    starters: ["How many are left?", "Where does the $10 go?", "Can I return it?"],
    proactive: [
      {
        when: "The visitor opens a limited or charity piece",
        says: "386 of 2,000 left in gold tone, counted live. Silver tone sold out at 9:40 this morning. $10 of each goes to the Birthday Porch, and like all our charity pieces, it’s final sale.",
      },
      {
        when: "A finish they look at sells out",
        says: "Silver tone just sold out. We won’t make more, but if one comes back from a cancelled order, I can message you first and hold it for you for 24 hours.",
      },
      {
        when: "The visitor asks about returns on a gift, between Nov 1 and Dec 15",
        says: "Gifting early? Orders placed Nov 1 to Dec 15 can be returned or exchanged until Jan 15. Charity and engraved pieces are final sale.",
      },
      {
        when: "A piece comes back from a cancelled order",
        says: "Good news: a silver tone Wishbone Bangle just came back from a cancelled order, and it’s held for you until 3:42 PM tomorrow.",
      },
    ],
    goal: "The shopper buys before it sells out, with no surprise about returns.",
    handoff:
      "A finish that sells out goes to the waitlist specialist, who keeps the list in the order people joined and offers each piece that comes back. Questions on delivery and returns go to the checkout agent at the bag.",
    platforms: ["Your product pages, on desktop and phone", "WhatsApp and text messages", "Your site’s bag and checkout"],
    data: [
      "Live stock for each finish, from your store",
      "Each limited run’s size and launch day",
      "The charity, what each piece sends it, the most the run will raise, and what it has raised so far",
      "Your final-sale rules and holiday returns window",
      "The waitlist, in the order people joined",
    ],
    controls: [
      "Which pieces count as limited or charity pieces",
      "What the summary says about stock, the charity and returns",
      "How long a piece that comes back is held",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-limited-shade-launch", "apparel-drop-day-queue", "jewelry-styling-video-to-stack"],
  faq: [
    {
      q: "Where does the stock count come from?",
      a: "From your store, as orders come in: the banner and the summary count what’s left of each finish. Crossword never shows a timer, or a count it can’t back.",
    },
    {
      q: "How does it explain the charity part?",
      a: "From what you give it: the charity and what it does, what each piece sends it, the most the run will raise, what it has raised so far and when you pay. It says those in dollars, and says up front if charity pieces are final sale.",
    },
    {
      q: "What happens when a finish sells out?",
      a: "Shoppers can join the waitlist by WhatsApp or text. When a piece comes back from a cancelled order, the first in line gets a message and a hold on it, a day unless you choose otherwise, before it goes to the next.",
    },
    {
      q: "Will it hint that more are coming?",
      a: "No. It says what you’ve decided: a limited run that won’t be made again, or a restock with its date. It never hints at more to make a sale.",
    },
    {
      q: "Does it know our holiday returns window?",
      a: "Yes. It knows your window (orders from Nov 1 to Dec 15 that can come back until Jan 15, say) and the pieces it leaves out, like charity or engraved ones, and says so before they buy.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team links your live stock, writes the summary and the waitlist messages with you, sets up your charity’s figures and your returns rules, tests the journey, then turns it on for your next drop. Your part is about 30 minutes a week.",
    },
  ],
};
