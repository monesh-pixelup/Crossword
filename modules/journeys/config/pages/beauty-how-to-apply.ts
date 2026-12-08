import type { JourneyPage } from "../../lib/types";

/**
 * Beauty POST-03, how to apply it and care for the tools (the board's "Application Technique & Tool Hygiene
 * Onboarding", its "Ritual & Tool Care Coach", AGENT-CARE-COACH-01): on a Saturday morning, two days after their first
 * Melloa order arrived, Melloa checks in on WhatsApp with a real estate agent in Denver's South Park Hill, who has an
 * open house at noon. They wore it all for showings the day before, and by lunch the tint had rolled into little bits
 * over their sunscreen. The technique coach names it, pilling, says why it happens and sends the routine in order: a
 * picture of the four steps, with a line on each (their sunscreen, left to set for 2 minutes, then Cloud Tint, Petal
 * Flush and Skin Veil, each pressed on). They try again, with no bits this time, and ask how to clean the puff: once a
 * week, with gentle soap, and never back in the compact damp, which can grow mold and crusts the powder. Every brand,
 * product and person is made up.
 *
 * Kept from the board: the check-in on WhatsApp 24 to 72 hours after delivery, its welcome (made Melloa's own), its
 * three buttons ("Show Application Technique", "How to Wash & Sanitize My Brush" and "Routine Layering Order", cut to
 * WhatsApp's 20 characters: "How to apply it", "Washing the puff" and "What goes first"), its quick-care card (here a
 * picture of the steps at the top of the message, with a line on each under it), fingers-only blending, layering over
 * sunscreen without pilling, a flush built a dot at a time, a wash routine with a warning against the mistake that
 * ruins the tool, and its hand-offs: a reaction goes to the skin safety advisor (AGENT-SAFETY-01) and on to a person on
 * the team (AGENT-ESCALATE-01), the refill concierge (AGENT-REFILL-01) takes over before a product runs low, and
 * Crossword logs each check-in on the customer's profile (in the setup). Changed: its three tips (a mineral SPF 30 as
 * primer, a cream blush, a champagne highlighter) become Melloa's: the customer's own sunscreen, as Melloa sells none,
 * then Cloud Tint, Petal Flush (a liquid blush) and Skin Veil. Its "works on lips and eyes too" goes: Petal Flush's
 * pink is Red 7 Lake, which the FDA doesn't allow near the eyes, and Melloa's label doesn't say lips. Its hairbrush
 * (washed every 3 to 4 weeks, dried bristles down, brushed from the ends up) is Swayloom's voice, and Melloa's tool is
 * the puff in its compact. Its warning that a salon disinfectant rusts steel bristles becomes the damp puff here, and
 * the FAQ keeps a harsh cleaner on steel bristles, without the brand the board names. Its card "embedded in account
 * order view" isn't shown. Mine alone: the real estate agent, the order, the open house, the times, the pilling and the
 * puff.
 */
