import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SITE_URL } from "@/modules/blog/lib/site";
import { DetailHero, DetailHeroSkeleton, type Crumb } from "@/modules/journeys/components/detail/detail-hero";
import { HowSection } from "@/modules/journeys/components/detail/how-section";
import { JourneySchema } from "@/modules/journeys/components/detail/journey-schema";
import { MomentSection } from "@/modules/journeys/components/detail/moment-section";
import { FaqSection, RelatedSection } from "@/modules/journeys/components/detail/related-section";
import { SetupSection } from "@/modules/journeys/components/detail/setup-section";
import { ShopperView } from "@/modules/journeys/components/detail/shopper-view";
import { ValueSection } from "@/modules/journeys/components/detail/value-section";
import { VoicesSection } from "@/modules/journeys/components/detail/voices-section";
import { brands } from "@/modules/journeys/config/brands";
import { detail } from "@/modules/journeys/config/detail";
import { stageColors } from "@/modules/journeys/config/hub";
import { verticalLabel } from "@/modules/journeys/config/taxonomy";
import { getJourney, getJourneyPage, pageSlugs, relatedJourneys } from "@/modules/journeys/lib/catalog";
import { PilotCta } from "@/modules/managed-launch/components/pilot/pilot-cta";

/** Every journey page is written into the code (modules/journeys/config/pages), so all of them are built ahead of time. */
export function generateStaticParams() {
  return pageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/journeys/[slug]">): Promise<Metadata> {
  const page = getJourneyPage((await params).slug);
  if (!page) return {};
  const url = `${SITE_URL}/journeys/${page.slug}`;
  // Its share image carries its headline (drawn by scripts/og/og-images.mjs).
  const image = { url: `/og/journeys/${page.slug}.png`, width: 1200, height: 630, alt: `Crossword · Shopper journeys: ${page.h1}` };
  return {
    title: page.seo.title,
    description: page.seo.description,
    alternates: { canonical: `/journeys/${page.slug}` },
    openGraph: { title: page.seo.title, description: page.seo.description, type: "article", url, images: [image] },
    twitter: { card: "summary_large_image", title: page.seo.title, description: page.seo.description, images: [image] },
  };
}

/**
 * /journeys/<slug> (issue #32): one journey, in the order the issue sets out. The hero (a headline brands would
 * search, an answer that stands alone, the demo on a loop), the moment it starts, the demo step by step with its
 * transcript, what each side gets, how it works and where its specialist sits, the same answer in three brands'
 * voices, the setup as the journey editor shows it, related journeys and the questions brands ask. As on a journal
 * post, the slug is read inside a Suspense boundary, so a navigation shows the page's shell at once: the hero's frame,
 * at least a screen tall, until the journey comes in.
 */
export default function JourneyDetailPage({ params }: PageProps<"/journeys/[slug]">) {
  return (
    <main data-no-curtain>
      <Suspense fallback={<DetailHeroSkeleton />}>
        <Journey params={params} />
      </Suspense>
      <PilotCta />
    </main>
  );
}

async function Journey({ params }: Pick<PageProps<"/journeys/[slug]">, "params">) {
  const { slug } = await params;
  const page = getJourneyPage(slug);
  const summary = getJourney(slug);
  if (!page || !summary) notFound();

  const accent = stageColors[summary.stage];
  const crumbs: Crumb[] = [
    { name: detail.crumbs.home, href: "/" },
    { name: detail.crumbs.journeys, href: "/journeys" },
    { name: verticalLabel(summary.vertical), href: `/journeys?vertical=${summary.vertical}` },
    { name: summary.title },
  ];

  return (
    <>
      <JourneySchema page={page} crumbs={crumbs} />
      <DetailHero summary={summary} page={page} crumbs={crumbs} accent={accent} />
      <MomentSection summary={summary} page={page} accent={accent} />
      <ShopperView demo={page.demo} brand={brands[summary.brand]} accent={accent} />
      <ValueSection value={page.value} accent={accent} />
      <HowSection page={page} vertical={summary.vertical} accent={accent} />
      <VoicesSection voices={page.voices} accent={accent} />
      <SetupSection summary={summary} page={page} accent={accent} />
      <RelatedSection related={relatedJourneys(page)} accent={accent} />
      <FaqSection faq={page.faq} accent={accent} />
    </>
  );
}
