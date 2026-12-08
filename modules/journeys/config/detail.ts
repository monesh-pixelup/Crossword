const numberWords: Record<number, string> = { 3: "three", 4: "four", 5: "five", 6: "six" };

/** Copy shared by every journey page (/journeys/<slug>); each journey's own words are in config/pages. */
export const detail = {
  crumbs: { home: "Home", journeys: "Journeys" },
  hero: {
    runsOn: "Runs on",
    agent: "Agent",
    shownOn: "Shown on",
    fictional: (brand: string) => `${brand} is a made-up store we use to show the journey.`,
    all: "All journeys",
    loading: "Loading the journey",
  },
  moment: { eyebrow: "The moment", title: "When it starts", trigger: "What sets it off", state: "Where the shopper’s head is" },
  sees: {
    eyebrow: "The shopper’s view",
    title: "What the shopper sees",
    intro: "Step through it on a desktop or a phone. The words are the ones the shopper reads.",
    desktop: "Desktop",
    phone: "Phone",
    /** The switch between the apps a demo's messages can arrive in, where it has messages. */
    app: "App",
    texts: "iMessage",
    whatsapp: "WhatsApp",
    back: "Back",
    next: "Next step",
    stepOf: "Step {n} of {total}",
    transcript: "Read it as text",
    you: "Shopper",
    /** Before what a photo the shopper sends in the chat shows. */
    photo: "Their photo",
    page: "On the page",
    /** After the store's name, for its texts (in Messages), or its messages in WhatsApp. */
    byText: "by text",
    onWhatsApp: "on WhatsApp",
    choices: "Choices offered",
    /** After the store's name, for its proactive message over the chat button. */
    overChat: "over the chat button",
    /** The questions in Crossword's Ask Block on the page. */
    askBlock: "Ask AI on the page",
    /** Crossword's line of what buyers say in their reviews, under the product's stars on the page. */
    reviewLine: "What buyers say, under the stars",
    /** The buyers' photos and reviews under the delivery line, once Crossword sets their filter to the shopper's skin. */
    twins: "Photos and reviews, under the delivery line",
    /** Crossword's decoder for a product's ingredient list, on the page beside the list. */
    decoder: "The list decoded, on the page",
    /** The add-to-bag button's waitlist and Crossword's button under it, once the shopper picks a sold-out shade. */
    waitlist: "Buttons on the page",
    /** Crossword's button under the bag's Checkout button, with the store's policy in short. */
    underCheckout: "Under the Checkout button",
    /** Crossword's line on paying in installments above the bag's Checkout button, and the payments it unfolds to. */
    aboveCheckout: "Above the Checkout button",
    /** Crossword's impact card, on the page below the fold: the figure behind each of the store's badges. */
    impact: "The impact card, on the page",
    /** Products an on-page component offers to add to the bag, each with its size and price. */
    addons: "Add-ons offered",
    /** The strip across the chat as a person on the store's team joins it or leaves it. */
    inChat: "In the chat",
    /** The bag's own lines as they change: the points the shopper uses, the subtotal and the free-shipping bar. */
    bag: "In the bag",
  },
  value: { eyebrow: "Value", title: "What each side gets", shopper: "For the shopper", brand: "For the brand" },
  how: {
    eyebrow: "How it works",
    title: "Four steps, one specialist",
    team: "Where it sits",
    teamIntro: "Every reply passes through the brand agent, which holds the brand’s voice and rules. The specialist for this journey works in one cluster beside the others.",
    /** The team's shape, as the board writes it ("1 + 5"). */
    shape: (clusters: number) => `1 + ${clusters}: one brand agent over ${numberWords[clusters] ?? clusters} clusters of specialists`,
    here: "This journey",
    specialist: "This journey’s specialist",
    partners: "Works with",
  },
  voices: {
    eyebrow: "Brand voice",
    title: "One answer, three voices",
    intro: "The facts stay the same. The brand agent sets how they sound. Here is the same answer as three kinds of brand would give it.",
    voice: "Voice",
  },
  setup: {
    eyebrow: "Setup",
    title: "What you set up",
    intro: "Laid out as Crossword’s journey editor shows it.",
    engage: "Engage",
    resolve: "Resolve",
    outcome: "Outcome",
    journeys: "Journeys",
    live: "Live",
    test: "Test",
    entry: "Entry point",
    startsWhen: "Starts when the shopper",
    welcome: "Welcome message",
    starters: "Conversation starters",
    proactive: "Proactive messages",
    agent: "Agent",
    goal: "Goal",
    primary: "Primary",
    handoff: "Handoff",
    via: "Speaks through the brand agent",
    routes: "Hands to",
    platforms: "Where it runs",
    data: "What Crossword needs",
    controls: "What you control",
    launch: "Going live",
    launchBody:
      "With Managed Launch, Crossword’s team builds the journey from your catalog, notes and policies, tests it, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    launchLink: "How Managed Launch works",
  },
  related: { eyebrow: "Keep going", title: "Related journeys" },
  faq: { eyebrow: "Questions", title: "Questions brands ask" },
};

export const stepOf = (n: number, total: number) => detail.sees.stepOf.replace("{n}", String(n)).replace("{total}", String(total));
