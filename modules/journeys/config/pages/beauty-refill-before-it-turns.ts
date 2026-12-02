import type { JourneyPage } from "../../lib/types";

/**
 * Beauty POST-04, a refill before a product runs out or turns (the board's "PAO Freshness, Usage Lifespan & Refill
 * Prompts", its "PAO & Replenishment Concierge", AGENT-REFILL-01): on a Thursday morning in early December, Doseline
 * messages a wedding photographer in Denver's Baker on WhatsApp about their July order, with a card of the two
 * products due: at one pump each morning, the Niacinamide 5% has about 7 weeks left, and the Retinal 0.05% is good
 * until January 3, six months after it came, the time Doseline gives it once open. They write that a third of the
 * Retinal is still left. The refill concierge says to use it until then, since retinal loses strength over time,
 * faster in light, and that both ship free together. They tap Reorder both, and a link opens Doseline's checkout with
 * their details filled in: $65.49 with Apple Pay. The concierge will message them on January 3 to open the new one.
 * Every brand, product and person is made up.
 *
 * Kept from the board: its trigger (around 80% of a product's life, or the end of its time once open), the refill card
 * on WhatsApp, the reason given from the customer's own order, its three buttons (reorder the same, try something new,
 * remind me in 30 days), the reorder in one tap into a bag that opens at checkout, the snooze that holds every message
 * until then, and its hand-offs: the cart value concierge takes the reorder (AGENT-THRESHOLD-01), a subscription goes
 * to the refill timing advisor (AGENT-SUB-01, as on the refill timing page), and the routine builder takes Try
 * something else (its AGENT-SHADE-01, as Doseline sells no shades). Changed: its lip gloss, mascara, cream blush and
 * brush become Doseline's two serums, since the hub gives the journey to Doseline: one runs out, and the other reaches
 * its time once open. Its buttons are cut to WhatsApp's 20 characters. Its stamp toward a reward for reordering isn't
 * shown, as Doseline runs no rewards. Mine alone: the photographer, the July order, the dates, the third left, the free
 * shipping on both and the message on January 3. Doseline's 6 months once open and the one pump a morning are made up
 * too. Sources for the FAQ: the FDA's "Shelf Life and Expiration Dating of Cosmetics" (no US law requires a shelf life
 * or an expiration date; makers set them) and its eye cosmetics page (mascara, 2 to 4 months); Temova Rakuša and
 * others, "Retinoid stability and degradation kinetics in commercial cosmetic products", J Cosmet Dermatol
 * 2021;20(7):2350-8, PubMed 33206444 (retinoid losses of 0% to 80% in 12 products after six months at 25 °C; light
 * worse than heat).
 */
