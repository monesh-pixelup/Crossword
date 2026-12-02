import type { JourneyPage } from "../../lib/types";

/**
 * Beauty POST-02, returns, shade swaps and damage (the board's "Self-Serve Returns, Shade Swaps & Damage Claims", its
 * "Returns & Claims Specialist", AGENT-RETURNS-01): at 8:05 AM on a Tuesday, a court reporter in Denver's Chaffee Park
 * opens their first Melloa order, delivered the evening before. The Skin Veil powder has cracked in its pan, and in
 * daylight Cloud Tint in Shade 4 looks too dark on them. Signed in on Melloa's site, they tap "Arrived damaged" over
 * the chat button, and the returns specialist names the order and asks for a photo. They send one; the order has
 * Melloa's package protection, so a new Skin Veil ships that day, free, and the broken one stays with them. They add
 * that the tint, opened, is too dark: a wrong shade swaps free within 30 days of delivery, even opened, and the shade
 * specialist asks how it looks on them. Right tone, too deep: Shade 3 ships with the powder, and Shade 4 goes back on a
 * free label. Every brand, product, person and order number is made up.
 *
 * Kept from the board: the request in the site's chat, its three starters ("Arrived Damaged / Extra Missing Bristle",
 * "Shade Wasn't Right for Me" and "Return Unused Item", cut to "Arrived damaged", "Wrong shade" and "Return something
 * unused"), its photo of the damage within 7 days of delivery, its 30 days for a wrong shade, its rule that opened
 * makeup can't come back for hygiene, its note that something bought from another store goes back there (in the setup
 * and the FAQ, without its real stores' names), and its hand-offs: the shade specialist (AGENT-SHADE-01) for the new
 * shade, and each claim filed in Melloa's helpdesk with its photos and the order (AGENT-ESCALATE-01), where the ones
 * past Melloa's rules wait for its team. Changed: its cosmetics brand takes no exchanges and refunds within 30 days of
 * purchase; Melloa swaps a wrong shade free within 30 days of delivery, even opened, and refunds anything unopened,
 * less shipping, as on the shade guarantee page. Its tools brand's 14 days, unused only, for brushes, aren't in the
 * demo, as Melloa sells no tools; Swayloom's voice keeps the brush and its missing bristle. Its free return label "with
 * Perks" is Melloa's package protection, which covers damage and a label for unused returns, as on the shipping and
 * protection page. Its "keep items until your claim is filed" goes, since the claim is settled in the chat. Mine alone:
 * the court reporter, the order, the times, the photo (drawn, as the demos use no photos), the shade question and the
 * swap.
 */
