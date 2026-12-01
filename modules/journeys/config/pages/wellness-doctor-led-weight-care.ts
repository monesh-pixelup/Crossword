import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-06, doctor-led weight care, explained (the board's "Medical Weight Loss & Metabolic Plateau", its
 * "Clinical Metabolic Intake & GLP-1 Discovery", run by its Clinical Triage Specialist, AGENT-CLINICAL-01): on a Sunday
 * evening in Denver's Harvey Park, someone who has tried diet after diet searches for doctor-led weight loss and taps
 * Calderwood Health's search ad. The page it opens shows the doctors, what the program includes and the prices. A note
 * picks up the search. Asked who the doctors are, it rings them: board-certified in obesity medicine and licensed in
 * Colorado. Asked how GLP-1 medicines work, it explains in the label's terms and rings the row that says the medicine
 * is FDA-approved, from a licensed pharmacy, and only if a doctor prescribes it. Asked whether they're eligible, the
 * chat says a doctor decides, then asks about the conditions the label warns of. They tick none, and it lays out the
 * next steps, starting with a two-minute assessment. Shown on Calderwood Health; every brand, product and person is
 * made up.
 *
 * The board's trigger (a search for doctor-led GLP-1 weight loss), its page with the doctors' credentials, the lab
 * tests and the prices, its chips on eligibility, how the medicines work and the doctors, its list of what's included,
 * its invitation to a short assessment and its hand-offs to the intake and safety agents are kept. "India" goes, as on
 * every page set in Denver. The welcome's "biology, not willpower" goes, and so do "personalized GLP-1 titration",
 * "monthly micro-titration (starting at 0.25mg)" and "maximize sustainable fat loss": the dose is the doctor's to set,
 * and the chat promises no result. It says the dose goes up step by step, usually every four weeks, as the label says,
 * and leaves out "quieting chronic food noise", which the label doesn't. "40+ metabolic markers" becomes "a blood test
 * you take at home", since nothing here backs the count; "genuine brand-authorized medication" becomes FDA-approved,
 * from a licensed US pharmacy; the "grey-market sellers" line moves to the FAQ, in the FDA's own terms. The board's
 * fourth chip, on what's included, becomes "Is the medicine real?", since the page lists what's included and fakes are
 * what the shopper fears. Mine alone: before the assessment the chat asks about the conditions on the label (thyroid
 * cancer in the family, pancreatitis, gallbladder disease, pregnancy), so someone the medicines aren't for hears it
 * from a doctor before paying for labs.
 */
