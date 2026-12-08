import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-07, a short game that earns a discount. It's not on the board: it shows Storybook's game in the chat
 * (Interaction › Games and Rewards), which no journey on the board uses, so Anant gave it a page of its own on 2 Dec
 * 2026. On a Friday evening, a shopper in Denver's University Park taps Play now on Daygrove's Instagram story: clear
 * four hurdles in a short game and take $3 off the Daily Ritual Kit. Crossword opens a page built from the ad, as
 * Storybook's adaptive page draws it, with Daygrove's chat set into it; its welcome offers Play now, filled in. A tap
 * fills the chat with Daygrove's blue while the game loads; the chat says how to win, and the game opens under its
 * message. They hop the first hurdle, then three more, and the game turns into the reward: the kit at $36 in place of
 * $39, already applied. They add it to the bag, check out and pay $44.24 with Apple Pay. Shown on Daygrove, a Denver
 * brand; every brand, product, ad and order is made up.
 *
 * Kept from Storybook: the ad's Play now, the page's kicker (Unlock $3 off), the welcome and its filled Play now chip,
 * the wash while the game loads, the message that says how to win, the game itself (its night, road, hurdles, speed,
 * hop, count, hearts, buttons and lines, from its code), the reward card's words and layout, and the placeholder.
 * Changed: Storybook's ad and page say "Swap neighboring gems. Clear 24 in 12 moves", which isn't the game it shows, so
 * this page's ad and hero say what the game asks. Its runner is a mushroom with a pink cap, the mascot of the store it
 * was drawn for, so this one is a gummy in Daygrove's gummy orange, and the game is Gummy Jump. Its reward goes on one
 * item and its ad talks of a trial bundle; here it goes on the Daily Ritual Kit, which is Daygrove's trial bundle. Its
 * chips ask what helps with sleep and whether the gummies are sugar free; here they ask what's in the kit and how long
 * it lasts, which Daygrove can answer without a claim. Its road's dashes run right while its hurdles run left; here
 * both run left. The demo plays the game to a script: the hurdles come 1.5 seconds apart (Storybook's, 1.15 to 1.85 at
 * random), the runner never misses, and the road stops while the shopper's finger finds Jump. Its wash ends in white
 * as a disc grows from the mark; the mark is the Thinking Orb's, in white.
 */
