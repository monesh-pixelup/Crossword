import { brands } from "../config/brands";
import { pages } from "../config/pages";
import { apparel } from "../config/summaries/apparel";
import { beauty } from "../config/summaries/beauty";
import { jewelry } from "../config/summaries/jewelry";
import { wellness } from "../config/summaries/wellness";
import { stages, verticals } from "../config/taxonomy";
import type { JourneyPage, JourneySummary } from "./types";

const stageOrder = new Map(stages.map((s, i) => [s.id, i]));
const verticalOrder = new Map(verticals.map((v, i) => [v.id, i]));
const refOrder = (ref: string) => ["TOFU", "MOFU", "BOFU", "OMNI", "POST"].indexOf(ref.slice(0, 4)) * 100 + Number(ref.slice(5));

/** Every journey, in the hub's order: by stage, then vertical, then the board's own order. */
export const journeys: JourneySummary[] = [...apparel, ...wellness, ...beauty, ...jewelry].sort(
  (a, b) =>
    stageOrder.get(a.stage)! - stageOrder.get(b.stage)! ||
    verticalOrder.get(a.vertical)! - verticalOrder.get(b.vertical)! ||
    refOrder(a.ref) - refOrder(b.ref),
);

const bySlug = new Map(journeys.map((j) => [j.slug, j]));

export const getJourney = (slug: string) => bySlug.get(slug);

export const getJourneyPage = (slug: string): JourneyPage | undefined => pages.get(slug);

/** Slugs of the journeys that have a page. */
export { pageSlugs } from "../config/pages/slugs";

export const hasPage = (slug: string) => pages.has(slug);

export const relatedJourneys = (page: JourneyPage) =>
  page.related.map((slug) => bySlug.get(slug)).filter((j): j is JourneySummary => Boolean(j));

/** What a journey card needs about its brand (the hub passes these to the client). */
export const brandBadge = (id: JourneySummary["brand"]) => {
  const b = brands[id];
  return { name: b.name, archetype: b.archetype, accent: b.palette.accent, ink: b.palette.ink, soft: b.palette.soft, mark: b.mark };
};

export type BrandBadge = ReturnType<typeof brandBadge>;
