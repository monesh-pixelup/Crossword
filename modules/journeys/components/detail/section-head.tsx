import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";

type SectionHeadProps = {
  /** The headline's id, which labels the section. */
  id: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  /** The swash capital's colour: the journey's stage colour. */
  accent: string;
  /** The ground the eyebrow sits on. */
  surface?: "cream" | "sand";
  className?: string;
};

/**
 * A journey page section's head: the engraved eyebrow over the headline, Crimson ExtraLight 44 (34 below 768px) after
 * a Parisienne capital in the stage's colour, as the hub's stage headings, and a line of copy under it.
 */
export function SectionHead({ id, eyebrow, title, intro, accent, surface = "cream", className }: SectionHeadProps) {
  return (
    <div className={cn("flex flex-col items-start gap-5", className)}>
      <Eyebrow surface={surface}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="pt-[0.22em] font-serif text-[44px] leading-[1.02] font-extralight tracking-[-0.04em] text-balance text-ink max-md:text-[34px]"
      >
        <span className="font-script text-[1.3em] leading-0 font-normal tracking-normal" style={{ color: accent }}>
          {title[0]}
        </span>
        {title.slice(1)}
      </h2>
      {intro && (
        <p className="max-w-[640px] font-sans text-base leading-6 tracking-[-0.32px] text-ink-muted max-md:text-[15px] max-md:leading-[22px] max-md:tracking-[-0.3px]">
          {intro}
        </p>
      )}
    </div>
  );
}

/** A small caps label over a value (the hero's facts, the moment's two lines, the setup lists). */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("font-sans text-[11.5px] leading-4 font-semibold tracking-[0.12em] text-label-olive uppercase", className)}>
      {children}
    </span>
  );
}
