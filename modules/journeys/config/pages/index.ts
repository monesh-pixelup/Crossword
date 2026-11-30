import type { JourneyPage } from "../../lib/types";
import { apparelSizeFitAdvisor } from "./apparel-size-fit-advisor";

/**
 * The journeys that have a page of their own, by slug. A journey without one is listed on /journeys but not linked;
 * each page is written and checked on its own, then added here.
 */
export const pages: Record<string, JourneyPage> = Object.fromEntries([apparelSizeFitAdvisor].map((p) => [p.slug, p]));
