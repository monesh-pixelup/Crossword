import type { JourneyPage } from "../../lib/types";

/**
 * Wellness MOFU-07, the labs and the first visit after the assessment (the board's "Clinical Biomarker Intake & Doctor
 * Telehealth Scheduling", its "Clinical Diagnostics Coordinator & Doctor Concierge", AGENT-INTAKE-01): on a Tuesday
 * evening, a school bus driver in Denver's Hampden finishes Calderwood Health's two-minute assessment. The page shows
 * their next steps, and a note on it offers to set up the labs and the first visit. Asked what the labs check, it names
 * them and says how to take the sample, and rings the labs on the page. Asked what happens if they're not eligible, it
 * says a doctor decides, and that the $99 for the labs comes back if they show the program isn't right. Then the chat
 * offers video visits for after the results, and they pick Monday at 11:30 AM, between their morning and afternoon
 * routes, with Dr. Ingrid Lund. The visit is held, and the $99 for the labs comes next. Shown on Calderwood Health;
 * every brand, product and person is made up.
 *
 * Kept from the board: the trigger (the assessment done, the scheduling step next), its four chips, what the labs check
 * (blood sugar, cholesterol, thyroid, liver and kidneys), the refund for someone who can't start, no medicine without a
 * doctor, the doctors, the privacy line, booking a visit, and the hand-off to the deposit. The "Telehealth Intake
 * Dashboard" becomes the program's page with the patient's next steps, and the "Calendar Booking Component" a card of
 * visit times in the chat. The welcome's "you may be an appropriate candidate" goes: the chat never says who can start.
 * The phlebotomist's visit becomes the lab kit Calderwood already sends (TOFU-06), so the patient picks a time for the
 * doctor, not for a blood draw; "pin-code" and "major Indian metros" go, as on every page set in Denver. The "40+ marker
 * comprehensive metabolic panel" becomes the tests by name, since nothing here backs the count, and "an exact metabolic
 * roadmap" goes. "Your program payment is 100% refunded immediately" becomes the $99 for the labs, refunded in full if
 * they show the program isn't right, as Calderwood's page says. The table's "structured medical intake (BMI, blood
 * glucose, cardiac history)" is the two-minute assessment the patient has just finished.
 */
