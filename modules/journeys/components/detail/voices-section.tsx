import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Rails } from "@/modules/marketing/components/rails";
import { brands } from "../../config/brands";
import { detail } from "../../config/detail";
import type { JourneyPage } from "../../lib/types";
import { BrandMark, Wordmark } from "../art/brand-mark";
import { SectionHead } from "./section-head";

/**
 * One answer, three voices: the shopper's question put to the vertical's three brands, each card drawn in that
 * brand's chat (its colours and logo, the question in its accent, the answer on white), with the voice its
 * brand agent is given underneath.
 */
export function VoicesSection({ voices, accent }: { voices: JourneyPage["voices"]; accent: string }) {
  return (
    <section aria-labelledby="journey-voices" className="relative bg-cream pt-(--section-pad)">
      <Rails />
      <div className="flex content-width flex-col gap-10 max-md:gap-8">
        <SectionHead id="journey-voices" eyebrow={detail.voices.eyebrow} title={detail.voices.title} intro={detail.voices.intro} accent={accent} />
        {/* Below 1024px the three cards sit in a row that scrolls sideways, the next one peeking in. */}
        <ul className="grid gap-6 max-lg:-mx-(--page-pad) max-lg:flex max-lg:snap-x max-lg:snap-mandatory max-lg:gap-4 max-lg:overflow-x-auto max-lg:px-(--page-pad) max-lg:pb-2 max-lg:[scrollbar-width:none] lg:grid-cols-3">
          {voices.replies.map((reply) => {
            const brand = brands[reply.brand];
            const vars = { "--v-ink": brand.palette.ink, "--v-accent": brand.palette.accent, "--v-paper": brand.palette.paper } as CSSProperties;
            return (
              <li
                key={reply.brand}
                style={vars}
                className="flex flex-col overflow-hidden rounded-[20px] bg-(--v-paper) font-dm-sans shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)] max-lg:w-[min(84%,400px)] max-lg:shrink-0 max-lg:snap-start max-lg:scroll-ml-(--page-pad)"
              >
                {/* As tall as the tallest logo (a mark stacked over the name), so the three chats start level. */}
                <div className="flex min-h-[88px] items-center gap-3 bg-(--v-ink) px-5 py-4 text-white">
                  {/* A brand's own logo carries its mark. */}
                  {!brand.logo && <BrandMark brand={brand} size={32} />}
                  <span className={cn("flex min-w-0 flex-col items-start", brand.logo && "gap-1.5")}>
                    <Wordmark brand={brand} size={16} onDark />
                    <span className="text-[12px] leading-4 text-white/60">{brand.archetype}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 px-5 pt-6 pb-5">
                  <p className="max-w-[85%] self-end rounded-[18px] rounded-br-[6px] bg-(--v-accent) px-4 py-2.5 text-[14px] leading-5 text-white">{voices.ask}</p>
                  <p className="max-w-[92%] rounded-[18px] rounded-bl-[6px] bg-white px-4 py-3 text-[15px] leading-[22px] text-(--v-ink) shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
                    {reply.text}
                  </p>
                  <p className="mt-auto border-t border-black/10 pt-4 text-[12.5px] leading-[18px] text-(--v-ink)/70">
                    <span className="font-semibold text-(--v-ink)">{detail.voices.voice}: </span>
                    {brand.voice}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
