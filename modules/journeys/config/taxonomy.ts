import type { ChannelId, StageId, VerticalId } from "../lib/types";

/** The four verticals on Payal's board, in the order Anant listed them on #32. */
export const verticals: { id: VerticalId; label: string; short: string; blurb: string }[] = [
  {
    id: "apparel",
    label: "Apparel & fashion",
    short: "Apparel",
    blurb: "Sneakers, streetwear and fashion, where fit, drops and authenticity decide the sale.",
  },
  {
    id: "wellness",
    label: "Health & wellness",
    short: "Wellness",
    blurb: "Supplements, health devices and doctor-led care, where proof and safety come first.",
  },
  {
    id: "beauty",
    label: "Beauty & personal care",
    short: "Beauty",
    blurb: "Makeup, skincare, hair care and tools, where shade, skin type and ingredients decide the sale.",
  },
  {
    id: "jewelry",
    label: "Jewelry & accessories",
    short: "Jewelry",
    blurb: "Charms, demi-fine and fine jewelry, where sizing, metals and gifting decide the sale.",
  },
];

/** The customer lifecycle stages, in order. The board's TOFU, MOFU and BOFU map to the first three. */
export const stages: { id: StageId; label: string; blurb: string }[] = [
  { id: "discovery", label: "Discovery", blurb: "The first visit: from an ad, a search, a video or no clue at all." },
  { id: "consideration", label: "Consideration & comparison", blurb: "Questions about fit, proof and choice on product and collection pages." },
  { id: "checkout", label: "Cart & checkout", blurb: "Doubts about delivery, payment and policies, and carts left behind." },
  { id: "post-purchase", label: "Post-purchase", blurb: "Tracking, returns, setup and care once the order is placed." },
  { id: "retention", label: "Retention & win-back", blurb: "Refills, reviews, repairs and the reasons to come back." },
];

export const channels: { id: ChannelId; label: string }[] = [
  { id: "website-chat", label: "Website chat" },
  { id: "on-page", label: "On-page" },
  { id: "landing-page", label: "Landing page" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "sms", label: "SMS" },
  { id: "email", label: "Email" },
  { id: "in-store", label: "In store" },
];

export const verticalLabel = (id: VerticalId) => verticals.find((v) => v.id === id)!.label;
export const stageLabel = (id: StageId) => stages.find((s) => s.id === id)!.label;
export const channelLabel = (id: ChannelId) => channels.find((c) => c.id === id)!.label;
