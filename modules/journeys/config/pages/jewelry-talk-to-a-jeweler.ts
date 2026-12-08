import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-09, a jeweler brought into the chat for a custom order (the board's "Human Jewelry Specialist Router",
 * AGENT-ESCALATE-01): at 12:40 PM on a Wednesday, a hospital pharmacist in Denver's Sloan Lake opens Arvell's Diamond
 * Bezel Pendant for their wife, $1,650 on an 18-inch chain. Their anniversary is Friday the 18th, and she'd wear it
 * under the 16-inch chain she never takes off, so they ask the chat for a 20-inch chain by then. The chat says the
 * pendant can go on a longer chain, made to order, and that a jeweler confirms the length, the price and the date
 * before they pay. They choose a jeweler now: Crossword sends a note with the piece, the length, the date and why, and
 * Mei joins with it in front of her. She confirms the 20-inch chain for $60 more, made Monday and delivered Tuesday,
 * and when they ask what happens if their wife would rather have 18 inches, she says custom work is final sale, but
 * Arvell will shorten it free. They order it from the button under her message, and she hands the chat back to the
 * AI. Every brand, product, price, date and person is made up.
 *
 * Kept from the board: its triggers (a custom chain length, a ring that may not resize, a person for a costly gift),
 * the check of what a piece allows before the hand-off, the note with the piece, the measurement and the deadline so
 * the shopper never repeats themselves, the person confirming the turnaround, the order one tap away once approved,
 * with custom work said to be final sale first, and the hand-backs to the policy and cart agents. Changed: the board's
 * message names a real brand, so Arvell speaks for itself; its 18-inch example becomes 20 inches, as Arvell's pendant
 * already comes on an 18; and its drawer to customer care becomes the jeweler joining the same chat, as Storybook's
 * Help Desk shows it and the beauty artist's page does. Engraving proofs and resizes stay in the setup. Mine alone:
 * the shopper, the pendant and its prices, the dates, Mei and her words, and Arvell's free shortening.
 */
