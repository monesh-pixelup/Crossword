import type { JourneyPage } from "../../lib/types";

/**
 * Beauty MOFU-09, a makeup artist brought into the chat (the board's "Human Beauty Specialist Router",
 * AGENT-ESCALATE-01): at 7:40 PM on a Thursday, a cycling coach in Denver’s Westwood opens Melloa’s Cloud Tint and
 * can't choose between Shade 1 and 2. They ask the chat which suits fair skin that goes red on rides. Its first answer
 * compares the two; asked whether 2 will look orange on them, it says it can't tell from here and offers one of
 * Melloa's makeup artists, with everything covered passed on. They choose the chat: Crossword writes a note for the
 * artists (their skin, the two shades, the worry) and asks if they'd add anything, and they add that pale shades look
 * grey over their red cheeks. The chat connects them, Ines joins with the note in front of her, asks nothing again and
 * names Shade 2, with its add-to-bag button under her message. They add it, and she closes the chat, handing it back
 * to the AI. Every brand, product and person is made up.
 *
 * Kept from the board: its triggers (still unsure after two answers, or a tap on the artist chip), the three ways to a
 * person (the chat now, a text or an email), the note Crossword writes before the hand-off with its "anything to add?"
 * question, the person answering with the note in front of them, the add to bag kept one tap away in the thread, and
 * the chat going back to the AI once the shade is settled. Changed: the board names a real brand's phone number and
 * email; the demo names neither. The person joins as Storybook's Help Desk shows it: the strip while it connects,
 * their face and name in the chat's head, their signed messages, and the strip again as they hand back to the AI. The
 * two shades' difference is read from their swatches: the same hue, with Shade 2 deeper and more golden (b* 23.8
 * against 14.9). Mine alone: the shopper, their question, the artist and her words.
 */
