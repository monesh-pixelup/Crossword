import type { JourneyPage } from "../../lib/types";

/**
 * Beauty POST-06, the empties (the board's "Empties & Sustainability Guide", AGENT-RECYCLE-01): at 10:20 AM on a
 * Sunday, a barista in Denver's Villa Park (the routine page's shopper) opens Doseline's Barrier Cream to buy another
 * jar. Theirs ran out that morning, and an Azelaic tube and a Niacinamide bottle have sat empty in a drawer since
 * January. They're signed in, so Crossword's message rises over the chat button, and they tap Sort my empties. The
 * sustainability guide gives Denver's answer for each part of what they bought: the jar in the purple cart, rinsed; the
 * lid, the bottle with its pump and the tube back to Doseline, as the city takes none of them. Asked why a glass bottle
 * can't go in, it says what the city's list says. Asked where to take the rest, it gives the drop box by Doseline's
 * studio door in Five Points, and a code for the bag. They add a new jar to the bag. On Friday, Doseline messages them
 * on WhatsApp: the bag came in, 4 parts and 67 g, and their tally. Every brand, product, business and person is made
 * up.
 *
 * Kept from the board: its triggers (a product at the end of its life, or a question about recycling), its answers part
 * by part (the jar rinsed for recycling, its cap kept out), its welcome (made Doseline's own, in the setup), its three
 * quick replies (cut to WhatsApp's 20 characters: "Sort my empties", "Where to take them?" and "My empties so far"), a
 * take-back near home in place of mailing empties one by one, its close on the customer's own impact and a fresh jar,
 * its idea of keeping the jar (in the setup), and its hand-offs: the reorder to the cart value concierge
 * (AGENT-THRESHOLD-01) or the refill concierge (AGENT-REFILL-01), and each question logged for the packaging team.
 * Changed: its cream blush, highlighter and lip gloss become Doseline's jar, serum bottle and tube, as the hub gives
 * this journey to Doseline. Its cap in the trash comes back to Doseline with the rest, as Denver puts loose lids in its
 * trash. Its checklist card and drop-off locator outside the chat come in the chat (the sort card, and the drop box
 * with its code), as both depend on what this customer bought and where they live. Its named stores and recycling
 * partners become Doseline's own drop box, as the site names no real brands, and its impact (plastic removed through a
 * named partner's project) becomes a tally of what came back and where the rest goes, with no offsets. Denver's answers
 * follow the city's recycling list, read on 3 Dec 2026: glass jars and drink bottles, 2 inches or larger; loose lids in
 * the trash; plastic containers only, so no pumps; cans, foil and trays, so no tubes; boxes flattened; anything not
 * listed left out. Mine alone: the barista's drawer, the drop box and its code, the weights, the times and the words.
 */
