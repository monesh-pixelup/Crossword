import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry POST-03, care and storage (the board's "Metal Care, Storage & Cleansing Onboarding", its Jewelry Care &
 * Cleansing Coach, AGENT-CARE-COACH-01): on a Monday evening, two days after their Tide Hoops (gold vermeil) and
 * Moonstone Ring (sterling silver) arrived, Orewild messages a radio producer in Denver's West Highland on WhatsApp
 * with three habits that keep them bright. They tap Cleaning them, and the care coach sends a picture of both pieces,
 * each with what it's made of, and how to care for each: a soft cloth after wearing and warm soapy water every week or
 * two, no polishing cloth on the vermeil, and the ring off for heavy work, as a hard knock can split a moonstone. They
 * wear the hoops in the shower every morning: best not, as soap and scrubbing every day wear vermeil's gold, and where
 * it thins, the silver under it can darken. Then storage: dry, each piece sealed in its own small bag inside its linen
 * pouch, somewhere cool and dry. They give every new stone a night in salt water, then the full moon: moonlight can't
 * hurt the ring, but salt water is hard on silver. Every brand, product and person is made up.
 *
 * Kept from the board: the check-in on WhatsApp 48 to 72 hours after delivery (or by text), its welcome's three habits
 * (made Orewild's), its three chips (cut to WhatsApp's 20 characters: "Cleaning them", "Storing them" and "Stone
 * rituals"), its care card sent in the message (here a picture of the pieces, each with what it's made of, and a line
 * on each under it), the wipe after wearing (its cloth changed, below), the warning against washing vermeil every day,
 * the deeper clean in warm water with mild dish soap, storage sealed against air and damp, the optional ritual branch,
 * and its hand-offs: worn plating goes to the repair and replating concierge (AGENT-REPAIR-01), and Crossword logs each
 * check-in on the customer's profile. Changed: its 22kt vermeil becomes Orewild's 14k (the maker's story page), and its
 * cotton pouch, a real brand's, becomes Orewild's linen pouch (the metals and stones page). Its wipe with a polishing
 * cloth or a damp cotton ball becomes a soft cloth, with a warning to keep polishing cloths off vermeil, as their
 * polish can rub the gold thin (the care kit page says the same). Its soak now and then becomes warm soapy water every
 * week or two, as Jewelers Mutual advises for jewelry worn every day, and its "never sharp knives or paper clips" goes.
 * Its four rituals (white sage, a crystal cluster, sun or moonlight, burying in a cloth bag) become the shopper's own
 * two: a night in salt water, which the coach warns against for silver (Jewelers Mutual says to take silver off for the
 * ocean), and the full moon, which harms nothing. The coach makes no claim about a stone's energy, and the board's
 * example brand goes. Its gemstones become the one stone in the order, a moonstone: warm soapy water is the only
 * cleaner GIA recommends for it, and a hard blow can split it along its cleavage. Its card "embedded in account order
 * view" isn't shown. Mine alone: the radio producer, the order, the days, the shower, the salt water and the moon.
 * Sources, read 3 Dec 2026: Jewelers Mutual on gold-plated jewelry (Dec 2024), cleaning silver (Jun 2023), sterling
 * silver and tarnish (Sep 2024), homemade cleaners (2021) and moonstone (Jul 2025), and GIA's moonstone care and
 * cleaning guide.
 */
export const jewelryCareAndStorage: JourneyPage = {
  slug: "jewelry-care-and-storage",
  seo: {
    title: "Care for vermeil and silver after delivery, by WhatsApp or text",
    description:
      "Two days after delivery, Crossword sends care for each piece by WhatsApp or text, warns against habits that wear the gold, and answers questions about rituals honestly.",
  },
  h1: "Send care for each piece after delivery, and catch what wears it out",
  answer:
    "Two or three days after an order arrives, Crossword messages the customer on WhatsApp or by text with care for each piece: a picture of what they bought, what each is made of, and how to clean it. It warns them off habits that wear a finish, such as vermeil in the shower, says how to store silver so it darkens slowly, and answers questions about rituals with what each does to the piece.",
  moment: {
    trigger: "On Monday evening, two days after their Tide Hoops and Moonstone Ring arrived, Orewild checks in on WhatsApp with a radio producer in Denver’s West Highland.",
    state: "They wear the hoops in the shower, and give every new stone a night in salt water.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "orewild-tide-hoops",
    badges: ["Hammered in Denver"],
    // No on-page component in this journey: the check-in comes in WhatsApp, or in Messages.
    inline: { title: "" },
    // The customer agreed to messages when they ordered; the board's journey runs on WhatsApp.
    app: "whatsapp",
    placeholder: "Ask about care or your order",
    note: "Free shipping over $100, in 3 to 5 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "On Monday evening, two days after their Tide Hoops and Moonstone Ring arrived, Orewild messages a radio producer in Denver’s West Highland on WhatsApp with three habits that keep them bright, and three buttons.",
        },
        1: {
          caption:
            "They tap Cleaning them. The care coach sends a picture of both pieces, each with what it’s made of, and how to care for each: no polishing cloth on the vermeil hoops, and no hard knocks for the moonstone.",
        },
        3: {
          caption:
            "They tap Storing them. Air and damp darken silver, the coach says, so dry each piece, seal it in its own small bag inside its linen pouch, and keep them somewhere cool and dry, not the bathroom.",
        },
      },
    },
    // The hero's loop: care for each piece, the shower, then storing them.
    loop: { steps: [1, 2, 3], pace: 0.7 },
    // The still frame: the picture of both pieces, with how to care for each.
    poster: 1,
    steps: [
      {
        caption:
          "On Monday evening, two days after their Tide Hoops and Moonstone Ring arrived, Orewild texts a radio producer in Denver’s West Highland three habits that keep them bright, with three choices.",
        // No-break spaces keep the pieces' names whole in the messages.
        agent:
          "Hi! Your **Tide\u00a0Hoops** and **Moonstone\u00a0Ring** arrived on Saturday. Three habits from our bench keep them bright: wipe them after wearing, wash them every week or two, and store each one sealed. Want the how-to?",
        chips: ["Cleaning them", "Storing them", "Stone rituals"],
        page: { screen: "messages" },
        day: "Monday",
        time: "6:30 PM",
        hold: 3400,
      },
      {
        caption:
          "They reply 1. The care coach sends a picture of both pieces, each with what it’s made of, and how to care for each: no polishing cloth on the vermeil hoops, and no hard knocks for the moonstone.",
        shopper: "1",
        agent: "Here’s what each one needs:",
        card: {
          type: "care",
          title: "Caring for your pieces",
          rows: [
            {
              product: "orewild-tide-hoops",
              tag: "Gold vermeil",
              line: "a soft cloth after wearing, and warm soapy water every week or two, then pat dry. No polishing cloth: its polish can rub the gold thin",
            },
            {
              product: "orewild-moonstone-ring",
              tag: "Sterling silver",
              line: "the same wash suits the band and the stone. Take it off for heavy work, as a hard knock can split a moonstone",
            },
          ],
        },
        time: "6:41 PM",
        hold: 4800,
      },
      {
        caption:
          "They wear the hoops in the shower every morning. Best not, the coach says: soap and scrubbing every day wear vermeil’s gold, and where it thins, the silver under it can darken.",
        shopper: "I wear the hoops in the shower every morning. Is that OK?",
        agent:
          "Best to take them off first. Soap and scrubbing every day wear vermeil’s gold sooner, and where it thins, the silver under it can darken. Put them on once you’re dressed.",
        chips: ["Storing them", "Stone rituals"],
        time: "6:44 PM",
        hold: 4200,
      },
      {
        caption:
          "They reply 1. Air and damp darken silver, the coach says, so dry each piece, seal it in its own small bag inside its linen pouch, and keep them somewhere cool and dry, not the bathroom.",
        shopper: "1",
        agent:
          "Air and damp darken silver over time. Once they’re dry, seal each one in its own small zip bag with the air pressed out, tuck it in its linen pouch, and keep them somewhere cool and dry, not the bathroom.",
        time: "6:46 PM",
        hold: 4200,
      },
      {
        caption:
          "They give every new stone a night in salt water, then the full moon. Moonlight can’t hurt the ring, the coach says, but salt water is hard on silver: plain lukewarm water, if they’d like a rinse.",
        shopper: "Last one: I give every new stone a night in salt water, then the full moon. OK for the ring?",
        agent:
          "Moonlight can’t hurt it, so enjoy the full moon. Skip the salt water, though: it’s hard on silver. If you’d like a rinse first, plain lukewarm water is fine, then dry it well.",
        time: "6:52 PM",
        hold: 4200,
      },
      {
        caption:
          "They thank the coach, and Crossword logs the check-in on their profile. If the hoops’ gold ever wears thin, Orewild replates vermeil free in its first year.",
        shopper: "Perfect, thank you!",
        agent: "Enjoy them! If the hoops’ gold ever wears thin, message us here: we replate vermeil free in its first year.",
        time: "6:53 PM",
        hold: 3200,
      },
    ],
  },
  value: {
    shopper: [
      "Care for each piece they bought, a few days after it arrives.",
      "A word before a habit wears the gold, such as vermeil in the shower.",
      "Straight answers about rituals: what each does to the piece.",
    ],
    brand: [
      "Fewer pieces sent back as faults that were only wear.",
      "Customers whose pieces stay bright, and who buy again.",
      "How customers wear and clean their jewelry, in their own words.",
    ],
  },
  steps: [
    {
      title: "It checks in after delivery",
      body: "Two to three days after an order arrives, it messages the customer on WhatsApp or by text, with choices for cleaning, storing and rituals.",
    },
    {
      title: "It sends care for each piece",
      body: "A picture of the pieces in the order, each with what it’s made of, and a line on caring for each, from your care notes.",
    },
    {
      title: "It catches what wears a piece out",
      body: "When a customer says how they wear or clean a piece, such as vermeil in the shower, it says plainly what harms it and what to do instead.",
    },
    {
      title: "It passes on what’s worn",
      body: "Worn plating goes to your repair team, and a fault to your warranty team, with the order. Each check-in is logged on the customer’s profile.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Care coach",
    role: "Checks in after delivery with care for each piece, and answers questions on cleaning, storing and rituals from your care notes.",
    partners: [
      {
        name: "Repair and replating concierge",
        role: "Takes over when a piece’s plating has worn thin, with the order and a photo.",
      },
      {
        name: "Warranty and returns specialist",
        role: "Takes over when a customer reports a fault, such as a clasp that fails.",
      },
    ],
  },
  voices: {
    ask: "How do I keep it bright?",
    replies: [
      {
        brand: "keepside",
        text: "Wipe it with a plain, soft cloth after wearing, and keep polishing cloths off it: they can rub gold tone thin. Store it on its own, in its box.",
      },
      {
        brand: "orewild",
        text: "A soft cloth after wearing, and warm soapy water every week or two. Between wears, seal sterling in a small bag inside its linen pouch, so it darkens slowly.",
      },
      {
        brand: "arvell",
        text: "Solid gold only needs warm water, a drop of dish soap and a soft brush. Bring it in when you visit, and we’ll clean it and check the setting for free.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: ["Two to three days after an order is delivered", "Has agreed to get WhatsApp messages or texts from you"],
    },
    welcome:
      "Hi! Your Tide Hoops and Moonstone Ring arrived on Saturday. Three habits from our bench keep them bright: wipe them after wearing, wash them every week or two, and store each one sealed. Want the how-to?",
    starters: ["Cleaning them", "Storing them", "Stone rituals"],
    proactive: [
      {
        when: "They tap Cleaning them",
        says: "A soft cloth after wearing, and warm soapy water every week or two, then pat dry. No polishing cloth on the hoops: its polish can rub the gold thin.",
      },
      {
        when: "They tap Storing them",
        says: "Air and damp darken silver over time. Seal each piece in its own small bag with the air pressed out, inside its linen pouch, somewhere cool and dry.",
      },
      {
        when: "They tap Stone rituals",
        says: "If you like to set a new stone out under the moon, moonlight can’t hurt your pieces. Skip salt water and burying it in soil: both are hard on silver.",
      },
      {
        when: "A piece’s gold has worn thin",
        says: "That happens to vermeil with wear. Yours is in its first year, so we’ll replate it free: I’m passing you to our repair team with your order.",
      },
    ],
    goal: "Pieces stay bright for longer, and customers can tell normal wear from a fault.",
    handoff:
      "Worn plating goes to the repair and replating concierge, with the order and a photo. A fault, such as a clasp that fails, goes to the warranty and returns specialist. Crossword logs each check-in on the customer’s profile.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your store, for delivery dates and what each order holds",
      "Your customer profiles, where each check-in is logged",
    ],
    data: [
      "Delivery dates for each order",
      "What each piece is made of: its metal and any stone",
      "Your care notes for each metal and stone: how to clean and store it, and what harms it",
      "Your replating and warranty terms",
    ],
    controls: [
      "How many days after delivery it checks in, and at what time",
      "Which care notes it sends for each metal and stone",
      "Whether it answers questions about rituals, and how",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-metals-and-stones-explained", "jewelry-care-kit-and-gift-ready-add-on", "beauty-how-to-apply"],
  faq: [
    {
      q: "When does the check-in go out?",
      a: "Two to three days after an order is delivered, at a time you choose, and only to customers who agreed to WhatsApp messages or texts from you. One reply stops them.",
    },
    {
      q: "Where does the care advice come from?",
      a: "From your care notes for each metal and stone, which Crossword’s team writes with you. It doesn’t make up a method, and it never names another brand’s cleaner.",
    },
    {
      q: "What if an order mixes metals and stones?",
      a: "It sends care for each piece, as it does here for vermeil hoops and a sterling silver ring with a moonstone, so advice for one never reaches the other.",
    },
    {
      q: "Does it answer questions about rituals?",
      a: "If you want it to. It says what a ritual does to the metal and the stone, such as salt water on silver, from your care notes, and it makes no claim about what a ritual does for the wearer.",
    },
    {
      q: "What if the plating has already worn?",
      a: "It says whether that’s normal wear and what your terms cover, then passes the customer to the repair and replating concierge with the order and a photo.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store and your messages, writes the care notes with you, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
