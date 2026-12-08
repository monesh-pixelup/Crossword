import type { JourneyPage } from "../../lib/types";

/**
 * Beauty POST-05, photo reviews tagged by skin, and referrals (the board's "Look-Twin UGC Review & Referral Capture",
 * its "Community & Advocacy Concierge", AGENT-UGC-01): on a Monday off, 11 days after their Cloud Tint came, Melloa
 * messages a sous chef in Denver's Montclair on WhatsApp, who chose Shade 6 in the chat on its page (the shade and
 * undertone page's shopper): how does it wear by noon? Every review earns 100 points, good or bad. They tap Review with
 * a photo, and the community concierge tags the review with their skin from that chat: deep, warm, oily by noon. They
 * send a photo of the shade on their skin and five stars: no grey, and no cake through a double shift by the stove. The
 * concierge shows the review as shoppers will see it, with a line saying it earned points. They post it, their 100
 * points ($5) come in, and the concierge sends a link to the review to forward: a friend gets $10 off a first order,
 * and they get 200 points once it ships. They tap it, and Cloud Tint's page opens on the buyers' photos, set to deep,
 * warm, oily skin, with theirs first, tagged New. Every brand, product and person is made up.
 *
 * Kept from the board: its trigger (10 to 14 days after delivery), WhatsApp, its welcome (made Melloa's own), its three
 * quick replies (cut to WhatsApp's 20 characters: "Review with a photo", "Tell a friend", "Something's wrong"), the
 * review's three inputs (the shade, the skin profile as tags, a line and an optional photo), the review going to the
 * store's reviews app and on to the product page's photo filter (the shade specialist's, AGENT-SHADE-01), the link to
 * forward once it's posted, review points and Give $10, Get $10 as the brand's levers (Melloa runs rewards), and its
 * hand-offs: damage or a swap to the returns specialist (AGENT-RETURNS-01), how it goes on to the technique coach (its
 * AGENT-CARE-COACH-01), the rest to a person (AGENT-ESCALATE-01). Changed: its cream blush becomes Melloa's Cloud Tint,
 * and its negative intercept no longer pauses review collection for an unhappy customer, which the FTC calls review
 * gating: the concierge helps first, and the review stays open to them for the same points. The points come for any
 * review, whatever it says, as the FTC's rule asks (16 CFR 465.4), and the posted review says it earned them, as its
 * Endorsement Guides ask. Mine alone: the sous chef's check-in (their shade chat is the shade and undertone page's),
 * the dates, the words, the photo, Melloa's 100 points for a review and 200 for a friend's order that ships, and the
 * $10 off. Sources for the FAQ: the FTC's "Soliciting and Paying for Online Reviews: A Guide for Marketers" (review
 * gating may be unfair or deceptive) and its Consumer Reviews and Testimonials Rule, 16 CFR Part 465, in force since
 * October 21, 2024 (no incentive conditioned on a review's sentiment).
 */