export const beautyRefillBeforeItTurns: JourneyPage = {
  slug: "beauty-refill-before-it-turns",
  seo: {
    title: "Refill reminders before skincare runs out or loses strength",
    description:
      "Crossword messages customers on WhatsApp or by text before a product runs out or passes its time once opened, says why it’s due, and reorders it in one tap.",
  },
  h1: "Remind customers to reorder before a product runs out or turns",
  answer:
    "Crossword works out when each product a customer bought will run out, from its size and how they use it, and when it reaches the time your label gives it once opened. Before either, it messages them on WhatsApp or by text with a card of what’s due and why. One tap puts it all in the bag, and a link opens checkout with their details filled in.",
  moment: {
    trigger: "On a Thursday morning in early December, Doseline messages a wedding photographer in Denver’s Baker about the serums they bought in July.",
    state: "They use both every day, and haven’t thought about reordering, or about how long the Retinal keeps once open.",
    step: 0,
  },
  demo: {
    kind: "pdp",
    product: "doseline-niacinamide-5",
    badges: ["No fragrance", "Vegan"],
    // No on-page component in this journey: the reminder comes in WhatsApp, or in Messages.
    inline: { title: "" },
    // The customer agreed to messages when they ordered; the board's journey runs on WhatsApp.
    app: "whatsapp",
    // The payment step that the link opens, with their details filled in; over $45, Doseline ships free.
    checkout: {
      address: "Home · Baker, Denver 80223",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: { order: "DL-47305", lines: ["Paid $65.49 with Apple Pay", "Ships tomorrow", "Tracking by text once it ships"] },
    },
    placeholder: "Ask about refills, or how long it keeps",
    note: "Free shipping over $45, in 2 to 4 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        0: {
          caption:
            "On a Thursday morning in early December, Doseline messages a wedding photographer in Denver’s Baker on WhatsApp about their July order: the Niacinamide has about 7 weeks left at one pump a morning, and the Retinal is good until January 3.",
        },
        2: {
          caption:
            "They tap Reorder both · $60. Both go in Doseline’s bag with free shipping, and a link opens checkout with their details filled in. The concierge will message them on January 3 to open the new Retinal.",
        },
        4: { caption: "They pay $65.49. Both ship tomorrow, and the tracking comes on WhatsApp." },
      },
      placed: ["Paid $65.49 with Apple Pay", "Ships tomorrow", "Tracking on WhatsApp once it ships"],
    },
    // The hero's loop: the refill card, why the Retinal is due, then the reorder in one tap.
    loop: { steps: [0, 1, 2], pace: 0.78 },
    // The still frame: the refill card.
    poster: 0,
    steps: [
      {
        caption:
          "On a Thursday morning in early December, Doseline texts a wedding photographer in Denver’s Baker about their July order: the Niacinamide has about 7 weeks left at one pump a morning, and the Retinal is good until January 3.",
        agent: "Hi! A quick check on your July order, so nothing runs out or loses strength:",
        // The two clocks: the serum used each morning runs out first; the retinal reaches its time once open first.
        card: {
          type: "refill",
          title: "Due for a refill",
          rows: [
            { product: "doseline-niacinamide-5", tag: "7 weeks left", line: "about 7 weeks left, at one pump each morning" },
            { product: "doseline-retinal-005", tag: "Use by Jan 3", line: "use by January 3, if you opened it when it came" },
          ],
        },
        chips: ["Reorder both · $60", "Try something else", "Remind me in 30 days"],
        page: { screen: "messages" },
        day: "Thursday",
        time: "8:40 AM",
        hold: 4000,
      },
      {
        caption:
          "They write that a third of the Retinal is still left. The refill concierge says to use it until January 3: retinal loses strength over time, faster in light, so Doseline promises it for 6 months once open. Both ship free together.",
        shopper: "There’s still a third of the Retinal left. Why replace it already?",
        agent:
          "Use it until January 3! Retinal loses strength over time, faster in light, so we promise it for **6\u00a0months** once it’s open. Order both now and they ship free; keep the new one sealed until then.",
        chips: ["Reorder both · $60", "Just the Niacinamide"],
        time: "8:52 AM",
        hold: 4200,
      },
      {
        caption:
          "They reply 1. Both go in Doseline’s bag with free shipping, and a link opens checkout with their details filled in. The concierge will message them on January 3 to open the new Retinal.",
        shopper: "1",
        agent:
          "Done: both are in your bag, $60 with free shipping. Your details are filled in, so it’s one step to pay. I’ll message you on January 3, when it’s time to open the new Retinal.",
        link: { title: "Your bag: Niacinamide 5% and Retinal 0.05%", button: "Go to checkout" },
        page: { added: ["doseline-retinal-005"], items: 2 },
        time: "8:53 AM",
        hold: 4000,
      },
      {
        caption:
          "They tap the link. Doseline’s checkout opens on the payment step with their address filled in, and they pick Apple Pay: $65.49 with tax, and shipping is free.",
        tap: "Your bag: Niacinamide 5% and Retinal 0.05%",
        page: { screen: "checkout", pay: "Apple Pay" },
        time: "8:54 AM",
        hold: 3000,
      },
      {
        caption: "They pay $65.49. Both ship tomorrow, and the tracking comes by text.",
        tap: "Pay $65.49",
        page: { placed: true },
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A reminder before a product runs out, or passes its time once open.",
      "Why each one is due, from their own order.",
      "Both reordered in one tap, with checkout filled in.",
    ],
    brand: [
      "Second orders from customers who bought once.",
      "Fewer customers using a serum past its time, then blaming the serum.",
      "Products that are due together go in one order, past the free-shipping line.",
    ],
  },
  steps: [
    {
      title: "It works out when each product is due",
      body: "From each order’s delivery date, the product’s size and how the customer uses it, it works out when the product runs out, and when it reaches the time your label gives it once open.",
    },
    {
      title: "It messages ahead",
      body: "Around 80% of the way through, or a few weeks before that time, it sends a card of what’s due on WhatsApp or by text, with buttons to reorder, try something else, or wait 30 days.",
    },
    {
      title: "It says why",
      body: "Asked why a product is due, it answers from your label and your notes, such as how long a retinal keeps once open, and says what it assumed about their use.",
    },
    {
      title: "It reorders in one tap",
      body: "One button puts the products in the bag, and a link opens checkout with the customer’s details filled in. Remind me in 30 days holds every message until then.",
    },
  ],
  agents: {
    cluster: "care",
    specialist: "Refill concierge",
    role: "Works out when each product a customer bought runs out or passes its time once open, and offers the refill before then.",
    partners: [
      {
        name: "Cart value concierge",
        role: "Fills the bag when the customer taps Reorder, and opens checkout with their details filled in.",
      },
      {
        name: "Refill timing advisor",
        role: "For a customer who’d rather not reorder each time, sets up a subscription timed to how long each product lasts.",
      },
    ],
  },
  voices: {
    ask: "When should I reorder?",
    replies: [
      {
        brand: "doseline",
        text: "At one pump morning and night, a bottle of Niacinamide lasts about 100 days. Retinal is best used within 6 months of opening, so reorder by then, even with some left.",
      },
      {
        brand: "melloa",
        text: "A Cloud Tint lasts most people about 5 months. Want a reminder two weeks before yours runs low?",
      },
      {
        brand: "swayloom",
        text: "At a wash a day, a bottle of Soft Wash lasts about 2 months. Swap the Easy Brush when a pin bends or comes out.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Messages from your business number, on WhatsApp or by iMessage",
      when: ["Around 80% of the way through a product, or a few weeks before its time once open", "Has agreed to get WhatsApp messages or texts from you"],
    },
    welcome: "Hi! A quick check on your July order, so nothing runs out or loses strength.",
    starters: ["Reorder both · $60", "Try something else", "Remind me in 30 days"],
    proactive: [
      {
        when: "They tap Remind me in 30 days",
        says: "Of course. I’ll check in again on January 2, and nothing else comes before then.",
      },
      {
        when: "They tap Just the Niacinamide",
        says: "Done: the Niacinamide is in your bag, $22 plus $4.95 shipping. I’ll check in about the Retinal before January 3.",
      },
      {
        when: "They tap Try something else",
        says: "Sure. What would you like to change about your skin? Our routine builder will suggest something that goes with what you use.",
      },
    ],
    goal: "Customers who bought once reorder before a product runs out or loses strength, in one tap.",
    handoff:
      "When the customer taps Reorder, the cart value concierge fills the bag and opens checkout with their details filled in. Try something else goes to the routine builder, and a customer who’d rather not reorder each time goes to the refill timing advisor for a subscription.",
    platforms: [
      "WhatsApp and iMessage, from your business number",
      "Your store, for orders and delivery dates",
      "Your store’s checkout, opened from the link with the customer’s details filled in",
    ],
    data: [
      "Each product’s size, and how much one use takes",
      "How long each keeps once open, from your label",
      "How each customer uses it, when they’ve said",
      "Delivery dates for each order",
    ],
    controls: [
      "How far ahead it messages, for running out and for the time once open",
      "Which products it reminds about",
      "How long Remind me puts it off",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["beauty-refill-timing", "wellness-refill-reminder", "beauty-how-to-apply"],
  faq: [
    {
      q: "How does it know when a product will run out?",
      a: "From the order’s delivery date, the product’s size and how much one use takes, at the use the customer gave, or your label’s when they gave none. It says what it assumed, such as one pump each morning, so the customer can correct it.",
    },
    {
      q: "What is a product’s time once open?",
      a: "The months your label gives a product once it’s open, often printed as an open jar with a number, such as 6M. No US law requires one, or an expiration date, the FDA says: each brand sets its own.",
    },
    {
      q: "Why would a retinal serum lose strength?",
      a: "Retinal is a retinoid, and retinoids break down over time, faster in light. In a 2021 study of 12 cosmetic products, in the Journal of Cosmetic Dermatology, up to 80% of a product’s retinoid was gone after six months at room temperature. The chat answers from your own label, and never promises more than it says.",
    },
    {
      q: "Can a customer put it off, or stop it?",
      a: "Yes. Remind me in 30 days holds every message until then, and one reply stops them. It messages only customers who agreed to WhatsApp messages or texts from you.",
    },
    {
      q: "Does it work for makeup?",
      a: "Yes, from your notes for each product. Mascara is the usual case: makers advise replacing it 2 to 4 months after purchase, the FDA notes. If you run a rewards program, it can say what the reorder earns.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your store and your messages, adds each product’s size, use and time once open, tests the journey, then turns it on for a share of your customers first. Your part is about 30 minutes a week.",
    },
  ],
};
