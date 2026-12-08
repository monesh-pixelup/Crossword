import { CheckIcon, StorefrontIcon, UserIcon } from "@phosphor-icons/react/ssr";
import { GiltPanel } from "@/modules/dynamic-landing-pages/components/shared/livery";
import { Rails } from "@/modules/marketing/components/rails";
import { detail } from "../../config/detail";
import type { JourneyPage } from "../../lib/types";
import { SectionHead } from "./section-head";

/**
 * What each side gets: the shopper's gains on a paper card, the brand's on a forest livery panel beside it, each a
 * short list with checks. No figures: the journeys aren't measured yet, so the page claims none.
 */
export function ValueSection({ value, accent }: { value: JourneyPage["value"]; accent: string }) {
  return (
    <section aria-labelledby="journey-value" className="relative bg-cream pt-(--section-pad)">
      <Rails />
      <div className="flex content-width flex-col gap-10 max-md:gap-8">
        <SectionHead id="journey-value" eyebrow={detail.value.eyebrow} title={detail.value.title} accent={accent} />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-7 bg-[#fffdf6] p-10 shadow-[inset_0_0_0_0.5px_var(--color-engraved)] max-md:p-6">
            <h3 className="flex items-center gap-3 font-serif text-[28px] leading-8 font-light tracking-[-0.03em] text-ink max-md:text-[24px]">
              <span className="grid size-10 place-items-center rounded-full bg-sand text-ink-soft">
                <UserIcon aria-hidden size={20} />
              </span>
              {detail.value.shopper}
            </h3>
            <List items={value.shopper} check={accent} text="text-ink-soft" />
          </div>
          <GiltPanel tone="forest" className="p-10 text-cream max-md:p-6">
            <div className="relative flex flex-col gap-7">
              <h3 className="flex items-center gap-3 font-serif text-[28px] leading-8 font-light tracking-[-0.03em] text-cream max-md:text-[24px]">
                <span className="grid size-10 place-items-center rounded-full bg-cream/10 text-gold">
                  <StorefrontIcon aria-hidden size={20} />
                </span>
                {detail.value.brand}
              </h3>
              <List items={value.brand} check="var(--color-gold)" text="text-cream/85" />
            </div>
          </GiltPanel>
        </div>
      </div>
    </section>
  );
}

function List({ items, check, text }: { items: string[]; check: string; text: string }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item} className={`flex gap-3.5 font-sans text-base leading-6 tracking-[-0.2px] ${text} max-md:text-[15px] max-md:leading-[23px]`}>
          <CheckIcon aria-hidden size={18} weight="bold" className="mt-[3px] shrink-0" style={{ color: check }} />
          {item}
        </li>
      ))}
    </ul>
  );
}
