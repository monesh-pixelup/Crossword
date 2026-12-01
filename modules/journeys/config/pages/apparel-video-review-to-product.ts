import type { JourneyPage } from "../../lib/types";

/**
 * Apparel TOFU-04, a viewer from a video review (the board's "Exact SKU & Provenance Verifier", AGENT-VERIFY-01): a
 * viewer in Bengaluru taps the link under Kite Club TV’s unboxing of the 9K Cloud and lands on its page. A banner
 * names the video, and a note under the pair’s name says this is the pair from it. After 15 seconds on the photos, the
 * note points out what the video showed; then the chat sets the video’s frame beside the store’s photo, sizes the
 * pair against one the viewer owns, gives a delivery day for their pin code and, since they live near a Kite Club
 * store, offers a try-on there first. Shown on Kite Club; every brand, shoe, channel and video is made up. The board’s
 * banner, welcome, three chips, the 15-second photo trigger, the fit line against another pair, the hub check by pin
 * code, the store hold offer and the hand-offs to the store hold and checkout are kept. Its real store, channel, shoes
 * and sole (VegNonVeg, vegnonvegtv, the New Balance 9060, Nike Dunks, ABZORB) become made-up ones; its half size up
 * becomes a whole size, since Kite Club sells whole sizes on every page; its reservation SMS becomes a WhatsApp pass, as
 * on the store hold page (OMNI-01); and its taps to see reviews are chips the viewer doesn’t tap.
 */
