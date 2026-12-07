import type { ReactNode } from "react";
import { PolicyContents } from "./policy-contents";

/**
 * A legal page's body (Figma "Privacy" body 1662:7713, shared by the Privacy Policy and the Terms of Service): the
 * 313px sidebar 40px down at the page's edge, a #ccc rule 56px after it (at 449px) running the section's height, and
 * 88px past the rule the 797px text, 40px down with 86px under it. Below 992px the contents sit above the text, without
 * the rule. `sections` are the sidebar's contents, one per numbered section of the text (section-01, section-02, ...).
 */
export function LegalBody({
  label,
  updated,
  summary,
  sections,
  children,
}: {
  label: string;
  updated?: string;
  summary: string;
  sections: string[];
  children: ReactNode;
}) {
  return (
    <section aria-label={label} className="relative bg-cream">
      <div className="grid content-width grid-cols-1 gap-y-12 lg:grid-cols-[313px_minmax(0,1fr)] lg:gap-x-14 lg:gap-y-0">
        <div className="pt-10 lg:sticky lg:top-[72.5px] lg:self-start lg:pb-10">
          <PolicyContents updated={updated} summary={summary} sections={sections} />
        </div>
        <div className="min-w-0 pb-16 lg:border-l lg:border-[#ccc] lg:pt-10 lg:pb-[86px] lg:pl-[88px]">
          <div className="max-w-[797px]">{children}</div>
        </div>
      </div>
    </section>
  );
}
