import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry BOFU-06, the cart reminder with the saved ring size (the board's "WhatsApp / SMS Abandoned Cart & Gift-Quiz
 * Recovery", its "WhatsApp Cart & Gift Recovery Concierge", AGENT-WA-CART-01): at 7:55 PM on a Sunday, a high school
 * chemistry teacher in Denver's Congress Park lays a ring their girlfriend wears on Keepside's printable sizer. It
 * reads US 7, so they put the Birth Month Ring in US 7, with December's sky blue crystal, $32, in the bag for her
 * birthday on Friday, ask Keepside to send the bag to WhatsApp, and close the tab. 45 minutes later, Keepside messages
 * them: the ring and the size they measured, still in the bag, and three buttons. They ask if it will arrive by Friday.
 * Order tonight and it ships tomorrow, the chat says, but Standard takes 3 to 5 business days and could arrive Monday;
 * Express takes 1 to 2, by Wednesday, for $9.95. They pick Express, and the chat says Keepside swaps a wrong size free
 * until January 15. A link opens checkout with the size, Express and their address filled in, and they pay $44.88 with
 * Apple Pay. Every brand, product and person is made up.
 *
 * Kept from the board: its trigger (a bag left for 45 minutes after sizing a ring, with consent to messages), WhatsApp
 * first with texts beside it (the App switch), the message naming the exact piece and size, its welcome's offer of help
 * with sizing and delivery dates, its three quick replies cut to WhatsApp's 20 characters ("Double-Check Ring / Bangle
 * Size" is "Check the size", "Check Arrival Timing & Duties" is "Arrival date", "Complete Order (1-Tap Link)" is "Check
 * out"), its doubt answered in the thread ("Will it arrive by Friday?"), the link back to checkout with the bag as it
 * was left, its optional points line (in the setup) and its hand-offs: the sizing specialist (AGENT-SIZING-01), the
 * escalation agent for a custom length or engraving (AGENT-ESCALATE-01) and the order tracking concierge once paid
 * (AGENT-WISMO-01). Changed: its Moonstone Ring (US 7) is Keepside's Birth Month Ring in December's crystal, as
 * Keepside's crystals aren't moonstone or any other stone (16 CFR 23.25(b)); its duties go, as the ring ships within
 * Colorado; its shower question goes to the setup, with Keepside's answer from the ad landing page (steel under the
 * gold tone, so water won't hurt it). The sizer reading a ring that fits, not string or paper, follows GIA's "How to
 * Determine Ring Size" (read 3 Dec 2026), as on the ring sizing page. Mine alone: the shopper and the birthday,
 * Keepside's Express shipping and its price, and the free size swap until January 15 (Keepside's holiday returns
 * window).
 */
