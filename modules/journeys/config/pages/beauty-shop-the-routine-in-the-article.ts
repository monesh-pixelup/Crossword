import type { JourneyPage } from "../../lib/types";

/**
 * Beauty TOFU-04, shop the routine in the article (the board's "Editorial & Beauty Guide Inbound", its
 * "Content-to-Commerce Beauty Curator", run by its Editorial Routine Curator, AGENT-EDITORIAL-01): on a Tuesday night
 * in Denver's Sunnyside, a ski instructor whose skin the wind has dried out reads "The pea-size rule", Doseline's
 * guide to starting retinal. Once they've read 40% of it, a minute in, Storybook's Ask Block opens under the third
 * paragraph with the guide's questions: a routine for dry skin, one for oily skin, and help for a reader who doesn't
 * know their type. A tap opens the chat over the guide with the routine for dry skin, Retinal 0.05% two nights a week
 * and Barrier Cream every night, with sunscreen each morning, which Doseline doesn't make. Asked why only two nights,
 * the chat says why; not ready to buy, the reader sends the routine to their phone. Shown on Doseline; every brand,
 * product, person and guide is made up.
 *
 * The board's trigger (40% of a guide read and 30 seconds on it), its routine in the middle of the guide, its chips by
 * the reader's type, its pick for a reader who isn't sure, its offer to save the routine to WhatsApp for later, the
 * saved routine synced to the reader's profile, and its hand-off to the routine agent (AGENT-ROUTINE-01) are kept. Its
 * blush guide (and the table's guide on how much SPF to use) becomes Doseline's guide on how much retinal to use, since
 * Doseline sells neither blush nor sunscreen; the routine's sunscreen row says so. Its drawn card between the
 * paragraphs becomes Storybook's Ask Block, and the routine opens in the chat. Its welcome moves to the setup, its
 * takeaway at 50% becomes the routine's first line, its neutral pair becomes "Not sure of my type?", and its shade
 * hand-off (AGENT-SHADE-01) goes, since Doseline sells no shades.
 */
