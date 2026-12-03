import type { JourneyPage } from "../../lib/types";

/**
 * Jewelry POST-01, tracking, customs and address fixes (the board's "DHL / Domestic WISMO & 12-Hour Address Edit
 * Triage", its "Order & Customs WISMO Concierge", AGENT-WISMO-01): at 9:04 PM on a Tuesday, a ceramics teacher in
 * Denver's Berkeley pays $146 for Orewild's River Pendant and Standard to Canada, a gift for their aunt's birthday on
 * the 19th in Ottawa, with her duties and taxes left to pay at her door. On the confirmation, they doubt they typed her
 * unit right and tap Change the address in the chat: they have until 9:04 AM, as it isn't packed, and the order says
 * unit 1408. It's 1804, so the chat changes it and tells the studio, which packs it by Thursday. On Wednesday the 9th
 * the parcel reaches customs in Canada, and Orewild messages them on WhatsApp with the tracking: the courier will ask
 * their aunt for CA$34.63, Ontario's 13% sales tax and its fee, before it delivers, and a parcel refused or left unpaid
 * comes back with no refund. They tap Pay it for her: they pay the tax to Orewild, $16.64, and Orewild pays the
 * courier, its fee too, as on the international delivery page. On Thursday it reaches unit 1804 with nothing to pay.
 * Every brand, product and person is made up.
 *
 * Kept from the board: its three ways in (where is my order, an address fix right after buying, a customs notice), its
 * tracking card in the chat, its welcome (in the setup), its three starters cut to fit ("Track My DHL / Courier
 * Package" is "Track my order", "Update Shipping Address (Under 12 Hrs)" is "Change the address", "Parcel Held at
 * Customs" is "Held at customs"), the change made inside the 12 hours, before the label prints, its customs message
 * with the rule that a parcel refused or left unpaid isn't refunded, and its hand-offs: an address change too late and
 * a stalled parcel to the brand's team through the helpdesk (the escalation agent), a parcel that arrives damaged or
 * short to the warranty and returns specialist (AGENT-WARRANTY-01). Changed: the page names no courier (the board's DHL
 * goes), its order "#AS-8192" and its "Bali inspection" go, as they point to the real brand the board was written for,
 * and Orewild packs in Denver; its message to settle the duties from the courier's email or text is in the setup ("Tell
 * her what to do"), as here the buyer and the person it goes to differ, and the buyer pays for her. Mine alone: the
 * ceramics teacher and their aunt, the dates, the unit number, the order number, the courier's charge (13% of the
 * pendant at 1.39 Canadian dollars to the US dollar, CA$23.13, and a CA$11.50 fee) and paying the tax through Orewild.
 */
