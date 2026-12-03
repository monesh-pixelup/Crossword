import type { Metadata } from "next";
import { TermsBody } from "@/modules/legal/components/terms-body";
import { TermsHero } from "@/modules/legal/components/terms-hero";

const title = "Terms of Service";
const description =
  "The terms that govern access to and use of Crossword, including fees and payments, customer data, AI outputs, liability and the Shopify app.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/legal/terms-of-service" },
  // The layout leaves og:title and og:description out (each page's own <title> and description stand in), but the Site
  // checks (scripts/checks) ask a new page for them, and for a canonical link.
  openGraph: { type: "website", siteName: "Crossword", title: `${title} · Crossword`, description },
};

/**
 * Page · Terms of Service, in the Privacy Policy's layout: the hero, then the terms beside their contents. No hero
 * curtain (`data-no-curtain`, as the other inner pages): the hero scrolls away with the page instead of the terms
 * sliding up over it.
 */
export default function TermsPage() {
  return (
    <main data-no-curtain>
      <TermsHero />
      <TermsBody />
    </main>
  );
}
