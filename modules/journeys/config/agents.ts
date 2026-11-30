import type { VerticalId } from "../lib/types";

export type AgentCluster = { id: string; name: string; role: string };

/**
 * How each vertical's agents are set up, from the board's "agentic task force" tables: one brand agent over a few
 * clusters of specialists (apparel has five, the others four). The brand agent's voice and rules reach every reply;
 * each journey's specialist works inside one cluster. Plain names here; the board's IDs stay on the board.
 */
export const agentSetups: Record<VerticalId, { brand: { name: string; role: string }; clusters: AgentCluster[] }> = {
  apparel: {
    brand: {
      name: "Brand agent",
      role: "Speaks as the brand in every reply and holds its rules: tone, words to use and avoid, and what it may promise.",
    },
    clusters: [
      { id: "discover", name: "Discovery and style", role: "Helps new visitors find a style, from the first visit, an ad, a story or a video." },
      { id: "fit", name: "Fit, proof and policy", role: "Answers fit, authenticity and return questions on product pages, and compares models." },
      { id: "drops", name: "Drops and stores", role: "Runs launch queues, waitlists, store holds and in-store events." },
      { id: "checkout", name: "Checkout and delivery", role: "Settles delivery dates, payment and add-ons, and recovers carts and failed payments." },
      { id: "after", name: "After the order", role: "Tracks orders, handles exchanges and keeps in touch on WhatsApp." },
    ],
  },
  wellness: {
    brand: {
      name: "Brand and safety agent",
      role: "Speaks as the brand and holds its health rules in every reply: the required disclaimers, no claim it can’t back, never a diagnosis.",
    },
    clusters: [
      { id: "discover", name: "Discovery and goals", role: "Turns what a visitor feels, like poor sleep or low energy, into the right place to start." },
      { id: "proof", name: "Proof, fit and clinical questions", role: "Explains ingredients, formats and safety, sizes wearables and runs medical intake." },
      { id: "convert", name: "Plans, subscriptions and payment", role: "Sets up subscriptions people trust, cost per day, FSA and HSA cards and split payments." },
      { id: "care", name: "Habits and care", role: "Tracks orders and refills, and checks in on WhatsApp while the routine settles in." },
    ],
  },
  beauty: {
    brand: {
      name: "Brand agent",
      role: "Speaks as the brand and holds its rules in every reply: safety lines, what it may claim and which offers apply.",
    },
    clusters: [
      { id: "discover", name: "Discovery", role: "Meets visitors from ads, searches, articles and creators, and runs the match quizzes." },
      { id: "consult", name: "Shade, skin and safety", role: "Matches shades, reads ingredient lists, builds routines and calls in a person when needed." },
      { id: "convert", name: "Checkout and recovery", role: "Handles free-shipping goals, subscriptions, policies, split pay and cart reminders." },
      { id: "care", name: "Care, refills and reviews", role: "Handles orders and returns, teaches application, times refills and gathers reviews." },
    ],
  },
  jewelry: {
    brand: {
      name: "Brand agent",
      role: "Speaks as the brand and holds its rules in every reply: final-sale terms, warranty lines and which offers apply.",
    },
    clusters: [
      { id: "discover", name: "Discovery and gifting", role: "Meets visitors from ads, searches, stories and videos, and runs the gift finder." },
      { id: "consult", name: "Sizing, materials and custom", role: "Sizes rings and bracelets, explains metals and stones, builds charms and hands custom work to people." },
      { id: "convert", name: "Checkout, duties and policy", role: "Handles free shipping, final-sale rules, duties abroad, installments and cart reminders." },
      { id: "care", name: "Care, warranty and milestones", role: "Tracks orders, handles claims and repairs, teaches care and remembers the next occasion." },
    ],
  },
};