export const wellnessMedicalIntakeAndBooking: JourneyPage = {
  slug: "wellness-medical-intake-and-booking",
  seo: {
    title: "Help patients set up their labs and a first doctor’s visit",
    description:
      "After a patient’s assessment, Crossword explains the at-home labs and the refund, then books a video visit for after the results, and leaves eligibility to a doctor.",
  },
  h1: "Set up the labs and the first visit, and let a doctor decide",
  answer:
    "When a patient finishes the assessment, Crossword offers to set up their labs and first visit. It says what the labs check and how to take them, and that the $99 comes back if they show the program isn’t right. Then it books a video visit with a doctor for after the results. A doctor decides whether they can start.",
  moment: {
    trigger: "On a Tuesday evening in Denver’s Hampden, a school bus driver finishes Calderwood Health’s two-minute assessment.",
    state: "Ready to start, and wants it done properly. Wondering what the labs are for, what happens if they can’t start, and how to fit a visit around their routes.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "calderwood-lab-kit",
    badges: ["Refunded if it’s not for you"],
    inline: {
      title: "Labs and your visit",
      at: "landing",
    },
    landing: {
      // Calderwood's own page after the assessment: no ad brought the patient here, so the hero's words are the page's.
      ad: {
        handle: "calderwoodhealth",
        kicker: "Your assessment is in",
        title: "Your labs come first",
        line: "A doctor reads it, then sees you by video once your results are in.",
        cta: "Set up my labs",
      },
      palette: { ink: "#12224d", accent: "#2f5bd3", accent2: "#ff7b62", paper: "#f2f6ff", soft: "#dde7ff" },
      path: "start",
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
          title: "Your next steps",
          steps: true,
          rows: [
            { label: "Your assessment", line: "Done. A doctor reads it next", done: true },
            { label: "Labs at home", line: "A kit you use one morning, before breakfast" },
            { label: "A video visit", line: "30 minutes with your doctor, after your labs" },
            { label: "Medicine, only if prescribed", line: "FDA-approved, from a licensed US pharmacy" },
          ],
          prices: ["Labs $99, refunded if they show it isn’t right for you", "Your records are encrypted and never sold"],
        },
      },
    },
    context: "Labs and your visit · Calderwood Health",
    placeholder: "Ask about your labs or your visit",
    note: "Lab kits ship in 1 to 2 business days",
    // The hero's loop: the answer on the labs, the answer on eligibility, then the visit times in the chat.
    loop: { steps: [2, 3, 4], pace: 0.8 },
    // The still frame: the visit times in the chat, beside the steps with the video visit ringed.
    poster: 4,
    steps: [
      {
        caption:
          "On a Tuesday evening in Denver’s Hampden, a school bus driver finishes Calderwood Health’s two-minute assessment. The page shows their next steps: labs at home, then a video visit with a doctor.",
        page: { screen: "landing", items: 0 },
        time: "8:04 PM",
        hold: 2600,
      },
      {
        caption: "A note on the page offers to set up the labs and the first visit, with the questions people ask here as choices.",
        agent: "Thanks for your assessment. A doctor needs your labs before prescribing. Shall I set those up, and your first visit?",
        chips: ["Set up my labs", "Meet the doctors", "What do the labs check?", "What if I can’t start?"],
        page: { fit: "ask" },
        time: "8:04 PM",
      },
      {
        caption: "They tap What do the labs check? The note names the tests and how to take the sample, and rings the labs on the page.",
        tap: "What do the labs check?",
        agent:
          "Your blood sugar (A1C), cholesterol, thyroid, and how your liver and kidneys are working. Your doctor reads them with your answers. You take the sample at home **one morning, before breakfast**.",
        chips: ["What if I can’t start?", "Set up my labs"],
        page: { proof: "Labs at home" },
        time: "8:05 PM",
      },
      {
        caption:
          "They tap What if I can’t start? The note says a doctor decides, and that the $99 for the labs comes back if they show the program isn’t right.",
        tap: "What if I can’t start?",
        agent:
          "A doctor decides, after your labs and a video visit. If your labs show the program isn’t right for you, **your $99 comes back in full**, and no medicine is sent.",
        chips: ["Set up my labs", "Meet the doctors"],
        page: { proof: "Medicine, only if prescribed" },
        time: "8:06 PM",
      },
      {
        caption:
          "They tap Set up my labs. The chat opens: the labs come first, so it offers video visits for after the results.",
        tap: "Set up my labs",
        agent:
          "The kit reaches you in 1 to 2 business days, and results take about a week after you mail it back. So your first visit is the week after next. Which time suits you?",
        card: {
          type: "slots",
          title: "Video visits after your results",
          line: "The week after next · 30 minutes",
          slots: [
            { time: "Mon 7:30 AM", who: "Dr. Okafor" },
            { time: "Mon 11:30 AM", who: "Dr. Lund" },
            { time: "Tue 4:30 PM", who: "Dr. Castellanos" },
            { time: "Wed 6:00 PM", who: "Dr. Okafor" },
          ],
        },
        page: { panel: "open", proof: "A video visit" },
        time: "8:07 PM",
        hold: 4200,
      },
      {
        caption:
          "They pick Monday at 11:30 AM, between their morning and afternoon routes. The chat holds it with Dr. Ingrid Lund, and says the $99 for the labs comes next.",
        tap: "Mon 11:30 AM",
        shopper: "Mon 11:30 AM",
        agent: "It’s held for you. Next is the **$99 for your labs**, refunded if they show the program isn’t right for you.",
        card: {
          type: "note",
          title: "Your first visit",
          lines: ["Monday, the week after next, 11:30 AM", "By video, with Dr. Ingrid Lund, MD", "30 minutes, on your phone or laptop"],
        },
        chips: ["Pay $99 for my labs", "Change the time"],
        time: "8:08 PM",
        hold: 3800,
      },
    ],
  },
  value: {
    shopper: [
      "What the labs check, and how to take them, before they pay.",
      "A plain answer on what happens if they can’t start.",
      "A video visit with a doctor, booked for after their results, in two taps.",
    ],
    brand: [
      "Patients who book a first visit, instead of stopping after the assessment.",
      "No visits booked before the labs are back.",
      "No promise, from the chat, that anyone can start.",
    ],
  },
  steps: [
    {
      title: "It picks up after the assessment",
      body: "When a patient finishes the assessment, Crossword offers to set up their labs and first visit, in a note on the page with their next steps.",
    },
    {
      title: "It explains the labs",
      body: "What the labs check and how to take the sample, in words your clinical team approves, with that step on the page ringed.",
    },
    {
      title: "It leaves the decision to a doctor",
      body: "Asked what happens if they can’t start, it says a doctor decides, and that the $99 for the labs comes back if they show the program isn’t right.",
    },
    {
      title: "It books the first visit",
      body: "It offers your doctors’ times for after the results are due, holds the one the patient picks, and hands over to the onboarding coordinator for the $99.",
    },
  ],
  agents: {
    cluster: "proof",
    specialist: "Intake coordinator",
    role: "Explains the labs and the next steps after the assessment, says plainly that a doctor decides, and books the first video visit for after the results.",
    partners: [
      {
        name: "Onboarding coordinator",
        role: "Takes over once a visit is held: takes the $99 for the labs and sends the kit.",
      },
      {
        name: "Safety specialist",
        role: "Takes any condition or medicine the patient mentions, for a doctor to review before the visit.",
      },
    ],
  },
  voices: {
    ask: "Can I talk to a person?",
    replies: [
      {
        brand: "calderwood",
        text: "Yes. Your doctor, by video, at every visit. Between visits, your care team answers your messages here.",
      },
      {
        brand: "kindhand",
        text: "Yes. With Band + Coaching, you get three calls with a coach who has lived with these habits too.",
      },
      {
        brand: "sunspore",
        text: "Of course! Ask here, by text or on WhatsApp, and someone on our team will answer.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your program’s page after the assessment, on desktop and phone",
      when: ["A patient finishes the assessment", "A question about the labs, eligibility or the first visit"],
    },
    welcome: "Thanks for your assessment. A doctor needs your labs before prescribing. Shall I set those up, and your first visit?",
    starters: ["Set up my labs", "Meet the doctors", "What do the labs check?", "What if I can’t start?"],
    proactive: [
      {
        when: "The patient taps Meet the doctors",
        says: "Three doctors, each board-certified in obesity medicine and licensed in Colorado. You see the same one by video every month.",
      },
      {
        when: "The patient asks how to take the sample",
        says: "The kit has a finger-prick sampler and a prepaid box. Take the sample on a weekday morning before you eat, and mail it back the same day.",
      },
      {
        when: "The patient mentions a condition or a medicine they take",
        says: "Thanks for telling me. I’ll pass it to our safety specialist, so a doctor sees it before your visit.",
      },
      {
        when: "The patient asks to change the time",
        says: "Of course. Here are the other times after your results.",
      },
    ],
    goal: "The patient knows what the labs are for, and books a first visit, for a doctor to decide.",
    handoff:
      "Once a time is held, the onboarding coordinator takes the $99 for the labs and sends the kit. Any condition or medicine the patient mentions goes to the safety specialist, for a doctor to review.",
    platforms: ["A note on your program’s page, beside the next steps (in a drawer on phones)", "Crossword’s chat on your site, with your doctors’ times"],
    data: [
      "Your doctors, their calendars and how long a first visit takes",
      "What your labs check, and how the kit works",
      "How long the kit and the results take",
      "Your prices and refund rules",
    ],
    controls: [
      "Which times it offers, and how far ahead",
      "What it may say about the labs, word for word",
      "Which answers go to the safety specialist",
      "Where the answers are kept, and who on your team sees them",
    ],
  },
  related: ["wellness-doctor-led-weight-care", "wellness-refundable-deposit-booking", "wellness-safety-questions"],
  faq: [
    {
      q: "Does it tell patients whether they can start?",
      a: "No. A doctor decides, after the assessment, the labs and a video visit. The chat explains the steps and books the visit.",
    },
    {
      q: "What does it say the labs check?",
      a: "What your clinical team lists. Here that’s blood sugar (A1C), cholesterol, thyroid, and liver and kidney function. It says why a doctor needs them, and nothing beyond them.",
    },
    {
      q: "How does it choose the times it offers?",
      a: "From your doctors’ calendars. It offers only times after the patient’s results are due, so no visit comes before the labs, and holds the one they pick.",
    },
    {
      q: "What if the labs rule someone out?",
      a: "The $99 comes back in full, and no medicine is sent. The doctor explains why, and what else could help.",
    },
    {
      q: "Where do the patient’s answers go?",
      a: "Only to the care team, with the rest of the patient’s record. Records are encrypted and never sold.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your doctors’ calendars and your lab kit orders, writes the answers with your clinical team, tests the journey, then turns it on for a share of your patients first. Your part is about 30 minutes a week.",
    },
  ],
};
