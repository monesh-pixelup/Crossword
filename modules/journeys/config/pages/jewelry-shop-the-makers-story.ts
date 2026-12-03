import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry TOFU-04, shop the maker's story (the board's "Craftsmanship, Heritage & Concept Story Inbound"; its card,
 * "Editorial, Symbol Guide & Cleansing Blog Inbound", calls it the "Content-to-Commerce Meaning Curator", run by its
 * Editorial Meaning Curator, AGENT-EDITORIAL-01): on a Saturday morning in Denver's Congress Park, an art teacher with
 * a coffee reads "Where the hammer lands", Ruth Okafor's story in Orewild's journal of how she and Dev Lindqvist make
 * its pieces at their bench on Santa Fe Drive. Once they've read 40% of it, a minute in, Storybook's Ask Block opens
 * under the third paragraph with the story's questions. A tap opens the chat over the story with the three pieces it
 * tells of. Asked whether theirs will look like the photo, the chat says no two come out the same; not ready to buy,
 * the reader sends the pieces to their phone. Shown on Orewild; every brand, product, person and story is made up.
 *
 * Kept from the board: its trigger (40% of a story read and 30 seconds on it), its card in the middle of the story (now
 * Storybook's Ask Block, with the pieces in the chat), its save of the pieces and the story to WhatsApp, its tone with
 * no push to buy, the saved pieces in the reader's profile, and its hand-offs on sizing and on metals and stones (the
 * gift matchmaker is in the setup). The table's story of the craft leads, as on the hub's card, and its Balinese
 * silversmiths become Orewild's own two makers in Denver. The card's mantras and symbols, and its chip that matches a
 * stone to an intention, go, as the meaning page (TOFU-03) covers them. Its welcome becomes the setup's, and its bridge
 * from cleansing rituals to care is one of the setup's proactive lines.
 */
