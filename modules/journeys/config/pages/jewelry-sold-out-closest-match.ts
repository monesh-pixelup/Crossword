import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry MOFU-08, the closest piece in stock when a size sells out (the board's "Variant Recovery & Substitute
 * Specialist", AGENT-WAITLIST-01): at 8:40 PM on a Thursday, a vet tech in Denver's Southmoor Park opens Keepside's
 * Birth Month Ring with December's sky blue crystal, a gift for their sister's birthday on Saturday the 12th. She wears
 * a US 6, and US 6 sold out on Monday. They tap it anyway, and the add-to-bag button becomes "Message me when it's
 * back", with Crossword's button under it. They tap that, and the chat says the next batch is about three weeks
 * away, after the birthday, and offers the closest piece in stock: the Birth Month Bangle with the same crystal, which
 * slides to fit, so there's no size to guess. Asked if it will arrive in time, it checks Keepside's shipping: ordered
 * tonight, it ships tomorrow and arrives by Friday the 11th, in a gift box. They add the bangle, then join the list for
 * the ring on WhatsApp, and Keepside confirms their place, with a ring held for a day when it's back. Every brand,
 * date, product and person is made up.
 *
 * Kept from the board: its trigger (a tap on a sold-out ring size), its two buttons in the add-to-cart button's place
 * (a restock alert, and the closest piece in stock), the substitute picked for the same meaning (here the same month's
 * crystal), the gift date checked against shipping times before the shopper waits on a restock, the restock list, and
 * its hand-offs (a substitute that's a ring to the sizing specialist, a shopper ready to buy to the cart and gift
 * concierge). Changed: the board's examples are a real brand's seasonal charm bangle and its finishes, so the demo uses
 * Keepside's own ring and bangle; its "same birthstone" becomes the same month's crystal, as Keepside's crystals can't
 * be called birthstones (FTC, 16 CFR 23.25(b)); and its form for a WhatsApp number or an email becomes one WhatsApp
 * message, as on the other waitlist pages, with email in the setup. Read 3 Dec 2026: GIA lists turquoise, tanzanite and
 * zircon for December, turquoise ranging "from blue to green"; the crystal's sky blue is named for it. Mine alone: the
 * shopper, the sell-out, the batch's timing, the ring and its price, and the story.
 */
export const jewelrySoldOutClosestMatch: JourneyPage = {
  slug: "jewelry-sold-out-closest-match",
  seo: {
    title: "Offer the closest piece in stock when a jewelry size sells out",
    description:
      "When a shopper’s size sells out, Crossword offers the closest piece in stock, checks it arrives by their gift date, and messages them when their size is back.",
  },
  h1: "Turn a sold-out size into a gift that still arrives on time",
  answer:
    "When a shopper taps a size that has sold out, Crossword turns the add-to-bag button into a WhatsApp sign-up for when it’s back, with its own button under it. That button opens the chat on the closest piece in stock, with the same meaning and often no size to guess, and the chat checks it arrives before the shopper’s gift date.",
  moment: {
    trigger:
      "At 8:41 PM on a Thursday, a vet tech in Denver’s Southmoor Park taps US 6 on Keepside’s Birth Month Ring, a gift for their sister. It sold out on Monday.",
    state: "Her birthday is Saturday the 12th, and they don’t want to guess at another size.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "keepside-birth-month-ring-december",
    sizes: { label: "Select size (US)", options: ["5", "6", "7", "8"], soldOut: ["6"] },
    badges: ["Birth months", "Gift box included"],
    inline: { title: "" },
    waitlist: "Text me when it’s back",
    // Under the waitlist, Crossword's button opens the chat on the closest piece in stock.
    waitlistDoor: "Find the closest piece",
    context: "Birth Month Ring · December, US 6",
    placeholder: "Ask about sizes, stock or delivery",
    note: "Free shipping over $85, in 3 to 5 business days",
    app: "whatsapp",
    // The hero's loop: the sold-out size tapped and the two buttons, the closest piece, then the gift date checked.
    loop: { steps: [1, 2, 3], pace: 0.85 },
    // The still frame: the ring beside the bangle in the chat, the waitlist on the page.
    poster: 2,
    // The words that change when the messages come by WhatsApp (see forApp).
    whatsapp: {
      waitlist: "Message me when it’s back",
      steps: {
        1: {
          caption:
            "They tap US 6 anyway. The add-to-bag button becomes Message me when it’s back, and under it Crossword’s button offers the closest piece in stock.",
        },
        2: { chips: ["Is it in silver tone?", "Message me when it’s back"] },
        3: { chips: ["Add the bangle · $36", "Message me when it’s back"] },
        4: {
          caption:
            "They tap Add the bangle · $36, and the bag count goes to one. The chat asks if they’d still like a WhatsApp message when the ring is back in US 6.",
          agent: "The **Birth Month Bangle** is in your bag, and it ships in a gift box. Want a WhatsApp message when the ring is back in US 6, too?",
          chips: ["Message me when it’s back", "Check out"],
        },
        5: {
          caption:
            "They tap Message me when it’s back. WhatsApp opens with the message written, and they send it. Keepside answers at once: a new batch is due in about three weeks, and they’ll hear first, with a ring held for a day.",
          tap: "Message me when it’s back",
        },
      },
    },
    steps: [
      {
        caption:
          "At 8:40 PM on a Thursday, a vet tech in Denver’s Southmoor Park opens Keepside’s Birth Month Ring with December’s sky blue crystal, for their sister’s birthday on Saturday the 12th. She wears a US 6, and US 6 is struck through.",
        page: { items: 0 },
        time: "8:40 PM",
        hold: 2600,
      },
      {
        caption:
          "They tap US 6 anyway. The add-to-bag button becomes Text me when it’s back, and under it Crossword’s button offers the closest piece in stock.",
        tap: "6",
        page: { size: "6", bag: "waitlist" },
        time: "8:41 PM",
        hold: 3000,
      },
      {
        caption:
          "They tap Find the closest piece. The next batch of rings is about three weeks away, after the birthday, so the chat offers the closest piece in stock: the Birth Month Bangle, with the same crystal, which slides to fit.",
        tap: "Find the closest piece",
        agent:
          "**US 6** is sold out until a new batch in about three weeks. The closest piece in stock has the same December crystal: the **Birth Month Bangle**.",
        card: {
          type: "compare",
          products: ["keepside-birth-month-ring-december", "keepside-birth-month-bangle-december"],
          rows: [
            { label: "Crystal", values: ["Sky blue", "Sky blue"] },
            { label: "Fit", values: ["US 6", "Slides to fit"] },
            { label: "Stock", values: ["Sold out", "Ships tomorrow"] },
          ],
        },
        chips: ["Is it in silver tone?", "Text me when it’s back"],
        page: { panel: "open" },
        time: "8:41 PM",
      },
      {
        caption:
          "They type “It’s for her birthday on Saturday the 12th. Will it get there in time?” The chat checks Keepside’s shipping: ordered tonight, the bangle ships tomorrow and arrives by Friday the 11th, the day before.",
        shopper: "It’s for her birthday on Saturday the 12th. Will it get there in time?",
        agent:
          "Yes. Order tonight and it ships tomorrow, so it arrives by **Friday the 11th**, the day before. The ring won’t be back in time, but I can tell you when it is.",
        chips: ["Add the bangle · $36", "Text me when it’s back"],
        match: "Add the bangle · $36",
        time: "8:42 PM",
      },
      {
        caption:
          "They tap Add the bangle · $36, and the bag count goes to one. The chat asks if they’d still like a text when the ring is back in US 6.",
        tap: "Add the bangle · $36",
        agent: "The **Birth Month Bangle** is in your bag, and it ships in a gift box. Want a text when the ring is back in US 6, too?",
        chips: ["Text me when it’s back", "Check out"],
        page: { items: 1 },
        time: "8:43 PM",
      },
      {
        caption:
          "They tap Text me when it’s back. Messages opens with the text written, and they send it. Keepside answers at once: a new batch is due in about three weeks, and they’ll hear first, with a ring held for a day.",
        tap: "Text me when it’s back",
        shopper: "Add me to the list: Birth Month Ring, December, US 6",
        agent:
          "You’re on the list for the **Birth Month Ring in December, US 6**. A new batch is due in about three weeks. You’ll hear here first, with a ring held for you for a day. Happy early birthday to your sister!",
        page: { screen: "messages" },
        day: "Thursday",
        time: "8:44 PM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "A gift that arrives on time when their size has sold out.",
      "The same meaning in a piece with no size to guess.",
      "A message when their own size is back, with one held for them.",
    ],
    brand: [
      "A sale that would have gone to another store.",
      "A list of who wants which size, before you make the next batch.",
      "No false promises: it checks your shipping times against the shopper’s date.",
    ],
  },
  steps: [
    {
      title: "It notices the sold-out tap",
      body: "When a shopper taps a size that has sold out, the add-to-bag button offers a WhatsApp or text message when it’s back, and Crossword’s button under it offers the closest piece in stock.",
    },
    {
      title: "It finds the closest piece",
      body: "The back-in-stock specialist looks for a piece in stock that means the same, from your catalog: the same month’s crystal, charm or finish, and where it can, a piece with no size to guess.",
    },
    {
      title: "It checks the gift date",
      body: "Told when the gift is for, it checks your shipping times before it offers anything, so the shopper doesn’t wait on a restock that comes too late.",
    },
    {
      title: "It keeps their place",
      body: "One message puts them on your restock list. When the size is back, they hear first, with one held for them. If the piece they pick instead is a ring, the sizing specialist helps with its size.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Back-in-stock specialist",
    role: "Offers the closest piece in stock when a size or finish sells out, checks it arrives by the shopper’s date, and keeps the restock list.",
    partners: [
      {
        name: "Sizing specialist",
        role: "Takes over when the piece a shopper picks instead is a ring, and helps them choose its size.",
      },
      {
        name: "Cart and gift concierge",
        role: "Takes over at checkout: the gift box, a gift note and the free shipping line.",
      },
    ],
  },
  voices: {
    ask: "My size is sold out. What now?",
    replies: [
      {
        brand: "keepside",
        text: "Oh no, sorry! I’ll show you the closest piece we have in stock, often one with no size to guess, and check it arrives in time. Or I’ll message you the day yours is back.",
      },
      {
        brand: "orewild",
        text: "Each ring is made at our bench, so a size that sells out comes back in our next week of making. I’ll tell you when, or show you one in stock with the same stone.",
      },
      {
        brand: "arvell",
        text: "We can make most rings in your size to order, in about three weeks. If you need it sooner, I’ll show you what’s in stock and how close it is.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages, on any size or finish that can sell out, and the chat, on desktop and phone",
      when: ["Taps a sold-out size or finish", "Taps Crossword’s button under the waitlist", "Asks in the chat when a size is back"],
    },
    welcome: "That size just sold out, sorry! Want a message when it’s back, or the closest piece in stock?",
    starters: ["Message me when it’s back", "Find the closest piece", "Try another finish"],
    proactive: [
      {
        when: "The shopper says when the gift is for",
        says: "Order tonight and it ships tomorrow, so it arrives by Friday the 11th, the day before. The ring won’t be back in time, but I can tell you when it is.",
      },
      {
        when: "The shopper taps Try another finish on a piece sold out in gold tone",
        says: "It’s in stock in silver tone, the same crystal on a silver-colored ring. Want to see it beside the gold tone?",
      },
      {
        when: "US 6 is back, and the shopper is first on the list",
        says: "Good news: the Birth Month Ring in December, US 6, is back, and one is held for you until 8:45 PM tomorrow.",
      },
    ],
    goal: "The shopper gets a gift that arrives in time, or waits for their own size with a place on the list, and doesn’t leave for another store.",
    handoff:
      "Each sign-up goes to your restock list, with the piece, the size, their number and the time they joined. If the piece a shopper picks instead is a ring, the sizing specialist helps with its size. The cart and gift concierge takes over at checkout.",
    platforms: [
      "The waitlist on your product page, with Crossword’s button under it",
      "The chat on your product pages",
      "WhatsApp and texts (iMessage), for the sign-up and the restock message",
    ],
    data: [
      "Live stock for each size and finish",
      "What each piece means, from your catalog: its month, charm and finish",
      "Your shipping times, and restock dates from your inventory",
      "Your exchange and return policy",
    ],
    controls: ["Which pieces it may offer for another", "How long a restocked piece is held", "Whether it gives a restock date"],
  },
  related: ["beauty-sold-out-shade", "jewelry-ring-and-bracelet-sizing", "jewelry-gift-by-meaning"],
  faq: [
    {
      q: "How does it pick the closest piece?",
      a: "By what the piece means, from your catalog: the same month’s crystal, the same charm or the same finish. Where it can, it offers one with no size to guess, such as a bangle that slides to fit. You can also set the swaps yourself.",
    },
    {
      q: "How does it know when the gift is for?",
      a: "Only when the shopper says. It then checks your shipping times against that date before it offers a piece, and if nothing arrives in time, it says so.",
    },
    {
      q: "Does it promise a restock date?",
      a: "Only when your inventory has one. Otherwise it says the shopper will hear first when the size is back.",
    },
    {
      q: "Can it call a crystal a birthstone?",
      a: "Not if it isn’t one. The FTC’s jewelry guides count “birthstone” for an imitation as misleading unless “imitation” or “simulated” comes right before it, so Crossword names the month and the color, as your catalog does.",
    },
    {
      q: "Can shoppers sign up by email?",
      a: "Yes, if you collect emails. By WhatsApp or text, one message signs them up and gives you their number with their consent.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your stock and shipping times, sets the swaps and the hold with your team, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
