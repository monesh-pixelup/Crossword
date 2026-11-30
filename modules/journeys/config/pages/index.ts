import type { JourneyPage } from "../../lib/types";
import { apparelAuthenticityProof } from "./apparel-authenticity-proof";
import { apparelCompareTwoSneakers } from "./apparel-compare-two-sneakers";
import { apparelSizeFitAdvisor } from "./apparel-size-fit-advisor";
import { pageSlugs } from "./slugs";

/**
 * The journeys that have a page of their own, by slug. A journey without one is listed on /journeys but not linked;
 * each page is written and checked on its own, then added here and to slugs.ts.
 */
export const pages = new Map<string, JourneyPage>([apparelSizeFitAdvisor, apparelCompareTwoSneakers, apparelAuthenticityProof].map((p) => [p.slug, p]));

// The proxy 404s any journey address slugs.ts doesn't name, so a page missing from it would never be seen.
if (pageSlugs.length !== pages.size || pageSlugs.some((slug) => !pages.has(slug))) {
  throw new Error("modules/journeys/config/pages/slugs.ts must name exactly the pages registered in pages/index.ts");
}