export const jewelryShopTheMakersStory: JourneyPage = {
  slug: "jewelry-shop-the-makers-story",
  seo: {
    title: "Let readers shop the pieces in your makers’ stories",
    description:
      "When a reader is deep in a story about how your pieces are made, Crossword sets the story’s questions between its paragraphs, shows the pieces made that way and saves them to WhatsApp.",
  },
  h1: "Turn a story about your makers into pieces readers can shop or save",
  answer:
    "When a reader spends time on a story about how your pieces are made, Crossword sets the story’s questions between its paragraphs. A tap opens your chat with the pieces made that way, honest about how each one varies, to buy or send to WhatsApp for later.",
  moment: {
    trigger:
      "On a Saturday morning in Denver’s Congress Park, an art teacher with a coffee spends a minute on “Where the hammer lands”, the story of how Orewild’s silversmiths make its pieces.",
    state: "Moved by the craft, and put off by anything that feels like a sales pitch.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "orewild-pebble-stack",
    badges: ["Hammered by hand"],
    inline: { title: "", at: "story" },
    // Once the reader has read 40% of the story, a minute in, the Ask Block opens under the third paragraph.
    askBlock: ["Which pieces are made this way?", "Will mine look like the photo?", "How do I care for them?"],
    // The pieces go to their phone; the board's journey saves them to WhatsApp.
    app: "whatsapp",
    article: {
      path: "journal/where-the-hammer-lands",
      section: "Journal · Our makers",
      title: "Where the hammer lands",
      dek: "Every Orewild ring and hoop starts as silver wire on a bench on Santa Fe Drive. Here’s how it gets its texture, and why no two come out the same.",
      byline: "Words by Ruth Okafor",
      read: "5 min read",
      paragraphs: [
        "Dev Lindqvist and I share a studio above a frame shop on Santa Fe Drive, with a bench each under the window. Almost every piece Orewild sells starts on one of them as a length of sterling silver wire.",
        "For a ring, we cut the wire to size, solder its ends and round it on a mandrel, a tapered steel rod marked with ring sizes. Then we turn it on the mandrel and strike it with a small hammer, over and over, until the whole band is covered in shallow marks that catch the light.",
        "Where each blow lands is up to the hand that day, so no two rings come out the same. In a Pebble Stack, one ring might take thirty blows and the next forty, and the three never quite match. We wouldn’t want them to.",
        "The Moss Signet’s band is hammered the same way, then Dev sets an oval of moss agate in its face. Its green comes from minerals inside the stone, and no two agates hold the same amount. Our Tide Hoops are hammered in sterling silver too, then plated in a thick layer of 14k gold, which makes them vermeil.",
        "Hammered silver wears in well. The marks soften a little, and the silver darkens in the dips, which only shows them off. If the gold on your hoops wears thin in the first year, send them back and we’ll replate them for free.",
      ],
      after: 3,
      products: ["orewild-pebble-stack", "orewild-tide-hoops", "orewild-moss-signet"],
      picture: "bench",
      // Once the Ask Block opens, the third paragraph sits at the top of the window with the block under it.
      scroll: { desktop: 660, phone: 748 },
    },
    context: "Journal · Where the hammer lands",
    placeholder: "Ask about the pieces in this story",
    note: "Free shipping over $100, in 3 to 5 business days",
    // The words that change when the pieces go by WhatsApp (see forApp).
    whatsapp: {
      steps: {
        2: { chips: ["Will mine look like the photo?", "Send to WhatsApp"] },
        3: { chips: ["Send to WhatsApp", "Find my ring size"] },
        4: {
          caption:
            "Not ready to buy this morning, they tap Send to WhatsApp. WhatsApp opens with the message written, and they send it. Orewild replies with the three pieces and the story, and a button that opens them.",
          tap: "Send to WhatsApp",
        },
      },
    },
    // The hero's loop: the Ask Block in the story, the pieces in the chat, the pieces on their phone.
    loop: { steps: [1, 2, 4], pace: 0.8 },
    // The still frame: the three pieces in the chat, over the story.
    poster: 2,
    steps: [
      {
        caption:
          "On a Saturday morning in Denver’s Congress Park, an art teacher with a coffee opens “Where the hammer lands”, the story in Orewild’s journal of how its two silversmiths make each piece.",
        page: { screen: "article", items: 0 },
        time: "8:20 AM",
        hold: 2400,
      },
      {
        caption:
          "They read on. Past the third paragraph, 40% of the way down and a minute in, Orewild’s questions open under it: which pieces are made this way, whether theirs will look like the photo, and how to care for them.",
        page: { fit: "ask" },
        time: "8:21 AM",
        hold: 3000,
      },
      {
        caption:
          "They tap Which pieces are made this way? The chat opens over the story with the three it tells of: the Pebble Stack, the Tide Hoops and the Moss Signet.",
        tap: "Which pieces are made this way?",
        shopper: "Which pieces are made this way?",
        agent:
          "Three pieces in this story are hammered at Ruth and Dev’s bench: the **Pebble Stack** in sterling silver, the **Tide Hoops** in gold vermeil and the **Moss Signet**, with its moss agate.",
        // Its card fills the demo's window: rating buttons under it would push the answer's start under the head.
        rating: false,
        card: {
          type: "picks",
          title: "Hammered at our bench",
          products: ["orewild-pebble-stack", "orewild-tide-hoops", "orewild-moss-signet"],
          lines: ["Sterling silver", "Gold vermeil", "Moss agate"],
        },
        chips: ["Will mine look like the photo?", "Text me these pieces"],
        page: { panel: "open" },
        time: "8:22 AM",
        hold: 3600,
      },
      {
        caption:
          "They tap Will mine look like the photo? The chat says no two come out the same: their rings will carry their own hammer marks, and a signet its own agate.",
        tap: "Will mine look like the photo?",
        agent: "Close, but not the same. Each ring gets its own hammer marks, and each signet its own moss agate, with more or less green than the one in the photo.",
        chips: ["Text me these pieces", "Find my ring size"],
        time: "8:23 AM",
      },
      {
        caption:
          "Not ready to buy this morning, they tap Text me these pieces. Messages opens with the text written, and they send it. Orewild texts back the three pieces and the story, with a link to them.",
        tap: "Text me these pieces",
        shopper: "Send me the pieces from the story",
        agent:
          "Here are the pieces from “Where the hammer lands”: the **Pebble Stack**, the **Tide Hoops** and the **Moss Signet**, each made at our bench. Tap through to see them with the story, whenever you have a moment.",
        link: { title: "Your hammered pieces", product: "orewild-pebble-stack", button: "See the pieces" },
        page: { screen: "messages" },
        day: "Saturday",
        time: "8:24 AM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "The pieces from the story, without leaving it or being pushed to buy.",
      "An honest word on how theirs will differ from the photo.",
      "The pieces and the story saved to their phone, for when they’re ready.",
    ],
    brand: [
      "Readers of your makers’ stories become buyers, on their own terms.",
      "A WhatsApp number from readers who weren’t ready to buy.",
      "Which stories lead to sales, and which pieces readers save.",
    ],
  },
  steps: [
    {
      title: "It waits for a reader",
      body: "Crossword shows nothing until a reader has spent 30 seconds on a story and read 40% of it, so someone who skims never sees it.",
    },
    {
      title: "It asks the story’s questions",
      body: "The questions a story raises open between its paragraphs, written from the story and matched to your catalog. Your team approves them for each story.",
    },
    {
      title: "It shows the pieces, honestly",
      body: "A tap opens your chat with the pieces made the way the story tells, and says how each one will differ from the photo: its own hammer marks, or its own stone.",
    },
    {
      title: "It saves them for later",
      body: "A reader who isn’t ready can send the pieces to WhatsApp or get them by text, with the story, and they’re saved to their profile for next time.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Story curator",
    role: "Sets a story’s questions into the story, and answers with the pieces made the way it tells, honest about how each one varies.",
    partners: [
      {
        name: "Sizing specialist",
        role: "Takes over when a reader wants a ring: their size, how to measure at home, and how a stack sits.",
      },
      {
        name: "Metals and stones specialist",
        role: "Takes over for questions about sterling silver, vermeil and natural stones, and how to care for them.",
      },
    ],
  },
  voices: {
    ask: "Will mine look like the photo?",
    replies: [
      {
        brand: "orewild",
        text: "Close, but never the same. Each ring gets its own hammer marks at our bench, and each signet its own moss agate, with more or less green than the one pictured.",
      },
      {
        brand: "keepside",
        text: "Yes! Every bangle is made to the same pattern in stainless steel, so yours will match the photo. Only an engraving changes, in the words and font you pick.",
      },
      {
        brand: "arvell",
        text: "Your setting will. Your diamond is the one its grading report describes, with its own cut, color and clarity, and we’ll send you that report before you buy.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your journal’s stories, on desktop and phone",
      when: ["A reader has spent 30 seconds on a story and read 40% of it", "The story tells how pieces you sell are made"],
    },
    welcome: "Hi! Reading about our bench? I can show you the pieces made this way, without losing your place in the story.",
    starters: ["Which pieces are made this way?", "Will mine look like the photo?", "How do I care for them?"],
    proactive: [
      {
        when: "The reader taps Which pieces are made this way?",
        says: "Three pieces in this story are hammered at Ruth and Dev’s bench: the Pebble Stack in sterling silver, the Tide Hoops in gold vermeil and the Moss Signet, with its moss agate.",
      },
      {
        when: "The reader taps Will mine look like the photo?",
        says: "Close, but not the same. Each ring gets its own hammer marks, and each signet its own moss agate, with more or less green than the one in the photo.",
      },
      {
        when: "The reader taps How do I care for them?",
        says: "Keep each piece in its own pouch, and take it off to swim or clean. A soft cloth brings the silver back up, and the dips stay darker, which shows off the marks. Never put vermeil in a silver dip.",
      },
      {
        when: "On a story about cleansing rituals, the reader asks about leaving a piece outdoors",
        says: "If you leave a piece out overnight or bury it in a cloth bag, keep vermeil dry and out of the soil, which can wear the gold. Sterling silver may darken, and a soft cloth brings it back.",
      },
    ],
    goal: "The reader leaves with the pieces from the story, bought or saved for later.",
    handoff:
      "A reader who wants a ring goes to the sizing specialist, and a question about sterling silver, vermeil or a stone goes to the metals and stones specialist. A reader shopping for a gift goes to the gift matchmaker. Pieces a reader saves are added to their profile in your CRM, with the story they came from.",
    platforms: ["Your journal’s stories, on desktop and phone", "Your chat, over the story", "WhatsApp and text messages", "Your site’s bag and checkout"],
    data: [
      "Your journal’s stories, and the pieces each one tells of",
      "Your product pages, with each piece’s metal, stone and sizes",
      "How far a reader has read, and for how long",
      "Your care guide, and what varies from piece to piece",
    ],
    controls: [
      "Which stories get questions, and the questions they ask",
      "The pieces each story may show",
      "What it says about how pieces vary, and about care",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-metals-and-stones-explained", "beauty-shop-the-routine-in-the-article", "apparel-shop-the-story"],
  faq: [
    {
      q: "Will it interrupt the reader?",
      a: "No. Nothing shows until a reader has spent 30 seconds on a story and read 40% of it. Then the story’s questions open between its paragraphs, and the chat opens only when they tap one.",
    },
    {
      q: "Which pieces does it show?",
      a: "Only the ones your team tags to the story: here, the three pieces hammered at the bench it describes. Your team approves the questions and the pieces for each story.",
    },
    {
      q: "What does it say about handmade variation?",
      a: "The truth, in your words. Each hammered piece and each natural stone is its own, so the chat says how a reader’s piece may differ from the photo before they buy.",
    },
    {
      q: "How does the save to WhatsApp work?",
      a: "The reader taps Send to WhatsApp, and WhatsApp opens with the message written. Once they send it, your number replies with the pieces, the story and a button that opens them. Text messages work the same way.",
    },
    {
      q: "Does it change the story?",
      a: "No. The story reads as your team wrote it. The questions sit between two paragraphs, and a reader can scroll past them.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your journal and your catalog, writes each story’s questions and tags its pieces with you, tests the journey, then turns it on for a share of your traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