export const beautyRecycleTheEmpties: JourneyPage = {
  slug: "beauty-recycle-the-empties",
  seo: {
    title: "Help customers recycle beauty empties, part by part",
    description:
      "When a product runs out, Crossword says where each part of the empties goes in the customer’s city, takes back what the city won’t, and sends a tally of what came back.",
  },
  h1: "Tell customers where each part of their empties goes",
  answer:
    "When a customer has likely finished a product, Crossword offers to sort their empties, on your site or by message. It checks each part against their city’s recycling list, says which go in their recycling and why the rest don’t, and sends the rest to your take-back with a code. When the empties come in, it sends their tally.",
  moment: {
    trigger: "At 10:20 AM on a Sunday, a barista in Denver’s Villa Park opens Doseline’s Barrier Cream to buy another jar. Theirs ran out this morning.",
    state: "An empty Azelaic tube and Niacinamide bottle have sat in a drawer since January: they weren’t sure what goes in the recycling.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "doseline-barrier-cream",
    badges: ["Ceramides", "No fragrance"],
    // No on-page component in this journey: Crossword's message rises over the chat button.
    inline: { title: "" },
    // A signed-in customer back on the page of a product they bought, about when it should run out.
    nudge: { text: "Hi!\nFinished your jar? I can tell you where each part goes in Denver.", ctas: ["Ask me anything", "Sort my empties"], at: 0 },
    // The tally comes later, on WhatsApp: the customer agreed to messages when they ordered.
    app: "whatsapp",
    context: "Barrier Cream · Your empties",
    placeholder: "Ask about your empties",
    note: "Free shipping over $45, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp).
    whatsapp: {
      steps: {
        5: {
          caption:
            "On Thursday, they drop the bag in the box on their way home. On Friday afternoon, Doseline messages them on WhatsApp: the bag came in, 4 parts and 67\u00a0g, which its recycler sorts by material, and their tally. Nothing from their routine goes in the trash.",
        },
      },
    },
    // The hero's loop: each part's answer, the drop box and its code, then the tally on WhatsApp.
    loop: { steps: [1, 3, 5], pace: 0.72 },
    // The still frame: each part's answer.
    poster: 1,
    steps: [
      {
        caption:
          "At 10:20 AM on a Sunday, a barista in Denver’s Villa Park, who built their routine in the chat on the Niacinamide page, opens Doseline’s Barrier Cream to buy another jar. Theirs ran out this morning. They’re signed in, so Crossword’s message rises over the chat button.",
        // The bag is empty: they've come back for the jar.
        page: { items: 0 },
        time: "10:20 AM",
        hold: 3400,
      },
      {
        caption:
          "They tap Sort my empties. The sustainability guide knows what they bought, and answers for each part under Denver’s rules: the jar goes in the purple cart, rinsed; the lid, the Niacinamide bottle with its pump and the Azelaic tube come back to Doseline, as the city takes none of them.",
        tap: "Sort my empties",
        agent: "From your orders, here’s where each part goes in Denver. What the city won’t take, we will. Flatten the boxes for your **purple cart** too.",
        card: {
          type: "sort",
          title: "Where each part goes in Denver",
          rows: [
            { product: "doseline-barrier-cream", part: "jar", to: "cart", tag: "Purple cart", line: "rinsed: Denver takes glass jars 2\u00a0inches or larger" },
            { product: "doseline-barrier-cream", part: "lid", to: "back", tag: "Back to us", line: "Denver puts loose lids in the trash" },
            { product: "doseline-niacinamide-5", part: "bottle and pump", to: "back", tag: "Back to us", line: "Denver takes glass jars and drink bottles, and no pumps" },
            { product: "doseline-azelaic-10", part: "tube", to: "back", tag: "Back to us", line: "Denver takes cans and foil, not tubes" },
          ],
        },
        chips: ["Where to take them?", "Why not the bottle?"],
        page: { panel: "open" },
        time: "10:21 AM",
        hold: 4600,
      },
      {
        caption:
          "The tube and the bottle have sat in a drawer since January, and they ask why a glass bottle can’t go in the cart. The guide gives Denver’s rule: its list names glass jars and drink bottles, and anything not on it stays out. Doseline takes the bottle back, pump and all.",
        shopper: "The tube and the bottle have sat in a drawer since January. Can’t the bottle go in the cart? It’s glass.",
        agent:
          "Denver’s cart takes glass jars and drink bottles, and the city asks you to leave out anything not on its list. A serum bottle isn’t on it, so we’ll take it back, pump and all, with the tube and the lid.",
        chips: ["Where to take them?", "Add the cream · $30"],
        time: "10:22 AM",
        hold: 4000,
      },
      {
        caption:
          "They tap Where to take them? The empties go to the drop box by Doseline’s studio door in Five Points, any time, in a bag with their code on it, so Doseline can weigh them in for their tally.",
        tap: "Where to take them?",
        agent: "To the drop box by our studio door in **Five Points**, any time. Put them in a bag with this code on it, and we’ll weigh them in for your tally:",
        card: {
          type: "pass",
          title: "Your empties code",
          code: "DL5207",
          lines: ["Rinsed, in any bag", "Drop box by our studio door, Five Points", "Weighed in, and added to your tally"],
        },
        chips: ["Add the cream · $30"],
        match: "Add the cream · $30",
        time: "10:23 AM",
        hold: 4000,
      },
      {
        caption: "They tap Add the cream · $30. The chat closes, and the bag opens with a new jar.",
        tap: "Add the cream · $30",
        page: { panel: "closed", cart: "open", items: 1 },
        time: "10:24 AM",
        hold: 2800,
      },
      {
        caption:
          "On Thursday, they drop the bag in the box on their way home. On Friday afternoon, Doseline texts them: the bag came in, 4 parts and 67\u00a0g, which its recycler sorts by material, and their tally. Nothing from their routine goes in the trash.",
        agent:
          "Your empties came in this morning: the Niacinamide bottle and pump, the Azelaic tube and the jar’s lid, **67\u00a0g** in all. Our recycler sorts them by material. Your tally so far:",
        card: {
          type: "fit",
          title: "Your empties so far",
          rows: [
            ["Back with us", "4 parts, 67\u00a0g"],
            ["For your purple cart", "the jar and your boxes"],
          ],
          verdict: "Nothing from your routine goes in the trash",
        },
        page: { screen: "messages", cart: "closed" },
        day: "Friday",
        time: "4:05 PM",
        hold: 4400,
      },
    ],
  },
  value: {
    shopper: [
      "An answer for each part of each empty, under their own city’s rules.",
      "One drop box for everything the city won’t take.",
      "A tally of what came back, and where the rest goes.",
    ],
    brand: [
      "No part called recyclable that the customer’s city won’t take.",
      "Empties back in one trip, in place of a parcel each.",
      "Customers back on your product page as they run out, ready to reorder.",
    ],
  },
  steps: [
    {
      title: "It knows when a product runs out",
      body: "From each order and how much of the product a customer uses, it works out when it’s likely finished, and offers help with the empties when they’re back on your site, or by message.",
    },
    {
      title: "It answers for each part",
      body: "It checks each part of what they bought, such as the jar, the lid, the pump and the tube, against their city’s recycling list, and says where each one goes, and why.",
    },
    {
      title: "It takes back the rest",
      body: "What the city won’t take goes to your take-back: a drop box, with a code on the bag, or for customers farther away, a free label for one box of several.",
    },
    {
      title: "It keeps their tally",
      body: "When the empties come in, it weighs them in and sends the customer their tally: what came back, and where the rest goes.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Sustainability guide",
    role: "Says where each part of a customer’s empties goes under their city’s rules, takes back what the city won’t, and keeps their tally.",
    partners: [
      {
        name: "Cart value concierge",
        role: "Fills the bag when the customer wants the product again, and says how far the order is from free shipping.",
      },
      {
        name: "Refill concierge",
        role: "Times the next one to how long the last one lasted.",
      },
    ],
  },
  voices: {
    ask: "Can these go in my recycling?",
    replies: [
      {
        brand: "melloa",
        text: "In Denver, the box goes in your purple cart, flattened. Keep the bottle out: the city’s list names glass jars and drink bottles, not makeup bottles.",
      },
      {
        brand: "doseline",
        text: "In Denver, the cream jar goes in your purple cart, rinsed. Lids, pumps, tubes and serum bottles come back to us, at the drop box by our studio.",
      },
      {
        brand: "swayloom",
        text: "Shampoo and conditioner bottles go in Denver’s purple cart, empty, caps on. A worn brush can’t: the city takes plastic containers, and a brush isn’t one.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your site, and messages from your business number on WhatsApp or by iMessage",
      when: ["Back on your site when a product they bought has likely run out", "Asks how to recycle something", "Their empties come in at your take-back"],
    },
    welcome:
      "Down to the last of a jar or tube? Our packs mix glass, aluminum and plastic, so I’ll tell you what goes in your recycling, what comes back to us, and where to bring it.",
    starters: ["Sort my empties", "Where to take them?", "My empties so far"],
    proactive: [
      {
        when: "Back on your site when a product they bought has likely run out",
        says: "Finished your jar? I can tell you where each part goes in Denver.",
      },
      {
        when: "They live too far from your drop box",
        says: "Our drop box is in Denver, so here’s a free label instead. Save a few empties and send them in one box, not one at a time.",
      },
      {
        when: "They’d rather keep the jar",
        says: "Keep it, if you like: rinsed, it holds earrings, or pills on a trip. When you’re done with it, it goes in your purple cart.",
      },
      {
        when: "Their empties come in",
        says: "Your empties came in this morning: 4 parts, 67\u00a0g. Our recycler sorts them by material. Here’s your tally so far.",
      },
    ],
    goal: "Every part of a customer’s empties in the right place, and a customer who knows where it went.",
    handoff:
      "When the customer wants the product again, the cart value concierge fills the bag, and the refill concierge can time the next one. Each recycling question goes on the customer’s profile for your packaging team. A part the city’s list doesn’t settle goes to a person on your team.",
    platforms: [
      "Your site’s chat, and WhatsApp and iMessage from your business number",
      "Your store’s orders, for what each customer bought and where it shipped",
      "Your take-back: the drop box’s codes and your return labels",
      "Your customers’ profiles, where each question is logged",
    ],
    data: [
      "What each pack is made of, part by part, and its size",
      "The recycling lists of the cities you ship to most",
      "How much of each product a customer uses in a day",
      "What came back from each customer, and its weight",
    ],
    controls: [
      "When it offers help with empties, and where",
      "What you take back, and how: a drop box, labels or both",
      "What the tally counts",
      "Its tone, and the words it uses and avoids, such as recyclable",
    ],
  },
  related: ["beauty-sustainability-proof", "beauty-morning-and-night-routine", "beauty-refill-before-it-turns"],
  faq: [
    {
      q: "How does it know what a city takes?",
      a: "From the city’s own recycling list, loaded for the cities you ship to most. Denver’s purple cart takes glass jars and drink bottles, plastic containers, cans, foil and flattened boxes, nothing smaller than 2\u00a0inches, and loose lids go in the trash. The city asks people to leave out anything not on its list, so Crossword does too.",
    },
    {
      q: "Will it call our packaging recyclable?",
      a: "Only where the city’s list backs it. Under the FTC’s Green Guides, a part that recycling won’t take because of its size or shape shouldn’t be called recyclable, and a pack that only partly recycles should say which parts do. So Crossword names each part, and where it goes in the customer’s city.",
    },
    {
      q: "What happens to what comes back?",
      a: "Whatever your take-back does, and Crossword says only that. In the demo, Doseline’s recycler sorts the bottles, pumps, tubes and lids by material. Crossword won’t claim more than your recycler reports.",
    },
    {
      q: "Why a drop box, and not a mailer for each empty?",
      a: "So empties come back in one trip, not a parcel each. Where you have a drop box, Crossword sends customers there with a code for the bag; farther away, it sends a free label for one box of several.",
    },
    {
      q: "What does the tally count?",
      a: "What came back from the customer, counted and weighed as it comes in, and where the rest of their packaging goes. No offsets, and no broad claims such as “eco-friendly”, which the FTC’s Green Guides warn against.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads what each pack is made of, the recycling lists for the cities you ship to, and your take-back, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