export const jewelryCartReminderWhatsapp: JourneyPage = {
  slug: "jewelry-cart-reminder-whatsapp",
  seo: {
    title: "WhatsApp cart reminders that keep the ring size and answer the date",
    description:
      "When a shopper leaves a ring in the bag after sizing it, Crossword messages them on WhatsApp or by text with the size, says whether it arrives in time, and links back to checkout.",
  },
  h1: "Remind shoppers of the ring in the size they measured, and get it there in time",
  answer:
    "When a shopper leaves a ring in the bag after measuring their size, Crossword messages them on WhatsApp or by text 45 minutes later. The message names the ring and the size, says plainly whether it arrives before their date and which shipping gets it there, and links back to checkout with the size, the shipping and their details filled in.",
  moment: {
    trigger: "45 minutes ago, a high school chemistry teacher in Denver’s Congress Park left Keepside’s Birth Month Ring in the bag, in the US 7 they measured.",
    state: "It’s for their girlfriend’s birthday on Friday, and they don’t know if it will arrive in time.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-birth-month-ring-december",
    sizes: { label: "Select size (US)", options: ["5", "6", "7", "8"], soldOut: ["6"] },
    badges: ["Birth months", "Gift box included"],
    inline: { title: "" },
    // The shopper asked Keepside to send the bag to WhatsApp, and agreed to messages; the board's journey runs there.
    app: "whatsapp",
    // The payment step that the link opens, with their address and the shipping they picked; under $85, Standard is
    // $4.95, and Express is Keepside's own.
    checkout: {
      address: "Home · Congress Park, Denver 80206",
      methods: [
        { label: "Standard", note: "3 to 5 business days", price: 4.95 },
        { label: "Express", note: "1 to 2 business days", price: 9.95 },
      ],
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: {
        order: "KS-42519",
        lines: ["Paid $44.88 with Apple Pay", "Ships tomorrow by Express, there by Wednesday", "Tracking by text once it ships"],
      },
    },
    context: "Birth Month Ring · December, US 7",
    placeholder: "Ask about sizes or delivery",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "At 7:55 PM on a Sunday, a high school chemistry teacher in Denver’s Congress Park lays a ring their girlfriend wears on Keepside’s printable sizer. It reads US 7, so they put the Birth Month Ring in US 7, with December’s sky blue crystal, $32, in the bag for her birthday on Friday. They ask Keepside to send the bag to WhatsApp, then close the tab.",
        },
        1: { caption: "45 minutes later, Keepside messages them on WhatsApp: the ring and the size they measured, still in the bag, and three buttons." },
        3: {
          caption:
            "They tap Yes, Express. The ring ships tomorrow in Keepside’s gift box, the chat says, and if US 7 is off, Keepside swaps the size free until January 15. A button opens checkout with it all filled in.",
        },
        4: {
          caption:
            "They tap Go to checkout. Keepside’s checkout opens on the payment step with their address and Express filled in, and they pick Apple Pay: $44.88 with shipping and tax.",
        },
        5: { caption: "They pay $44.88. The ring ships tomorrow by Express, and the tracking comes on WhatsApp." },
      },
      placed: ["Paid $44.88 with Apple Pay", "Ships tomorrow by Express, there by Wednesday", "Tracking on WhatsApp once it ships"],
    },
    // The hero's loop: the reminder with the size, the answer on Friday, then Express and the link to checkout.
    loop: { steps: [1, 2, 3], pace: 0.75 },
    // The still frame: the answer on whether it arrives by Friday.
    poster: 2,
    steps: [
      {
        caption:
          "At 7:55 PM on a Sunday, a high school chemistry teacher in Denver’s Congress Park lays a ring their girlfriend wears on Keepside’s printable sizer. It reads US 7, so they put the Birth Month Ring in US 7, with December’s sky blue crystal, $32, in the bag for her birthday on Friday. They ask Keepside to text them the bag, then close the tab.",
        page: { size: "7", cart: "open", items: 1 },
        time: "7:55 PM",
        hold: 2400,
      },
      {
        caption: "45 minutes later, Keepside texts them: the ring and the size they measured, still in the bag, and three choices.",
        agent:
          "Hi! Your **Birth Month Ring** in **US 7**, the size you measured, with December’s sky blue crystal, is still in your bag. Want help with the size or the arrival date before you check out?",
        card: { type: "product", product: "keepside-birth-month-ring-december", note: "In your bag · US 7" },
        chips: ["Check the size", "Arrival date", "Check out"],
        page: { screen: "messages", cart: "closed" },
        day: "Sunday",
        time: "8:40 PM",
        hold: 3400,
      },
      {
        caption:
          "Her birthday is Friday, so they ask if it will arrive in time. Order tonight and it ships tomorrow, the chat says, but Standard takes 3 to 5 business days and could arrive as late as Monday. Express takes 1 to 2: it’s with them by Wednesday, for $9.95.",
        shopper: "Her birthday’s Friday. Will it get here in time?",
        agent:
          "If you order tonight, it ships tomorrow. Standard takes 3 to 5 business days, so it could arrive as late as **Monday the 14th**. Express takes 1 to 2, so it’s with you by **Wednesday the 9th**, for $9.95. Want Express?",
        chips: ["Yes, Express", "Check the size"],
        time: "8:46 PM",
        hold: 4600,
      },
      {
        caption:
          "They reply 1. The ring ships tomorrow in Keepside’s gift box, the chat says, and if US 7 is off, Keepside swaps the size free until January 15. A link opens checkout with it all filled in.",
        shopper: "1",
        agent:
          "Express it is: the ring ships tomorrow in our gift box and reaches you by Wednesday. If US 7 is off once she tries it, we’ll swap the size free until January 15. Your bag is saved with Express, so checkout is one step.",
        link: { title: "Your bag: Birth Month Ring", product: "keepside-birth-month-ring-december", button: "Go to checkout" },
        time: "8:47 PM",
        hold: 4400,
      },
      {
        caption:
          "They tap the link. Keepside’s checkout opens on the payment step with their address and Express filled in, and they pick Apple Pay: $44.88 with shipping and tax.",
        tap: "Your bag: Birth Month Ring",
        page: { screen: "checkout", ship: "Express", pay: "Apple Pay" },
        time: "8:48 PM",
        hold: 3000,
      },
      {
        caption: "They pay $44.88. The ring ships tomorrow by Express, and the tracking comes by text.",
        tap: "Pay $44.88",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The ring, in the size they measured, waiting in the app they already use.",
      "A straight answer on whether it arrives in time, and what would make sure.",
      "One tap back to checkout, with the size and the shipping kept.",
    ],
    brand: [
      "Orders won back from bags left after sizing a ring.",
      "Fewer gifts that miss the day, and fewer size swaps after.",
      "Express offered only when the date needs it.",
    ],
  },
  steps: [
    {
      title: "It sees the left bag",
      body: "When a shopper who measured a ring, built a charm stack or took your gift quiz leaves the bag for 45 minutes, with consent to messages, Crossword sends one message, on WhatsApp or by text.",
    },
    {
      title: "It names what they chose",
      body: "The message names the piece, the size they measured and the details they picked, with three buttons: check the size, the arrival date, or check out.",
    },
    {
      title: "It answers in the thread",
      body: "Questions on size, delivery dates or care get answers from your sizing guide, shipping rules and product notes. When a date is close, it says which shipping gets there in time.",
    },
    {
      title: "It opens checkout as they left it",
      body: "A link opens checkout with the size, the shipping they picked and their details filled in, and the order tracking concierge takes over once it’s paid.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Cart reminder concierge",
    role: "Messages shoppers who left a piece in the bag after sizing or building it, answers size and delivery questions in the thread, and links back to checkout as they left it.",
    partners: [
      {
        name: "Sizing specialist",
        role: "Takes a deeper ring or wrist size question in the same thread, with the size the shopper measured.",
      },
      {
        name: "Escalation agent",
        role: "Hands a custom length or an engraving question to a person on your team, with the bag as it stands.",
      },
      {
        name: "Order tracking concierge",
        role: "Takes the order over once it’s paid, with the tracking.",
      },
    ],
  },
  voices: {
    ask: "Will it get here by Friday?",
    replies: [
      {
        brand: "keepside",
        text: "Order tonight and it ships tomorrow. Standard can take until Monday, so for Friday, pick Express: it’s with you by Wednesday, for $9.95.",
      },
      {
        brand: "orewild",
        text: "We pack each order at our Denver studio in 1 to 2 business days. For Friday, pick Express at checkout, and I’ll check the date for your address before you pay.",
      },
      {
        brand: "arvell",
        text: "Yes. Insured delivery gets it to you by Thursday, signed for. Or collect it from us on Wednesday, if that’s easier.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: [
        "Leaves a bag for 45 minutes after sizing a ring, building a charm stack or taking your gift quiz",
        "Has given a phone number and agreed to get WhatsApp messages or texts from you",
      ],
    },
    welcome:
      "Hi! Your Birth Month Ring in US 7, the size you measured, with December’s sky blue crystal, is still in your bag. Want help with the size or the arrival date before you check out?",
    starters: ["Check the size", "Arrival date", "Check out"],
    proactive: [
      {
        when: "The shopper asks if it arrives by a date",
        says: "If you order tonight, it ships tomorrow. Standard takes 3 to 5 business days, so it could arrive as late as Monday the 14th. Express takes 1 to 2, so it’s with you by Wednesday the 9th, for $9.95.",
      },
      {
        when: "The shopper asks if the size is right",
        says: "A ring she wears read US 7 on our sizer, and that’s the size in your bag. If it’s off once she tries it, we’ll swap the size free until January 15.",
      },
      {
        when: "The shopper asks if it can get wet",
        says: "Yes. It’s stainless steel under the gold tone, so water won’t hurt it. Dry it after, and the gold tone stays bright longer.",
      },
      {
        when: "If you turn it on, for a shopper with points",
        says: "You also have points waiting at checkout, and they expire on December 31.",
      },
    ],
    goal: "The shopper comes back and buys, with the size and the date settled in the message.",
    handoff:
      "A deeper size question goes to the sizing specialist in the same thread, with the size the shopper measured. A custom length or an engraving goes to a person on your team through the escalation agent. Once the order is paid, the order tracking concierge takes over.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your sizer, gift quiz and charm builder, for what the shopper chose",
      "Your site’s checkout, opened from the link with the size, the shipping and the shopper’s details filled in",
    ],
    data: [
      "Bags left with a phone number, and the shopper’s consent to WhatsApp messages or texts",
      "The size each shopper measured, and the pieces, charms and engraving they chose",
      "Your shipping ways, when each arrives, and your cut-off for shipping the same day",
      "Your rules for swapping a size, and points balances, if you turn that line on",
    ],
    controls: [
      "How long after a shopper leaves the message goes out",
      "Which questions it offers as buttons",
      "Whether it offers faster shipping when a date is close",
      "Whether it mentions points, and its tone and words",
    ],
  },
  related: ["jewelry-sold-out-closest-match", "beauty-cart-reminder-with-shade", "apparel-cart-reminder-text"],
  faq: [
    {
      q: "Who gets the message?",
      a: "Only shoppers who gave a phone number and agreed to get WhatsApp messages or texts from you. Each bag gets one reminder, and a shopper who checks out first gets none.",
    },
    {
      q: "How does it know the shopper’s size?",
      a: "From what they did on your site: the size they measured with your sizer and picked, or the charms and engraving they built. The message names them, so the shopper doesn’t start again.",
    },
    {
      q: "Will it promise a delivery date?",
      a: "It gives the dates your shipping rules allow, and says plainly when Standard might miss a date. When a faster way gets there in time, it names that way and its price.",
    },
    {
      q: "Does the link keep what the shopper chose?",
      a: "Yes. It opens checkout with the size, the shipping picked in the thread and the shopper’s details filled in.",
    },
    {
      q: "Can the reminder mention points?",
      a: "If you turn it on. It adds one line on the points waiting at checkout and when they expire, and only for shoppers who have them. This shopper has none, so the message here leaves it out.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your sizer, quiz and builder, loads your shipping rules and size swaps, writes the reminder and the answers with you, connects your WhatsApp and texts, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
