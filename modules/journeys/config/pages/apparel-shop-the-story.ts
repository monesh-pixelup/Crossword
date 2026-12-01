import type { JourneyPage } from "../../lib/types";

/**
 * Apparel TOFU-03, shop the story (the board's "Editorial Inbound to Shoppable Canvas", its card "Culture-to-Commerce
 * Story Expander", run by its Editorial Style Curator, AGENT-CURATOR-01): on a Sunday morning a reader in Denver's
 * Alamo Placita reads "Terrace roots", a story in Stillblock's journal on how football fans' sneakers became an
 * everyday look. Once they have read past the third paragraph, a minute in, a quiet card under it shows the three shoes
 * the story follows, all in stock. A tap opens them in the chat over the story; the reader picks the Matchday and sees
 * how Stillblock's team wears it. When they head off without buying, the chat offers to text them the edit, and they
 * take it. Shown on Stillblock; every brand, shoe, story and person is made up.
 *
 * The board's trigger (40% of the story read and 30 seconds on it), its card between paragraphs 3 and 4, its welcome,
 * its three chips, its answer with the three silhouettes and "Which profile do you lean toward?", its pairing with
 * heavyweight relaxed poplin trousers and its offer to send the edit before the reader leaves are kept, as are its two
 * hand-offs (fit questions, launch events). VNV Magazine becomes Stillblock's journal; the Samba OG, Gazelle Indoor and
 * Handball Spezial become Halcyon's Terrace 78, Matchday and Handball 79, the three terrace models of the landing page
 * (TOFU-02); the Adidas x VNV Samba Mule becomes a made-up Halcyon x Stillblock Terrace 78 "Larimer", which only the
 * setup's proactive message names; the SS26 poplin pants become Stillblock's Relaxed Poplin Trouser; and the edit goes
 * by text or WhatsApp.
 */