export const jewelryTalkToAJeweler: JourneyPage = {
  slug: "jewelry-talk-to-a-jeweler",
  seo: {
    title: "Hand a custom jewelry request to a jeweler in the chat",
    description:
      "When a shopper asks for a custom length or a resize, Crossword checks what the piece allows, then hands the chat to a jeweler with a note, so no one asks twice.",
  },
  h1: "Bring in a jeweler to confirm a custom order before checkout",
  answer:
    "When a shopper asks for a custom length, a resize or a person, Crossword checks what the piece allows, then offers one of your jewelers, in the chat now or by email. Before it hands over, it writes a note with the piece, the request and the date it’s needed by. The jeweler joins with the note in front of them, confirms the price and the date, and leaves the order one tap away.",
  moment: {
    trigger:
      "At 12:41 PM on a Wednesday, a hospital pharmacist in Denver’s Sloan Lake asks Arvell’s chat for its $1,650 diamond pendant on a 20-inch chain, by their anniversary on Friday the 18th.",
    state: "It comes on an 18-inch chain, and they won’t pay until someone confirms the length and the date.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "arvell-bezel-pendant",
    badges: ["Natural diamond"],
    inline: { title: "" },
    // One of Arvell's jewelers, who joins the chat at step 3. Her face is a photo of a made-up person (`face` draws it
    // if the photo goes), and her top is Arvell's ink.
    person: {
      name: "Mei Takeda",
      role: "Jeweler",
      face: { skin: "#d2a27a", hair: "#1d1b1a", top: "#242733" },
      connecting: "Connecting you to a jeweler",
      replies: "Usually replies in minutes",
    },
    starters: ["Talk to a jeweler", "Ask for a longer chain", "When would it arrive?"],
    context: "Diamond Bezel Pendant · 0.50 ct",
    placeholder: "Ask about a custom order",
    note: "Free insured delivery, signature required",
    // The hero's loop: the note for the jewelers, then the chat connecting and Mei joining with her answer.
    loop: { steps: [2, 3], pace: 0.9 },
    // The still frame: Mei's answer in the chat, signed, with the order's button under it.
    poster: 3,
    steps: [
      {
        caption:
          "At 12:40 PM on a Wednesday, a hospital pharmacist in Denver’s Sloan Lake opens Arvell’s Diamond Bezel Pendant for their wife: a 0.50-carat diamond in 14k white gold, $1,650, on an 18-inch chain. Their anniversary is Friday the 18th.",
        page: { items: 0 },
        time: "12:40 PM",
        hold: 2600,
      },
      {
        caption:
          "They open the chat and ask for a 20-inch chain by the 18th, to wear under her 16-inch one. The chat says the pendant can go on a longer chain, made to order, and that a jeweler confirms the length, the price and the date before they pay.",
        tap: "launcher",
        shopper: "Can it go on a 20-inch chain by Friday the 18th? It’s our anniversary, and she’d wear it under her 16-inch one.",
        agent:
          "This pendant can go on a longer chain, made to order. One of our jewelers confirms the length, the price and the date before you pay, so it’s right the first time. Want one now? I’ll pass on everything, so you won’t repeat yourself.",
        chips: ["Chat with a jeweler now", "Email my request"],
        match: "Chat with a jeweler now",
        page: { panel: "open" },
        time: "12:41 PM",
      },
      {
        caption:
          "They tap Chat with a jeweler now. Crossword sends Arvell’s jewelers a note with the pendant, the 20-inch chain, the date and why, and the chat starts to connect them.",
        tap: "Chat with a jeweler now",
        agent: "Here’s the note I’ve sent our jewelers, with our chat:",
        card: {
          type: "handoff",
          title: "For Arvell’s jewelers",
          rows: [
            ["Piece", "Diamond Bezel Pendant, 0.50 ct"],
            ["Asks for", "A 20-inch chain, not the 18"],
            ["Needed by", "Friday the 18th, an anniversary"],
            ["Why", "Worn under her 16-inch chain"],
          ],
          line: "Goes with your chat, so no one asks twice.",
        },
        rating: false,
        time: "12:41 PM",
      },
      {
        caption:
          "Mei, one of Arvell’s jewelers, joins having read the note, so they repeat nothing. She confirms a 20-inch chain for $60 more, made on Monday the 14th and delivered, insured, on Tuesday the 15th.",
        person: "joins",
        agent:
          "Hi, I’m Mei, one of Arvell’s jewelers. I’ve read your note. Yes, we can hang it on a 20-inch chain, the same as the 18, for $60 more. I’d make it on Monday the 14th, and it arrives insured on Tuesday the 15th, three days early.",
        chips: ["What if she’d rather have 18?", "Order at 20 inches · $1,710"],
        match: "Order at 20 inches · $1,710",
        time: "12:42 PM",
      },
      {
        caption:
          "They tap What if she’d rather have 18? Mei says a piece made to a length is final sale, but Arvell will shorten the chain to 18 inches free at any time, and its warranty covers it like any other piece.",
        tap: "What if she’d rather have 18?",
        person: "says",
        agent:
          "Made to her length, it’s final sale, so I can’t take it back. But we’ll shorten the chain to 18 inches free, any time, and our warranty covers it for as long as you own it.",
        chips: ["Order at 20 inches · $1,710"],
        match: "Order at 20 inches · $1,710",
        time: "12:43 PM",
      },
      {
        caption:
          "They tap Order at 20 inches · $1,710. The pendant goes in the bag on its 20-inch chain, and the page behind the chat switches to the order. Mei closes the chat, and it goes back to the AI.",
        tap: "Order at 20 inches · $1,710",
        person: "leaves",
        agent: "It’s in your bag on a 20-inch chain. I’m closing this chat now, and Arvell’s assistant is here for anything else.",
        page: { product: "arvell-bezel-pendant-20", items: 1 },
        time: "12:44 PM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "A yes or no on a custom request before they pay.",
      "No repeating themselves: the jeweler starts from the note.",
      "The price, the date and the final-sale terms, all said before they order.",
    ],
    brand: [
      "Your jewelers spend their time on what only they can confirm.",
      "Every custom request arrives with the piece, the change and the date.",
      "Shoppers order custom work knowing the terms, so fewer orders end in disputes.",
    ],
  },
  steps: [
    {
      title: "It checks what the piece allows",
      body: "From your rules: this pendant can go on a longer chain, made to order, and an eternity band is hard to resize. It says what’s possible before it offers a person, and promises nothing only a jeweler can confirm.",
    },
    {
      title: "It writes the note",
      body: "The piece, what the shopper asks for, the date they need it by and why, from the chat and the page. It goes to your jewelers with the whole chat.",
    },
    {
      title: "It hands over the chat",
      body: "One of your jewelers joins the same chat with the note in front of them, and confirms the price and the date. The shopper sees their name and face, and doesn’t repeat a thing.",
    },
    {
      title: "It keeps the order one tap away",
      body: "Once the jeweler confirms, the order’s button stays under their message, with any final-sale terms said first. When they close the chat, it goes back to the AI, which takes the bag to checkout.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Specialist router",
    role: "Sees when a request needs a person, writes the note for your team, and hands the chat to one of your jewelers.",
    partners: [
      {
        name: "Returns policy advisor",
        role: "Answers what final sale means for a custom order, from your written policy.",
      },
      {
        name: "Cart and gift concierge",
        role: "Takes the chat back once the jeweler closes it, and takes the bag to checkout.",
      },
    ],
  },
  voices: {
    ask: "Can someone check this before I order?",
    replies: [
      {
        brand: "arvell",
        text: "Of course. One of our jewelers can join this chat now. I’ll pass on the piece and what you’d like changed, so they won’t ask again.",
      },
      {
        brand: "orewild",
        text: "Yes. One of the makers at our bench can join this chat. I’ll pass on what you’ve asked, so they won’t ask again.",
      },
      {
        brand: "keepside",
        text: "Yes! Someone from our team can join this chat. I’ll pass on the piece and your engraving, so they won’t ask again.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages and the chat, on desktop and phone",
      when: ["Asks for a custom length, a resize or an engraving", "Asks for a person", "Taps Talk to a jeweler"],
    },
    welcome: "Want one of our jewelers to confirm a custom length, a resize or an engraving before you order? I’ll pass on every detail, so you won’t repeat yourself.",
    starters: ["Ask for a longer chain", "Can this ring be resized?", "Talk to a jeweler"],
    proactive: [
      {
        when: "The shopper asks to resize an eternity band",
        says: "An eternity band has diamonds all the way round, so it’s hard to resize. One of our jewelers can say what’s possible, or make one in your size. Want one now?",
      },
      {
        when: "Before the chat goes to a jeweler",
        says: "Here’s the note I’ve sent our jewelers, with our chat.",
      },
      {
        when: "Outside the jewelers’ hours, 10 AM to 6 PM",
        says: "Our jewelers are back at 10 AM. Want me to email them your request now? They’ll reply with everything we’ve covered.",
      },
    ],
    goal: "The jeweler confirms the request from the note without asking again, and the shopper orders knowing the price, the date and the terms.",
    handoff:
      "Crossword hands the chat to one of your jewelers in your help desk, with the note and the whole chat. When they close it, the chat goes back to the AI: the returns policy advisor answers final-sale questions, and the cart and gift concierge takes the bag to checkout.",
    platforms: ["Your product pages", "The chat on your product pages", "Your help desk, for your jewelers", "Email, when no jeweler is free"],
    data: [
      "What each piece allows: longer chains, resizes and engraving",
      "Your jewelers’ hours, and who is free now",
      "Your prices and lead times for custom work",
      "Your final-sale policy for custom orders",
    ],
    controls: [
      "Which requests go to a person",
      "What goes in the note",
      "Your jewelers’ hours, and what it says outside them",
      "The order button a jeweler can send",
    ],
  },
  related: ["jewelry-ring-and-bracelet-sizing", "jewelry-trust-for-a-big-purchase", "beauty-talk-to-an-artist"],
  faq: [
    {
      q: "Which requests go to a jeweler?",
      a: "Anything a person has to confirm: a custom length, a resize, an engraving proof, or a shopper who asks for one. You choose the list.",
    },
    {
      q: "How does it know what a piece allows?",
      a: "From your rules: which chains can be made longer, which rings can be resized and by how much. It says what’s possible before it offers a person, and never promises what only a jeweler can confirm.",
    },
    {
      q: "What does the jeweler see?",
      a: "The note Crossword wrote, with the piece, the request, the date and why, and the whole chat under it, in your help desk.",
    },
    {
      q: "What if no jeweler is free?",
      a: "Outside your jewelers’ hours, Crossword emails them the request with the note, and tells the shopper when to expect a reply.",
    },
    {
      q: "Are custom orders final sale?",
      a: "Only if your policy says so. Then the jeweler says it before the shopper orders, and the returns policy advisor answers any questions on it.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your help desk, sets your rules for custom work and the note with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