export const beautyTalkToAnArtist: JourneyPage = {
  slug: "beauty-talk-to-an-artist",
  seo: {
    title: "Hand a shade question to a makeup artist in the chat",
    description:
      "When a shopper is still unsure after two answers, Crossword offers one of your makeup artists, writes them a note with everything covered so far, and hands over the chat. The artist answers without asking again.",
  },
  h1: "Bring in a makeup artist when the chat can’t settle a shade",
  answer:
    "When a shopper is still unsure after two answers, or asks for a person, Crossword offers one of your makeup artists: in the chat now, by text or by email. Before it hands over, it writes a note with the shopper’s skin, the shades they looked at and what worries them, and asks if they’d add anything. The artist joins the same chat with the note in front of them, and the add-to-bag button stays one tap away.",
  moment: {
    trigger:
      "At 7:40 PM on a Thursday, a cycling coach in Denver’s Westwood asks Melloa’s chat whether Cloud Tint in Shade 1 or 2 suits fair skin that goes red on rides.",
    state: "Still unsure after two answers, and wants a person’s eye before spending $34.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "melloa-cloud-tint-1",
    sizes: {
      label: "Shade",
      options: ["1", "2", "3", "4", "5", "6"],
      swatches: { "1": "#f3d7c0", "2": "#e9bf9b", "3": "#dda77e", "4": "#c98a5a", "5": "#a8693c", "6": "#6e3b22" },
      guide: "Find your shade",
    },
    badges: ["Best seller", "Vegan"],
    inline: { title: "" },
    // One of Melloa's makeup artists, who joins the chat at step 4. Her face is a photo of a made-up person (`face`
    // draws it if the photo goes), and her top is Melloa's red.
    person: {
      name: "Ines Ruiz",
      role: "Makeup artist",
      face: { skin: "#c68b63", hair: "#2e1c14", top: "#b84d43" },
      connecting: "Connecting you to a makeup artist",
      replies: "Usually replies in minutes",
    },
    starters: ["Chat with a makeup artist", "Find my shade", "Will it cover redness?"],
    context: "Cloud Tint · Shade 1",
    placeholder: "Ask about your shade",
    note: "Free shipping over $40, in 2 to 4 business days",
    // The hero's loop: with the note for the artists in the chat, the shopper's line, the chat connecting and Ines
    // joining, then her answer.
    loop: { steps: [4, 5], pace: 1 },
    // The still frame: Ines's answer in the chat, signed, with the add-to-bag button under it.
    poster: 5,
    steps: [
      {
        caption:
          "At 7:40 PM on a Thursday, a cycling coach in Denver’s Westwood opens Melloa’s Cloud Tint, with Shade 1 picked. Their cheeks go red on rides, and they can’t choose between Shade 1 and 2.",
        page: { size: "1", items: 0 },
        time: "7:40 PM",
        hold: 2600,
      },
      {
        caption:
          "They tap the chat button and ask which suits fair skin that goes red. The chat compares the two: Shade 1 is the fairest, but pale enough that some red shows through, and Shade 2 is a step deeper and more golden, so it evens out more red.",
        tap: "launcher",
        shopper: "I’m fair, and my cheeks go red on rides. Shade 1 or 2?",
        agent:
          "Both suit fair skin. **Shade 1** is our fairest, but it’s pale enough that some red can show through. **Shade 2** is a step deeper and more golden, so it evens out more red.",
        card: {
          type: "compare",
          products: ["melloa-cloud-tint-1", "melloa-cloud-tint-2"],
          rows: [
            { label: "Depth", values: ["Our fairest", "One step deeper"] },
            { label: "Color", values: ["Pale peach", "More golden"] },
            { label: "Over red", values: ["Some shows through", "Evens out more"] },
          ],
        },
        chips: ["Will 2 look orange on me?", "How sheer is it?", "Chat with a makeup artist"],
        // The card fills the window, so the rating buttons would push the answer's first line under the head.
        rating: false,
        page: { panel: "open" },
        time: "7:41 PM",
      },
      {
        caption:
          "They tap Will 2 look orange on me? The chat says it can look a touch warm for a minute on very fair skin, that it can’t tell from here, and offers one of Melloa’s makeup artists, with everything said so far passed on.",
        tap: "Will 2 look orange on me?",
        agent:
          "On very fair skin it can look a touch warm for a minute, then settle as it blends. Whether it will on you is hard to tell from here. Want one of our makeup artists to take a look? I’ll pass on everything we’ve covered, so you won’t repeat yourself.",
        chips: ["Chat with an artist now", "Text an artist", "Email my notes"],
        match: "Chat with an artist now",
        time: "7:42 PM",
      },
      {
        caption:
          "They tap Chat with an artist now. Crossword writes a note for Melloa’s artists, with their skin, the two shades and the worry, and asks if they’d add anything, such as the shade they wear in other brands.",
        tap: "Chat with an artist now",
        agent: "Here’s the note I’ll send. Anything to add first? The shade you wear in other brands helps most.",
        card: {
          type: "handoff",
          title: "For Melloa’s makeup artists",
          rows: [
            ["Skin", "Fair, cheeks go red on rides"],
            ["Looking at", "Cloud Tint, Shades 1 and 2"],
            ["Worried about", "Red showing through 1, or 2 looking orange"],
          ],
          line: "Goes with your chat, so no one asks twice.",
        },
        chips: ["Send it as it is"],
      },
      {
        caption:
          "They write that they’re the lightest shade in most brands, but pale shades look grey over their red cheeks. The chat connects them, and Ines, one of Melloa’s makeup artists, joins. The chat’s head shows her face and name.",
        shopper: "I’m the lightest shade in most brands, but pale ones look grey over my red cheeks.",
        person: "joins",
        time: "7:43 PM",
        hold: 2200,
      },
      {
        caption:
          "Ines has read the note, so she asks nothing again. She says to go with Shade 2: pale shades turn grey over red, and 2’s warmth evens it out. Under her message, Crossword keeps the add-to-bag button ready.",
        person: "says",
        agent:
          "Hi, I’m Ines, one of Melloa’s makeup artists. I’ve read your notes, so no need to repeat anything. Go with **Shade 2**. Pale shades turn grey over red, as you’ve seen, and 2’s warmth is what evens it out. It’s sheer, so it won’t look orange once it’s blended.",
        chips: ["Add Shade 2 · $34"],
        match: "Add Shade 2 · $34",
        time: "7:44 PM",
      },
      {
        caption:
          "They tap Add Shade 2 · $34. Shade 2 goes in the bag, and the page behind the chat switches to it. Ines says a wrong shade swaps free within 30 days and closes the chat. It goes back to the AI, and its head shows Melloa again.",
        tap: "Add Shade 2 · $34",
        person: "leaves",
        agent:
          "It’s in your bag. If it’s not right on your skin, swap it free within 30 days, even opened. I’m closing this chat now, and Melloa’s assistant is here for anything else.",
        page: { product: "melloa-cloud-tint-2", size: "2", items: 1 },
        time: "7:45 PM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "A person’s eye on a close call, in the chat they’re already in.",
      "No repeating themselves: the artist starts from the note.",
      "The shade the artist names, one tap from the bag.",
    ],
    brand: [
      "Your artists spend their time on the close calls, not on questions the chat can answer.",
      "Every hand-off arrives with the shopper’s skin, the shades they looked at and what worries them.",
      "A sale the shopper might have put off until they could ask someone.",
    ],
  },
  steps: [
    {
      title: "It sees the shopper is stuck",
      body: "After two answers without a decision, or when the shopper asks for a person, Crossword offers one of your makeup artists: in the chat now, by text, or by email.",
    },
    {
      title: "It writes the note",
      body: "The shopper’s skin, the shades they looked at and what worries them, from the chat and the page. Then it asks if they’d add anything, such as the shade they wear in other brands.",
    },
    {
      title: "It hands over the chat",
      body: "The artist joins the same chat with the note and the whole chat in front of them. The shopper sees their name and face, and doesn’t repeat a thing.",
    },
    {
      title: "It keeps the bag one tap away",
      body: "Once the artist names a shade, its add-to-bag button stays under their message. When the artist closes the chat, it goes back to the AI, which takes the bag to checkout.",
    },
  ],
  agents: {
    cluster: "consult",
    specialist: "Specialist router",
    role: "Sees when a shopper needs a person, writes the note for your team, and hands the chat to one of your makeup artists.",
    partners: [
      {
        name: "Shade specialist",
        role: "Answers the shade questions first, and passes on every shade it compared.",
      },
      {
        name: "Cart value concierge",
        role: "Takes the chat back once the artist closes it, says how far the bag is from free shipping, and takes it to payment.",
      },
    ],
  },
  voices: {
    ask: "Can a real person check this for me?",
    replies: [
      {
        brand: "melloa",
        text: "Yes. One of our makeup artists can join this chat now. I’ll pass on your skin and the shades we compared, so they won’t ask again.",
      },
      {
        brand: "doseline",
        text: "Yes. One of our skincare advisors can join this chat. I’ll pass on your skin type and the actives you use, so they won’t ask again.",
      },
      {
        brand: "swayloom",
        text: "Yes. One of our stylists can join this chat. I’ll pass on your hair type and the brushes you looked at, so they won’t ask again.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your product pages and the chat, on desktop and phone",
      when: ["Still unsure after two answers", "Asks for a person, or to send a photo", "Taps Chat with a makeup artist"],
    },
    welcome: "Want one of our makeup artists to check your shade before you order? I’ll pass on everything we’ve covered, so you won’t repeat yourself.",
    starters: ["Chat with a makeup artist", "Text a makeup artist", "Email my notes to an artist"],
    proactive: [
      {
        when: "The shopper is still unsure after two answers",
        says: "Want one of our makeup artists to take a look? I’ll pass on everything we’ve covered, so you won’t repeat yourself.",
      },
      {
        when: "Before the chat goes to an artist",
        says: "Here’s the note I’ll send. Anything to add first? The shade you wear in other brands helps most.",
      },
      {
        when: "Outside the artists’ hours, 9 AM to 9 PM",
        says: "Our makeup artists are back at 9 AM. Want one to text you then, or email your notes now? Either way, they’ll have everything we’ve covered.",
      },
    ],
    goal: "The artist answers from the note without asking again, and the shopper buys the shade they name.",
    handoff:
      "Crossword hands the chat to one of your makeup artists in your help desk, with the note and the whole chat. When the artist closes it, the chat goes back to the AI, and the cart value concierge takes the bag to payment.",
    platforms: ["Your product pages", "The chat on your product pages", "Your help desk, for your makeup artists", "Texts and email, when the shopper prefers them"],
    data: [
      "Your makeup artists’ hours, and who is free now",
      "What the shopper said and looked at on this visit",
      "Your shades, each with its depth and undertone",
    ],
    controls: [
      "When it offers a person: after how many answers, or only when asked",
      "Which ways to reach a person it offers, and when",
      "What goes in the note",
      "Your artists’ hours, and what it says outside them",
    ],
  },
  related: ["beauty-shade-and-undertone-match", "beauty-find-my-match-quiz", "beauty-sold-out-shade"],
  faq: [
    {
      q: "When does it offer a person?",
      a: "After two answers without a decision, whenever the shopper asks for one, or when they tap Chat with a makeup artist. You choose the number of answers, or offer a person only when asked.",
    },
    {
      q: "What does the artist see?",
      a: "The note Crossword wrote, with the shopper’s skin, the shades they looked at, what worries them and anything they added, and the whole chat under it, in your help desk.",
    },
    {
      q: "What if no artist is free?",
      a: "Outside your artists’ hours, or when they’re all busy, Crossword offers a text once one is free, or an email with the note. It says when they’re likely to reply.",
    },
    {
      q: "What happens when the artist is done?",
      a: "They close the chat, and it goes back to the AI with everything said. If the artist named a shade, its add-to-bag button stays under their message.",
    },
    {
      q: "Can the shopper send a photo?",
      a: "Yes. An artist can ask for one taken in daylight, and it stays in the chat with the note.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your help desk, sets your artists’ hours and the note with you, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
