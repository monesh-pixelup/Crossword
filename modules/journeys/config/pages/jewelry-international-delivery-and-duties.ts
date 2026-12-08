import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry BOFU-03, international delivery and duties (the board's "Dispatch SLA, International DHL & Customs Duties",
 * its "Dispatch & Duties Concierge"): at 8:40 PM on a Monday, a translator in Denver's Goldsmith reaches the shipping
 * step of Orewild's checkout with Tide Hoops, $112, for their sister Nadia's birthday in Toronto. Standard to Canada
 * costs $18, and a switch under the ways to ship prepays duties and taxes for $14.56. Over the ways to ship,
 * Crossword's AI summary gives the days Standard arrives, with the packing at Orewild's studio counted, and says duties
 * and taxes aren't in the total: unless they're paid here, Nadia pays them at the door. Show more unfolds what Canada
 * charges there, what paying here costs, the rule on refused packages and the 12 hours to change the address. In the
 * chat, they ask what happens if she refuses to pay: the package would come back with no refund, so the chat offers
 * to pay her duties and taxes at checkout, with the courier's fee on Orewild. They tap it, the switch turns on, and
 * they pay $144.56 by card. Every brand, product, price and person is made up.
 *
 * Kept from the board: its trigger (an address abroad at checkout), its summary card at checkout (Storybook's AI
 * Summary over the ways to ship, which unfolds), the packing time kept apart from the courier's, duties and taxes set
 * by the country and paid by the person the package goes to, the warning before payment that a refused package isn't
 * refunded, the 12 hours to correct the address (in the summary, the card and the confirmation), its welcome and three
 * starters (in the setup), and the hand-off once paid to the order concierge, with the tracking and the 12 hours (its
 * AGENT-WISMO-01). Changed: its brand ships from Bali by DHL Express in 48 to 72 hours, to every country but three, all
 * a real brand's, so Orewild packs at its own Denver studio in 1 to 2 business days, ships Standard or Express to
 * Canada, and names its own countries (in the setup). Its agent is the returns policy advisor (AGENT-POLICY-01); the
 * hub card names the delivery and duties concierge, so the returns policy advisor is a partner here. Mine alone: the
 * shopper and the birthday, Toronto, the ways to ship and their prices, the switch that prepays duties and taxes (13%
 * Ontario sales tax on the hoops, $14.56, the courier's fee on Orewild), and the checkout at the end.
 */
export const jewelryInternationalDeliveryAndDuties: JourneyPage = {
  slug: "jewelry-international-delivery-and-duties",
  seo: {
    title: "Explain delivery and duties on orders abroad at checkout",
    description:
      "When a shopper sends an order abroad, Crossword gives the day it arrives, says who pays duties and taxes at the door, warns that a refused package isn’t refunded, and lets them pay duties at checkout.",
  },
  h1: "Say when an order abroad arrives, and what’s due at the door",
  answer:
    "When a shopper enters an address abroad, Crossword’s AI summary over your shipping options gives the day it arrives, with your packing counted, and says who pays duties and taxes. Unfolded, it adds what the country charges at the door, your rule on refused packages and how long the address can change. In the chat, it answers the shopper’s worries and, where your checkout allows it, sets the duties to be paid there.",
  moment: {
    trigger: "At 8:40 PM on a Monday, a translator in Denver’s Goldsmith reaches the shipping step of Orewild’s checkout with a birthday gift for their sister in Toronto.",
    state: "They think the $18 to ship is all it costs, and don’t know Canada will ask their sister for tax at the door.",
    step: 1,
  },
  demo: {
    kind: "pdp",
    product: "orewild-tide-hoops",
    badges: ["Hammered in Denver"],
    // Storybook's AI Summary over the ways to ship, from the step where the address abroad is in; Show more unfolds
    // what's due at the door, the rule on refused packages and the 12 hours to change the address.
    inline: {
      title: "",
      kind: "summary",
      at: "ship",
      unfold: {
        title: "Before you pay",
        points: [
          "At the door: 13% Ontario sales tax, any duty and the courier’s fee",
          "Paid here: $14.56, and we cover the courier’s fee",
          "Refused or not collected: back to us, not refunded",
          "Her address: you can change it for 12 hours",
        ],
      },
    },
    // Orewild's shipping step to Canada: its ways to ship count from the day its studio packs the order, then its
    // switch to prepay Canada's duties and taxes, off until the shopper turns it on, and its line on packing.
    checkout: {
      address: "Nadia · Toronto, Canada",
      methods: [
        { label: "Standard", note: "5 to 8 business days, tracked", price: 18 },
        { label: "Express", note: "2 to 3 business days, tracked", price: 38 },
      ],
      protection: { label: "Duties and taxes", note: "Prepay at checkout", price: 14.56, icon: "globe" },
      packing: "Packed in Denver in 1 to 2 business days",
      packingIcon: "box",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: {
        order: "OW-31876",
        lines: [
          "Paid $144.56 by card",
          "Standard to Toronto: Dec 16 to 21",
          "Duties and taxes paid: nothing due at her door",
          "Her address can change until 8:43 AM",
        ],
      },
    },
    context: "Checkout · Shipping",
    placeholder: "Ask about delivery or duties",
    note: "Packed in Denver in 1 to 2 business days",
    // The hero's loop: the summary over the ways to ship, unfolded, then the chat's answer on a refused package.
    loop: { steps: [1, 2, 3], pace: 0.72 },
    // The still frame: the summary unfolded over the ways to ship.
    poster: 2,
    steps: [
      {
        caption:
          "At 8:40 PM on a Monday, a translator in Denver’s Goldsmith reaches the shipping step of Orewild’s checkout with Tide Hoops, $112, for their sister Nadia’s birthday in Toronto. Standard to Canada costs $18, and a switch under it prepays duties and taxes for $14.56.",
        page: { screen: "checkout", shipping: true },
        time: "8:40 PM",
        hold: 3200,
      },
      {
        caption:
          "Over the ways to ship, Crossword’s summary gives the days Standard arrives, with Orewild’s packing counted, and says duties and taxes aren’t in the total: unless they’re paid here, Nadia pays them at the door.",
        agent:
          "We pack your order at our Denver studio by Wednesday, and Standard reaches Toronto Dec 16 to 21. Duties and taxes aren’t in your total: unless you pay them here, Nadia pays them at the door.",
        page: { fit: "ask" },
        hold: 3600,
      },
      {
        caption:
          "They tap Show more. The summary unfolds with what Canada charges at the door, what paying here costs, the rule on refused packages and the 12 hours to change the address.",
        tap: "Show more",
        page: { fit: "done" },
        hold: 4200,
      },
      {
        caption:
          "They ask in the chat: it’s for her birthday on the 23rd, so what if she refuses to pay? It would come back with no refund, the chat says, and it offers to pay her duties and taxes here, with the courier’s fee on Orewild.",
        tap: "Ask about this",
        shopper: "It’s for her birthday on the 23rd. What if she won’t pay at the door?",
        agent:
          "Then it comes back to us, and we can’t refund it. Pay her duties and taxes here instead, and we’ll cover the courier’s fee:",
        card: {
          type: "fit",
          title: "Duties and taxes paid here",
          rows: [
            ["Canada’s duties and taxes", "$14.56"],
            ["At her door", "Nothing to pay"],
          ],
          verdict: "Standard arrives Dec 16 to 21, before the 23rd",
        },
        chips: ["Pay them here · $14.56", "Leave them to Nadia"],
        match: "Pay them here · $14.56",
        page: { panel: "open" },
        time: "8:41 PM",
        hold: 5200,
      },
      {
        caption: "They tap Pay them here, and the checkout behind the chat follows: duties and taxes, $14.56, in a total of $144.56.",
        tap: "Pay them here · $14.56",
        agent: "Done: her duties and taxes are paid, so Nadia has nothing to pay at the door. Your total is **$144.56**.",
        chips: ["Continue to payment"],
        match: "Continue to payment",
        page: { protect: true },
        time: "8:42 PM",
        hold: 3400,
      },
      {
        caption: "They go on to payment and pick their card. Standard shows under the address.",
        tap: "Continue to payment",
        page: { shipping: false, panel: "closed", pay: "Card" },
        hold: 2600,
      },
      {
        caption:
          "They pay $144.56. The confirmation says when Standard arrives, that nothing is due at Nadia’s door, and that her address can change until 8:43 AM.",
        tap: "Pay $144.56",
        page: { placed: true },
        time: "8:43 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "The day an order abroad arrives, with the packing counted.",
      "What the person it goes to would pay at the door, and what happens if they refuse it.",
      "Duties and taxes paid at checkout, set from the chat.",
    ],
    brand: [
      "Fewer refused packages, and the shipping both ways they cost.",
      "Fewer gift orders left at the shipping step over duties.",
      "Fewer angry messages from people asked to pay at the door.",
    ],
  },
  steps: [
    {
      title: "It reads the address",
      body: "When the address is outside your home country, Crossword checks your rules for that country: whether you ship there, how long you take to pack, and who pays duties and taxes.",
    },
    {
      title: "It gives the day",
      body: "Its AI summary over your shipping options gives the days each way arrives, with your packing counted, and says what isn’t in the total yet.",
    },
    {
      title: "It warns before payment",
      body: "Unfolded, and in the chat, it says what the country charges at the door, your rule on refused packages, and how long the address can change.",
    },
    {
      title: "It sets the choice",
      body: "Where your checkout lets shoppers pay duties up front, a tap in the chat sets it, and the total follows.",
    },
  ],
  agents: {
    cluster: "convert",
    specialist: "Delivery and duties concierge",
    role: "Gives the day an order abroad arrives, explains duties at the door and your rule on refused packages, and sets the shopper’s choice on your checkout.",
    partners: [
      {
        name: "Returns policy advisor",
        role: "Answers what can come back from abroad, and what it costs.",
      },
      {
        name: "Order tracking concierge",
        role: "Takes the order once it’s paid, with its tracking and the 12 hours to change the address.",
      },
    ],
  },
  voices: {
    ask: "Do I pay duties on an order to Canada?",
    replies: [
      {
        brand: "orewild",
        text: "Duties and taxes aren’t in your total unless you prepay them at checkout; otherwise the person it goes to pays them at the door. A refused package comes back to us, and we can’t refund it.",
      },
      {
        brand: "arvell",
        text: "Orders abroad ship insured, with duties and taxes in your total, so there’s nothing to pay at the door. Someone will need to sign for it.",
      },
      {
        brand: "keepside",
        text: "Orders abroad go by post, and any duties or taxes are due on delivery. A piece sent abroad can come back within 30 days for store credit.",
      },
    ],
  },
  setup: {
    entry: {
      where: "Your checkout’s shipping step, over the ways to ship, and the chat, on desktop and phone",
      when: [
        "The shopper enters an address outside your home country",
        "Leaves the duties to the person it goes to",
        "Asks about delivery times, duties or countries in the chat",
        "Places an order abroad, with hours left to change the address",
      ],
    },
    welcome: "Sending a piece abroad? Tell me the country, and I’ll give the day it arrives and anything due at the door.",
    starters: ["How fast does my order ship?", "Are duties included?", "Which countries do you ship to?"],
    proactive: [
      {
        when: "The shopper enters an address outside the US",
        says: "We pack your order at our Denver studio by Wednesday, and Standard reaches Toronto Dec 16 to 21. Duties and taxes aren’t in your total: unless you pay them here, Nadia pays them at the door.",
      },
      {
        when: "Before payment, with the duties left to the person it goes to",
        says: "Duties and taxes on this order are due at the door, set by the country it goes to. If they’re refused, the package comes back to us, and we can’t refund it.",
      },
      {
        when: "Once an order abroad is placed",
        says: "Check Nadia’s address once more: you can change it until 8:43 AM, 12 hours after your order.",
      },
      {
        when: "An address in a country you don’t ship to",
        says: "We can’t ship there yet. We ship to the US, Canada, the UK, the EU and Australia.",
      },
    ],
    goal: "The gift arrives on time, with no surprise at the door and no refused package.",
    handoff:
      "A shopper who asks what can come back from abroad goes to the returns policy advisor. Once the order is paid, the order tracking concierge takes it, with its tracking and the 12 hours to change the address. A package held at customs goes to your team.",
    platforms: ["Your checkout’s shipping step, with the AI summary over the ways to ship", "The chat on every page", "Your checkout"],
    data: [
      "Your packing time and the days you pack",
      "Your couriers’ times by country, and holidays",
      "Duties and taxes by country, from your checkout",
      "Your rules on refused packages and address changes",
    ],
    controls: [
      "The words in the summary over your shipping options",
      "Whether it offers to pay duties at checkout",
      "The countries it names",
      "What goes to your team instead",
    ],
  },
  related: ["beauty-shipping-and-protection", "apparel-delivery-date-by-zip-code", "jewelry-final-sale-rules"],
  faq: [
    {
      q: "Where does the arrival day come from?",
      a: "From your packing time, your courier’s times to that country and postal code, and holidays at both ends. Crossword counts the packing first, and calls the day an estimate where your courier does.",
    },
    {
      q: "Does it say how much is due at the door?",
      a: "It says what the country charges and who pays, in your words. Where your checkout works out the duties and taxes on the order, it gives that amount; otherwise it names the taxes and fees without guessing a number.",
    },
    {
      q: "Can the shopper pay duties at checkout?",
      a: "Where your checkout offers it, yes. Crossword explains the choice, and a tap in the chat sets it, with the total following. Where it doesn’t, the chat says so plainly before payment.",
    },
    {
      q: "What does it say about refused packages?",
      a: "Your rule, before the shopper pays: for example, that a package refused at the door comes back to you and isn’t refunded. It never bends your rule to close a sale.",
    },
    {
      q: "What about countries you don’t ship to?",
      a: "It names the countries you ship to as soon as the shopper asks, or enters an address you can’t reach, before they get to payment.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team writes your delivery times, duties rules and countries into it with you, places the summary over your shipping options, tests the journey, then turns it on for a share of your shoppers first. Your part is about 30 minutes a week.",
    },
  ],
};