export const jewelryTrackingCustomsAndAddressFixes: JourneyPage = {
  slug: "jewelry-tracking-customs-and-address-fixes",
  seo: {
    title: "Order tracking, address fixes and customs help, by chat and WhatsApp",
    description:
      "Crossword changes a mistyped address before you pack, follows the courier, and warns the buyer before customs asks the person it goes to for tax, with a way to pay it for them.",
  },
  h1: "Fix a mistyped address in time, and get the gift through customs",
  answer:
    "When a buyer mistypes an address, Crossword changes it in your site’s chat while your rules allow, before you pack. It follows your courier’s tracking, and when a parcel abroad reaches customs, it tells the buyer on WhatsApp or by text what the person it goes to will be asked to pay, and how to pay it for them, so the parcel isn’t refused.",
  moment: {
    trigger: "On a Wednesday morning, the pendant a ceramics teacher in Denver sent their aunt in Ottawa reaches customs in Canada.",
    state: "They don’t know the courier will ask their aunt to pay before it delivers, or that an unpaid parcel comes back with no refund.",
    step: 3,
  },
  demo: {
    kind: "pdp",
    product: "orewild-river-pendant",
    badges: ["Set by hand"],
    // No on-page component in this journey: the buyer asks in the chat, on the order's confirmation.
    inline: { title: "" },
    // The buyer chose WhatsApp for updates at checkout; the board's messages go there.
    app: "whatsapp",
    // Orewild's checkout to Canada, as on the international delivery page, with the order placed: Standard, and the
    // switch to prepay duties and taxes left off.
    checkout: {
      address: "Ruth · Ottawa, Canada",
      methods: [
        { label: "Standard", note: "5 to 8 business days, tracked", price: 18 },
        { label: "Express", note: "2 to 3 business days, tracked", price: 38 },
      ],
      packing: "Packed in Denver in 1 to 2 business days",
      packingIcon: "box",
      options: [
        { label: "Card", note: "Credit or debit", icon: "card" },
        { label: "Apple Pay", note: "With Face ID or Touch ID", icon: "wallet" },
        { label: "PayPal", note: "Log in to your account", icon: "account" },
      ],
      placed: {
        order: "OW-31702",
        lines: [
          "Paid $146 by card",
          "Standard to Ottawa: Dec 10 to 15",
          "Duties and taxes: due at her door",
          "Her address can change until 9:04 AM",
          "Tracking by text once it ships",
        ],
      },
    },
    placeholder: "Type an order number or a question",
    starters: ["Track my order", "Change the address", "Held at customs"],
    note: "Packed in Denver in 1 to 2 business days",
    // The words that change when the messages come by WhatsApp (see forApp): the choices there are buttons.
    whatsapp: {
      steps: {
        2: {
          agent:
            "Done: it now goes to **unit\u00a01804**, and I’ve told our studio. We pack it by Thursday, with the new unit on the label, and send you the tracking on WhatsApp.",
        },
        3: {
          caption:
            "On Wednesday the 9th, the pendant reaches customs in Canada. Orewild messages them on WhatsApp: before it delivers, the courier will ask their aunt for CA$34.63, Ontario’s 13% sales tax and its fee, and a parcel she refuses or leaves unpaid comes back with no refund.",
        },
        4: {
          caption:
            "They tap Pay it for her. Pay the sales tax here, $16.64, the chat says, and Orewild pays the courier for her, its fee too, so she has nothing to pay at her door.",
        },
        5: {
          caption:
            "They tap Pay $16.64 and pay on Orewild’s page, and Orewild pays the courier. On Thursday, the pendant reaches unit 1804, nine days before her birthday, with nothing to pay at her door.",
        },
      },
      placed: [
        "Paid $146 by card",
        "Standard to Ottawa: Dec 10 to 15",
        "Duties and taxes: due at her door",
        "Her address can change until 9:04 AM",
        "Tracking on WhatsApp once it ships",
      ],
    },
    // The hero's loop: the unit changed in the chat, the message from customs, then the way to pay it for her.
    loop: { steps: [2, 3, 4], pace: 0.75 },
    // The still frame: the message from customs, with the tracking.
    poster: 3,
    steps: [
      {
        caption:
          "At 9:04 PM on a Tuesday, a ceramics teacher in Denver’s Berkeley pays $146 for Orewild’s River Pendant, gold vermeil with a labradorite, sent by Standard to their aunt in Ottawa for her birthday on the 19th. The confirmation says duties and taxes are due at her door, and her address can change until 9:04 AM.",
        page: { screen: "checkout", placed: true },
        time: "9:04 PM",
        hold: 2600,
      },
      {
        caption:
          "They wonder if they typed her unit right, and tap Change the address over the chat button. They have until 9:04 AM, the chat says, as the pendant isn’t packed yet, and the order says unit 1408.",
        tap: "Change the address",
        shopper: "Change the address",
        agent:
          "Sure. You have until **9:04\u00a0AM** tomorrow, 12 hours after your order, and we haven’t packed it yet. It’s set to go to **unit\u00a01408** at her address in Ottawa. What should it be?",
        page: { panel: "open" },
        time: "9:05 PM",
        hold: 3400,
      },
      {
        caption:
          "Her unit is 1804: they swapped two numbers. The chat changes it on the order and tells Orewild’s studio, which packs the pendant by Thursday with the right unit on the label.",
        shopper: "Her unit is 1804, not 1408. I swapped the numbers.",
        agent:
          "Done: it now goes to **unit\u00a01804**, and I’ve told our studio. We pack it by Thursday, with the new unit on the label, and text you the tracking.",
        card: { type: "fit", title: "Her address", rows: [["Was", "Unit 1408, Ottawa"], ["Now", "Unit 1804, Ottawa"]], verdict: "Changed before packing" },
        time: "9:06 PM",
        hold: 4000,
      },
      {
        caption:
          "On Wednesday the 9th, the pendant reaches customs in Canada. Orewild texts them: before it delivers, the courier will ask their aunt for CA$34.63, Ontario’s 13% sales tax and its fee, and a parcel she refuses or leaves unpaid comes back with no refund.",
        agent:
          "Your aunt’s pendant is at customs in Canada. The courier will ask her for **CA$34.63** before delivering it: Ontario’s 13% sales tax and its fee. If she refuses it or doesn’t pay, it comes back to us, and we can’t refund it. Want to pay it for her?",
        card: {
          type: "track",
          title: "Order OW-31702",
          product: "orewild-river-pendant",
          steps: [
            ["Shipped from Denver", "Dec\u00a03"],
            ["At customs in Canada", "Dec\u00a09"],
            ["Delivered", "Dec\u00a010 to 15"],
          ],
          at: 1,
          lines: [],
        },
        chips: ["Pay it for her", "Tell her what to do"],
        page: { screen: "messages", panel: "closed" },
        day: "Wednesday",
        time: "10:05 AM",
        hold: 4600,
      },
      {
        caption:
          "They reply 1, to pay it for her. Pay the sales tax here, $16.64, the chat says, and Orewild pays the courier for her, its fee too, so she has nothing to pay at her door.",
        shopper: "1",
        agent:
          "Pay her sales tax here, **$16.64**, and we’ll pay the courier for her, its fee too. She’ll have nothing to pay at her door, and it can reach her tomorrow.",
        link: { title: "Her sales tax on OW-31702", product: "orewild-river-pendant", button: "Pay $16.64" },
        time: "10:08 AM",
        hold: 4000,
      },
      {
        caption:
          "They tap the link and pay $16.64 on Orewild’s page, and Orewild pays the courier. On Thursday, the pendant reaches unit 1804, nine days before her birthday, with nothing to pay at her door.",
        tap: "Her sales tax on OW-31702",
        agent: "The courier delivered your aunt’s pendant to **unit\u00a01804** this afternoon, with nothing for her to pay.",
        day: "Thursday",
        time: "12:40 PM",
        hold: 3000,
      },
    ],
  },
  value: {
    shopper: [
      "A mistyped address fixed in the chat, before the parcel is packed.",
      "Where the parcel is, without having to ask.",
      "What customs will ask the person it goes to, before they’re asked, with a way to pay it for them.",
    ],
    brand: [
      "Fewer parcels sent to the wrong door, or back from customs with no sale.",
      "Address changes made inside your window, with your studio told.",
      "Fewer “where is my order?” and customs tickets for your team.",
    ],
  },
  steps: [
    {
      title: "It changes the address in time",
      body: "Until your window closes, 12 hours here, and while the order isn’t packed, a buyer can change the address in the chat. It updates the order and tells your team.",
    },
    {
      title: "It follows the courier",
      body: "It reads your courier’s tracking as each scan comes in, and shows the steps in the chat, on WhatsApp or by text.",
    },
    {
      title: "It warns before customs asks",
      body: "When a parcel abroad reaches customs with tax or duties due, the buyer hears first: how much, from the courier’s notice, and your rule on refused parcels, with a way to pay it.",
    },
    {
      title: "It hands off the rest",
      body: "A change after packing or a parcel held for papers goes to your team, and a damaged piece to the warranty and returns specialist, each with the order.",
    },
  ],
  agents: {
    cluster: "after",
    specialist: "Order tracking concierge",
    role: "Changes an address while your window allows, follows the courier and tells the buyer what customs will ask, in your site’s chat, on WhatsApp or by text.",
    partners: [
      {
        name: "Escalation agent",
        role: "Takes an address change after packing, or a parcel stuck at customs, to a person on your team through your helpdesk.",
      },
      {
        name: "Warranty and returns specialist",
        role: "Takes over when a parcel arrives damaged or a piece is missing.",
      },
    ],
  },
  voices: {
    ask: "Will she have to pay anything when it arrives?",
    replies: [
      {
        brand: "orewild",
        text: "Only if the duties weren’t paid at checkout. Then the courier asks her for Canada’s sales tax and its fee before it delivers, and I’ll tell you first. Pay the tax here, and we’ll cover the fee.",
      },
      {
        brand: "keepside",
        text: "Probably. Orders abroad go by post, so any duties or taxes are due when it’s delivered. I’ll message you when it reaches customs, so she isn’t surprised.",
      },
      {
        brand: "arvell",
        text: "No. Orders abroad ship with duties and taxes in your total, so she pays nothing at the door. Someone will need to sign for it.",
      },
    ],
  },
  setup: {
    entry: {
      where: "The chat on your site, the order confirmation included, and messages to your number on WhatsApp or by iMessage",
      when: [
        "Asks where an order is, or types an order number",
        "Asks to change the address after paying",
        "Has a parcel abroad at customs, with tax or duties due",
      ],
    },
    welcome: "Checking on an order? Share your order number or email, and I’ll check the tracking, or whether the address can still change.",
    starters: ["Track my order", "Change the address", "Held at customs"],
    proactive: [
      {
        when: "The buyer asks to change the address inside your window, before packing",
        says: "Sure. You have until 9:04 AM tomorrow, 12 hours after your order, and we haven’t packed it yet. It’s set to go to unit 1408 at her address in Ottawa. What should it be?",
      },
      {
        when: "A parcel abroad reaches customs with tax or duties due",
        says: "Your aunt’s pendant is at customs in Canada. The courier will ask her for CA$34.63 before delivering it: Ontario’s 13% sales tax and its fee. If she refuses it or doesn’t pay, it comes back to us, and we can’t refund it. Want to pay it for her?",
      },
      {
        when: "The buyer asks what to tell the person it goes to",
        says: "Tell her the courier will text or email her to pay CA$34.63 before it delivers, and that a parcel left unpaid comes back to us. If she’d rather not pay, you still can, here.",
      },
      {
        when: "The buyer asks to change the address after packing",
        says: "It’s packed, so I can’t change it here. I’ve passed it to our team, who can ask the courier to send it on, and they’ll message you today.",
      },
    ],
    goal: "The parcel reaches the right door with nothing to pay there, and the buyer never has to ask where it is.",
    handoff:
      "An address change after packing, or a parcel held at customs for papers or stuck there for two days, goes to a person on your team through the escalation agent, in your helpdesk, with the order and the courier’s updates. A parcel that arrives damaged or short goes to the warranty and returns specialist.",
    platforms: [
      "The chat on your site, on desktop and phone, the order confirmation included",
      "WhatsApp and iMessage, from your business number",
      "Email, for buyers who chose it for updates at checkout",
    ],
    data: [
      "Orders, with the address, when each was placed, and whether duties were paid at checkout",
      "Live tracking from your couriers, with customs notices and the charges due",
      "Your rules: how long an address can change, refused parcels, and who pays the courier’s fee",
    ],
    controls: [
      "How long after an order the address can change, and which changes go to your team",
      "Which tracking events send a message, and on which channel",
      "Whether buyers can pay the tax for the person it goes to, and who covers the courier’s fee",
      "Its tone, and the words it uses and avoids",
    ],
  },
  related: ["jewelry-international-delivery-and-duties", "apparel-order-tracking", "beauty-order-help"],
  faq: [
    {
      q: "How long can a buyer change the address?",
      a: "As long as your rules allow, and only before you pack: 12 hours here. Inside it, the chat changes the address on the order and tells your team. After it, the request goes to your team, who can ask the courier to send the parcel on.",
    },
    {
      q: "Can anyone change an address?",
      a: "Only the buyer. On the order confirmation, the chat already knows the order; anywhere else, the buyer gives the order number and a one-time code sent to the email or phone on the order.",
    },
    {
      q: "Where does the tracking come from?",
      a: "From your couriers’ own tracking, as each scan comes in, customs notices included. It works with the couriers you already use.",
    },
    {
      q: "What does it say about customs?",
      a: "When a parcel abroad reaches customs with tax or duties due, it tells the buyer what the courier will ask for, from the courier’s notice, and your rule on refused parcels, before the person it goes to is asked.",
    },
    {
      q: "Can the buyer pay for the person it goes to?",
      a: "If you allow it. The buyer pays you the tax, and you pay the courier, as for duties paid at checkout. Or the chat tells the buyer what the person it goes to should expect, so they can pass it on.",
    },
    {
      q: "Who gets messages?",
      a: "Only buyers who agreed at checkout to get updates on WhatsApp, by text or by email. Others see the same steps when they ask in the chat.",
    },
    {
      q: "How much work is setup for my team?",
      a: "With Managed Launch, Crossword’s team connects your orders and couriers, loads your rules on address changes, customs and refused parcels, writes the messages with you, tests the journey, then turns it on for a share of your buyers first. Your part is about 30 minutes a week.",
    },
  ],
};
