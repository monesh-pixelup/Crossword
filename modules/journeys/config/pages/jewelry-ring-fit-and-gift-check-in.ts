import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry POST-05, did the ring fit and did they love it (the board's "Ring-Fit & Gift Satisfaction Review Capture",
 * its Fit Feedback & Advocacy Concierge, AGENT-UGC-01): on Wednesday, December 2, 12 days after their Oval Solitaire
 * arrived, Arvell messages a firefighter in Denver's Harvey Park on WhatsApp, who chose US 6.5 in the chat on its page
 * (the ring sizing page's shopper). They proposed on Thanksgiving and she said yes, but the ring keeps turning, the
 * diamond underneath. The fit concierge asks whether it only turns or could slide off over her knuckle, and whether it
 * does the same indoors, as fingers shrink in the cold. It only turns, indoors too, so the 6.5 is a touch big for her:
 * two small gold beads inside the band would hold it upright and take it about half a size smaller, or Arvell can make
 * it half a size smaller, both free until January 19, 60 days after it arrived. They pick the beads, which a jeweler at
 * Arvell's showroom adds the same day. Then the concierge asks for stars and a line for the next person sizing a
 * surprise, adds the size and the fit from the chat, and shows the review as shoppers will see it. They post it. Every
 * brand, product and person is made up.
 *
 * Kept from the board: its trigger (10 to 14 days after delivery; here 12), WhatsApp (or texts), its welcome (made
 * Arvell's), its three quick replies (cut to WhatsApp's 20 characters: "It fits well", "Share with a friend" and "Size
 * feels off"), its gentle triage of a fit problem inside the resizing window, its review fields (a fit verdict, an
 * occasion and a line, the first two as tags), the review going to the store's reviews app, the link for a friend (in
 * the setup), and its hand-offs: resizing and faults go to the warranty and returns specialist (AGENT-WARRANTY-01), and
 * care questions to the care coach (AGENT-CARE-COACH-01). Changed: its Moonstone Ring in US 7 becomes Arvell's Oval
 * Solitaire in US 6.5, from the ring sizing page; its 30-day window becomes Arvell's free resizing within 60 days (the
 * sizing page's promise); and its pause of the review ask becomes help first, then the review, open to every buyer
 * whatever they say, as on the beauty reviews page (holding reviews back from unhappy customers is what the FTC calls
 * review gating). Its wrist or ring photo isn't asked for, as the demos draw no hands (the setup's controls have it),
 * so the review shows the ring's drawing instead. Its points lever goes, as Arvell runs no rewards (the FAQ says how
 * points work where a brand does). Mine alone: the dates, the turning, the two fixes and their wording, the beads done
 * the same day, and the review's words. Sources, read 3 Dec 2026: Jewelers Mutual on stopping a ring spinning (Aug
 * 2025: a large center stone on a thin band is top-heavy, and turns to the underside), making a ring smaller without
 * resizing (Aug 2024: two small beads inside take a ring about half a size smaller and keep it upright, though some
 * wearers find them uncomfortable) and how a ring should fit (Oct 2023: rings feel looser in the cold), and GIA's "How
 * to Determine Ring Size" (fingers shrink in the cold; beads keep a ring from turning).
 */
