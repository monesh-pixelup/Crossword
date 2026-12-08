import type { JourneyPage } from "../../lib/types";

/**
 * Wellness TOFU-04, energy without the coffee crash (the board's "Caffeine-Free Energy & Jitter-Free Search", its
 * "Clean Energy & Coffee-Alternative Specialist", run by its Botanical Energy Specialist, AGENT-ENERGY-01): on a Monday
 * afternoon in Denver's Montclair, someone halfway through a third coffee searches for a coffee alternative without
 * jitters and taps Daygrove's search ad. The page it opens, as Storybook's adaptive page from a search draws it,
 * repeats the ad and sets the Pause Spray beside a cup of coffee and a can of energy drink, with Daygrove's chat set
 * into the page under them. The chat picks up the search and asks how much coffee they drink; it answers with the
 * caffeine figures and rings coffee in the comparison, with what's left of it at bedtime, then says plainly how
 * cordyceps differs from caffeine. Asked for a plan, it keeps their morning cups and swaps the 2 PM one for two
 * sprays, with the doctor line, and they put a bottle in the bag. Shown on Daygrove, a Denver brand; every brand,
 * product and person is made up.
 *
 * The board's trigger (a search for a coffee alternative), its comparison outside the chat window (here against a cup
 * of coffee, since the shopper drinks cups, rather than espresso), its question on the daily caffeine habit, its four
 * chips (on three cups a day and a racing heart in the welcome, on how cordyceps works and spray or gummies with the
 * answers; the setup answers the heart and the format) and its hand-offs to the format and subscription agents are
 * kept. Its welcome promised the spray would "power your stamina and mental focus", and its answer said coffee borrows
 * "tomorrow's energy" for "an inevitable crash" while cordyceps gives "real, clean physiological stamina" by
 * "supporting ATP production and oxygen uptake": those promises go, since the studies on cordyceps and exercise are
 * small and mixed. Coffee does block the tired signal, which the chat says, without calling the crash certain. Its four
 * sprays become two, the dose on all of Daygrove's sprays, and "instant sublingual absorption" goes, since nothing
 * shows the extracts pass through the mouth faster. Its habit note stops mid-sentence on the board; "Give it four weeks
 * before you decide" takes its place. Its goal's "adrenal depletion" goes, as in TOFU-03. Mine alone: Crossword reads
 * the search words from the ad's link, which only a paid search ad carries; the plan swaps one cup rather than all of
 * them; and the welcome offers One cup too, so its chips answer its question.
 */