export const apparelVideoReviewToProduct: JourneyPage = {
  slug: "apparel-video-review-to-product",
  seo: {
    title: "Turn viewers of your video reviews into buyers",
    description:
      "When a viewer taps the link under your video, Crossword names the pair in a banner, shows it’s the same one, and answers on fit and delivery.",
  },
  h1: "Help viewers from your videos buy the exact pair they saw",
  answer:
    "When a viewer taps the link under one of your videos, Crossword puts a banner on the pair’s page naming the video, and a note confirms it’s the same pair. It sets the video’s frame beside your photo, sizes the pair against one they own, and gives a delivery day for their pin code.",
  moment: {
    trigger: "On a Tuesday lunch break, a viewer in Bengaluru taps the link under Kite Club TV’s unboxing of the 9K Cloud.",
    state: "Wants the pair from the video, but needs to know it’s the same one, genuine, and how soon it can come.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "velo-nine-9k",
    sizes: {
      label: "Select size (UK)",
      options: ["6", "7", "8", "9", "10", "11", "12"],
    },
    badges: ["Bestseller"],
    inline: {
      title: "Video match",
      at: "name",
      done: "The pair from the video, in **UK 8**, is in your bag. It reaches 560038 **tomorrow**.",
    },
    video: { channel: "Kite Club TV", length: "11:32" },
    context: "Kite Club TV unboxing · 9K Cloud · Rain Cloud",
    placeholder: "Ask about the pair from the video",
    note: "Free express delivery in 2 to 4 days",
    // The still frame where the demo can't play: the frame from the video beside the store's photo.
    poster: 2,
    // The hero's loop: the note under the name, the photos and what the video showed, the side-by-side in the chat.
    loop: { steps: [0, 1, 2], pace: 0.95 },
    steps: [
      {
        caption:
          "On a Tuesday lunch break, a viewer in Bengaluru taps the link under Kite Club TV’s unboxing of the 9K Cloud. The pair’s page opens with a banner naming the video, and a note under the name.",
        agent: "Looking for the 9K Cloud from the unboxing? You’re in the right place: genuine pairs, straight from Velo Nine.",
        chips: ["Check the fit", "Materials and box", "Delivery to my pin code"],
        page: { fit: "ask", items: 0 },
        time: "1:05 PM",
      },
      {
        caption: "They spend 15 seconds on the photos, zoomed in on the upper. The note points out what the video showed.",
        agent: "Just like in the video: **two-texture mesh**, a thick **foam sole** and grey **suede**. It ships in Velo Nine’s box, tags on.",
        chips: ["Compare with the video", "Check the fit", "See reviews"],
        page: { photo: 2 },
      },
      {
        caption: "They tap Compare with the video. The chat opens and sets the frame from the video beside the store’s photo.",
        tap: "Compare with the video",
        agent: "Same pair as the unboxing, down to the **style code**:",
        card: {
          type: "match",
          product: "velo-nine-9k",
          channel: "Kite Club TV",
          at: "4:12",
          rows: [
            ["Style code", "V9K-RC"],
            ["Colour", "Rain Cloud"],
            ["In the box", "Velo Nine box, tags on"],
          ],
          verdict: "Same pair as the video",
        },
        chips: ["Check the fit", "Delivery to my pin code"],
        page: { panel: "open" },
      },
      {
        caption: "They ask about fit, naming a pair they own. The chat answers from Kite Club’s fit notes and selects UK 8 on the page.",
        tap: "Check the fit",
        shopper: "I wear UK 8 in the Court Low ’07. Same here?",
        agent: "Yes, take **UK 8**. The 9K has a broad, cushioned base, so it fits like your Court Low. If your feet are wide, go up to UK 9. I’ve selected **UK 8** for you.",
        chips: ["Delivery to my pin code", "See reviews"],
        page: { size: "8", bag: "ready" },
      },
      {
        caption: "They ask about delivery to their pin code. Crossword checks which hub has UK 8, and how long the courier takes from there.",
        tap: "Delivery to my pin code",
        shopper: "When can it reach 560038?",
        agent: "UK 8 is at our **Bengaluru hub**, so it ships today and reaches you **tomorrow**.",
        card: {
          type: "fit",
          title: "Delivery to 560038",
          rows: [
            ["Area", "Indiranagar, Bengaluru"],
            ["Ships from", "Bengaluru hub"],
            ["Courier", "Express, next day"],
          ],
          verdict: "Arrives tomorrow, Wednesday",
        },
        hold: 3400,
      },
      {
        caption: "Their pin code is near Kite Club’s Indiranagar store. The chat offers to hold the pair there for 4 hours, so the viewer can try it on first.",
        agent: "Or try them on first: **UK 8** is on the shelf at our **Indiranagar** store, 2 km from you. I can hold the pair for **4 hours**.",
        chips: ["Hold UK 8 at Indiranagar", "Add UK 8 to bag"],
        time: "1:08 PM",
      },
      {
        caption: "They’d rather have it delivered and add UK 8 to the bag. The chat steps aside, and the checkout agent takes over with the size and pin code filled in.",
        tap: "Add UK 8 to bag",
        page: { panel: "closed", fit: "done", items: 1, bag: "idle" },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "Proof that the pair on the page is the one in the video, down to the style code.",
      "A size worked out from a pair they already own.",
      "A delivery day for their pin code, or a try-on at a store nearby.",
    ],
    brand: [
      "Viewers who buy the pair from the video on your site, not a reseller’s.",
      "Fewer questions for your team about colours, boxes and fakes.",
      "Sales you can trace to each video, since every visit carries the video it came from.",
    ],
  },
  steps: [
    {
      title: "It reads the link",
      body: "The link under each video carries the pair’s code. When a viewer taps it, Crossword opens the pair’s page with a banner naming the video and the pair.",
    },
    {
      title: "It shows it’s the same pair",
      body: "A note under the name says so. When the viewer asks, the chat sets the frame from the video beside your photo, with the style code, colour and box.",
    },
    {
      title: "It answers what the video didn’t",
      body: "It sizes the pair against one the viewer owns, from your fit notes, and gives a delivery day for their pin code from the hub that has their size.",
    },
    {
      title: "It hands over",
      body: "When the viewer lives near one of your stores, it offers to hold the pair there for 4 hours, and the reservations specialist sends the pass to their WhatsApp. When they’re ready to buy, the checkout agent takes over with the size and pin code filled in.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Product verifier",
    role: "Shows the viewer that the pair on the page is the one in the video, and answers on materials, the box, fit and delivery.",
    partners: [
      {
        name: "Reservations specialist",
        role: "Holds the pair at a nearby store for 4 hours and sends the pass to WhatsApp.",
      },
      {
        name: "Checkout agent",
        role: "Takes the order with the size and pin code already filled in.",
      },
    ],
  },
  voices: {
    ask: "Is this the same pair I saw in the video?",
    replies: [
      {
        brand: "kite-club",
        text: "Same pair: style code V9K-RC, Rain Cloud, in Velo Nine’s box with the tags on. Want me to check your size or a delivery day?",
      },
      {
        brand: "velvet-monsoon",
        text: "It is the same saree as in the video, from the same loom and the same dye lot. I can show you the border up close, and how it falls once draped.",
      },
      {
        brand: "kestrel-run",
        text: "Same shoe as the review: this year’s version, with the same 8 mm drop and outsole. Tell me what you run in now, and I’ll match your size.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The product page, for visitors from a link under one of your videos",
      when: ["Arrives from a link under one of your videos", "Asks the chat if a pair is the one from a video"],
    },
    welcome: "Looking for the 9K Cloud from the unboxing? You’re in the right place: genuine pairs, straight from Velo Nine.",
    starters: ["Check the fit", "Materials and box", "Delivery to my pin code"],
    proactive: [
      {
        when: "The viewer spends 15 seconds on the photos",
        says: "Just like in the video: two-texture mesh, a thick foam sole and grey suede. It ships in Velo Nine’s box, tags on.",
      },
      {
        when: "The viewer asks about fit",
        says: "Which size do you wear in another pair? I’ll match it to this one.",
      },
      {
        when: "The viewer’s pin code is near one of your stores",
        says: "Or try them on first: UK 8 is on the shelf at our Indiranagar store. I can hold the pair for 4 hours.",
      },
    ],
    goal: "The viewer buys the exact pair they saw, sure it is genuine.",
    handoff:
      "When the viewer wants to try the pair first, the reservations specialist holds it at the nearest store for 4 hours and sends the pass to WhatsApp. When they’re ready to buy, the checkout agent takes over with the size and pin code filled in.",
    platforms: ["A banner on the product page, for visitors from your videos", "A note under the product’s name, on desktop and phone", "Your site’s chat"],
    data: [
      "Your catalog, with each product’s style code, materials and what comes in the box",
      "Your videos: the pairs each one shows, and when",
      "Fit notes for each model",
      "Stock by size at each hub and store, and your couriers’ times by pin code",
    ],
    controls: ["Which videos get a banner, and its words", "The fit notes, and the pairs they compare with", "When it offers a store hold, and for how long", "Its tone, and the words it uses and avoids"],
  },
  related: ["apparel-authenticity-proof", "apparel-delivery-date-by-pin-code", "apparel-four-hour-store-hold"],
  faq: [
    {
      q: "How does it know which video a viewer came from?",
      a: "Each video’s link carries the pair’s code and the video’s name. Crossword reads both, so the banner names the right video and the note talks about the right pair.",
    },
    {
      q: "Where does the side-by-side come from?",
      a: "From your video and your catalog. You mark when each pair shows in a video, and Crossword sets that frame beside your photo, with the style code, colour and box from your product details.",
    },
    {
      q: "Does it make up claims about materials or fit?",
      a: "No. It answers from your product details and fit notes. When something isn’t in them, it says so and offers to bring in your team.",
    },
    {
      q: "What if the colour in the video has sold out?",
      a: "Crossword says so plainly, shows the closest colours you have, and offers a WhatsApp message when it’s back.",
    },
    {
      q: "Does it work for links outside YouTube?",
      a: "Yes. A link in a reel or a creator’s post works the same way, and the banner names where the viewer came from.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team links your videos to their pairs with you, writes the banner and the note with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