export const jewelryRingFitAndGiftCheckIn: JourneyPage = {
  slug: "jewelry-ring-fit-and-gift-check-in",
  seo: {
    title: "Ask how the ring fits after delivery, and fix it before a return",
    description:
      "After a ring arrives, Crossword asks on WhatsApp or by text how it fits and how the gift went, fixes a fit problem first, then turns the answers into a review tagged with the size and fit.",
  },
  h1: "Ask how the ring fits after delivery, fix it early, and get a review on the fit",
  answer:
    "Ten to fourteen days after a ring arrives, Crossword messages the buyer on WhatsApp or by text to ask how it fits and how the gift went. If the fit is off, it asks a question or two to find out why, then offers your fixes, such as sizing beads or resizing, within your terms. Then it asks every buyer for stars and a line, adds the size and fit from the chat, and shows the review before it posts.",
  moment: {
    trigger: "On Wednesday, December 2, 12 days after their Oval Solitaire arrived, Arvell messages a firefighter in Denver’s Harvey Park on WhatsApp.",
    state: "They proposed on Thanksgiving and she said yes, but the ring keeps turning, the diamond underneath.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "arvell-solitaire",
    badges: ["Best seller"],
    // No on-page component in this journey: the check-in comes in WhatsApp, or in Messages.
    inline: { title: "" },
    // The customer agreed to messages when they ordered; the board's journey runs on WhatsApp.
    app: "whatsapp",
    placeholder: "Ask about fit, care or your order",
    note: "Free insured delivery, signature required",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "On Wednesday evening, 12 days after their Oval Solitaire arrived, Arvell messages a firefighter in Denver’s Harvey Park on WhatsApp, who chose US 6.5 in the chat on its page, with three buttons.",
        },
        3: {
          caption:
            "They tap Add the beads, and a jeweler at Arvell’s showroom will add them the same day. Then the concierge asks for stars and a line for the next person sizing a surprise, and will add the fit itself.",
        },
        5: {
          caption:
            "They tap Post it. The review goes up on the Oval Solitaire’s page, filed under US 6.5, and the concierge passes the beads to Arvell’s jewelers with the order.",
        },
      },
    },
    // The hero's loop: the two fixes, the beads and the ask, then the review as shoppers will see it.
    loop: { steps: [2, 3, 4], pace: 0.7 },
    // The still frame: the two fixes, after the questions that found what's wrong.
    poster: 2,
    steps: [
      {
        caption:
          "On Wednesday evening, 12 days after their Oval Solitaire arrived, Arvell texts a firefighter in Denver’s Harvey Park, who chose US 6.5 in the chat on its page: how does it fit, and did she love it?",
        // No-break spaces keep the ring's name, its size and the date whole in the messages.
        agent:
          "Hi! Your **Oval\u00a0Solitaire** in **US\u00a06.5** arrived on November\u00a020. How does it fit, and did she love it? A line on the fit would help the next person sizing a ring for a surprise.",
        chips: ["It fits well", "Share with a friend", "Size feels off"],
        page: { screen: "messages" },
        day: "Wednesday",
        time: "7:15 PM",
        hold: 3400,
      },
      {
        caption:
          "They proposed on Thanksgiving and she said yes, but the ring keeps turning. A solitaire turns more easily than most, the fit concierge says: does it only turn, or could it slide off? And indoors too?",
        shopper: "She said yes on Thanksgiving! But it keeps turning, the diamond ends up underneath.",
        agent:
          "Congratulations to you both! A solitaire turns more easily than most, as the diamond is its heaviest part. Does it only turn, or could it slide off over her knuckle? And does it turn indoors too? Fingers shrink in the cold.",
        time: "7:21 PM",
        hold: 4400,
      },
      {
        caption:
          "It only turns, indoors too. So the 6.5 is a touch big for her, and the concierge offers two fixes, both free until January 19: two beads inside the band to hold it upright, or half a size smaller.",
        shopper: "It only turns, and indoors too.",
        agent: "Then the 6.5 is a touch big for her. Either fix is free until **January\u00a019**, 60\u00a0days after it arrived:",
        card: {
          type: "fit",
          title: "Two ways to stop it turning",
          rows: [
            ["Sizing beads", "Two small gold beads inside the band hold it upright, about half a size smaller. Some wearers find them uncomfortable."],
            ["Half a size down", "We make it a US 6 at our bench, in about a week."],
          ],
          verdict: "For a ring that only turns, beads are the quicker fix.",
        },
        chips: ["Add the beads", "Half a size down"],
        time: "7:24 PM",
        hold: 4800,
      },
      {
        caption:
          "They reply 1, and a jeweler at Arvell’s showroom will add the beads the same day. Then the concierge asks for stars and a line for the next person sizing a surprise, and will add the fit itself.",
        shopper: "1",
        agent:
          "Noted on your order: bring it to our showroom any day, and a jeweler adds the beads the same day. One more thing: would you give it stars and a line, for the next person sizing a surprise? I’ll add the fit.",
        time: "7:25 PM",
        hold: 4400,
      },
      {
        caption:
          "Five stars: she said yes, and hasn’t taken it off since. The concierge shows the review as shoppers will see it, tagged with the size, how it fits and that it was a gift.",
        shopper: "5 stars! She said yes, and hasn’t taken it off since.",
        agent: "Here’s your review, as shoppers will see it:",
        card: {
          type: "review",
          title: "Your review",
          stars: 5,
          text: "She said yes, and hasn’t taken it off since.",
          tags: ["US 6.5", "Fit: a touch big", "Gift"],
          // No photo of her hand (the demos draw none): the ring's drawing stands in.
          product: "arvell-solitaire",
          note: "Verified buyer",
        },
        chips: ["Post it", "Change it"],
        time: "7:28 PM",
        hold: 4400,
      },
      {
        caption:
          "They reply 1. The review goes up on the Oval Solitaire’s page, filed under US 6.5, and the concierge passes the beads to Arvell’s jewelers with the order.",
        shopper: "1",
        agent: "Posted on the Oval Solitaire’s page. Thank you, and congratulations again! We’ll see you at the showroom.",
        time: "7:29 PM",
        hold: 3200,
      },
    ],
  },
  value: {
    shopper: [
      "A fit problem sorted before they think of sending the ring back.",
      "The fix that suits the problem, such as beads for a ring that only turns.",
      "A review written in a minute, from what they already said.",
    ],
    brand: [
      "Fewer rings sent back for size, and fewer fit complaints posted in public.",
      "Reviews that give the size, the fit and whether it was a gift.",
      "How each gift went, in the buyer’s own words.",
    ],
  },
  steps: [
    {
      title: "It checks in after delivery",
      body: "Ten to fourteen days after a ring arrives, it messages the buyer on WhatsApp or by text: how does it fit, and did they love it?",
    },
    {
      title: "It finds out why a fit is off",
      body: "A question or two tells a ring that only turns from one that could slide off, and a cold day from the wrong size.",
    },
    {
      title: "It offers your fixes",
      body: "Such as sizing beads or resizing, within your free resizing window, then passes the job to your jewelers with the order.",
    },
    {
      title: "It turns the answers into a review",
      body: "It asks every buyer for stars and a line, adds the size and fit from the chat, and shows the review before it posts to your reviews app.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Fit feedback concierge",
    role: "Checks in after a ring arrives, sorts out a fit problem first, and turns the buyer’s answers into a review tagged with the size and fit.",
    partners: [
      {
        name: "Warranty and returns specialist",
        role: "Takes over when a ring needs resizing or has a fault, with the order and the fit chat.",
      },
      {
        name: "Care coach",
        role: "Takes over questions on cleaning the ring and wearing it every day.",
      },
    ],
  },
  voices: {
    ask: "How should the ring fit?",
    replies: [
      {
        brand: "keepside",
        text: "Snug at the base, and over your knuckle with a little push. If your Birth Month Ring is off once you try it, we’ll swap the size free until January 15.",
      },
      {
        brand: "orewild",
        text: "Snug at the base, and over your knuckle with a little push. Fingers shrink in the cold, so if the Moonstone Ring feels loose outside, try it again indoors.",
      },
      {
        brand: "arvell",
        text: "Snug, so it passes your knuckle with a little push and doesn’t turn on its own. If it’s off, we’ll resize it free within 60 days of delivery.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: ["Ten to fourteen days after a ring is delivered", "Has agreed to get WhatsApp messages or texts from you"],
    },
    welcome:
      "Hi! Your Oval Solitaire in US 6.5 arrived on November 20. How does it fit, and did she love it? A line on the fit would help the next person sizing a ring for a surprise.",
    starters: ["It fits well", "Share with a friend", "Size feels off"],
    proactive: [
      {
        when: "They tap It fits well",
        says: "Wonderful! Give it stars and a line, and I’ll add the size and the fit from your order, for the next person choosing a size.",
      },
      {
        when: "They tap Share with a friend",
        says: "Here’s a link to the ring’s page to send. If they’re planning a surprise, our ring sizer comes free by mail.",
      },
      {
        when: "They tap Size feels off",
        says: "Thanks for telling us first. Does it only turn, or could it slide off over the knuckle? And does it turn indoors too? Fingers shrink in the cold.",
      },
      {
        when: "The ring feels tight",
        says: "We can make it larger, free within 60 days of delivery. Fingers swell in the heat and after exercise, so try it at midday, indoors, before you decide.",
      },
    ],
    goal: "Rings that fit, and reviews that tell the next buyer how each size wears.",
    handoff:
      "Resizing and faults go to the warranty and returns specialist, with the order and the fit chat. Questions on care go to the care coach. Reviews go to your reviews app, tagged with the size and fit.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your store, for delivery dates and the size of each ring",
      "Your reviews app, where each review posts with its tags",
    ],
    data: [
      "Delivery dates, and the size of each ring ordered",
      "The sizing chat on the product page, where the buyer had one",
      "Your resizing terms, and the fixes your jewelers offer",
      "Your review tags: the size, the fit and whether it was a gift",
    ],
    controls: [
      "How many days after delivery it checks in, and at what time",
      "Which fixes it offers for a ring that turns, slips off or pinches",
      "Whether it asks for a photo of the ring on the hand",
      "Points for a review, if you run rewards: the same for any review",
    ],
  },
  related: ["jewelry-ring-and-bracelet-sizing", "beauty-photo-reviews-and-referrals", "apparel-size-exchange"],
  faq: [
    {
      q: "When does the check-in go out?",
      a: "Ten to fourteen days after a ring is delivered, at a time you choose, and only to buyers who agreed to WhatsApp messages or texts from you. One reply stops them.",
    },
    {
      q: "Does it ask only buyers who are happy?",
      a: "No. It asks every buyer, whatever they say. When the fit is off, it helps first, then asks, and a low rating posts like any other. Holding back the reviews of unhappy customers is what the FTC calls review gating, and its guide for marketers says it may be unfair or deceptive.",
    },
    {
      q: "What does it do when the size is off?",
      a: "It asks whether the ring only turns or could slide off, and whether it does the same indoors, as fingers shrink in the cold. Then it offers your fixes, such as sizing beads or resizing, within your terms, and passes the job to your jewelers.",
    },
    {
      q: "Where do the reviews go?",
      a: "To your reviews app, on the ring’s product page, tagged with the size, the fit and whether it was a gift. The buyer sees the review before it posts, and can change it.",
    },
    {
      q: "Can it give points for a review?",
      a: "If you run rewards. Every review earns the same points, whatever it says, as the FTC’s rule on consumer reviews asks, and the posted review says it earned them.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store, your messages and your reviews app, writes the fit questions and fixes with you, tests the journey, then turns it on for a share of your buyers first. Your part is about 30 minutes a week.",
    },
  ],
};
