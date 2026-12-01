/**
 * The journeys that have a page of their own, one file each in this folder (<slug>.ts). The proxy reads this list alone
 * to give every other /journeys/<slug> a real 404, so it stays apart from the pages' content; index.ts stops the build
 * if it doesn't name exactly the pages registered there.
 */
export const pageSlugs: readonly string[] = [
  "apparel-size-fit-advisor",
  "apparel-compare-two-sneakers",
  "apparel-authenticity-proof",
  "apparel-final-sale-explained",
  "apparel-sold-out-size-waitlist",
  "apparel-reserve-in-store",
  "apparel-four-hour-store-hold",
  "apparel-complete-the-look",
  "apparel-sneaker-care-add-on",
  "apparel-delivery-date-by-zip-code",
  "apparel-cart-reminder-text",
  "apparel-order-tracking",
  "apparel-size-exchange",
  "apparel-care-tips-and-drops",
  "apparel-pay-at-pickup",
  "apparel-split-payments",
  "apparel-failed-payment-recovery",
  "apparel-store-events-and-cafe",
  "apparel-narrow-the-collection",
  "apparel-shop-by-aesthetic",
  "apparel-video-review-to-product",
  "apparel-drop-day-queue",
  "apparel-first-visit-taste-finder",
  "apparel-ad-matched-landing-page",
  "apparel-shop-the-story",
  "wellness-goal-finder",
  "wellness-ad-matched-landing-page",
  "wellness-symptom-search",
  "wellness-coffee-alternative",
  "wellness-habit-support-welcome",
  "wellness-doctor-led-weight-care",
  "wellness-routine-builder",
];