export const wellnessCoffeeAlternative: JourneyPage = {
  slug: "wellness-coffee-alternative",
  seo: {
    title: "A fair comparison for shoppers who search for a coffee alternative",
    description:
      "When a coffee drinker taps your search ad, Crossword sets your product beside coffee and energy drinks, with the caffeine in each, and plans a one-cup swap.",
  },
  h1: "Turn a search for a coffee alternative into a one-cup swap",
  answer:
    "When a coffee drinker taps your search ad for a coffee alternative, Crossword opens a page that sets your product beside coffee and energy drinks, with the caffeine in each and what’s left at bedtime, and your chat set into the page below. The chat asks about their habit, points to the row that answers it, and plans a swap of a single cup, with the doctor line.",
  moment: {
    trigger:
      "On a Monday afternoon in Denver’s Montclair, someone halfway through a third coffee, hands a little shaky, searches for a coffee alternative without jitters and taps Daygrove’s ad at the top of the results.",
    state: "Jittery, a little tired of coffee, and not ready to give it up.",
    step: 2,
  },
  demo: {
    kind: "pdp",
    product: "daygrove-pause-spray",
    badges: ["No caffeine"],
    inline: { title: "" },
    landing: {
      // The search ad's words; a search ad has no picture or button, so the handle and button go unused.
      ad: {
        handle: "daygrove",
        kicker: "Cordyceps + rhodiola",
        title: "Skip the third cup",
        line: "No caffeine. Two sprays under the tongue, with a taste of vanilla and orange blossom.",
        cta: "Shop now",
      },
      // The ad's colors: an espresso brown, with the spray's coral and its sun's gold.
      palette: { ink: "#3b2a22", accent: "#e7663b", accent2: "#f5b938", paper: "#fff6ea", soft: "#fde2c9" },
      // The keyword the ad matched, which its link carries; the shopper typed "coffee alternative without jitters".
      path: "swap?utm_term=coffee+alternative+no+jitters",
      // A row for each drink, served at 2 PM, with its caffeine and what's left of it at bedtime.
      compare: {
        heads: ["Caffeine", "Left at 10 PM"],
        rows: [
          // The no-break spaces keep each figure with its unit where a phone breaks it over two lines.
          { name: "Pause Spray", sub: "Two sprays at 2 PM", art: "product", values: ["None, lab\u00a0tested", "None"] },
          { name: "Coffee", sub: "An 8 oz cup at 2 PM", art: "cup", values: ["About 95\u00a0mg", "About 30\u00a0mg"] },
          { name: "Energy drink", sub: "A 16 oz can at 2 PM", art: "can", values: ["150 to 300\u00a0mg", "50 to 100\u00a0mg"] },
        ],
        note: "Typical US amounts. Half the caffeine leaves most adults in about 5 hours, longer in pregnancy or on some medicines.",
      },
    },
    context: "Skip the third cup · Pause Spray",
    placeholder: "Ask about caffeine or the spray",
    note: "Free shipping over $50, in 2 to 4 business days",
    // The hero's loop: the chat's welcome, the answer on the habit, the answer on cordyceps.
    loop: { steps: [1, 2, 3], pace: 0.8 },
    // The still frame: the answer on the habit, with coffee ringed in the comparison.
    poster: 2,
    steps: [
      {
        caption:
          "On a Monday afternoon in Denver’s Montclair, someone halfway through a third coffee searches for a coffee alternative without jitters and taps Daygrove’s ad. The page it opens sets the Pause Spray beside coffee and energy drinks.",
        page: { screen: "landing", items: 0 },
        time: "2:11 PM",
        hold: 2600,
      },
      {
        caption: "Daygrove’s chat, set into the page under the comparison, picks up what they searched and asks how much coffee they drink.",
        agent: "Hi! Looking for a coffee alternative? Here’s our **Pause Spray** beside coffee and energy drinks. How much coffee do you drink a day?",
        chips: ["One cup", "Three cups a day", "Energy drinks race my heart"],
        page: { panel: "open" },
        time: "2:11 PM",
      },
      {
        caption:
          "They tap Three cups a day. The chat says that’s under the FDA’s daily figure, but a third of the 2 PM cup is still in them at 10 PM, and rings coffee in the comparison.",
        tap: "Three cups a day",
        agent:
          "Three 8 oz cups is about 285 mg, under the 400 mg a day the FDA cites for healthy adults. The catch is the 2 PM cup: about **30 mg** of it is still in you at 10 PM. Swap just that one, and keep your mornings.",
        chips: ["How does cordyceps work?", "Plan the swap"],
        match: "Plan the swap",
        page: { proof: "Coffee" },
        time: "2:12 PM",
      },
      {
        caption: "They tap How does cordyceps work? The chat says it doesn’t work like caffeine, so there’s no jolt, and the studies on it are mixed.",
        tap: "How does cordyceps work?",
        agent:
          "Not like caffeine. Caffeine blocks the signal that you’re tired; cordyceps doesn’t, so don’t expect a jolt. It’s been studied for energy during exercise, with **mixed results** so far.",
        chips: ["Spray or gummies?", "Plan the swap"],
        match: "Plan the swap",
        page: { proof: "" },
        time: "2:13 PM",
      },
      {
        caption: "They tap Plan the swap. The chat lays out a day that keeps their morning cups and puts two sprays at 2 PM in place of the third, with the doctor line.",
        tap: "Plan the swap",
        agent:
          "The spray has no caffeine, so it won’t feel like coffee. Give it four weeks before you decide. Pregnant, nursing or on medication? Check with your doctor first.",
        card: {
          type: "routine",
          title: "Your swap",
          rows: [
            { time: "8 AM", habit: "First coffee", icon: "coffee", line: "As usual" },
            { time: "11 AM", habit: "Second coffee", icon: "coffee", line: "Your last cup of the day" },
            { time: "2 PM", product: "daygrove-pause-spray", line: "Two sprays, not a third cup" },
          ],
          button: "Add the Pause Spray",
        },
        time: "2:14 PM",
        hold: 3600,
      },
      {
        caption: "They tap Add the Pause Spray. The bag opens over the page with one bottle, $29.",
        tap: "Add the Pause Spray",
        page: { cart: "open", panel: "closed", items: 1 },
        time: "2:15 PM",
        hold: 2600,
      },
    ],
  },
  value: {
    shopper: [
      "A fair side-by-side of the spray, coffee and energy drinks, with the caffeine in each.",
      "Plain words on how the spray differs from caffeine, and what the studies found.",
      "A plan that swaps one cup and keeps the rest of their day.",
    ],
    brand: [
      "Search ad clicks that stay to compare, instead of going back to the results.",
      "Trust from coffee drinkers, because the page is fair to coffee.",
      "Which search words lead to a first order, keyword by keyword.",
    ],
  },
  steps: [
    {
      title: "It reads the search",
      body: "Your search ads’ links can carry the keyword that matched. When a shopper taps one, Crossword reads it and opens a page for that search, with your product beside what they take now.",
    },
    {
      title: "It compares fairly",
      body: "The page sets your product beside coffee and energy drinks: the caffeine in each and what’s left of it at bedtime, from figures your team approves.",
    },
    {
      title: "It asks about the habit",
      body: "Your chat, set into the page under the comparison, asks how much coffee they drink, answers with the numbers, and rings the row that backs up the answer.",
    },
    {
      title: "It plans a swap",
      body: "Asked for a plan, the chat swaps one cup for your product, with the safety line, and adds it to the bag in one tap. A racing heart, or a question about medication, goes to the safety guardrail.",
    },
  ],
  agents: {
    cluster: "discover",
    specialist: "Clean energy specialist",
    role: "Sets your product beside coffee and energy drinks, explains in plain words how it differs from caffeine, and plans a swap that fits the shopper’s day.",
    partners: [
      {
        name: "Format advisor",
        role: "Takes over when the shopper asks whether a spray or a gummy suits them better.",
      },
      {
        name: "Safety guardrail",
        role: "Takes any mention of a racing heart, and any question about medication or pregnancy, before a product comes up.",
      },
    ],
  },
  voices: {
    ask: "Can I still have my morning coffee?",
    replies: [
      {
        brand: "daygrove",
        text: "Yes. The Pause Spray has no caffeine, so keep your morning cups and swap the afternoon one, the one most likely to cost you sleep.",
      },
      {
        brand: "tendloop",
        text: "Of course. Nothing we make goes near your cup. If a late coffee keeps you up, ten warm minutes under the Rest Mask is a nice way to wind down, though it won’t undo the caffeine.",
      },
      {
        brand: "alderday",
        text: "Yes. Nothing we make has caffeine, so keep your morning cup. Some people swap the afternoon one for a Hydration stick in cold water.",
      },
    ],
  },
  setup: {
    entry: {
      where: "A page Crossword builds for each of your search ads, on desktop and phone",
      when: ["A shopper taps one of your search ads, whose link carries the keyword that matched", "The keyword is about a coffee alternative, caffeine or jitters"],
    },
    welcome: "Hi! Looking for a coffee alternative? Here’s our Pause Spray beside coffee and energy drinks. How much coffee do you drink a day?",
    starters: ["One cup", "Three cups a day", "Energy drinks race my heart"],
    proactive: [
      {
        when: "The shopper taps Energy drinks race my heart",
        says: "A racing or pounding heart is worth telling a doctor about, even if it only comes with energy drinks. Please check with them before you try anything new for energy, ours included.",
      },
      {
        when: "The shopper says they want to quit coffee",
        says: "Cut down over a week or two rather than all at once: stopping caffeine suddenly can bring headaches and tiredness for a few days. Swap the afternoon cup first.",
      },
      {
        when: "The shopper taps Spray or gummies?",
        says: "Neither has caffeine. The spray is cordyceps and rhodiola, two sprays under the tongue; the gummies are cordyceps and lion’s mane, two with breakfast. Our format advisor can help you pick.",
      },
    ],
    goal: "The shopper sees how the spray differs from coffee, plans to swap one cup, and buys a first bottle.",
    handoff:
      "Asked spray or gummies, the format advisor takes over with what the shopper asked. A racing heart, or a question about medication or pregnancy, goes to the safety guardrail, and one about refills to the subscription advisor.",
    platforms: ["A page for each search ad, built from your catalog, on desktop and phone", "Your chat, set into that page"],
    data: [
      "Your search ads, and the keyword each link carries",
      "Each product’s label: what’s in it and the directions",
      "The caffeine figures your team approves for coffee and energy drinks",
      "Your approved claims, and the warnings each product needs",
    ],
    controls: [
      "Which keywords get a page, and what it compares",
      "The figures in the comparison, and where each comes from",
      "How it describes coffee and energy drinks, so it stays fair",
      "The claims it may make, word for word",
      "When it sends someone to a doctor instead of a product",
    ],
  },
  related: ["wellness-ad-matched-landing-page", "wellness-spray-or-gummies", "wellness-safety-questions"],
  faq: [
    {
      q: "How does it know what they searched?",
      a: "Your search ads’ links can carry the keyword that matched, as the big ad platforms allow. Crossword reads it when the page opens. A visit from the unpaid results doesn’t carry the words, so there it answers from the page.",
    },
    {
      q: "Where do the caffeine figures come from?",
      a: "From public averages your team approves: about 95 mg in an 8 oz cup of coffee, and the amounts printed on energy drink cans. What’s left at bedtime uses caffeine’s half-life, about 5 hours for most adults.",
    },
    {
      q: "Does it tell people to stop drinking coffee?",
      a: "No. It suggests swapping one cup, usually the afternoon one. If they want to cut more, it says to do it slowly, since stopping caffeine all at once can bring headaches.",
    },
    {
      q: "What if someone mentions their heart?",
      a: "It doesn’t suggest a product. A racing or pounding heart goes to the safety guardrail, which asks them to talk to a doctor first.",
    },
    {
      q: "Can it say the spray gives you energy?",
      a: "It says only what your approved claims allow, word for word. Here that’s what’s in the spray, that it has no caffeine, and what the studies on cordyceps found, mixed results included.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your search ads and your catalog, builds the comparison with your team, checks each figure and claim, tests the journey, then turns it on for a share of your search traffic first. Your part is about 30 minutes a week.",
    },
  ],
};
