import { Rails } from "@/modules/marketing/components/rails";
import { brands } from "../../config/brands";
import { detail } from "../../config/detail";
import type { JourneyPage, JourneySummary } from "../../lib/types";
import { DemoCrop } from "../demo/journey-demo";
import { forApp, momentCrop } from "../demo/script";
import { Label, SectionHead } from "./section-head";

/**
 * The moment the journey starts: what sets it off and where the shopper's head is, each on a rule in the stage's
 * colour, beside a close-up of the page at that step (the demo's buying column, or the chat when it's open, enlarged).
 * The caption is the step's, in the demo's own app, as the close-up shows it.
 */
export function MomentSection({ summary, page, accent }: { summary: JourneySummary; page: JourneyPage; accent: string }) {
  const { moment, demo } = page;
  const lines = [
    { label: detail.moment.trigger, text: moment.trigger },
    { label: detail.moment.state, text: moment.state },
  ];

  return (
    <section aria-labelledby="journey-moment" className="relative bg-cream pt-(--section-pad)">
      <Rails />
      <div className="grid content-width items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHead id="journey-moment" eyebrow={detail.moment.eyebrow} title={detail.moment.title} accent={accent} />
          <dl className="flex flex-col gap-8">
            {lines.map((l) => (
              <div key={l.label} className="flex flex-col gap-2.5 border-l-2 pl-6" style={{ borderColor: accent }}>
                <dt>
                  <Label>{l.label}</Label>
                </dt>
                <dd className="font-serif text-[25px] leading-[31px] font-light tracking-[-0.02em] text-ink max-md:text-[22px] max-md:leading-[28px]">
                  {l.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_0.5px_var(--color-engraved),0_30px_60px_-30px_rgba(20,20,20,0.35)]">
            <DemoCrop demo={demo} brandId={summary.brand} device="desktop" index={moment.step} crop={momentCrop(demo, moment.step, brands[summary.brand])} />
          </div>
          <figcaption className="font-sans text-[13.5px] leading-5 text-ink-muted">{forApp(demo).steps[moment.step].caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
