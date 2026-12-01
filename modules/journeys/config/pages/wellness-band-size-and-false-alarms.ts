import type { JourneyPage } from "../../lib/types";

/**
 * Wellness MOFU-06, the band's size and false alarms (the board's "Hardware Sizing, Calibration & False-Positive
 * Prevention", its "Hardware Fit, Calibration & False-Positive Specialist", AGENT-HARDWARE-01): on a Wednesday evening,
 * a bookkeeper in Denver's Speer who picks at their skin while they work reads the Kindhand Band's page, switching
 * between its two wrist sizes. After 25 seconds on them, a note above the sizes offers to help with the size and to say
 * when the band buzzes. In the chat, they measure their wrist with a strip of paper: 6.5 inches, which is S/M. Asked
 * whether it will buzz while they type, it says the band buzzes for the movement they teach it at setup, shows the buzz
 * in a short video, and says what to do if it buzzes when it shouldn't. Asked whether they need one band or two, it
 * suggests one, on the hand they pick with. They add one band in S/M: $149, which ships free. Shown on Kindhand; every
 * brand, product and person is made up.
 *
 * Kept from the board: the trigger (25 seconds on the strap sizes), its three questions, measuring with a strip of
 * paper, the video of the buzz, and the hand-offs to coaching and to FSA and HSA money. The "Interactive Wrist Sizing
 * Tool" becomes a note above the sizes, with the sizing in the chat, where the video plays too. The board's sizes are
 * another maker's ("Small fits wrists 5.5 to 6.7 inches"), so Kindhand has its own: S/M fits 5.5 to 6.9 inches, L/XL
 * 6.9 to 8.5; "ideal for children, teens" goes. "That is the #1 question our community asks!" and "not a basic
 * pedometer" go, and so does the claim that the band filters out "typing, eating, or drinking": it buzzes for the
 * movement it learns, and a move close to that one can set it off, which the chat says, with what to do then. The
 * "customized 3D spatial danger zone" becomes the movement you teach it. The "clinical behavioral advice" and the
 * "2-bracelet bundle" that "ensures you never miss a subconscious movement" go: Kindhand has no bundle, so a second
 * band is another $149, and no band notices every movement. The board's welcome ("Sizing and accuracy are everything")
 * gives way to a shorter one. Mine alone: how to wear the band (a finger's width above the wrist bone, snug).
 */
