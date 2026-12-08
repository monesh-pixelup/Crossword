import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-01, a 60-second gift finder (the board's "60-Second Gift, Zodiac & Intention Finder Quiz", its "Gift,
 * Zodiac & Intention Matchmaker", run by its Consultative Diagnostic Advisor, AGENT-QUIZ-01): on a Thursday evening, a
 * mail carrier in Denver's Hampden scrolls Keepside's gifts past 15 of its 24 pieces without opening one. Beside the
 * page's heading, Storybook's Ask AI Button reads Find the perfect gift; after the 15th piece, Crossword's message
 * rises over the chat button. They tap Help me choose, and the chat asks four questions, one at a time, as Storybook's
 * quiz does: who the gift is for (a friend), the occasion (typed: a new job, and her birthday's in May), the metal she
 * wears (gold tone) and the budget (under $60). It answers with three pieces that need no size, each with the story
 * behind it: the Birth Month Drop in May, a crystal in the green of emerald, which tradition ties to rebirth and
 * renewal; the Four-Leaf Clover Bangle, for luck in the new job; and the Story Bangle, three charms to start her story.
 * Behind the chat, the page puts the three first, and one tap puts the clover bangle in the bag. Shown on Keepside;
 * every brand, product and person is made up.
 *
 * Kept from the board: its triggers (a tap on Find the perfect gift, 15 pieces scrolled past with no click), its
 * message after the 15th piece (made Keepside's own), its welcome's four quick questions and three picks, its who and
 * occasion answers, its metal and budget, a meaning matched to the person, and pieces that need no size. Its sticky bar
 * on the page ("Not sure what to gift?...") becomes Storybook's Ask AI Button beside the heading, as on the
 * find-my-match quiz. Its one question on metal and budget becomes two: gold tone or silver tone, for its "Gold /
 * Vermeil" and "Silver / Steel" (Keepside's steel is plated or plain, so never bare gold or silver, per the FTC's
 * 16 CFR 23.3 and 23.5), then Keepside's price tiers, as its pieces run $16 to $42, not $150 to $400. Its zodiac goes,
 * as Keepside makes no zodiac pieces (as on the gift-by-meaning page), and the birth month comes in the shopper's own
 * words. Its June birthday and moonstone become a May birthday and emerald's green, its lore told as GIA tells it, and
 * Keepside's crystals aren't called birthstones (16 CFR 23.25(b)). Its gift card in a jewelry case, its hand-offs
 * (sizes, engraving) and its points or welcome discount for a finished quiz are in the setup and the questions; its two
 * real brands go. Source, read 3 Dec 2026: GIA's page on the May birthstone.
 */
export const jewelryGiftFinderQuiz: JourneyPage = {
  slug: "jewelry-gift-finder-quiz",
  seo: {
    title: "A 60-second gift finder that picks three meaningful pieces",
    description:
      "When a shopper scrolls a page of gifts without choosing, Crossword asks four quick questions and picks three pieces that need no size, each with the story behind it.",
  },
  h1: "Help gift shoppers pick a piece that means something, in under a minute",
  answer:
    "When a shopper taps Find the perfect gift, or scrolls past 15 pieces without opening one, Crossword asks four quick questions in the chat: who the gift is for, the occasion, the metal they wear and the budget. They tap an answer or type their own. Crossword answers with three pieces in stock that need no size, each with the story behind it, puts them first on the page, and one tap puts a pick in the bag.",
  moment: {
    trigger: "On a Thursday evening, a mail carrier in Denver’s Hampden scrolls past 15 of the 24 gifts on Keepside’s page without opening one.",
    state: "Shopping for a friend who just started a new job, and worried about picking the wrong thing.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-clover-bangle",
    badges: [],
    inline: { title: "" },
    // After the 15th piece, Crossword's message rises over the chat's orb; the door beside the heading still waits.
    nudge: {
      text: "Hi!\nWorried about guessing wrong? Four quick questions, and I’ll pick three.",
      ctas: ["Ask me anything", "Help me choose"],
      at: 1,
    },
    collection: {
      title: "Gifts",
      count: 24,
      unit: "pieces",
      path: "collections/gifts",
      filters: [],
      more: ["Price", "Finish", "Occasion"],
      sort: "Featured",
      door: "Find the perfect gift",
      // The last three rows of the page, in the store's order: the shopper has scrolled nearly to its foot.
      rows: [
        ["keepside-birth-month-bangle-march", "keepside-wishbone-bangle", "keepside-letter-charm", "keepside-birth-month-drop-september"],
        ["keepside-clover-bangle-silver", "keepside-message-cuff", "keepside-birth-month-drop-may", "keepside-wishbone-bangle-silver"],
        ["keepside-birth-month-bangle-january", "keepside-story-bangle", "keepside-birth-month-drop-march", "keepside-clover-bangle"],
      ],
      phone: [
        ["keepside-birth-month-drop-may", "keepside-wishbone-bangle-silver"],
        ["keepside-birth-month-bangle-january", "keepside-story-bangle"],
        ["keepside-birth-month-drop-march", "keepside-clover-bangle"],
      ],
      picks: ["keepside-birth-month-drop-may", "keepside-clover-bangle", "keepside-story-bangle"],
      rest: [
        "keepside-birth-month-bangle-march",
        "keepside-wishbone-bangle",
        "keepside-letter-charm",
        "keepside-birth-month-drop-september",
        "keepside-clover-bangle-silver",
        "keepside-message-cuff",
        "keepside-wishbone-bangle-silver",
        "keepside-birth-month-bangle-january",
        "keepside-birth-month-drop-march",
      ],
      sorted: "For your friend",
    },
    context: "Gifts · Help me choose",
    // Storybook's quiz asks for an answer in the shopper's own words, too.
    placeholder: "Or tell us in your own words…",
    note: "Free shipping over $85, in 3 to 5 business days",
    // The hero's loop: the last question, answered, the three picks, then the story behind each.
    loop: { steps: [6, 7], pace: 1 },
    // The still frame: the picks and their stories in the chat, with the page behind it putting the three first.
    poster: 7,
    steps: [
      {
        caption:
          "On a Thursday evening, a mail carrier in Denver’s Hampden scrolls Keepside’s gifts past 15 of its 24 pieces without opening one. Beside the page’s heading, a Find the perfect gift button stays in view.",
        page: { screen: "collection", items: 0 },
        time: "8:05 PM",
        hold: 2400,
      },
      {
        caption: "After the 15th piece, Crossword’s message rises over the chat button: worried about guessing wrong?",
        hold: 3000,
      },
      {
        caption: "They tap Help me choose. The chat opens on the first of four quick questions, with its answers lettered under it.",
        tap: "Help me choose",
        agent: "Let’s find one that means something. Four quick questions, and I’ll narrow these 24 to three that need no size.",
        ask: "Who’s it for?",
        chips: ["My partner", "Mom, sister or daughter", "A friend", "Myself"],
        page: { panel: "open" },
      },
      {
        caption: "They tap A friend. The chat asks the occasion.",
        tap: "A friend",
        agent: "A friend it is.",
        ask: "What’s the occasion?",
        chips: ["A birthday", "An anniversary", "A new start", "In memory of someone"],
      },
      {
        caption: "Instead of tapping an answer, they type one: a new job, and her birthday’s in May. The chat asks which metal she wears.",
        shopper: "A new job! She starts Monday. Her birthday’s in May, if that helps.",
        agent: "It does, and congrats to her!",
        ask: "Does she wear gold tone or silver tone?",
        chips: ["Gold tone", "Silver tone", "Both", "Not sure"],
      },
      {
        caption: "They tap Gold tone. The chat asks the last question: what they’d like to spend.",
        tap: "Gold tone",
        agent: "Gold tone it is. Last one.",
        ask: "What would you like to spend?",
        chips: ["Under $25", "Under $40", "Under $60"],
      },
      {
        caption: "They tap Under $60. The chat answers with three pieces that need no size, and behind the chat, the page puts the three first.",
        tap: "Under $60",
        agent: "Here are three that need no size.",
        card: {
          type: "picks",
          title: "Three for your friend",
          products: ["keepside-birth-month-drop-may", "keepside-clover-bangle", "keepside-story-bangle"],
          lines: ["May", "Luck", "Her story"],
        },
        // The cards fill the window, and the stories follow them.
        rating: false,
        page: { sorted: true },
        time: "8:06 PM",
        hold: 1800,
      },
      {
        caption: "Then the chat tells the story behind each: emerald’s green for a May birthday, a clover for luck in the new job, and charms to start her story.",
        agent:
          "Each has a story. The **Birth Month Drop** holds a crystal in the green of emerald, May’s birthstone, which tradition ties to rebirth and renewal. The **clover** is for luck in the new job, and the **Story Bangle** starts her story with a star, a heart and a flower.",
        chips: ["Add the clover · $34", "Save all three"],
        match: "Add the clover · $34",
        hold: 5000,
      },
      {
        caption: "They tap Add the clover. The chat steps aside, and the bag opens with the Four-Leaf Clover Bangle, $34.",
        tap: "Add the clover · $34",
        page: { panel: "closed", cart: "open", items: 1 },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Three gifts that suit the person, from a page of 24, in under a minute.",
      "The story behind each one, so the gift says something.",
      "Pieces that need no size, so there’s nothing to guess.",
    ],
    brand: [
      "Gift shoppers who stall on a page, turned into orders.",
      "Fewer returns for size or taste, as the picks need no size and follow the shopper’s answers.",
      "What shoppers buy for, from occasions to months and budgets, so you know what to stock.",
    ],
  },
  steps: [
    {
      title: "It sees the shopper stall",
      body: "A Find the perfect gift button sits beside your collection’s heading and stays in view as the page scrolls. When a shopper scrolls past 15 pieces without opening one, Crossword’s message over the chat button offers help.",
    },
    {
      title: "It asks four questions",
      body: "Who the gift is for, the occasion, the metal they wear and the budget, each numbered, with its answers lettered under it. One tap answers it, or the shopper types, and a birth month or a new job counts too.",
    },
    {
      title: "It picks three, with their story",
      body: "Three pieces in stock that need no size, each with the story behind it: a birth month’s color and what tradition ties to it, or what a charm stands for. Behind the chat, the page puts them first.",
    },
    {
      title: "It fills the bag",
      body: "One tap puts a pick in the bag. Engraving and initials go to the charm and engraving builder, and pieces that come in sizes to the sizing specialist.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Gift matchmaker",
    role: "Asks four quick questions on who a gift is for, the occasion, the metal they wear and the budget, and answers with three pieces that need no size, each with the story behind it.",
    partners: [
      {
        name: "Charm and engraving builder",
        role: "Takes over when the shopper wants a piece engraved or an initial added.",
      },
      {
        name: "Sizing specialist",
        role: "Takes over when a pick comes in sizes, such as the Message Cuff: how to measure a wrist at home.",
      },
    ],
  },
  voices: {
    ask: "It’s a gift, and I’m scared of getting it wrong.",
    replies: [
      {
        brand: "keepside",
        text: "Four quick questions: who it’s for, the occasion, the metal they wear and your budget. I’ll pick three that need no size, each with what it means.",
      },
      {
        brand: "orewild",
        text: "Tell me who it’s for and the moment. If you don’t know their ring size, our Tide Hoops need none, and I’ll tell you what each of our stones is said to mean.",
      },
      {
        brand: "arvell",
        text: "For a ring, tell me how sure you are of the size. If it’s a guess, resizing is free within 60 days, and our studs need no size at all.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your collection pages, on desktop and phone",
      when: [
        "Taps Find the perfect gift beside the page’s heading",
        "Scrolls past 15 pieces without opening one",
        "Hops between your gift and occasion menus",
      ],
    },
    welcome: "Let’s find one that means something. Four quick questions, and I’ll narrow these 24 to three that need no size.",
    starters: ["My partner", "Mom, sister or daughter", "A friend", "Myself"],
    proactive: [
      {
        when: "The shopper scrolls past 15 pieces without opening one",
        says: "Worried about guessing wrong? Four quick questions, and I’ll pick three.",
      },
      {
        when: "The shopper picks A birthday",
        says: "Which month is their birthday? Each month has a color of its own, and I’ll tell you what tradition ties to it.",
      },
      {
        when: "The shopper picks In memory of someone",
        says: "I’m so sorry. Would their birth month mean the most, or a few of their words, engraved?",
      },
      {
        when: "The shopper isn’t sure what the person would like",
        says: "Then a gift card might suit them best. It comes in the same gift box as our jewelry, so it still feels like a gift.",
      },
      {
        when: "The shopper asks what the May drop means",
        says: "Emerald is May’s birthstone. Its name comes from an ancient Greek word for a green gem, and tradition ties it to rebirth and renewal. Ours is a crystal in its green, not an emerald.",
      },
    ],
    goal: "The shopper leaves the finder with three gifts they feel good about, and puts one in the bag.",
    handoff:
      "Engraving and initials go to the charm and engraving builder, and pieces that come in sizes, such as the Message Cuff, to the sizing specialist. If you choose, the answers are saved to the shopper’s profile, so a cart reminder or their next visit starts from them.",
    platforms: [
      "Your collection pages, with Find the perfect gift beside the heading, on desktop and phone",
      "A message over your chat button, and your chat",
      "Your site’s bag",
    ],
    data: [
      "Your catalog: each piece’s finish and price, and whether it needs a size",
      "What each birth month and charm means, in your words, with sources",
      "Your price tiers for gifts",
      "Live stock",
    ],
    controls: [
      "The four questions, their answers, and which follows which",
      "How far a shopper scrolls before the message rises",
      "How many picks it gives, and in which price tiers",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-gift-by-meaning", "jewelry-gift-or-self-finder", "beauty-find-my-match-quiz"],
  faq: [
    {
      q: "What starts the finder?",
      a: "A tap on Find the perfect gift, which sits beside your collection’s heading and stays in view as the page scrolls. If a shopper scrolls past 15 pieces without opening one, Crossword’s message over the chat button offers the finder too (you choose the number), and a shopper who asks the chat for help with a gift starts it as well.",
    },
    {
      q: "Can shoppers answer in their own words?",
      a: "Yes. Each question takes a typed answer as well as a tap. A shopper who types “a new job, and her birthday’s in May” has answered the occasion and given the month, and the picks use both.",
    },
    {
      q: "Where do the meanings come from?",
      a: "From your notes on each birth month and charm, which your team writes or approves, with their sources. The chat tells a meaning as tradition, such as what emerald has long stood for, never as something a piece will do. A crystal in a birthstone’s color is called a crystal.",
    },
    {
      q: "What if they don’t know the person’s size?",
      a: "The picks lean to pieces that need no size: bangles that slide to fit wrists 6 to 8 inches around, and chains that adjust from 16 to 18 inches. A shopper who isn’t sure of the person’s taste is offered a gift card, in the same gift box.",
    },
    {
      q: "Can a finished quiz earn points or a discount?",
      a: "Yes, if you run a rewards program or a first-order discount. Crossword can credit points or show the code when a shopper finishes the finder, and save their answers to their profile.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes the questions and answers with you, maps them to your pieces and price tiers, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
