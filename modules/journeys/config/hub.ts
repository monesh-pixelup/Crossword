import type { StageId } from "../lib/types";

/** Copy for /journeys, the library of every journey. */
export const hub = {
  seo: {
    title: "Shopper journeys",
    description:
      "Every moment where a shopper hesitates, from the first visit to the next order, and what Crossword does at each one. Search 106 journeys across apparel, wellness, beauty and jewelry.",
  },
  hero: {
    initial: "E",
    lines: ["very shopper journey,", "mapped"],
    copy: (count: number) =>
      `${count} moments where shoppers hesitate, from the first visit to the next order, and what Crossword does at each one.`,
  },
  finder: {
    eyebrow: "The library",
    searchLabel: "Search journeys",
    searchPlaceholder: "Search: try “size”, “WhatsApp” or “gift”",
    filters: { vertical: "Vertical", stage: "Stage", channel: "Channel" },
    all: "All",
    clear: "Clear filters",
    count: (shown: number, total: number) => (shown === total ? `${total} journeys` : `${shown} of ${total} journeys`),
    empty: "No journey matches all of that. Try fewer words, or clear a filter.",
    stage: (n: number) => `Stage ${String(n).padStart(2, "0")}`,
    stageCount: (n: number) => (n === 1 ? "1 journey" : `${n} journeys`),
  },
  card: {
    shopper: "The shopper",
    crossword: "Crossword",
    open: "See the journey",
  },
};

/** Each stage's colour: the bar along the foot of its cards, and its heading's swash. */
export const stageColors: Record<StageId, string> = {
  discovery: "#004c27",
  consideration: "#462160",
  checkout: "#7d0034",
  "post-purchase": "#766640",
  retention: "#33322f",
};