export const wellnessBandSizeAndFalseAlarms: JourneyPage = {
  slug: "wellness-band-size-and-false-alarms",
  seo: {
    title: "Help shoppers size a habit band and know when it buzzes",
    description:
      "When a shopper lingers on a band’s wrist sizes, Crossword helps them measure, says when the band buzzes and what to do if it buzzes by mistake, and shows it in a short video.",
  },
  h1: "Size the band to the wrist, and say honestly when it buzzes",
  answer:
    "When a shopper lingers on the band’s wrist sizes, Crossword helps them measure with a strip of paper and gives their size. Asked if it will buzz while they type, it says the band buzzes for the movement they teach it, that a similar move can set it off, and what to do then, and shows the buzz in a short video.",
  moment: {
    trigger: "On a Wednesday evening, a bookkeeper in Denver’s Speer switches between the Kindhand Band’s two wrist sizes for 25 seconds.",
    state: "Picks at their skin while they work, and types all day. Worried about the wrong size, and about a band that buzzes at every keystroke.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "kindhand-band",
    sizes: { label: "Wrist size", options: ["S/M", "L/XL"] },
    badges: ["45-day trial"],
    inline: {
      title: "Size and setup",
      done: "**S/M** for your 6.5-inch wrist.",
    },
    context: "Size and setup · Kindhand Band",
    placeholder: "Ask about size or setup",
    note: "Ships free in 2 to 4 business days",
    // The hero's loop: from the note above the sizes, how to measure, the size, then the answer on typing with its video.
    loop: { steps: [2, 3, 4], pace: 0.8 },
    // The still frame: the answer on typing, with the band buzzing in the video.
    poster: 4,
    steps: [
      {
        caption: "On a Wednesday evening, a bookkeeper in Denver’s Speer reads the Kindhand Band’s page, switching between its two wrist sizes.",
        page: { hover: "L/XL", items: 0 },
        time: "7:20 PM",
        hold: 2200,
      },
      {
        caption: "After 25 seconds on the sizes, Crossword shows a note above them, offering to help with the size and to say when the band buzzes.",
        agent: "Not sure of your size, or when the band buzzes? I can help with both.",
        chips: ["How do I measure my wrist?", "Will it buzz when I type?", "One band or two?"],
        page: { fit: "ask", hover: "" },
        hold: 3000,
      },
      {
        caption: "They tap How do I measure my wrist? The chat opens with how to measure, and the two sizes.",
        tap: "How do I measure my wrist?",
        agent: "Wrap a strip of paper around your wrist, a finger’s width above the bone. Mark where it meets, lay it flat and measure it. What do you get?",
        card: {
          type: "note",
          title: "Wrist sizes",
          lines: ["S/M: 5.5 to 6.9 inches (14 to 17.5 cm)", "L/XL: 6.9 to 8.5 inches (17.5 to 21.5 cm)"],
        },
        page: { panel: "open" },
        time: "7:21 PM",
        hold: 4000,
      },
      {
        caption: "They measure and type it in: 6.5 inches. The chat gives their size, and how to wear the band so it stays put.",
        shopper: "About 6.5 inches",
        agent: "That’s **S/M**. Wear it snug, so it stays put when your hand moves, with room for a finger under it.",
        card: {
          type: "fit",
          title: "Your size",
          rows: [
            ["Your wrist", "6.5 inches"],
            ["S/M fits", "5.5 to 6.9 inches"],
          ],
          verdict: "Take S/M",
        },
        chips: ["Will it buzz when I type?", "One band or two?"],
        time: "7:24 PM",
        hold: 3800,
      },
      {
        caption:
          "They ask whether it will buzz while they type. The chat says it buzzes for the movement they teach it, what to do if it buzzes when it shouldn’t, and shows the buzz in a short video.",
        tap: "Will it buzz when I type?",
        agent:
          "It buzzes for the movement you teach it at setup, like your hand moving to your face. Typing moves your wrist another way, so it shouldn’t set it off. A similar move might, like resting your chin on your hand. Then teach it again, or make it less sensitive in the app.",
        card: {
          type: "clip",
          title: "The band at work",
          line: "It buzzes softly as the hand nears the face.",
          spot: "face",
          at: "0:07",
          length: "0:12",
        },
        chips: ["One band or two?", "Add S/M to my bag"],
        hold: 5000,
      },
      {
        caption: "They ask whether they need one band or two. The chat suggests one, on the hand they pick with, and a second only if they use both.",
        tap: "One band or two?",
        agent:
          "Start with one, on the hand you pick with most. If you pick with both, a second band on the other wrist notices that hand too. It’s another $149, with the same 45-day trial.",
        chips: ["Add S/M to my bag", "Tell me about coaching"],
        time: "7:25 PM",
        hold: 4000,
      },
      {
        caption: "They add one band in S/M. The size is set on the page, and the bag opens: $149, which ships free.",
        tap: "Add S/M to my bag",
        page: { size: "S/M", cart: "open", panel: "closed", items: 1, fit: "done" },
        hold: 2800,
      },
    ],
  },
  value: {
    shopper: [
      "Their size, from a strip of paper and a minute.",
      "A straight answer on when the band buzzes, and what to do if it buzzes when it shouldn’t.",
      "A clear idea of whether they need one band or two.",
    ],
    brand: [
      "Fewer bands sent back in the trial for the wrong size.",
      "Fewer sent back over false alarms, from buyers who know how setup works.",
      "No promise that the band ignores everything but the habit.",
    ],
  },
  steps: [
    {
      title: "It notices the doubt",
      body: "When a shopper switches between the band’s sizes, or stays on them for 25 seconds, Crossword offers help in a note above the sizes.",
    },
    {
      title: "It sizes the wrist",
      body: "The chat shows how to measure with a strip of paper, and gives the size for the shopper’s wrist from your size chart, with how to wear it.",
    },
    {
      title: "It says when the band buzzes",
      body: "Asked about typing, it says the band buzzes for the movement the shopper teaches it, that a similar move can set it off, and what to do then. A short video shows the buzz.",
    },
    {
      title: "It sets the size",
      body: "Crossword selects the size and adds the band to the bag. A question about coaching goes to the coaching specialist, and one about FSA or HSA money to the FSA and HSA specialist.",
    },
  ],
  agents: {
    cluster: "proof",
    specialist: "Fit and setup specialist",
    role: "Sizes the band from the shopper’s wrist, explains how setup teaches it a movement, and says honestly when it can buzz by mistake.",
    partners: [
      {
        name: "Coaching specialist",
        role: "Takes over when the shopper asks about the coaching course or calls.",
      },
      {
        name: "FSA and HSA specialist",
        role: "Takes over when the shopper asks about paying with FSA or HSA money.",
      },
    ],
  },
  voices: {
    ask: "What if it doesn’t suit me?",
    replies: [
      {
        brand: "kindhand",
        text: "You have 45 days with the band. If it doesn’t suit you, send it back. And if it buzzes when you don’t want it to, we can help you teach it again first.",
      },
      {
        brand: "sunspore",
        text: "No problem! You can skip or cancel your subscription any time, in chat, by text or on WhatsApp.",
      },
      {
        brand: "calderwood",
        text: "Tell your doctor at your next visit. They can change your plan, or stop it with you.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The band’s product page, on desktop and phone",
      when: ["25 seconds on the wrist sizes", "A question about size, typing or false alarms"],
    },
    welcome: "Not sure of your size, or when the band buzzes? I can help with both.",
    starters: ["How do I measure my wrist?", "Will it buzz when I type?", "One band or two?"],
    proactive: [
      {
        when: "The shopper asks how to measure",
        says: "Wrap a strip of paper around your wrist, a finger’s width above the bone. Mark where it meets, lay it flat and measure it. S/M fits 5.5 to 6.9 inches, and L/XL 6.9 to 8.5.",
      },
      {
        when: "The shopper asks if it will buzz while they type",
        says: "It buzzes for the movement you teach it at setup, like your hand moving to your face. Typing moves your wrist another way, so it shouldn’t set it off. A similar move might, like resting your chin on your hand. Then teach it again, or make it less sensitive in the app.",
      },
      {
        when: "The shopper asks if they need one band or two",
        says: "Start with one, on the hand you pick with most. If you pick with both, a second band on the other wrist notices that hand too. It’s another $149, with the same 45-day trial.",
      },
    ],
    goal: "The shopper picks the right size, and knows when the band buzzes.",
    handoff:
      "Once the size is set, Crossword adds the band to the bag. A question about coaching goes to the coaching specialist, and one about paying with FSA or HSA money to the FSA and HSA specialist.",
    platforms: ["A note above the sizes on the band’s page", "Crossword’s chat on your site, with the sizes and a short video"],
    data: [
      "Your size chart, and how to measure",
      "How the band learns a movement, and what to do when it buzzes by mistake",
      "Your short videos of the band at work",
    ],
    controls: ["When the note appears, and on which pages", "The size chart it gives", "Which videos it shows", "Its tone, and the words it uses and avoids"],
  },
  related: ["wellness-habit-support-welcome", "wellness-spray-or-gummies", "wellness-safety-questions"],
  faq: [
    {
      q: "How does it know the shopper’s size?",
      a: "From your size chart. The shopper measures their wrist with a strip of paper, and it gives the size that fits, with how to wear it. Right on the line between two sizes, it says which one sits snugger.",
    },
    {
      q: "Will it promise the band never buzzes by mistake?",
      a: "No. It says the band buzzes for the movement the shopper teaches it, that a similar move can set it off, and how to teach it again or make it less sensitive.",
    },
    {
      q: "Can it show our videos?",
      a: "Yes. Give it short videos of the band at work, and it shows the one that answers the question, such as the buzz as a hand nears the face.",
    },
    {
      q: "Will it push a second band?",
      a: "No. It suggests one, on the hand the shopper uses most, and a second only if they use both hands.",
    },
    {
      q: "What about FSA and HSA money?",
      a: "It says the band is FSA and HSA eligible, and hands any question on paying that way to the FSA and HSA specialist.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team loads your size chart, your setup steps and your videos, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