export const beautyPhotoReviewsAndReferrals: JourneyPage = {
  slug: "beauty-photo-reviews-and-referrals",
  seo: {
    title: "Photo reviews tagged by skin tone, and referrals, on WhatsApp",
    description:
      "After delivery, Crossword asks every customer on WhatsApp or by text for a review with a photo, tags it with their shade and skin for your product pages, and sends a link for a friend.",
  },
  h1: "Ask every customer for a photo review, tagged with their skin",
  answer:
    "10 to 14 days after delivery, Crossword messages each customer on WhatsApp or by text. It tags the review with their shade and the skin they gave before, asks for a photo and a line, and shows the review before it posts, with a line saying it earned points. Every review earns the same points, whatever it says. Once it’s up, Crossword sends a link to it for a friend, with money off their first order.",
  moment: {
    trigger: "On a Monday off, 11 days after their Cloud Tint came, Melloa messages a sous chef in Denver’s Montclair.",
    state: "Has worn Shade 6 through long shifts by the stove, and hasn’t thought to review it.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-6",
    sizes: {
      label: "Shade",
      options: ["1", "2", "3", "4", "5", "6"],
      swatches: { "1": "#f3d7c0", "2": "#e9bf9b", "3": "#dda77e", "4": "#c98a5a", "5": "#a8693c", "6": "#6e3b22" },
      guide: "Find your shade",
    },
    badges: ["Best seller", "Vegan"],
    // No on-page component in this journey: the check-in comes in WhatsApp, or in Messages.
    inline: { title: "" },
    // The customer agreed to messages when they ordered; the board's journey runs on WhatsApp.
    app: "whatsapp",
    reviews: { rating: 4.7, count: 2087, line: "Buyers say it’s sheer, never cakey" },
    // The buyers' photos as the shade and undertone page set them, with this customer's photo and review added: theirs
    // comes first, tagged New, in the same pose as the photo they sent.
    twins: {
      title: "Wear photos and reviews",
      filters: ["Skin tone", "Undertone", "Skin type"],
      set: ["Deep", "Warm", "Oily"],
      all: {
        photos: [
          { skin: "#efd0b8", shade: "1" },
          { skin: "#d4a17a", shade: "3" },
          { skin: "#b27a4c", shade: "5" },
          { skin: "#6c4029", shade: "6" },
        ],
        line: "641 photos and 2,087 reviews, from every skin tone",
      },
      matched: {
        photos: [
          { skin: "#734629", shade: "6", tag: "New" },
          { skin: "#6e4229", shade: "6" },
          { skin: "#5f3822", shade: "6" },
          { skin: "#7a4b2e", shade: "6" },
        ],
        line: "39 photos and 113 reviews from deep, warm, oily skin, newest first: most wear Shade 6, and say it doesn’t go grey or cake",
      },
    },
    placeholder: "Ask about your shade",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "On a Monday off, 11 days after their Cloud Tint came, Melloa messages a sous chef in Denver’s Montclair on WhatsApp, who chose Shade 6 in the chat on its page: how does it wear by noon? Every review earns 100 points, good or bad.",
        },
        1: {
          caption:
            "They tap Review with a photo. The community concierge tags the review with their skin from that chat, deep, warm and oily by noon, and asks for a photo in daylight, their stars and a line on how it wears.",
        },
        3: {
          caption:
            "They tap Post it. The review goes up under Shade 6, and their 100 points come in: $5 off next time. The concierge sends a link to the review to forward: a friend gets $10 off a first order, and they get 200 points once it ships.",
        },
        4: {
          caption:
            "They tap See your review. Cloud Tint’s page opens on Shade 6, with the buyers’ photos set to deep, warm, oily skin, and theirs first, tagged New: one of 39 photos and 113 reviews.",
        },
      },
    },
    // The hero's loop: the photo and the review as shoppers will see it, posting it, then the product page.
    loop: { steps: [2, 3, 4], pace: 0.77 },
    // The still frame: the review before it posts.
    poster: 2,
    steps: [
      {
        caption:
          "On a Monday off, 11 days after their Cloud Tint came, Melloa texts a sous chef in Denver’s Montclair, who chose Shade 6 in the chat on its page: how does it wear by noon? Every review earns 100 points, good or bad.",
        agent:
          "Hi, it’s Melloa! Your Cloud Tint in Shade 6 came 11 days ago. How does it wear by noon? A review with a photo helps shoppers with skin like yours, and every review earns **100 points**, good or bad.",
        chips: ["Review with a photo", "Tell a friend", "Something’s wrong"],
        // The bag is empty: the Cloud Tint came 11 days ago.
        page: { screen: "messages", items: 0 },
        day: "Monday",
        time: "10:30 AM",
        hold: 4200,
      },
      {
        caption:
          "They reply 1. The community concierge tags the review with their skin from that chat, deep, warm and oily by noon, and asks for a photo in daylight, their stars and a line on how it wears.",
        shopper: "1",
        agent:
          "Thanks! I’ll tag it with your skin from our shade chat, **deep, warm, oily by noon**, so shoppers like you find it. Send a photo of it on your skin, in daylight if you can, with your stars and a line on how it wears.",
        time: "10:41 AM",
        hold: 4000,
      },
      {
        caption:
          "They send a photo of Shade 6 on their skin: five stars, no grey, and no cake through a double shift by the stove. The concierge shows the review as shoppers will see it, tagged with their shade and skin, with a line saying it earned points.",
        shopper: "Five stars. No grey at all, and no cake through a double shift by the stove.",
        photo: { wear: { skin: "#734629", shade: "#6e3b22" }, alt: "Cloud Tint in Shade 6, swiped on their deep, warm skin in daylight" },
        agent: "Here’s how shoppers will see it, with a line saying you got points for it:",
        card: {
          type: "review",
          title: "Your review",
          stars: 5,
          text: "No grey at all, and no cake through a double shift by the stove.",
          tags: ["Shade 6", "Deep", "Warm", "Oily"],
          photo: { skin: "#734629", shade: "#6e3b22" },
          note: "Verified buyer · Got 100 points for reviewing",
        },
        chips: ["Post it", "Change it"],
        time: "10:44 AM",
        hold: 4400,
      },
      {
        caption:
          "They reply 1. The review goes up under Shade 6, and their 100 points come in: $5 off next time. The concierge sends a link to the review to forward: a friend gets $10 off a first order, and they get 200 points once it ships.",
        shopper: "1",
        agent:
          "Posted, and your **100 points** are in: $5 off your next order. Know someone who’d like it? Forward them this link to your review. They get $10 off their first order, and you get 200 points once it ships.",
        link: { title: "Your review of Cloud Tint", product: "melloa-cloud-tint-6", button: "See your review" },
        time: "10:45 AM",
        hold: 4200,
      },
      {
        caption:
          "They tap the link. Cloud Tint’s page opens on Shade 6, with the buyers’ photos set to deep, warm, oily skin, and theirs first, tagged New: one of 39 photos and 113 reviews.",
        tap: "Your review of Cloud Tint",
        page: { screen: "site", size: "6", panel: "closed", twins: true },
        time: "10:46 AM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "A review in two messages, in the app they already use.",
      "Their skin filled in from what they told the store, so shoppers like them find it.",
      "Points for any review, and a link that gives a friend $10 off.",
    ],
    brand: [
      "Photo reviews from every skin tone, tagged for the filter on your product pages.",
      "Unhappy customers helped first, while every customer can still review.",
      "Referrals from customers who already wear the shade.",
    ],
  },
  steps: [
    {
      title: "It checks in once the product has been worn",
      body: "10 to 14 days after delivery, it messages each customer who agreed to WhatsApp messages or texts, with three buttons: a review, a link for a friend, or help.",
    },
    {
      title: "It fills in what it knows",
      body: "The shade from the order, and the skin from the shade chat, a quiz or the customer’s profile, as tags for the photo filter on your product pages. The customer adds a photo, their stars and a line.",
    },
    {
      title: "It shows the review before it posts",
      body: "The customer sees the review as shoppers will, with a line saying they got points for it, and posts it or changes it.",
    },
    {
      title: "It sends a link to share",
      body: "Once the review is up, it sends a link to it for the customer to forward: money off a friend’s first order, and points for the customer once that order ships.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Community concierge",
    role: "Asks every customer for a review once they’ve worn the product, tags it with their shade and skin, and sends a link to share with friends.",
    partners: [
      {
        name: "Returns specialist",
        role: "Takes over when Something’s wrong turns out to be damage, or a shade to swap.",
      },
      {
        name: "Technique coach",
        role: "Takes over when it’s how the product goes on, such as pilling over sunscreen.",
      },
    ],
  },
  voices: {
    ask: "Can I review it here?",
    replies: [
      {
        brand: "melloa",
        text: "Yes! Send a photo of the shade on your skin and a line on how it wears. I’ll tag it with your skin, so shoppers like you find it, and add 100 points.",
      },
      {
        brand: "doseline",
        text: "Yes. Tell me your skin type, the strength you started on and how your skin took it. I’ll file it under your skin type, so shoppers like you find it.",
      },
      {
        brand: "swayloom",
        text: "Yes. Tell me your hair type and length, and whether you brush it wet or dry. I’ll tag your review with them, so people with hair like yours find it.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: ["10 to 14 days after delivery, once an order", "Has agreed to get WhatsApp messages or texts from you"],
    },
    welcome: "Hi, it’s Melloa! Your Cloud Tint in Shade 6 came 11 days ago. How does it wear by noon?",
    starters: ["Review with a photo", "Tell a friend", "Something’s wrong"],
    proactive: [
      {
        when: "They tap Something’s wrong",
        says: "Sorry to hear it. Is it the shade, how it goes on, or how it arrived? Let’s fix it first. You can still review it any time, good or bad, for the same 100 points.",
      },
      {
        when: "They tap Tell a friend",
        says: "Here’s your link to forward. A friend gets $10 off their first order, and you get 200 points once it ships.",
      },
      {
        when: "They tap Change it",
        says: "Of course. Send the words or the photo you’d like instead, and I’ll show you the review again before it posts.",
      },
    ],
    goal: "Every customer asked for a review, with photos tagged by skin, and friends sent by customers who wear the product.",
    handoff:
      "When Something’s wrong is damage or a shade to swap, the returns specialist takes over; when it’s how the product goes on, the technique coach does. Anything else goes to a person on your team. Reviews go to your reviews app with their tags, for the photo filter the shade specialist shows on your product pages.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your reviews app, where the review posts with its tags and photo",
      "Your store, for orders and delivery dates",
      "Your rewards program, for the points and a friend’s money off",
    ],
    data: [
      "Delivery dates for each order",
      "Each customer’s shade, and the skin they gave in the chat, a quiz or their profile",
      "Your review tags, such as skin tone, undertone and skin type",
      "Your rules for review points and referrals",
    ],
    controls: [
      "How many days after delivery it messages",
      "Which tags it fills in, and from where",
      "The points for a review and for a friend’s order, if you run them",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-shade-and-undertone-match", "beauty-how-to-apply", "beauty-returns-and-damage"],
  faq: [
    {
      q: "Does it ask only happy customers?",
      a: "No. It asks every customer who agreed to messages, and every review earns the same points, whatever it says. Asking only the customers you expect to be happy, or steering unhappy ones away from reviewing, is what the FTC calls review gating, and its guide for marketers on reviews says it may be unfair or deceptive.",
    },
    {
      q: "What happens when something’s wrong?",
      a: "It helps first: the returns specialist settles damage or a shade swap, and the technique coach helps with how it goes on. The review stays open to the customer all the while, for the same points, and Crossword never asks anyone to change or remove a review.",
    },
    {
      q: "Can I give points for reviews?",
      a: "Yes, if the points don’t depend on what the review says. The FTC’s rule on consumer reviews, in force since October 2024, bans rewards tied to a review’s sentiment, and its Endorsement Guides ask that a review say when it earned something. So the posted review says it got points.",
    },
    {
      q: "Where do the skin tags come from?",
      a: "From what the customer told you before: the shade chat, a quiz or their profile. The customer sees them before the review posts, and can change them. They go to your reviews app with the review, for the photo filter on your product pages.",
    },
    {
      q: "How do referrals work?",
      a: "Once a review is up, Crossword sends a link to it for the customer to forward. A friend who orders through it gets money off their first order, and the customer gets points once that order ships. You set the amounts, or turn referrals off.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your messages, your reviews app and your rewards, maps your review tags, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
