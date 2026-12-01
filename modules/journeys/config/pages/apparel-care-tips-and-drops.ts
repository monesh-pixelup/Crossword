import type { JourneyPage } from "../../lib/types";

/**
 * Apparel POST-03, care tips and the drop calendar (the board's "Sneaker Lifecycle & Community Retention Concierge",
 * AGENT-POSTCARE-01): 48 hours after delivery to a shopper in Denver's Congress Park, a message by text (iMessage) or
 * WhatsApp offers care tips for the pair's suede and mesh, shows the drops coming in the next two weeks with a link to
 * the calendar, then invites the shopper to share the pair on Instagram. Shown on Kite Club with the 9K Cloud
 * Nightfall, the collab from the final-sale page (MOFU-08); every brand, shoe and drop is made up. The board's 48
 * hours, its three buttons (in WhatsApp; a numbered list in texts, which have no buttons), its three tips, the drop
 * list with the calendar link, the Instagram invite and the taste kept for later drop alerts are kept. Its real shoe,
 * care brand, labels and magazine become made-up ones, and its care button opens Kite Club's own kit, as on the care
 * add-on page (BOFU-02). The board says dry storage keeps the midsole cushioned; the tip says what a heater does to wet
 * suede instead, for a Denver winter.
 */
export const apparelCareTipsAndDrops: JourneyPage = {
  slug: "apparel-care-tips-and-drops",
  seo: {
    title: "Care tips by text or WhatsApp, with the drop calendar",
    description:
      "Two days after delivery, Crossword sends care tips for the pair’s materials by text or WhatsApp, then the drops coming next and a link to your calendar.",
  },
  h1: "Keep the pair looking new, and the shopper coming back",
  answer:
    "Two days after a pair arrives, Crossword sends the shopper care tips for its materials, such as suede and mesh, by text or WhatsApp. A reply brings the drops coming in the next two weeks, or the care products that suit the pair. What the shopper picks shapes the drop alerts they get next.",
  moment: {
    trigger: "On Wednesday evening, 48 hours after their 9K Cloud Nightfall arrived, a shopper in Denver’s Congress Park gets a message from Kite Club.",
    state: "Loves the pair, and wants to keep the suede looking new through the snow.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k-nightfall",
    sizes: {
      label: "Select size (US)",
      options: ["7", "8", "9", "10", "11", "12", "13"],
      soldOut: ["8", "13"],
    },
    badges: ["Limited drop", "Final sale"],
    // No on-page component in this journey: it all happens in Messages.
    inline: { title: "" },
    placeholder: "Ask about fit, delivery or drops",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the check-in with its choices, the care tips, the drops coming next.
    loop: { steps: [1, 2, 3], pace: 0.85 },
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: { caption: "On Monday evening, a shopper in Denver’s Congress Park gets the 9K Cloud Nightfall, a limited collab. Kite Club confirms the delivery on WhatsApp." },
        1: { caption: "48 hours later, Kite Club checks in about the pair’s suede and mesh, with three buttons." },
        2: { caption: "They tap See the care tips. The tips come from the store’s care guide, for this pair’s materials." },
        3: { caption: "They tap Upcoming drops, and see what lands in the next two weeks, with a button for the drop calendar." },
      },
    },
    steps: [
      {
        caption: "On Monday evening, a shopper in Denver’s Congress Park gets the 9K Cloud Nightfall, a limited collab. Kite Club confirms the delivery by text.",
        // No-break spaces keep times and the shoe's name whole in the messages.
        agent: "Delivered at **6:05\u00a0PM**. Enjoy your **9K\u00a0Cloud Nightfall**!",
        page: { screen: "messages" },
        day: "Monday",
        time: "6:05 PM",
        hold: 2200,
      },
      {
        caption: "48 hours later, Kite Club checks in about the pair’s suede and mesh, with three choices.",
        agent: "Hope you’re loving your new pair! Want three quick tips to keep the suede and mesh fresh through a Denver winter?",
        chips: ["See the care tips", "Upcoming drops", "Shop care products"],
        day: "Wednesday",
        time: "6:05 PM",
      },
      {
        caption: "They reply 1 for the care tips. The tips come from the store’s care guide, for this pair’s materials.",
        shopper: "1",
        agent: "Here they are, from our store team:",
        card: {
          type: "note",
          title: "Suede and mesh care",
          lines: [
            "Brush dried snow and salt off the suede with a soft, dry brush.",
            "Wipe the mesh with a little foam cleaner on a damp microfiber cloth.",
            "Let a wet pair dry at room temperature, never on a heater.",
          ],
        },
        chips: ["Upcoming drops", "Shop care products"],
        time: "6:20 PM",
        hold: 3800,
      },
      {
        caption: "They reply 1 again for the drops, and see what lands in the next two weeks, with a link to the drop calendar.",
        shopper: "1",
        agent: "Three drops in the next two weeks, each at **10\u00a0AM**:",
        card: {
          type: "note",
          title: "Coming to Kite Club",
          lines: ["Saturday: 9K\u00a0Cloud in two new colors", "Next Thursday: Kite Club Studio overshirts", "Next Saturday: Northpaw Ridge XT in Ember"],
        },
        link: { title: "Kite Club drop calendar", button: "See the calendar" },
        time: "6:21 PM",
        hold: 3400,
      },
      {
        caption: "A minute later, Kite Club invites them to share the pair on Instagram. What they picked goes into their profile, so later drop alerts match their taste.",
        agent: "Heading out in your new pair? Tag **Kite Club** on Instagram. Our team often shares shoppers’ pairs on the feed.",
        time: "6:22 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Care tips for the pair they bought, by text or WhatsApp.",
      "The next drops, without searching the site.",
      "The care kit that suits the pair, if they want one.",
    ],
    brand: [
      "A helpful first message after delivery.",
      "Shoppers who know when the next drop lands.",
      "Each shopper’s taste on record, for later drop alerts.",
    ],
  },
  steps: [
    {
      title: "It waits for delivery",
      body: "When your carrier confirms delivery, Crossword waits 48 hours, then messages the shopper by text or WhatsApp.",
    },
    {
      title: "It sends care tips",
      body: "The tips come from your care guide, matched to the pair’s materials, such as suede and mesh.",
    },
    {
      title: "It shows the next drops",
      body: "One reply lists the drops in the next two weeks, with a link to your drop calendar.",
    },
    {
      title: "It notes their taste",
      body: "What the shopper picks goes into their profile, so later drop alerts match their taste.",
    },
  ],
  agents: {
    cluster: "after",
    specialist: "Care and community specialist",
    role: "Checks in after delivery with care tips, shows the next drops and invites shoppers to share their pairs.",
    partners: [
      {
        name: "Care advisor",
        role: "Suggests the care kit that suits the pair’s material.",
      },
      {
        name: "Drop concierge",
        role: "Sends drop alerts that match the taste the shopper showed.",
      },
    ],
  },
  voices: {
    ask: "How do I keep these clean?",
    replies: [
      {
        brand: "kite-club",
        text: "Brush the suede with a dry brush and keep water off it. Wipe the mesh with a damp cloth. Want our suede kit for it?",
      },
      {
        brand: "velvet-monsoon",
        text: "Brush the suede gently while it is dry, and keep water away from it. A damp cloth will refresh the mesh. Our care kit has all you need for both.",
      },
      {
        brand: "kestrel-run",
        text: "Dry brush on the suede, no water. Damp cloth on the mesh. Dry them at room temperature after a snowy run, never on a heater.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, by iMessage or WhatsApp",
      when: ["48 hours after the carrier confirms delivery", "The shopper agreed at checkout to texts or WhatsApp messages"],
    },
    welcome: "Hope you’re loving your new pair! Want three quick tips to keep the suede and mesh fresh through a Denver winter?",
    starters: ["See the care tips", "Upcoming drops", "Shop care products"],
    proactive: [
      {
        when: "48 hours after delivery",
        says: "Hope you’re loving your new pair! Want three quick tips to keep the suede and mesh fresh through a Denver winter?",
      },
      {
        when: "The pair is smooth leather",
        says: "Hope you’re loving your new pair! Want three quick tips to keep the leather clean and soft?",
      },
      {
        when: "After the tips and the drops",
        says: "Heading out in your new pair? Tag Kite Club on Instagram. Our team often shares shoppers’ pairs on the feed.",
      },
    ],
    goal: "The shopper keeps the pair looking new and comes back for the next drop.",
    handoff:
      "What the shopper picks is saved to their profile, so later drop alerts match their taste. A question about a fault goes to your team, with the order attached.",
    platforms: ["iMessage and WhatsApp, from your business number"],
    data: [
      "Orders, with delivery confirmations from your carriers",
      "Consent to texts or WhatsApp messages, given at checkout",
      "Your care guide, by material",
      "Your drop calendar",
    ],
    controls: [
      "How long after delivery it writes, and at what hours",
      "Which tips go with which materials",
      "Which drops it mentions, and how far ahead",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-sneaker-care-add-on", "apparel-drop-day-queue", "apparel-order-tracking"],
  faq: [
    {
      q: "When does the message go out?",
      a: "48 hours after your carrier confirms delivery, unless you set another delay. You also choose the hours it may write, so nobody gets a message late at night.",
    },
    {
      q: "Who gets it?",
      a: "Only shoppers who agreed at checkout to get texts or WhatsApp messages from you. Others find the same care guide on your site.",
    },
    {
      q: "Where do the care tips come from?",
      a: "From your own care guide. Crossword picks the tips that match the pair’s materials, such as suede, mesh or smooth leather, and says nothing your guide doesn’t.",
    },
    {
      q: "Which drops does it mention?",
      a: "Those on your drop calendar for the next two weeks, or as far ahead as you choose. Styles like the pair the shopper bought come first.",
    },
    {
      q: "What does it do with what the shopper picks?",
      a: "It saves it to the shopper’s profile, such as an interest in drops or in suede care, so later drop alerts match their taste.",
    },
    {
      q: "Can it sell care products?",
      a: "Yes. Asking for care products brings the kit that suits the pair’s material, such as the suede kit for this pair, with a link to buy it on your site.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your orders, carriers and number for iMessage and WhatsApp, writes the tips and messages with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