export const beautyShopTheRoutineInTheArticle: JourneyPage = {
  slug: "beauty-shop-the-routine-in-the-article",
  seo: {
    title: "Shoppable routines inside your skincare guides",
    description:
      "When a reader is deep in a skincare guide, Crossword sets the guide’s questions between its paragraphs, answers with a routine for their skin and saves it to WhatsApp.",
  },
  h1: "Turn a skincare guide into a routine readers can shop or save",
  answer:
    "When a reader spends time on a guide in your journal, Crossword sets the guide’s questions between its paragraphs. A tap opens your chat with the routine the guide describes for their skin, built from your products, to put in the bag or send to WhatsApp for later.",
  moment: {
    trigger: "On a Tuesday night in Denver’s Sunnyside, a ski instructor with wind-dried skin spends a minute on “The pea-size rule”, Doseline’s guide to starting retinal.",
    state: "Wants to learn first, and closes any pop-up that asks them to buy.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "doseline-retinal-005",
    badges: ["Fragrance-free", "Vegan"],
    inline: { title: "", at: "story" },
    // Once the reader has read 40% of the guide, a minute in, the Ask Block opens under the third paragraph.
    askBlock: ["Routine for dry skin?", "Routine for oily skin?", "Not sure of my type?"],
    // The routine goes to their phone; the board's journey saves it to WhatsApp.
    app: "whatsapp",
    article: {
      path: "journal/the-pea-size-rule",
      section: "Journal · How to",
      title: "The pea-size rule",
      dek: "How much retinal to use, how often, and what to expect in your first month.",
      byline: "Words by Noor Haldane",
      read: "4 min read",
      paragraphs: [
        "Retinal is a form of vitamin A. Your skin turns it into retinoic acid, the form that does the work, in one step; retinol takes two. So start slowly with it, even if you’ve used retinol for years.",
        "A pea-size amount covers your whole face. Dot it on your forehead, cheeks and chin, then smooth it out, keeping clear of the corners of your eyes and mouth and the creases beside your nose. More won’t work faster. It only makes dryness more likely.",
        "Start two nights a week, on clean skin that’s fully dry. If your skin stays calm, add a night each week, up to every night. Some dryness and flaking in the first few weeks is common, and it usually settles as your skin gets used to it.",
        "Follow it with a moisturizer every time you use it. In the morning, wear sunscreen of SPF 30 or more, as retinoids can leave skin more sensitive to the sun.",
        "If you’re pregnant, trying to be or nursing, leave retinal out and ask your doctor what to use instead. And if your skin turns red or sore and stays that way, stop, let it settle, and patch-test before you start again.",
      ],
      after: 3,
      products: ["doseline-retinal-005", "doseline-barrier-cream", "doseline-niacinamide-5"],
      picture: "shelf",
      // Once the Ask Block opens, the third paragraph sits at the top of the window with the block under it.
      scroll: { desktop: 660, phone: 680 },
    },
    context: "Journal · The pea-size rule",
    placeholder: "Ask about retinal or your routine",
    note: "Free shipping over $45, in 2 to 4 business days",
    // The words that change when the routine goes by WhatsApp (see forApp).
    whatsapp: {
      steps: {
        2: { chips: ["Why only two nights?", "Send to WhatsApp"] },
        3: { chips: ["Send to WhatsApp", "Add both to bag · $68"] },
        4: {
          caption:
            "Not ready to buy tonight, they tap Send to WhatsApp. WhatsApp opens with the message written, and they send it. Doseline replies with the routine and a button that opens it.",
          tap: "Send to WhatsApp",
        },
      },
    },
    // The hero's loop: the Ask Block in the guide, the routine in the chat, the routine on their phone.
    loop: { steps: [1, 2, 4], pace: 0.8 },
    // The still frame: the routine in the chat, over the guide.
    poster: 2,
    steps: [
      {
        caption:
          "On a Tuesday night in Denver’s Sunnyside, a ski instructor whose skin the wind has dried out opens “The pea-size rule”, Doseline’s guide to starting retinal.",
        page: { screen: "article", items: 0 },
        time: "9:10 PM",
        hold: 2400,
      },
      {
        caption:
          "They read on. Past the third paragraph, 40% of the way down and a minute in, Doseline’s questions open under it: a routine for dry skin, one for oily skin, or help for a reader who doesn’t know their type.",
        page: { fit: "ask" },
        time: "9:11 PM",
        hold: 3000,
      },
      {
        caption:
          "They tap Routine for dry skin? The chat opens over the guide with its routine for dry skin: Retinal 0.05% two nights a week, Barrier Cream every night, and sunscreen each morning, which Doseline doesn’t make.",
        tap: "Routine for dry skin?",
        shopper: "Routine for dry skin?",
        agent: "For dry skin, the guide pairs **Retinal 0.05%** with **Barrier Cream**, to ease the dryness retinal can cause. Start two nights a week:",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "routine",
          title: "Starting retinal, dry skin",
          rows: [
            { time: "Tue, Fri", product: "doseline-retinal-005", line: "A pea-size amount, at night" },
            { time: "Nightly", product: "doseline-barrier-cream", line: "After the retinal, or on its own" },
            { time: "Mornings", habit: "Sunscreen", icon: "sun", line: "SPF 30+. We don’t make one" },
          ],
          button: "Add both to bag",
        },
        chips: ["Why only two nights?", "Text me this routine"],
        page: { panel: "open" },
        time: "9:12 PM",
        hold: 3600,
      },
      {
        caption: "They tap Why only two nights? Retinal speeds up how fast skin renews, which is what dries and flakes at first, so the chat says to add nights as the skin allows.",
        tap: "Why only two nights?",
        agent: "Retinal speeds up how fast your skin renews, and that’s what dries and flakes at first. Two nights gives it time to adjust. If it stays calm, add a night each week.",
        chips: ["Text me this routine", "Add both to bag · $68"],
        match: "Add both to bag · $68",
        time: "9:13 PM",
      },
      {
        caption:
          "Not ready to buy tonight, they tap Text me this routine. Messages opens with the text written, and they send it. Doseline texts back the routine, with a link to it.",
        tap: "Text me this routine",
        shopper: "Send me my retinal routine",
        agent: "Here’s your routine from “The pea-size rule”: **Retinal 0.05%** two nights a week, **Barrier Cream** every night, and sunscreen each morning. Tap through to add both to your bag whenever you’re ready.",
        link: { title: "Your retinal routine", product: "doseline-retinal-005", button: "See the routine" },
        page: { screen: "messages" },
        day: "Tuesday",
        time: "9:14 PM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "Answers to the guide’s questions, in the guide, with nothing pushed at them.",
      "A routine for their skin, with how much to use and how often.",
      "The routine saved to their phone, for when they’re ready.",
    ],
    brand: [
      "Readers of your guides become buyers, on their own terms.",
      "A WhatsApp number from readers who weren’t ready to buy.",
      "Which guides lead to sales, and which questions readers ask most.",
    ],
  },
  steps: [
    {
      title: "It waits for a reader",
      body: "Crossword shows nothing until a reader has spent 30 seconds on a guide and read 40% of it, so someone who skims never sees it.",
    },
    {
      title: "It asks the guide’s questions",
      body: "The questions a guide raises open between its paragraphs, written from the guide and matched to your catalog. Your team approves them for each guide.",
    },
    {
      title: "It builds the routine",
      body: "A tap opens your chat with the routine the guide describes for that skin, from your products, with how much to use and how often, and a button for the bag.",
    },
    {
      title: "It saves it for later",
      body: "A reader who isn’t ready can send the routine to WhatsApp or get it by text, and it’s saved to their profile for next time.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Content curator",
    role: "Sets a guide’s questions into the guide, and answers with the routine it describes, from your products, to buy or save.",
    partners: [
      {
        name: "Routine builder",
        role: "Takes over when a reader wants the routine changed: for sensitive skin, another active, or a full morning and night.",
      },
      {
        name: "Safety guardrail",
        role: "Takes any question about a reaction, a skin condition or pregnancy. It never diagnoses, and says when to see a doctor.",
      },
    ],
  },
  voices: {
    ask: "How much should I use?",
    replies: [
      {
        brand: "doseline",
        text: "A pea-size amount of Retinal 0.05% covers your whole face. Start two nights a week, on skin that’s fully dry, and add a night each week if it stays calm.",
      },
      {
        brand: "melloa",
        text: "One dot of Petal Flush on each cheek, blended up toward your temple. You can always add a second dot, and it’s easier than taking some off.",
      },
      {
        brand: "swayloom",
        text: "About a quarter-size amount of shampoo for hair to your shoulders, a little more if yours is longer or thick. Work it in at the roots, and let the rinse clean the ends.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your journal’s guides, on desktop and phone",
      when: ["A reader has spent 30 seconds on a guide and read 40% of it", "The guide describes a routine with products you sell"],
    },
    welcome: "Hi! Reading up on starting retinal? I’ve pulled the routines from this guide, so you can see the one for your skin without losing your place.",
    starters: ["Routine for dry skin?", "Routine for oily skin?", "Not sure of my type?"],
    proactive: [
      {
        when: "The reader taps Routine for dry skin?",
        says: "For dry skin, the guide pairs Retinal 0.05% with Barrier Cream, to ease the dryness retinal can cause. Start two nights a week.",
      },
      {
        when: "The reader taps Routine for oily skin?",
        says: "For oily skin, the guide pairs Retinal 0.05% at night with Niacinamide 5% in the morning, which can help skin make less oil. Start the retinal two nights a week.",
      },
      {
        when: "The reader taps Not sure of my type?",
        says: "Wash your face, wait an hour, then look. Shiny all over is oily, tight or flaky is dry, and shiny only across your forehead and nose is both. Until you know, the dry routine is the gentler start.",
      },
      {
        when: "The reader asks if retinal is safe while pregnant or nursing",
        says: "Please leave retinal out while you’re pregnant, trying or nursing, and ask your doctor what to use instead.",
      },
    ],
    goal: "The reader leaves with a routine for their skin, bought or saved for later.",
    handoff:
      "A reader who wants the routine changed, for sensitive skin or a full morning and night, goes to the routine builder. A question about a reaction, a skin condition or pregnancy goes to the safety guardrail. A routine a reader saves is added to their profile in your CRM.",
    platforms: ["Your journal’s guides, on desktop and phone", "Your chat, over the guide", "WhatsApp and text messages", "Your site’s bag and checkout"],
    data: [
      "Your journal’s guides, and the routine each one describes for each skin type",
      "Your product pages, with each active’s strength and how to use it",
      "How far a reader has read, and for how long",
      "Your patch-test and safety rules",
    ],
    controls: [
      "Which guides get questions, and the questions they ask",
      "The routines it may build, and the products in each",
      "The safety lines it always adds, and the questions it hands to a person",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["apparel-shop-the-story", "beauty-morning-and-night-routine", "beauty-layering-actives-safely"],
  faq: [
    {
      q: "Will it interrupt the reader?",
      a: "No. Nothing shows until a reader has spent 30 seconds on a guide and read 40% of it. Then the guide’s questions open between its paragraphs, and the chat opens only when they tap one.",
    },
    {
      q: "Where do the routines come from?",
      a: "From the guide and your catalog. Your team approves the questions and the routines for each guide, and Crossword only offers products you sell.",
    },
    {
      q: "What if a routine needs something we don’t sell?",
      a: "It says so. This guide’s routine calls for sunscreen each morning, so the chat lists it and says the brand doesn’t make one, rather than leaving it out.",
    },
    {
      q: "How does the save to WhatsApp work?",
      a: "The reader taps Send to WhatsApp, and WhatsApp opens with the message written. Once they send it, your number replies with their routine and a button that opens it. Text messages work the same way.",
    },
    {
      q: "What does it say about pregnancy or a reaction?",
      a: "It says to leave retinal out while pregnant, trying or nursing, and to ask a doctor. Questions about a reaction or a skin condition go to the safety guardrail, which never diagnoses.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your journal and your catalog, writes each guide’s questions and routines with you, tests the journey, then turns it on for a share of your traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
