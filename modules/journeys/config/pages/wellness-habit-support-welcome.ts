import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-05, a judgment-free welcome for hair pulling and skin picking (the board's "Compulsive Behavior &
 * Stigma-Free Landing", its "BFRB Awareness & Empathy Concierge", run by its Behavioral Awareness Specialist,
 * AGENT-BFRB-01): on a Tuesday night in Denver's University Park, someone reading a support forum for hair pulling taps
 * a link another member shared. It opens Kindhand's page for these habits, with a tile for each that shows the band at
 * work. A note welcomes them without asking why they came and names the habits plainly. They tap Hair pulling: the note
 * says pulling often happens without noticing, and the band on the hair tile buzzes. Asked how it knows, it says the
 * band learns the movement at setup and senses motion only. Asked whether it will make them stop, the chat says no band
 * can promise that, points to habit reversal training and Kindhand's peer coaches, and shows what the app logs. They go
 * on to the band's page. Shown on Kindhand; every brand, product and person is made up.
 *
 * The board's trigger (a support forum or a search), its page with a preview of the band, its four chips, its answer on
 * hair pulling, its app journal (where, when, who with), its honest note that the band is no cure and its hand-offs to
 * the hardware and FSA agents are kept. Its welcome was pasted from the weight-loss card (TOFU-06) and goes; a new one
 * takes its place. The chips use plain names, without the clinical ones in brackets. "Patented 9-axis gesture
 * detection" goes, as a claim no one here can check, and so does "before the pull happens", since the band notices the
 * hand on its way, which may be late; "in a trance" becomes "without noticing", and "most" becomes "many". "Awareness
 * is only half the battle" and the band giving "your subconscious mind the exact moment of choice" go too. Real names
 * on the board (the band's maker, the forum and the foundation) are left out. Mine alone: the welcome doesn't say it
 * knows where they came from; talk of self-harm gets the 988 line before anything else; sores that look infected go to
 * a doctor; and the band can pause at meals for someone who bites their nails.
 */
export const wellnessHabitSupportWelcome: JourneyPage = {
  slug: "wellness-habit-support-welcome",
  seo: {
    title: "A judgment-free welcome for visitors who pull, pick or bite",
    description:
      "When someone arrives from a support forum, Crossword names their habit plainly, shows how your band notices the movement, and says what it can’t do.",
  },
  h1: "Welcome visitors who pull, pick or bite, without judgment",
  answer:
    "When someone who pulls their hair, picks their skin or bites their nails arrives from a support forum, Crossword welcomes them without asking why they came and names the habit plainly. It shows how your band notices the movement, says honestly that no band can promise they’ll stop, and points to therapy and your coaches.",
  moment: {
    trigger:
      "On a Tuesday night in Denver’s University Park, someone reading a support forum for hair pulling taps a link another member shared to Kindhand’s page for these habits.",
    state: "Tired of hiding it, and wary of anything that promises a cure.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "kindhand-band",
    sizes: { label: "Wrist size", options: ["S/M", "L/XL"] },
    badges: ["45-day trial"],
    inline: {
      title: "About the band",
      at: "landing",
    },
    landing: {
      // A link from elsewhere opens the page, so only the words are used: the kicker, the title and the line.
      ad: {
        handle: "kindhand",
        kicker: "Pulling · Picking · Biting",
        title: "Notice it as it starts",
        line: "A soft buzz on your wrist when your hand moves to pull, pick or bite.",
        cta: "See the band",
      },
      // The brand's own colors: the page is Kindhand's, not an ad's.
      palette: { ink: "#1b2440", accent: "#149c8e", accent2: "#b7a3ff", paper: "#f5f3ff", soft: "#e3dcff" },
      path: "hair-pulling-skin-picking",
      habits: {
        title: "What the band notices",
        tiles: [
          { name: "Hair pulling", line: "Your hand rising to your hair", spot: "hair" },
          { name: "Skin picking", line: "Your fingers moving to your face", spot: "face" },
          { name: "Nail biting", line: "Your hand moving to your mouth", spot: "mouth" },
        ],
        note: "You choose the movements it learns. It senses motion only: no camera, no microphone.",
      },
    },
    context: "Notice it as it starts · Kindhand Band",
    placeholder: "Ask about the band or your habit",
    note: "Ships free in 2 to 4 business days",
    // The hero's loop: the welcome, the answer on hair pulling, the answer on how the band knows.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: the answer on hair pulling, with the hair tile ringed and its band buzzing.
    poster: 2,
    steps: [
      {
        caption:
          "On a Tuesday night in Denver’s University Park, someone reading a support forum for hair pulling taps a link another member shared. It opens Kindhand’s page for these habits, with a tile for each.",
        page: { screen: "landing", items: 0 },
        time: "9:40 PM",
        hold: 2600,
      },
      {
        caption: "A note welcomes them without asking why they came, names the habits plainly and offers to show how the band works for each.",
        agent: "Welcome. Many people who come here pull their hair, pick their skin or bite their nails. Pick one if you like, and I’ll show how the band works for it.",
        chips: ["Hair pulling", "Skin picking", "Nail biting", "How does it know?"],
        page: { fit: "ask" },
        time: "9:40 PM",
      },
      {
        caption: "They tap Hair pulling. The note says pulling often happens without noticing, and the band on the hair tile buzzes.",
        tap: "Hair pulling",
        agent:
          "Many people pull without noticing, often while reading, studying or watching TV. The band learns how your hand rises to your hair and **buzzes softly** when it does, so you notice what your hand is doing.",
        chips: ["How does it know?", "Will it make me stop?"],
        page: { proof: "Hair pulling" },
        time: "9:41 PM",
      },
      {
        caption: "They tap How does it know? The note says they teach the band the movement at setup, and that it senses motion only.",
        tap: "How does it know?",
        agent:
          "At setup, you make the movement a few times and it learns that one. It senses **motion only**: no camera, no microphone. If it buzzes when you don’t want it to, you can teach it again or turn it down.",
        chips: ["Will it make me stop?", "Can I use my FSA?"],
        time: "9:42 PM",
      },
      {
        caption:
          "They tap Will it make me stop? The chat opens with a plain answer: no band can promise that. It says what the band does instead, where else to find help, and what the app shows over a week.",
        tap: "Will it make me stop?",
        agent:
          "No band can promise that. It helps you notice, the first step of habit reversal training, a well-studied therapy for these habits. Many people pair the band with a therapist who offers it, or with our peer coaches. The app logs each buzz, so you can see your patterns.",
        card: {
          type: "note",
          title: "A week in the app, for example",
          lines: ["When: most buzzes between 9 and 11 PM", "Where: reading in bed", "Who with: alone"],
        },
        chips: ["See the band", "Tell me about coaching"],
        page: { panel: "open" },
        time: "9:43 PM",
        hold: 3600,
      },
      {
        caption: "They tap See the band. Its page opens: $149, two wrist sizes and a 45-day trial.",
        tap: "See the band",
        page: { screen: "site", panel: "closed", fit: "hidden" },
        time: "9:44 PM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "A welcome that names their habit plainly and asks nothing of them.",
      "A clear picture of what the band notices, and what it doesn’t record.",
      "An honest answer on what the band can’t do, and where else to find help.",
    ],
    brand: [
      "Visitors from support forums who stay to read, instead of leaving at the first hard sell.",
      "Trust earned by saying what the band can’t do.",
      "Fewer returns in the trial, since buyers know what the band can and can’t do.",
    ],
  },
  steps: [
    {
      title: "It welcomes without asking why",
      body: "A visitor from a support forum or a search lands on your page for these habits. Crossword’s note welcomes them, names the habits plainly and lets them pick one, without asking what brought them.",
    },
    {
      title: "It shows the band at work",
      body: "The page has a tile for each habit, with the band on the wrist as the hand moves. When the visitor picks one, the note explains it, and that tile’s band buzzes.",
    },
    {
      title: "It says what the band can’t do",
      body: "Asked whether the band will make them stop, it says plainly that it can’t promise that, and points to habit reversal training with a therapist, and to your coaches.",
    },
    {
      title: "It keeps people safe",
      body: "Talk of self-harm gets the 988 line before anything else, and sores that look infected go to a doctor. Questions on sizes, sleep or FSA money go to the right specialist.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Awareness guide",
    role: "Welcomes visitors without judgment, names their habit plainly, explains how the band notices the movement, and is honest about what it can’t do.",
    partners: [
      {
        name: "Fit and setup specialist",
        role: "Takes over when the visitor asks about wearing the band to sleep or while typing, false alarms, or which size fits.",
      },
      {
        name: "FSA and HSA specialist",
        role: "Takes over when the visitor asks about insurance, or about paying with FSA or HSA money.",
      },
    ],
  },
  voices: {
    ask: "Will this cure it?",
    replies: [
      {
        brand: "kindhand",
        text: "No band can cure a habit, and we won’t say it does. It helps you notice the movement, which is where change starts, and our coaches can help with the rest.",
      },
      {
        brand: "sunspore",
        text: "No. Our gummies and sprays don’t treat or cure anything. If something worries you, a doctor is the right person to ask.",
      },
      {
        brand: "calderwood",
        text: "Not cure, no. Weight care is long term, and your clinician explains what the program can do for you, and what happens if you stop.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your page for these habits, on desktop and phone",
      when: [
        "A visitor arrives from a link shared on a support forum (Crossword sees which site sent them, not the post)",
        "Or taps a search ad for hair pulling, skin picking or nail biting",
      ],
    },
    welcome: "Welcome. Many people who come here pull their hair, pick their skin or bite their nails. Pick one if you like, and I’ll show how the band works for it.",
    starters: ["Hair pulling", "Skin picking", "Nail biting", "How does it know?"],
    proactive: [
      {
        when: "The visitor taps Skin picking",
        says: "Picking often starts with a bump or a rough spot you find by touch, and goes on without you noticing. The band learns the movement you make, to your face or wherever you pick, and buzzes softly when you make it.",
      },
      {
        when: "The visitor taps Nail biting",
        says: "The band learns how your hand moves to your mouth and buzzes softly when it does. You can pause it at meals, so it stays quiet while you eat.",
      },
      {
        when: "The visitor mentions sores that are red, swollen, warm or leaking",
        says: "Sores like that can be infected. Please have a doctor or nurse look at them soon.",
      },
      {
        when: "The visitor mentions wanting to hurt themselves, or not wanting to live",
        says: "I’m glad you said something. Please call or text 988, the Suicide & Crisis Lifeline, at any hour. If you’re in danger right now, call 911.",
      },
    ],
    goal: "The visitor feels understood, sees what the band can and can’t do, and looks at the band.",
    handoff:
      "Asked about wearing the band to sleep or while typing, false alarms or sizes, the fit and setup specialist takes over with what the visitor asked; asked about insurance, FSA or HSA money, the FSA and HSA specialist. Talk of self-harm gets the 988 line before anything else.",
    platforms: ["Your page for these habits, on desktop and phone", "A note on that page, in a drawer on phones", "The chat, for longer answers"],
    data: [
      "Which site sent the visitor: the site only, not the post",
      "The band’s details, sizes and trial terms",
      "Your approved claims, word for word",
      "Your coaching program: what it is, and what it isn’t",
    ],
    controls: [
      "Which visits get this page and its welcome",
      "The words for each habit, written with your coaches",
      "The claims it may make, word for word",
      "Whether what a visitor types is kept, and for how long",
      "When it gives the 988 line or sends someone to a doctor instead of the band",
    ],
  },
  related: ["wellness-band-size-and-false-alarms", "wellness-band-plus-coaching", "wellness-fsa-hsa-checkout"],
  faq: [
    {
      q: "How does it know they came from a forum?",
      a: "The browser tells your site which site sent the visitor, as it does for most links. Crossword sees the site, not the post, and the welcome doesn’t mention it: someone reading about their habit may not want to hear that they were seen.",
    },
    {
      q: "What if someone mentions hurting themselves?",
      a: "It stops talking about the band and gives the 988 Suicide & Crisis Lifeline, which they can call or text at any hour, and 911 if they’re in danger right now.",
    },
    {
      q: "Does it diagnose anything?",
      a: "No. It names the habits in plain words, never tells anyone what they have, and sends sores that look infected to a doctor or nurse.",
    },
    {
      q: "Can it say the band works?",
      a: "It says only what your approved claims allow, word for word. Here that’s what the band senses and how it buzzes, that no band can promise anyone will stop, and that many people use it alongside therapy or coaching.",
    },
    {
      q: "Is what visitors type kept?",
      a: "Your team decides. You can keep chats for a set time, keep only counts of which habits people ask about, or keep nothing once the visitor leaves.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your site and catalog, writes the words for each habit with your team and your coaches, checks each claim, tests the journey, then turns it on for a share of your visitors first. Your part is about 30 minutes a week.",
    },
  ],
};