export const wellnessGameForADiscount: JourneyPage = {
  slug: "wellness-game-for-a-discount",
  seo: {
    title: "A short game in the chat that earns a discount",
    description:
      "When a shopper taps your Instagram ad for a game, Crossword opens a page with your chat set into it, where a short game takes $3 off your trial kit.",
  },
  h1: "Turn an ad click into a short game that earns a discount",
  answer:
    "When a shopper taps your Instagram ad for a game, Crossword opens a page in the ad’s colors and words, with your chat set into it. One tap starts the game in the chat: hop four hurdles, and $3 comes off your trial kit, applied before it goes in the bag. The chat answers questions too, and the shopper pays on the same visit.",
  moment: {
    trigger: "On a Friday evening, a shopper in Denver’s University Park taps Play now on Daygrove’s Instagram story, which offers $3 off for a short game.",
    state: "Curious about Daygrove, but not sure a $39 kit is worth a try.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-daily-ritual-kit",
    badges: ["No caffeine", "Lab tested"],
    inline: { title: "" },
    landing: {
      ad: {
        handle: "daygrove",
        kicker: "Unlock $3 off",
        title: "Four hops to $3 off",
        line: "Clear four hurdles in our chat to take $3 off the Daily Ritual Kit.",
        cta: "Play now",
      },
      // Daygrove's own colors, as on the kit's tin: its blue, its orange and the tin's yellow.
      palette: { ink: "#344da3", accent: "#e7663b", accent2: "#f2df8b", paper: "#fdf6e9", soft: "#f8ecc6" },
      path: "play-for-3-off?utm_campaign=four_hops",
    },
    checkout: {
      address: "Home · University Park, Denver 80210",
      shipping: 4.95,
      // The reward the game gives, off the kit: $36 in place of $39, before the sales tax.
      discount: { label: "Game reward", amount: 3 },
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "DG-32705", lines: ["Paid $44.24 with Apple Pay", "Game reward: $3 off the Daily Ritual Kit", "Ships in 2 to 4 business days"] },
    },
    context: "Four hops to $3 off · Daily Ritual Kit",
    // Storybook's game page asks for an answer in the shopper's own words, as its quiz does.
    placeholder: "Or tell us in your own words…",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the first hop, the other three, then the reward. Its run keeps real time, so pace 1.
    loop: { steps: [4, 5, 6], pace: 1 },
    // The still frame: the game, one hurdle cleared and the next at the gummy's feet.
    poster: 4,
    steps: [
      {
        caption:
          "On a Friday evening, a shopper in Denver’s University Park sees Daygrove’s Instagram story: clear four hurdles in a short game, and take $3 off the Daily Ritual Kit.",
        page: { screen: "ad", items: 0 },
        time: "8:12 PM",
        hold: 2400,
      },
      {
        caption:
          "They tap Play now. Daygrove’s site opens on a page built from the ad, over the kit, with Daygrove’s chat set into the page. It greets them, with Play now filled in.",
        tap: "Play now",
        agent: "Hi! I’m your Daygrove guide. Tell us what you like, and we’ll find a starting point that fits.",
        chips: ["What’s in the kit?", "How long does it last?", "Play now"],
        match: "Play now",
        page: { screen: "landing", panel: "open" },
      },
      {
        caption: "They tap Play now. The chat fills with Daygrove’s blue while the game loads.",
        tap: "Play now",
        page: { game: { move: "load", cleared: 0, hearts: 3 } },
      },
      {
        caption: "The chat says how to win, and the game opens under its message: a gummy on a road at night, three hearts, and the first hurdle coming.",
        agent: "Clear 4 hurdles to unlock $3 off. Tap Jump or press Space to hop.",
        // As Storybook's: no rating buttons under the game or the message before it.
        rating: false,
        card: {
          type: "game",
          name: "Gummy Jump",
          goal: 4,
          hearts: 3,
          reward: {
            title: "You earned $3 off.",
            line: "Your Gummy Jump reward is already applied. Your next pick is ready.",
            product: "daygrove-daily-ritual-kit",
            price: 36,
            note: "$3 game reward · Applied to one item",
            button: "Add to bag · $36",
          },
        },
        page: { game: { move: "run", cleared: 0, hearts: 3 } },
      },
      {
        caption: "They tap Jump as the first hurdle comes, and the gummy hops it: 1 of 4.",
        tap: "Jump ↑",
        page: { game: { move: "hop", cleared: 1, hearts: 3 } },
      },
      {
        caption: "Three more hurdles, three more taps. All four cleared, with all three hearts left.",
        tap: "Jump ↑",
        page: { game: { move: "hop", cleared: 4, hearts: 3, hops: 3 } },
      },
      {
        caption: "The game turns into the reward: the Daily Ritual Kit at $36 in place of $39, with the $3 already applied.",
        page: { game: { move: "won", cleared: 4, hearts: 3 } },
        hold: 3600,
      },
      {
        caption: "They tap Add to bag. The bag opens with the kit at $36, and the game reward on a line under its name.",
        tap: "Add to bag · $36",
        page: { cart: "open", panel: "closed", items: 1 },
        hold: 2600,
      },
      {
        caption: "They tap Checkout. The checkout opens at payment: the kit at $36, $4.95 shipping under $50, and tax, $44.24 in all.",
        tap: "Checkout",
        page: { screen: "checkout", cart: "closed", pay: "Apple Pay" },
        hold: 2600,
      },
      {
        caption: "They pay with Apple Pay. Three minutes after they tapped the ad, the order is placed, with the game’s $3 off.",
        tap: "Pay $44.24",
        page: { placed: true },
        time: "8:15 PM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "A game of a few seconds that pays: $3 off a kit they wanted to try.",
      "The reward applied at once, with no code to copy or lose.",
      "Answers in the same chat, before or after they play.",
    ],
    brand: [
      "A reason to click that isn’t another plain discount ad.",
      "A discount tied to one product and earned in play, so it doesn’t spread like a code.",
      "Each play, win and order tied to the ad that brought the shopper, so you can see what the game is worth.",
    ],
  },
  steps: [
    {
      title: "It reads the ad",
      body: "Your game ad’s link carries campaign tags. When a shopper taps Play now, Crossword reads them and opens the page made for that ad, in its colors and words, with your chat set into it.",
    },
    {
      title: "It starts the game",
      body: "The chat greets the shopper with Play now filled in. One tap loads the game in the chat: a runner on a road at night, four hurdles to hop and three hearts to lose.",
    },
    {
      title: "It applies the reward",
      body: "Once the shopper clears four hurdles, the game turns into the reward: your product with $3 off already applied, and a button that adds it to the bag. If they run out of hearts, they can try again.",
    },
    {
      title: "It hands over",
      body: "The bag and the checkout keep the $3 off, with no code to type. A question about the kit, before or after the game, goes to the ingredient and lab specialist.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Games specialist",
    role: "Runs a short game in the chat for shoppers who tap your game ad, and applies the reward they win to the product it’s for.",
    partners: [
      {
        name: "Campaign specialist",
        role: "Builds the page the ad leads to, in the ad’s colors and words, with your chat set into it.",
      },
      {
        name: "Ingredient and lab specialist",
        role: "Answers questions about the kit and what’s in it, before or after the game.",
      },
    ],
  },
  voices: {
    ask: "How do I get the $3 off?",
    replies: [
      {
        brand: "daygrove",
        text: "Tap Play now and hop four hurdles. The $3 comes off the Daily Ritual Kit right away, so it’s $36 in your bag. No code to copy!",
      },
      {
        brand: "tendloop",
        text: "Hop four hurdles in the game in our chat, and $3 comes off the Palm Mini in your bag. You get three hearts, so one miss won’t end it.",
      },
      {
        brand: "alderday",
        text: "Play the short game in our chat: clear four hurdles, and $3 comes off the Travel Trio, a sachet of each of our three, before you add it to your bag.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for your game ad, on desktop and phone",
      when: ["A shopper taps Play now on your Meta or Instagram ad for the game, read from its campaign tags", "They tap Play now in the chat on that page"],
    },
    welcome: "Hi! I’m your Daygrove guide. Tell us what you like, and we’ll find a starting point that fits.",
    starters: ["What’s in the kit?", "How long does it last?", "Play now"],
    proactive: [
      {
        when: "The shopper taps Play now",
        says: "Clear 4 hurdles to unlock $3 off. Tap Jump or press Space to hop.",
      },
      {
        when: "The shopper clears four hurdles",
        says: "You earned $3 off. Your Gummy Jump reward is already applied. Your next pick is ready.",
      },
      {
        when: "The shopper runs out of hearts",
        says: "Give it another go. Your next try starts fresh.",
      },
      {
        when: "The shopper taps What’s in the kit?",
        says: "A mini pouch of Rise Gummies for the morning, and mini sprays of Pause for the afternoon and Settle for the evening. An outside lab tests every batch. Pregnant, nursing or on medication? Check with your doctor first.",
      },
      {
        when: "The shopper taps How long does it last?",
        says: "Two weeks: two Rise Gummies with breakfast, two sprays of Pause around 1 PM and two sprays of Settle after dinner, each day.",
      },
    ],
    goal: "The shopper plays, wins and buys the kit on the same visit, with the reward already applied.",
    handoff:
      "Once the kit is in the bag, the checkout keeps the reward. A question about the kit or what’s in it goes to the ingredient and lab specialist, and one about medication or pregnancy to the safety guardrail.",
    platforms: ["A page for your game ad, on desktop and phone", "Your chat, set into that page, with the game in it", "Your site’s bag and checkout"],
    data: ["Your Meta ad campaigns: their tags, pictures and words", "Your catalog, with the product the reward goes on", "Your discount rules, so the reward applies at checkout"],
    controls: [
      "How many hurdles win, and how many hearts a shopper gets",
      "The reward, and the product it goes on",
      "How many times a shopper can win",
      "The colors and words it takes from the ad",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["wellness-ad-matched-landing-page", "wellness-goal-finder", "wellness-subscribe-without-the-trap"],
  faq: [
    {
      q: "What if the shopper runs out of hearts?",
      a: "The game says ‘Give it another go.’ and offers Try again, which starts a fresh run. You choose how many times a shopper can win.",
    },
    {
      q: "How does the reward reach the checkout?",
      a: "As a discount on one product in your store, added when the shopper wins, so the bag and the checkout show the lower price. There’s no code to copy, share or lose.",
    },
    {
      q: "Who sees the game?",
      a: "Shoppers who tap your ad for it, on the page built from that ad. You can also offer it in your site’s chat.",
    },
    {
      q: "Can I change the game?",
      a: "You set how many hurdles win, how many hearts a shopper gets, the reward and the product it goes on. The runner takes your product’s colors.",
    },
    {
      q: "Does the chat still give the safety lines?",
      a: "Yes. An answer about the kit or what’s in it carries the line your products need, as on every other page: ‘Pregnant, nursing or on medication? Check with your doctor first.’",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your Meta ad account and your catalog, builds the page for the ad, sets up the game and its reward with you, tests the journey, then turns it on for a share of your ad traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