export const wellnessDoctorLedWeightCare: JourneyPage = {
  slug: "wellness-doctor-led-weight-care",
  seo: {
    title: "Doctor-led weight care, explained to visitors from search",
    description:
      "When someone searches for doctor-led weight loss, Crossword shows your doctors and prices, explains GLP-1 medicines in plain words, and screens before the intake.",
  },
  h1: "Explain doctor-led weight care, then screen before the intake",
  answer:
    "When someone searches for doctor-led weight loss and taps your ad, Crossword opens a page with your doctors, what the program includes and its prices. A note explains GLP-1 medicines in plain words that keep to their label, and gives no medical advice. Asked about eligibility, it says a doctor decides, asks about the conditions the label warns of, then offers a two-minute assessment.",
  moment: {
    trigger:
      "On a Sunday evening in Denver’s Harvey Park, someone who has tried diet after diet searches for doctor-led weight loss and taps Calderwood Health’s ad.",
    state: "Tired of dieting, curious about the new medicines, and wary of fakes.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "calderwood-lab-kit",
    badges: ["Refunded if it’s not for you"],
    inline: {
      title: "About the program",
      at: "landing",
    },
    landing: {
      // The search ad's words; a search ad has no picture or button, so the handle and button go unused.
      ad: {
        handle: "calderwoodhealth",
        kicker: "Medical weight loss",
        title: "Care led by doctors",
        line: "Video visits, labs at home, and medicine only if prescribed.",
        cta: "Learn more",
      },
      palette: { ink: "#12224d", accent: "#2f5bd3", accent2: "#ff7b62", paper: "#f2f6ff", soft: "#dde7ff" },
      // The keyword the ad matched, which its link carries; the visitor typed "doctor led weight loss denver".
      path: "care?utm_term=doctor+led+weight+loss",
      clinic: {
        doctors: {
          title: "Your doctors",
          list: [
            { name: "Dr. Naomi Castellanos, MD", line: "Obesity medicine · Internal medicine" },
            { name: "Dr. Theo Okafor, DO", line: "Obesity medicine · Family medicine" },
            { name: "Dr. Ingrid Lund, MD", line: "Obesity medicine · Endocrinology" },
          ],
          note: "All three are board-certified in obesity medicine and licensed in Colorado.",
        },
        included: {
          title: "What’s included",
          rows: [
            { label: "Your doctor, by video", line: "A visit each month, and when you need one" },
            { label: "Labs before you start", line: "A blood test you take at home" },
            { label: "Medicine, only if prescribed", line: "FDA-approved, from a licensed US pharmacy" },
            { label: "An app for the days between", line: "Log your weight, meals and side effects" },
          ],
          prices: [
            "$129 a month for your care",
            "Labs $99, refunded if they show it isn’t right for you",
            "Medicine is billed on its own; we check your insurance first",
          ],
        },
      },
    },
    context: "Care led by doctors · Calderwood Health",
    placeholder: "Ask about the program or the medicines",
    note: "Lab kits ship in 1 to 2 business days",
    // The hero's loop: the note on the page, the answer on the doctors, the answer on the medicines.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: the answer on the doctors, with their box ringed.
    poster: 2,
    steps: [
      {
        caption:
          "On a Sunday evening in Denver’s Harvey Park, someone who has tried diet after diet searches for doctor-led weight loss and taps Calderwood Health’s ad. Its page shows the doctors, what’s included and the prices.",
        page: { screen: "landing", items: 0 },
        time: "7:52 PM",
        hold: 2600,
      },
      {
        caption: "A note beside the ad’s words picks up their search and asks what they want to know first.",
        agent: "Searched for doctor-led weight loss? Here a doctor leads every plan, and prescribes medicine only when it’s right for you. What would you like to know first?",
        chips: ["Who are the doctors?", "How do GLP-1 medicines work?", "Is the medicine real?", "Am I eligible?"],
        page: { fit: "ask" },
        time: "7:52 PM",
      },
      {
        caption: "They tap Who are the doctors? The note says who leads their care, and rings the doctors on the page.",
        tap: "Who are the doctors?",
        agent:
          "Three doctors lead care here, each **board-certified in obesity medicine** and licensed in Colorado. You’d see the same one by video every month.",
        chips: ["How do GLP-1 medicines work?", "Is the medicine real?"],
        page: { proof: "Your doctors" },
        time: "7:53 PM",
      },
      {
        caption:
          "They tap How do GLP-1 medicines work? The note explains in the label’s terms, and rings the row that says the medicine comes only if a doctor prescribes it.",
        tap: "How do GLP-1 medicines work?",
        agent:
          "GLP-1 is a hormone your gut makes after you eat. The medicines act like it, so you feel full sooner. Your doctor starts with a low dose and raises it step by step, **usually every four weeks**, to ease side effects like nausea.",
        chips: ["Am I eligible?", "Is the medicine real?"],
        page: { proof: "Medicine, only if prescribed" },
        time: "7:54 PM",
      },
      {
        caption:
          "They tap Am I eligible? The chat opens: a doctor decides, after an assessment and labs. First, it asks about the conditions the medicines’ label warns of.",
        tap: "Am I eligible?",
        agent:
          "A doctor decides that, after a short assessment and your labs. First, do any of these apply to you? Your answers go only to your care team.",
        card: {
          type: "quiz",
          title: "Tick any that apply",
          options: ["Thyroid cancer, in me or my family", "Pancreatitis, now or in the past", "Gallbladder disease", "Pregnant, nursing or trying", "None of these"],
          button: "Continue",
        },
        page: { panel: "open" },
        time: "7:55 PM",
        hold: 3400,
      },
      {
        caption: "They tick None of these.",
        tap: "None of these",
        page: { ticked: ["None of these"] },
        time: "7:55 PM",
        hold: 900,
      },
      {
        caption:
          "They tap Continue. The chat lays out what comes next: a two-minute assessment, labs at home, a video visit, and medicine only if the doctor prescribes it.",
        tap: "Continue",
        shopper: "None of these",
        agent:
          "Thanks. Next is a **two-minute assessment**: your height, weight and health history. A Calderwood doctor reads it, and if the program may fit, you’ll get your lab kit and book a visit.",
        card: {
          type: "note",
          title: "What happens next",
          lines: [
            "Your assessment: two minutes, now",
            "Labs at home: $99, refunded if they show it isn’t right for you",
            "A video visit with your doctor",
            "Medicine only if your doctor prescribes it",
          ],
        },
        chips: ["Start my assessment", "What does it cost?"],
        time: "7:56 PM",
        hold: 3600,
      },
    ],
  },
  value: {
    shopper: [
      "Who the doctors are, what’s included and what it costs, on the page they land on.",
      "How the medicines work, in plain words, before any sales talk.",
      "A first check that’s private, and honest about who the medicines aren’t for.",
    ],
    brand: [
      "Search visitors who start the assessment, instead of comparing ten tabs.",
      "Fewer lab kits sent, then refunded, to people the medicines aren’t for.",
      "Trust from being plain about what the program can’t promise.",
    ],
  },
  steps: [
    {
      title: "It opens on the program",
      body: "Your search ads’ links can carry the keyword that matched. When someone taps one, Crossword opens a page with your doctors, what’s included and your prices, and a note that picks up the search.",
    },
    {
      title: "It explains in plain words",
      body: "Who the doctors are and how the medicines work, in words your clinical team approves, each answer ringing the part of the page that backs it. It gives no medical advice.",
    },
    {
      title: "It checks before the intake",
      body: "Asked about eligibility, it says a doctor decides, then asks about the conditions the label warns of. Any answer that needs a doctor goes to the safety specialist.",
    },
    {
      title: "It hands over to the intake",
      body: "Those who tick none start the two-minute assessment with the intake coordinator, who sends the lab kit and books the video visit.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Intake guide",
    role: "Explains the doctor-led program in plain words, shows who the doctors are and what’s included, and runs a first check before the assessment, without giving medical advice.",
    partners: [
      {
        name: "Intake coordinator",
        role: "Takes over when the visitor starts the assessment: height, weight and health history, then the lab kit and the visit.",
      },
      {
        name: "Safety specialist",
        role: "Takes any answer about thyroid cancer, pancreatitis, gallbladder disease or pregnancy, and any question about a condition or a medicine the visitor takes, for a doctor to review.",
      },
    ],
  },
  voices: {
    ask: "Is this safe for me?",
    replies: [
      {
        brand: "calderwood",
        text: "That’s for your doctor to decide, after a short assessment and your labs. If anything in your history rules a medicine out, they’ll tell you why, and what else could help.",
      },
      {
        brand: "sunspore",
        text: "Our gummies and sprays are supplements, so check with your doctor first if you’re pregnant, nursing or on medication. Every ingredient, and the lab report, is on the page.",
      },
      {
        brand: "kindhand",
        text: "The band only buzzes on your wrist, so most people can wear it. If your skin gets sore under the strap, take it off and tell us.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each of your search ads, on desktop and phone",
      when: [
        "A visitor taps one of your search ads, whose link carries the keyword that matched",
        "The keyword is about doctor-led weight loss, GLP-1 medicines or a weight-loss consultation",
      ],
    },
    welcome: "Searched for doctor-led weight loss? Here a doctor leads every plan, and prescribes medicine only when it’s right for you. What would you like to know first?",
    starters: ["Who are the doctors?", "How do GLP-1 medicines work?", "Is the medicine real?", "Am I eligible?"],
    proactive: [
      {
        when: "The visitor taps Is the medicine real?",
        says: "Yes. Our doctors prescribe only FDA-approved medicines, filled by licensed US pharmacies. We don’t use compounded copies, and we never sell medicine without a prescription.",
      },
      {
        when: "The visitor ticks thyroid cancer",
        says: "Thank you for telling us. These medicines aren’t used if you or a close relative has had a certain kind of thyroid cancer, so a doctor will go through your history with you before anything else.",
      },
      {
        when: "The visitor ticks pancreatitis, gallbladder disease or pregnancy",
        says: "Thanks. A doctor needs to look at that first, and will talk it through with you at a visit. These medicines aren’t used in pregnancy.",
      },
      {
        when: "The visitor asks how much weight they’ll lose",
        says: "It differs a lot from person to person, so we don’t promise a number. Your doctor will talk about what’s realistic for you at your first visit.",
      },
    ],
    goal: "The visitor understands the program, and those the first check clears start the assessment, for a doctor to review.",
    handoff:
      "A visitor who starts the assessment goes to the intake coordinator, with their answers. Any answer about thyroid cancer, pancreatitis, gallbladder disease or pregnancy, and any question about a condition or a medicine they take, goes to the safety specialist.",
    platforms: ["A page for each search ad, built from your program, on desktop and phone", "A note on that page, in a drawer on phones", "The chat, for the first check"],
    data: [
      "Your search ads, and the keyword each link carries",
      "Your doctors: their names, board certifications and licenses",
      "What your program includes, and its prices",
      "The medicines’ labels, and the wording your clinical team approves",
    ],
    controls: [
      "The questions in the first check, set by your doctors",
      "What it may say about the medicines, word for word",
      "Which answers go to the safety specialist",
      "Where the answers are kept, and who on your team sees them",
    ],
  },
  related: ["wellness-medical-intake-and-booking", "wellness-refundable-deposit-booking", "wellness-dose-follow-up"],
  faq: [
    {
      q: "Does it give medical advice?",
      a: "No. It explains how the program works and what the medicines’ labels say, in plain words. Whether someone can take a medicine, and at what dose, is always a doctor’s decision.",
    },
    {
      q: "What does it say about compounded or online medicines?",
      a: "That your doctors prescribe only FDA-approved medicines, from licensed US pharmacies. Asked about others, it says what the FDA says: it doesn’t review compounded versions for safety, quality or how well they work, and it warns that fakes are sold online.",
    },
    {
      q: "Where do the answers to the first check go?",
      a: "Only to the care team, with the rest of the patient’s record. They’re never used for ads, and the chat says so before it asks.",
    },
    {
      q: "What happens if someone ticks a condition?",
      a: "The safety specialist takes over and says plainly why a doctor needs to look first. A doctor reviews it, and can still talk with them about other care.",
    },
    {
      q: "Can it say how much weight someone will lose?",
      a: "No. Results differ from person to person, so it leaves that to the doctor, who talks it through at the first visit.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your search ads, builds the page from your program, writes the answers with your clinical team, checks each against the medicines’ labels, tests the journey, then turns it on for a share of your search traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