export const beautyReturnsAndDamage: JourneyPage = {
  slug: "beauty-returns-and-damage",
  seo: {
    title: "Damage claims, returns and shade swaps in your store’s chat",
    description:
      "Crossword asks for a photo when something arrives broken, settles the claim within your rules, and swaps a wrong shade for the right one, with a free return label.",
  },
  h1: "Replace broken items and swap wrong shades in the chat",
  answer:
    "When a customer says something arrived broken, Crossword asks for a photo in your site’s chat, checks it against your rules and sends a new one. When a shade is wrong, it asks how it looks on them, picks the right one and sends it, with a free label for the first. What can’t come back, for hygiene, it says plainly.",
  moment: {
    trigger: "At 8:05 AM on a Tuesday, a court reporter in Denver’s Chaffee Park opens their first Melloa order and finds the powder cracked in its pan.",
    state: "Their new tint looks too dark as well, and since they’ve opened it, they doubt it can go back.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "melloa-skin-veil-medium",
    sizes: {
      label: "Shade",
      options: ["Translucent", "Medium", "Deep"],
      swatches: { Translucent: "#e6c29a", Medium: "#cfa074", Deep: "#9c6a43" },
      guide: "Find your shade",
    },
    badges: ["Vegan", "Talc-free"],
    // No on-page component in this journey: the customer asks in the chat.
    inline: { title: "" },
    placeholder: "Tell me what happened",
    starters: ["Arrived damaged", "Wrong shade", "Return something unused"],
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: the photo and the claim, the shade question, the swap.
    loop: { steps: [2, 3, 4], pace: 0.87 },
    // The still frame: the photo, and the claim settled.
    poster: 2,
    steps: [
      {
        caption:
          "At 8:05 AM on a Tuesday, a court reporter in Denver’s Chaffee Park opens their first Melloa order, delivered the evening before. The Skin Veil powder has cracked in its pan, and in daylight the Cloud Tint looks too dark on them.",
        page: { size: "Medium", items: 0 },
        time: "8:09 AM",
        hold: 2400,
      },
      {
        caption: "They tap Arrived damaged over the chat button. They’re signed in, so the returns specialist finds last night’s order and asks for a photo.",
        tap: "Arrived damaged",
        shopper: "Arrived damaged",
        agent: "I’m so sorry! I see last night’s order: **Skin\u00a0Veil** in Medium and **Cloud\u00a0Tint** in Shade\u00a04. Could you send a photo of what’s damaged?",
        page: { panel: "open" },
        time: "8:10 AM",
      },
      {
        caption:
          "They send a photo of the cracked powder. The order has Melloa’s package protection, so the specialist settles the claim in the chat and files it with the photo: a new Skin Veil ships that day, free.",
        photo: {
          product: "melloa-skin-veil-medium",
          damage: "cracked",
          alt: "the Skin Veil compact open on a counter, its powder cracked across the pan, a piece out and crumbs around it.",
        },
        shopper: "It cracked right across.",
        agent: "Thank you, that’s clear: it broke on the way. Your package protection covers it, so a new **Skin\u00a0Veil** in Medium ships today, free. No need to send this one back.",
        time: "8:11 AM",
        hold: 3600,
      },
      {
        caption:
          "They add that the tint looks too dark, and they’ve opened it. A wrong shade swaps free within 30 days, even opened, and the shade specialist asks how Shade 4 looks on them.",
        shopper: "Thank you! The Cloud Tint looks too dark on me, though, and I’ve opened it.",
        agent: "That’s fine: a wrong shade swaps free within 30 days of delivery, even opened. Next to your skin, how does Shade\u00a04 look?",
        chips: ["Right tone, too deep", "Too orange", "Too pink"],
        time: "8:12 AM",
      },
      {
        caption:
          "They tap Right tone, too deep. Shade 3, a step lighter on the same warm base, ships with the new powder at no charge, and Shade 4 goes back on a free label.",
        tap: "Right tone, too deep",
        agent:
          "Then **Shade\u00a03** is your match: a step lighter, on the same warm base. It ships today with your new powder, at no charge. Send Shade\u00a04 back with the free label in your email, and we’ll recycle it.",
        card: {
          type: "note",
          title: "On its way, free",
          lines: ["Skin Veil, Medium: for the cracked one", "Cloud Tint, Shade 3: for Shade 4", "Ships today, due by Monday", "Free label for Shade 4 in your email"],
        },
        time: "8:13 AM",
        hold: 3200,
      },
    ],
  },
  value: {
    shopper: [
      "A broken item replaced from one photo, with nothing to mail back.",
      "The right shade picked with them, even after opening the first.",
      "Both put right in one chat, in a few minutes.",
    ],
    brand: [
      "Claims settled within your rules, each filed in your helpdesk with its photo.",
      "Swaps in place of refunds when a shade is wrong.",
      "Fewer return tickets, and no customer sent off to a returns form.",
    ],
  },
  steps: [
    {
      title: "It finds the order",
      body: "A customer says what’s wrong in your site’s chat. If they’re signed in, it has the order; if not, it asks for the order number or email.",
    },
    {
      title: "It takes a photo of the damage",
      body: "Within the days you allow after delivery, it asks for a photo, checks that it shows the damage, and settles the claim within your rules.",
    },
    {
      title: "It finds the right shade",
      body: "For a wrong shade, it asks how the first one looks on the customer, and the shade specialist picks the swap.",
    },
    {
      title: "It sends the fix",
      body: "The replacement and the swap ship together at no charge, a free label comes by email for what goes back, and each claim is filed in your helpdesk with its photo.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Returns specialist",
    role: "Takes returns, shade swaps and damage claims in the chat, with the customer’s photos, within your rules.",
    partners: [
      {
        name: "Shade specialist",
        role: "Picks the new shade from how the first one looks on the customer.",
      },
      {
        name: "Escalation agent",
        role: "Files each claim in your helpdesk with its photos and the order, and passes the ones past your rules to your team.",
      },
    ],
  },
  voices: {
    ask: "It arrived broken.",
    replies: [
      {
        brand: "melloa",
        text: "I’m so sorry! Could you send a photo? If it broke on the way, a new one ships today, free, and you don’t need to send it back.",
      },
      {
        brand: "doseline",
        text: "I’m sorry. Please don’t use serum from a cracked bottle. Could you send a photo of the bottle and its box? A new one ships today, at no charge.",
      },
      {
        brand: "swayloom",
        text: "Oh no! Could you send a photo of the back of the brush? The one small hole is the air vent; a second hole means a tuft came out, and we’ll send a new brush, free.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your site",
      when: ["Says an item arrived damaged", "Says a shade looks wrong on them", "Asks to return something"],
    },
    welcome: "Sorry something isn’t right! Tell me what happened, and I’ll sort it out here: a broken item, a wrong shade or a return.",
    starters: ["Arrived damaged", "Wrong shade", "Return something unused"],
    proactive: [
      {
        when: "An item that arrived damaged, within 7 days of delivery",
        says: "I’m so sorry! Could you send a photo of what’s damaged? If it broke on the way, a new one ships today, free.",
      },
      {
        when: "A wrong shade, within 30 days of delivery",
        says: "A wrong shade swaps free, even opened. Next to your skin, is it the right tone but too deep or too light, or is the tone off?",
      },
      {
        when: "An opened item, sent back for another reason",
        says: "Once it’s opened, makeup can’t come back, for hygiene. If the shade is wrong, though, I can swap it free.",
      },
      {
        when: "Something bought from another store or a salon",
        says: "That one came from another store, so it goes back there, under their rules. I can still help you find the right shade.",
      },
    ],
    goal: "The broken item replaced and the wrong shade swapped, in one chat.",
    handoff:
      "The shade specialist picks the new shade in the same chat. Each claim goes to your helpdesk with its photos and the order; the ones past your rules, such as a large order or a second claim in a month, wait there for your team.",
    platforms: [
      "Your site’s chat, with the photos customers send",
      "Your store’s orders, to send replacements and swaps at no charge",
      "Your package protection’s claims, and your carrier’s return labels",
      "Your helpdesk, where each claim is filed",
    ],
    data: [
      "Orders, with what’s in each and when it was delivered",
      "Your return rules: what can come back, for how long, opened or not",
      "Which orders have package protection",
      "Each product’s shades, for swaps",
    ],
    controls: [
      "How many days after delivery a customer can report damage, swap or return",
      "Which claims it settles itself, and which go to your team",
      "When it asks for a photo, and of what",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-shade-guarantee", "beauty-order-help", "apparel-size-exchange"],
  faq: [
    {
      q: "Does it check the photo?",
      a: "It checks that the photo shows the damage the customer describes, and asks for a clearer one if it can’t tell. The photo goes into the claim in your helpdesk, so your team sees what it saw.",
    },
    {
      q: "Which claims does it settle itself?",
      a: "The ones your rules allow, such as orders under a set amount, reported within 7 days of delivery, and a customer’s first claim. The rest go to your team in your helpdesk, with the photos and the order.",
    },
    {
      q: "What if the order had no package protection?",
      a: "It still takes the photos and files the claim, then passes it to your team, who decide what happens next and write to the customer.",
    },
    {
      q: "Can opened makeup come back?",
      a: "Only as your rules allow. Many beauty brands swap a wrong shade even opened, refund anything unopened, less shipping, and take nothing else back once opened, for hygiene. It follows your rules to the word, and says plainly what can’t come back.",
    },
    {
      q: "What if they bought it from another store or a salon?",
      a: "It asks where they bought it. If it came from another store or a salon, it explains that the return goes back there, under that store’s rules, and still helps with the shade.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store, package protection, return labels and helpdesk, writes your return rules and answers with you, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