export const beautyHowToApply: JourneyPage = {
  slug: "beauty-how-to-apply",
  seo: {
    title: "How-to-apply guides for new beauty customers, on WhatsApp",
    description:
      "A few days after delivery, Crossword checks in with new customers on WhatsApp or by text, says why their makeup pills, and sends their routine in order, with how to care for their tools.",
  },
  h1: "Show new customers how to apply what they bought",
  answer:
    "A few days after a first order arrives, Crossword messages the customer on WhatsApp or by text to ask how it’s going. When something went wrong, such as makeup pilling over sunscreen, it says why and sends the routine in order, as a picture with a line on each product. It covers care too, such as how to clean a puff or a brush.",
  moment: {
    trigger: "Two days after their first Melloa order arrived, Melloa checks in on WhatsApp with a real estate agent in Denver’s South Park Hill.",
    state: "They wore it all for showings yesterday, and by lunch the tint had rolled into little bits over their sunscreen.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-2",
    badges: ["Vegan", "Fragrance-free"],
    // No on-page component in this journey: the check-in comes in WhatsApp, or in Messages.
    inline: { title: "" },
    // The customer agreed to messages when they ordered; the board's journey runs on WhatsApp.
    app: "whatsapp",
    placeholder: "Ask how to apply or care for it",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "On a Saturday morning, two days after their first Melloa order arrived, Melloa messages a real estate agent in Denver’s South Park Hill on WhatsApp to ask how it’s going, with three buttons for tips.",
        },
        2: {
          caption:
            "They tap Show me the order. The coach sends a picture of the four steps in order, with a line on each: their sunscreen, left to set for 2 minutes, then Cloud Tint, Petal Flush and Skin Veil, each pressed on.",
        },
      },
    },
    // The hero's loop: the pilling and why, the routine in order, then the puff.
    loop: { steps: [1, 2, 3], pace: 0.78 },
    // The still frame: the routine, as a picture of its steps.
    poster: 2,
    steps: [
      {
        caption:
          "On a Saturday morning, two days after their first Melloa order arrived, Melloa texts a real estate agent in Denver’s South Park Hill to ask how it’s going, with three choices of tips.",
        agent:
          "Hi! Your **Cloud\u00a0Tint**, **Petal\u00a0Flush** and **Skin\u00a0Veil** arrived on Thursday. How’s it going? I can send a few tips, so it all blends in smoothly.",
        chips: ["How to apply it", "What goes first", "Washing the puff"],
        page: { screen: "messages" },
        day: "Saturday",
        time: "9:00 AM",
        hold: 3200,
      },
      {
        caption:
          "They write that by lunch yesterday, the tint had rolled into little bits over their sunscreen. The technique coach names it, pilling, says why it happens and offers the order that keeps it smooth.",
        shopper: "Honestly, it went patchy by lunch yesterday. The tint rolled into little bits over my sunscreen.",
        agent: "That’s pilling, and it’s easy to fix! It happens when tint goes on before sunscreen has set, or gets rubbed in. Want the order that keeps it smooth?",
        chips: ["Show me the order"],
        time: "9:06 AM",
        hold: 3600,
      },
      {
        caption:
          "They reply 1. The coach sends a picture of the four steps in order, with a line on each: their sunscreen, left to set for 2 minutes, then Cloud Tint, Petal Flush and Skin Veil, each pressed on.",
        shopper: "1",
        agent: "Here it is. Press everything on, instead of rubbing:",
        // Melloa sells no sunscreen, so the customer's own goes first, as a step of theirs.
        card: {
          type: "guide",
          title: "Your routine, in order",
          steps: [
            { habit: "Your sunscreen", icon: "sun", line: "let it set for 2 minutes" },
            { product: "melloa-cloud-tint-2", line: "two dots on each cheek, pressed out from the middle" },
            { product: "melloa-petal-flush-rose", line: "one dot on each cheek, tapped up toward the temple" },
            { product: "melloa-skin-veil", line: "pressed on with the puff, only where you get shiny" },
          ],
        },
        time: "9:07 AM",
        hold: 4400,
      },
      {
        caption:
          "Before an open house at noon, they try again: no bits this time. They ask how to clean the puff. Once a week, with gentle soap, and never back in the compact damp: a damp puff can grow mold, and it crusts the powder.",
        shopper: "Tried it your way. No bits this time! How should I clean the puff?",
        agent:
          "So glad! Wash it once a week: a drop of gentle soap in warm water, rinse until the water runs clear, then let it dry overnight. Never put it back damp: a damp puff can grow mold, and it leaves a hard crust on the powder.",
        time: "9:34 AM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "A check-in a few days in, when first tries go wrong.",
      "Why their makeup pilled, and the fix, in plain words.",
      "Their routine in order, as a picture to keep.",
    ],
    brand: [
      "Fewer returns of products that were only used the wrong way.",
      "New customers who get a good result in their first week.",
      "What new customers struggle with, in their own words.",
    ],
  },
  steps: [
    {
      title: "It checks in after delivery",
      body: "One to three days after a first order arrives, it messages the customer on WhatsApp or by text, with buttons for the usual questions.",
    },
    {
      title: "It finds what went wrong",
      body: "It reads what the customer says, names the problem, such as pilling, and says why it happens, in plain words.",
    },
    {
      title: "It sends the routine",
      body: "A picture of the steps in order, from your products and any of theirs, such as sunscreen, with a line on how to apply each.",
    },
    {
      title: "It covers care",
      body: "How to clean a puff or a brush, and the mistake that ruins it. Anything that stings or itches goes to your team at once.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Technique coach",
    role: "Checks in after delivery, and shows customers how to apply what they bought and care for its tools.",
    partners: [
      {
        name: "Skin safety advisor",
        role: "Takes over at once when a customer says something stings, itches or burns, and passes it to a person on your team.",
      },
      {
        name: "Refill concierge",
        role: "Before a product runs low, offers the next one.",
      },
    ],
  },
  voices: {
    ask: "Any tips for my first week?",
    replies: [
      {
        brand: "melloa",
        text: "Sunscreen first, and let it set for 2 minutes. Then press Cloud Tint on with your fingertips instead of rubbing, so it doesn’t pill.",
      },
      {
        brand: "doseline",
        text: "Patch-test it first, on the inside of your elbow, then start every other night. One pump is plenty: let it sink in before your moisturizer.",
      },
      {
        brand: "swayloom",
        text: "Brush from the ends up in short strokes, then one slow pass from root to end. Every 3 to 4 weeks, wash the brush in warm water with a drop of shampoo, and let it dry pins down.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: ["One to three days after a first order is delivered", "Has agreed to get WhatsApp messages or texts from you"],
    },
    welcome: "Hi! Your Cloud Tint, Petal Flush and Skin Veil arrived on Thursday. How’s it going? I can send a few tips, so it all blends in smoothly.",
    starters: ["How to apply it", "What goes first", "Washing the puff"],
    proactive: [
      {
        when: "They tap How to apply it",
        says: "Fingertips work best. Two dots of Cloud Tint on each cheek, pressed out from the middle, then one dot of Petal Flush, tapped up toward the temple.",
      },
      {
        when: "They tap What goes first",
        says: "Your sunscreen, then 2 minutes for it to set. Then Cloud Tint, Petal Flush and Skin Veil, each pressed on instead of rubbed.",
      },
      {
        when: "They tap Washing the puff",
        says: "Once a week, with a drop of gentle soap in warm water. Let it dry overnight before it goes back in the compact.",
      },
      {
        when: "They say something stings, itches or burns",
        says: "Please stop using it and rinse it off with cool water. I’m passing this to our team now, and they’ll write to you today.",
      },
    ],
    goal: "New customers get a smooth finish in their first week, and keep their tools clean.",
    handoff:
      "A customer who says something stings, itches or burns goes at once to the skin safety advisor, then to a person on your team, with the products and the order. Before a product runs low, the refill concierge takes over, and Crossword logs each check-in on the customer’s profile.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your store, for delivery dates and what each order holds",
      "Your customer profiles, where each check-in is logged",
    ],
    data: [
      "Delivery dates for each first order",
      "Your notes for each product: how much, in what order, and with what",
      "Care notes for each tool: how to clean it, and what ruins it",
      "Each product’s ingredients, for a question about a reaction",
    ],
    controls: [
      "How many days after delivery it checks in, and at what time",
      "Which tips it sends for each product",
      "What it passes to your team, and when",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-returns-and-damage", "beauty-layering-actives-safely", "wellness-day-7-and-28-check-ins"],
  faq: [
    {
      q: "When does the check-in go out?",
      a: "One to three days after a first order is delivered, at a time you choose, and only to customers who agreed to WhatsApp messages or texts from you. One reply stops them.",
    },
    {
      q: "Where do the tips come from?",
      a: "From your notes for each product: how much to use, in what order, and with what. It doesn’t make up technique, and it never names another brand’s product.",
    },
    {
      q: "What about a step you don’t sell, like sunscreen?",
      a: "It names the step and fits it into the routine, as it does here with sunscreen, and says what to look for if they ask. It never recommends another brand.",
    },
    {
      q: "What if something stings or itches?",
      a: "It tells them to stop using it and rinse it off, and passes the chat at once to the skin safety advisor and a person on your team, with the products and the order. It never guesses at the cause.",
    },
    {
      q: "Does it cover tools, like brushes?",
      a: "Yes, from your care notes: how to clean each tool, how often, and what to avoid, such as a harsh cleaner on steel bristles.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store and your messages, writes the tips with you, tests the journey, then turns it on for a share of your new customers first. Your part is about 30 minutes a week.",
    },
  ],
};
