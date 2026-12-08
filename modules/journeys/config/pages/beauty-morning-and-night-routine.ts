import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-06, a morning and night routine (the board's "Routine & Capsule Kit Architect"; its agent block repeats
 * MOFU-05's tool specialist by mistake): at 7:50 PM on a Wednesday, a barista in Denver’s Villa Park opens Doseline’s
 * Niacinamide 5% serum and scrolls down to Complete the routine, where three of Doseline’s sets stand beside
 * Crossword’s Ask Block, each priced below its products one by one. They tap Build my routine. The chat asks their skin
 * type and what they’d like to change: oily, breakouts that leave dark marks, and only a face wash. It builds a routine
 * of three products, Azelaic 10% for the breakouts and marks, the Barrier Cream, and the Niacinamide they picked, with
 * sunscreen each morning, which Doseline doesn’t make. A card in the chat lists them with the price of the set that
 * holds them, $66 instead of $78, and that set is ringed on the page. They ask the order, and add the set: the bag
 * takes the $12 off on a line of its own. Shown on Doseline, a Denver brand; every brand, product and person is made
 * up.
 *
 * Kept from the board: its trigger (scrolling past the fold to Complete the routine), its section of the store’s own
 * sets, each priced against its products one by one, its three starters (build the routine, start smaller, the order),
 * the order of use, a smaller set for a first order, and its hand-offs to the bag and to refills. Changed: the board
 * builds a five-piece makeup kit, but the hub gives this journey to Doseline, a skincare brand, and a morning and night
 * routine is skincare’s, so Melloa’s makeup kit appears only in the voices and the FAQ. Its welcome ("Love that pick!")
 * asks what the chat needs instead. The loyalty points go: Doseline has no program. The advice follows the American
 * Academy of Dermatology: azelaic acid fights acne and can fade the dark spots it leaves, oily skin needs moisturizer
 * too, sunscreen goes on last, a product needs 6 to 8 weeks with nothing new added, and too many products can irritate
 * skin. The chat makes no claim for the Niacinamide in the routine; asked whether all three are needed, it says two
 * will do, and what the oil study on the ingredient-search page found. Mine alone: the story, the sets, their prices,
 * and the order of the steps before sunscreen.
 */
export const beautyMorningAndNightRoutine: JourneyPage = {
  slug: "beauty-morning-and-night-routine",
  seo: {
    title: "Build morning and night routines on product pages",
    description:
      "When a shopper scrolls to your sets, Crossword asks their skin type and goal, builds a routine of a few products, and prices it as the set that holds them.",
  },
  h1: "Build a morning and night routine around one product",
  answer:
    "When a shopper scrolls down to your sets, Crossword asks their skin type and the one thing they’d like to change, then builds a routine of a few products in the chat: when to use each and in what order, with sunscreen each morning. When one of your sets holds them, the card shows the set’s price beside what they cost one by one, and the bag takes the saving off.",
  moment: {
    trigger: "At 7:51 PM on a Wednesday, a barista in Denver’s Villa Park scrolls down Doseline’s Niacinamide 5% page to Complete the routine.",
    state: "They want their breakout marks to fade, without buying ten products they don’t understand.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "doseline-niacinamide-5",
    badges: ["No fragrance", "Vegan"],
    inline: {
      title: "Complete the routine",
      at: "below",
      line: "Routines with the Niacinamide 5%, for less as a set",
      more: "See all routines",
      sets: [
        { name: "Breakout marks", products: ["doseline-niacinamide-5", "doseline-azelaic-10", "doseline-barrier-cream"], price: 66 },
        { name: "Retinal starter", products: ["doseline-niacinamide-5", "doseline-retinal-005", "doseline-barrier-cream"], price: 76 },
        { name: "The basics", products: ["doseline-niacinamide-5", "doseline-barrier-cream"], price: 46 },
      ],
    },
    // Beside the sets (under them on the phone), the questions shoppers ask about them, each opening the chat.
    askBlock: ["Build my routine", "Start with just two?", "Which order do they go on?"],
    context: "Complete the routine · Niacinamide 5%",
    placeholder: "Ask about your skin or routine",
    note: "Free shipping over $45, in 2 to 4 business days",
    // The hero's loop: the routine and the set's price in the chat, then the order of its steps.
    loop: { steps: [3, 4], pace: 1 },
    // The still frame: the routine card, with the set's price.
    poster: 3,
    steps: [
      {
        caption:
          "At 7:50 PM on a Wednesday, a barista in Denver’s Villa Park opens Doseline’s Niacinamide 5% serum, $22. Their breakouts leave dark marks, and all they use now is a face wash.",
        page: { items: 0 },
        time: "7:50 PM",
        hold: 2600,
      },
      {
        caption:
          "They scroll past the button to Complete the routine: three of Doseline’s sets with the Niacinamide, each for less than its products one by one, and Crossword’s Ask AI questions beside them.",
        page: { fit: "ask" },
        time: "7:51 PM",
        hold: 2600,
      },
      {
        caption: "They tap Build my routine. The chat opens and asks their skin type, and the one thing they’d most like to change.",
        tap: "Build my routine",
        shopper: "Build my routine",
        agent: "Tell me your skin type and the one thing you’d most like to change. I’ll keep it to as few products as it needs.",
        chips: ["Oily", "Dry", "Sensitive"],
        page: { panel: "open" },
      },
      {
        caption:
          "They answer: oily, breakouts that leave dark marks, and only a face wash. The chat builds a routine of three products, with sunscreen each morning. As Doseline’s Breakout marks set, the three cost $66, not $78.",
        shopper: "Oily, and my breakouts leave dark marks. I only use a face wash.",
        agent: "Three of ours will do, with sunscreen:",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "routine",
          title: "Breakout marks, oily skin",
          rows: [
            { time: "Mornings", product: "doseline-niacinamide-5", line: "The serum you picked" },
            { time: "Nights", product: "doseline-azelaic-10", line: "For breakouts and their marks" },
            { time: "Both", product: "doseline-barrier-cream", line: "Oily skin needs moisture too" },
            { time: "Mornings", habit: "Sunscreen", icon: "sun", line: "SPF 30+. We don’t make one" },
          ],
          button: "Add the set",
          price: 66,
        },
        chips: ["In what order?", "Need all three?"],
        page: { set: "Breakout marks" },
        time: "7:52 PM",
      },
      {
        caption:
          "They tap In what order? The chat gives the morning and the night, says to patch-test each product first, and to give them 6 to 8 weeks with nothing new.",
        tap: "In what order?",
        agent:
          "After washing. Mornings: a few drops of **Niacinamide**, the Barrier Cream, then sunscreen. Nights: a thin layer of **Azelaic**, then the Barrier Cream. Patch-test each first, then give them **6 to 8 weeks** with nothing new: breakouts ease before marks fade.",
        chips: ["Add the set · $66", "What if it stings?"],
        match: "Add the set · $66",
        time: "7:53 PM",
      },
      {
        caption: "They tap Add the set · $66. The chat closes, and the bag opens with the three products and the set’s $12 off: $66, with free shipping.",
        tap: "Add the set · $66",
        page: {
          panel: "closed",
          cart: "open",
          items: 3,
          added: ["doseline-azelaic-10", "doseline-barrier-cream"],
          set: "Breakout marks",
        },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A routine of a few products for their skin and goal, not ten.",
      "When and in what order to use each, morning and night.",
      "The set’s price when one of your sets holds what they need.",
    ],
    brand: [
      "Bigger orders from sets that shoppers understand.",
      "Fewer returns from products bought without a plan.",
      "Your sets offered while a shopper is choosing what goes with what.",
    ],
  },
  steps: [
    {
      title: "It waits for the scroll",
      body: "When a shopper scrolls down to Complete the routine, Crossword’s Ask AI questions stand beside your sets. A tap on one opens the chat.",
    },
    {
      title: "It asks two things",
      body: "Their skin type, and the one thing they’d most like to change. A routine needs no more than that to start.",
    },
    {
      title: "It builds the routine",
      body: "A card in the chat lists a few products and when to use each, with sunscreen even when you sell none, and the set’s price when one of your sets holds them.",
    },
    {
      title: "It puts the steps in order",
      body: "Morning and night, it says what goes on first, to patch-test each product, and to give them 6 to 8 weeks before adding anything new.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Routine builder",
    role: "Builds a routine of a few products around the one a shopper is looking at, says when and in what order to use each, and offers your set when it holds them.",
    partners: [
      {
        name: "Cart value concierge",
        role: "In the bag, keeps the set’s saving on its line, and says how far the order is from free shipping.",
      },
      {
        name: "Refill timing advisor",
        role: "When a shopper asks how long each product lasts, says so, and offers to send each again as it runs low.",
      },
    ],
  },
  voices: {
    ask: "What else do I need with this?",
    replies: [
      {
        brand: "doseline",
        text: "Tell me your skin type and what you’d like to change. Most routines need two or three of ours and a sunscreen, and they cost less as a set.",
      },
      {
        brand: "melloa",
        text: "Tell me how long you give makeup in the morning. A tint, a blush and a gloss cover most days, and they cost less as a kit.",
      },
      {
        brand: "swayloom",
        text: "Tell me your hair type and how you wear it, and I’ll pick a wash, a conditioner and the brush that suits it.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The Complete the routine section on your product pages, and the chat, on desktop and phone",
      when: ["Scrolls down to Complete the routine", "Taps a question beside your sets", "Asks what to use with a product"],
    },
    welcome: "Want a morning and night routine around the Niacinamide? Tell me your skin type and what you’d like to change. As a set, it costs less than one by one.",
    starters: ["Build my routine", "Start with just two?", "Which order do they go on?"],
    proactive: [
      {
        when: "The shopper taps Start with just two?",
        says: "You can, and fewer products can mean less irritation. The basics, Niacinamide 5% and the Barrier Cream, is $46 as a set. Tell me your skin type and what you’d like to change, and I’ll say whether two will do.",
      },
      {
        when: "The shopper taps Need all three?",
        says: "Two will do: Azelaic 10% for the breakouts and marks, and the Barrier Cream after it, $56 one by one. The Niacinamide is for oil: in a study of 100 adults, 2% niacinamide made skin less oily in 4 weeks. Keep it if that matters to you.",
      },
      {
        when: "The shopper taps What if it stings?",
        says: "Wash it off. If a product itches, swells or turns red, stop using it, and see a dermatologist if your skin doesn’t settle. A patch test, twice a day on the inside of your elbow for 7 to 10 days, shows this before it reaches your face.",
      },
    ],
    goal: "The shopper leaves with a routine of a few products that work together, knows when and in what order to use each, and pays the set’s price when a set holds them.",
    handoff:
      "In the bag, the cart value concierge keeps the set’s saving on its line, with how far the order is from free shipping. Asked how long each product lasts, the refill timing advisor offers to send each again as it runs low. For a reaction or a skin condition, it says to see a dermatologist, and offers a person on your team.",
    platforms: [
      "The Complete the routine section on your product pages, with Ask AI questions beside your sets",
      "A routine card in the chat, with the set’s price",
      "The bag, with the set’s saving on a line of its own",
    ],
    data: [
      "Your sets, their products and their prices",
      "When and in what order to use each product, as your team words it",
      "Which products suit which skin types and goals, from your approved notes",
      "When to tell someone to see a dermatologist",
    ],
    controls: [
      "Which sets it offers, and when it builds a smaller routine",
      "What it says each product does, word for word",
      "When it hands a question to a person",
    ],
  },
  related: ["beauty-layering-actives-safely", "beauty-shop-the-routine-in-the-article", "wellness-routine-builder"],
  faq: [
    {
      q: "Does it always push the set?",
      a: "It offers a set only when the set holds the routine it built. Asked whether every product is needed, it says which ones the goal needs, and what they cost one by one.",
    },
    {
      q: "Where do the set prices come from?",
      a: "From your store: the sets you sell and their prices. Crossword never makes up a discount. It shows yours, beside what the products cost one by one.",
    },
    {
      q: "What if a step needs a product we don’t sell?",
      a: "It names the step, such as sunscreen, says what to look for, and says plainly that you don’t make one. It never names another brand’s product.",
    },
    {
      q: "What about a skin condition?",
      a: "It builds routines for everyday goals from your approved notes. For a condition, a reaction or a medicine, it says to see a dermatologist, and offers a person on your team.",
    },
    {
      q: "Does it work for makeup?",
      a: "Yes. The same section can show a small kit, such as a tint, a blush and a gloss, and the chat can match its shades to the shopper before it goes in the bag.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your sets, products and usage notes with your team, checks every answer against them, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