export const apparelShopTheStory: JourneyPage = {
  slug: "apparel-shop-the-story",
  seo: {
    title: "Shoppable stories for your store’s journal",
    description:
      "When a reader is deep in a story on your site, Crossword shows the products it mentions in a quiet card, opens them without leaving the page and sends the edit for later.",
  },
  h1: "Let readers shop the story without leaving it",
  answer:
    "When a reader spends time on a story in your journal, Crossword shows the products it mentions in a quiet card below the third paragraph, with what’s in stock. A tap opens them in the chat over the story, and a reader who isn’t ready to buy can get the edit by text or WhatsApp.",
  moment: {
    trigger: "On a Sunday morning, a reader in Denver’s Alamo Placita spends a minute on “Terrace roots”, a story in Stillblock’s journal.",
    state: "Into the culture, and put off by anything that feels like a sales pitch.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "halcyon-matchday",
    sizes: { label: "Select size (US)", options: ["8", "9", "10", "11"] },
    badges: [],
    inline: {
      title: "Pairs in this story",
      at: "story",
    },
    article: {
      path: "journal/terrace-roots",
      section: "Journal · Culture",
      title: "Terrace roots",
      dek: "How a slim, low sneaker on a gum sole went from Britain’s football grounds to Denver’s sidewalks, and why it keeps coming back.",
      byline: "Words by Mara Quinlan",
      read: "6 min read",
      paragraphs: [
        "In the late ’70s, British football fans started following their clubs to away games across Europe. They came home with sneakers no store at home sold: slim and low, in soft leather and suede, on gum soles made for indoor courts.",
        "On the terraces, the standing ends of the grounds, those pairs became a quiet uniform. Halcyon’s Terrace, first made in 1978 for indoor football, set the shape: chalk leather, a forest-green stripe and a gum sole.",
        "Its cousins followed. The Matchday swapped the leather for burgundy suede on a chalk sole, and the Handball 79, made for a sport played in school gyms, came in sky-blue suede on a grippier sole. Fans traded them like badges.",
        "Nearly fifty years on, the look has never quite left. In Denver you see it on Larimer Street on a Saturday, under wide trousers and over white socks, on people who have never stood on a terrace.",
        "What keeps it going is the shape. A low, narrow sneaker sits under almost anything, and a gum sole wears in rather than out.",
      ],
      after: 3,
      products: ["halcyon-terrace-78", "halcyon-matchday", "halcyon-handball-79"],
    },
    context: "Journal · Terrace roots",
    placeholder: "Ask about the shoes in this story",
    note: "Free shipping over $75, in 2 to 4 business days",
    // The hero's loop: the card under the third paragraph, the three in the chat, the edit by text.
    loop: { steps: [1, 2, 5], pace: 0.8 },
    // The still frame: the card under the third paragraph.
    poster: 1,
    // The words that change when the edit goes by WhatsApp (see forApp).
    whatsapp: {
      steps: {
        1: { chips: ["See the three in stock", "Our Halcyon collab", "Send this edit to WhatsApp"] },
        4: {
          caption: "They don’t add anything to the bag and head for the tab’s close button. Before they go, the chat offers to send them the edit on WhatsApp, for later.",
          agent: "Not shopping today? I can send this edit to your WhatsApp, with the three pairs and the look, so it’s handy next time you’re near one of our stores.",
          chips: ["Send this edit to WhatsApp", "No thanks"],
        },
        5: {
          caption: "They tap Send this edit to WhatsApp. WhatsApp opens with the message written, and they send it. Stillblock replies with a link to their edit.",
          tap: "Send this edit to WhatsApp",
        },
      },
    },
    steps: [
      {
        caption: "On a Sunday morning, a reader in Denver’s Alamo Placita opens “Terrace roots” in Stillblock’s journal, a story on how football fans’ sneakers became an everyday look.",
        page: { screen: "article", items: 0 },
        time: "9:40 AM",
        hold: 2400,
      },
      {
        caption: "They read on. Past the third paragraph, a minute in, a quiet card under it shows the three shoes the story follows, all in stock.",
        agent: "Enjoying the story? All three pairs in it are in stock here, if you’d like a closer look.",
        chips: ["See the three in stock", "Our Halcyon collab", "Text me this edit"],
        page: { fit: "ask" },
        time: "9:41 AM",
        hold: 3000,
      },
      {
        caption: "They tap See the three in stock. The chat opens over the story, shows the three pairs and asks which one they lean toward.",
        tap: "See the three in stock",
        agent: "Here they are: the **Terrace 78** in chalk leather, the **Matchday** in burgundy suede and the **Handball 79** in sky suede. Which one do you lean toward?",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: { type: "picks", title: "In this story", products: ["halcyon-terrace-78", "halcyon-matchday", "halcyon-handball-79"] },
        page: { panel: "open" },
      },
      {
        caption: "They tap the Matchday. The chat shows how Stillblock’s team wears it: with a wide poplin trouser, to balance its low shape.",
        tap: "Matchday",
        shopper: "The Matchday",
        agent: "Good pick. It sits low and slim, so our team wears it with a wide, heavy trouser to balance it, like our **Relaxed Poplin Trouser** in washed navy. Want the full lookbook?",
        card: { type: "look", title: "How our team wears it", products: ["halcyon-matchday", "stillblock-poplin-trouser"] },
        chips: ["See the lookbook", "How does it fit?"],
        time: "9:44 AM",
      },
      {
        caption: "They don’t add anything to the bag and head for the tab’s close button. Before they go, the chat offers to text them the edit, for later.",
        agent: "Not shopping today? I can text you this edit, with the three pairs and the look, so it’s handy next time you’re near one of our stores.",
        chips: ["Text me this edit", "No thanks"],
        time: "9:47 AM",
      },
      {
        caption: "They tap Text me this edit. Messages opens with the text written, and they send it. Stillblock texts back a link to their edit.",
        tap: "Text me this edit",
        shopper: "Send me my terrace edit",
        agent: "Here’s your edit from “Terrace roots”: the three pairs in the story and how our team wears the Matchday. Tap a pair to check your size, or to have it held at one of our four Denver stores.",
        link: { title: "Your terrace edit", product: "halcyon-matchday", button: "See the edit" },
        page: { screen: "messages" },
        day: "Sunday",
        time: "9:47 AM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "The pieces from the story, in stock, without leaving it.",
      "How the store’s own team wears them, when they ask.",
      "The edit saved to their phone, with no push to buy now.",
    ],
    brand: [
      "Readers of your journal become shoppers, on their own terms.",
      "A number to reach readers who weren’t ready to buy.",
      "Which stories lead to sales, by story and by product.",
    ],
  },
  steps: [
    {
      title: "It waits for a reader",
      body: "Crossword shows nothing until a reader has spent 30 seconds on a story and read 40% of it, so someone who skims or bounces never sees a sales message.",
    },
    {
      title: "It shows what the story mentions",
      body: "A quiet card below the third paragraph shows the products the story talks about that are in stock, matched from the story to your catalog. Your team approves the card for each story.",
    },
    {
      title: "It opens them in place",
      body: "A tap opens the chat over the story with the products, asks which one the reader leans toward, and shows how your team wears it. Questions about fit go to the fit specialist.",
    },
    {
      title: "It keeps the reader",
      body: "When the reader heads off without buying, it offers to send the edit by text or WhatsApp, so it’s there next time. Questions about launch events go to the community concierge.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Story curator",
    role: "Shows the products a story mentions, in stock, without pushing, and saves the edit for readers who aren’t ready to buy.",
    partners: [
      {
        name: "Fit specialist",
        role: "Answers questions about width, fit and feel once a reader picks a pair.",
      },
      {
        name: "Community concierge",
        role: "Takes questions about launch events and parties at your stores.",
      },
    ],
  },
  voices: {
    ask: "Is the Matchday the one from the story?",
    replies: [
      {
        brand: "stillblock",
        text: "That’s the one: burgundy suede on a chalk sole, as the terraces wore it in the ’70s. It’s in stock in most sizes. Want to see how our team wears it?",
      },
      {
        brand: "sera-vale",
        text: "It is: the Matchday in burgundy suede, just as the story describes. Most sizes are in stock. May I show you how we would wear it?",
      },
      {
        brand: "mileward",
        text: "Yes. Matchday, burgundy suede, chalk sole, $100. In stock in US 7 to 12, and it runs true to size.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A card in your journal’s stories, below the third paragraph, on desktop and phone",
      when: ["A reader has spent 30 seconds on a story and read 40% of it", "The story mentions products that are in stock"],
    },
    welcome: "Enjoying the story? All three pairs in it are in stock here, if you’d like a closer look.",
    starters: ["See the three in stock", "Our Halcyon collab", "Text me this edit"],
    proactive: [
      {
        when: "The reader finishes the part of the story on the shoes’ history",
        says: "Did you know? Halcyon made the Terrace 78 “Larimer” with us last spring: brick-red suede for the old warehouses on Larimer Street, 300 pairs. A few are left at our RiNo store. Want to see it?",
      },
      {
        when: "The reader picks one of the pairs",
        says: "Good pick. It sits low and slim, so our team wears it with a wide, heavy trouser to balance it. Want the full lookbook?",
      },
      {
        when: "The reader heads off without buying",
        says: "Not shopping today? I can text you this edit, with the three pairs and the look, so it’s handy next time you’re near one of our stores.",
      },
    ],
    goal: "The reader finds the pieces in the story on their own terms, and leaves with them saved, if not in the bag.",
    handoff:
      "A question about width, fit or feel goes to the fit specialist, and one about launch events or parties at the stores goes to the community concierge. A reader ready to buy goes to the checkout agent with the pair and size in the bag.",
    platforms: ["A card in each story in your journal, on desktop and phone", "Crossword’s chat, over the story", "Texts or WhatsApp, for the saved edit"],
    data: ["Your journal’s stories, and the products each one mentions", "Live stock by size, across your warehouse and stores", "Your team’s looks and lookbooks", "Fit notes for each model"],
    controls: [
      "Which stories get a card, and which products it shows",
      "How long a reader reads before it shows: 30 seconds and 40% of the story by default",
      "The looks it suggests with each pair",
      "Whether it offers to send the edit by text or WhatsApp",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-ad-matched-landing-page", "apparel-shop-by-aesthetic", "apparel-complete-the-look"],
  faq: [
    {
      q: "Does the card show on every story?",
      a: "Only on the stories you choose, and only once a reader has spent 30 seconds on one and read 40% of it. A reader who skims or leaves early never sees it.",
    },
    {
      q: "How does it know which products a story mentions?",
      a: "Crossword reads each story and matches the products it names to your catalog. Your team checks the list before the card goes live, and can add or remove any product.",
    },
    {
      q: "Won’t it feel like an ad in the middle of the story?",
      a: "It sits below a paragraph in your journal’s own style, says one line and waits. Nothing moves or pops up while the reader reads, and the chat opens only when they tap.",
    },
    {
      q: "What if a product in the story has sold out?",
      a: "The card leaves it out, or shows a similar pair that’s in stock, as you choose. A sold-out pair can offer a waitlist by text or WhatsApp instead.",
    },
    {
      q: "How does the reader get the edit by text?",
      a: "The button opens Messages or WhatsApp with the message written, so it takes one tap on send. The reply links to their edit, and their number, with their permission to write to them, goes to your CRM.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your journal and your catalog, writes the card with you for your first stories, tests the journey, then turns it on for a share of your readers first. Your part is about 30 minutes a week.",
    },
  ],
};
