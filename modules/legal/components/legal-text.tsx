import type { ReactNode } from "react";

/*
 * The pieces the legal pages' text is set in, from Figma "Privacy" (1662:8194 → 1667:9218): Geist Light 16/24 copy,
 * Crimson 22 caps sub-heads (h3), lettered lists, and each numbered section (Tangerine numeral, Parisienne swash and
 * Crimson Light 32, an h2) 40px from a black/20 rule. Medium-weight text is a lead-in; underlined maroon text is a link.
 */

const copy = "[word-break:break-word] font-sans font-light leading-[24px] relative shrink-0 text-[16px] text-black tracking-[-0.32px] w-full";

/** A paragraph of copy. */
export function P({ children }: { children: ReactNode }) {
  return <p className={copy}>{children}</p>;
}

/** A lead-in, such as a clause's title, in Geist Medium. */
export function B({ children }: { children: ReactNode }) {
  return <span className="font-medium">{children}</span>;
}

/** An underlined maroon link. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-sans font-normal leading-[24px] text-[#7d0034] underline hover:opacity-70"
    >
      {children}
    </a>
  );
}

/** A sub-head (Crimson 22 caps) 4px over its copy. */
export function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <h3 className="[word-break:break-word] font-serif font-normal leading-[1.1] relative shrink-0 text-[#141414] text-[22px] tracking-[-1.1px] uppercase w-full">
        {title}
      </h3>
      {children}
    </div>
  );
}

/** A lettered list: each Item's letter, such as "(a)", in a 24px column beside its text. */
export function Lettered({ children }: { children: ReactNode }) {
  return (
    <ul className="[word-break:break-word] flex flex-col gap-[8px] font-sans font-light leading-[24px] list-none relative shrink-0 text-[16px] text-black tracking-[-0.32px] w-full">
      {children}
    </ul>
  );
}

export function Item({ letter, children }: { letter: string; children: ReactNode }) {
  return (
    <li className="flex gap-[8px]">
      <span className="w-[24px] shrink-0">{letter}</span>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

/** A bulleted list of plain `<li>` items, its text set as the copy. */
export function Bullets({ children }: { children: ReactNode }) {
  return (
    <ul className="[word-break:break-word] font-sans font-light leading-[24px] list-disc pl-6 relative shrink-0 space-y-2 text-[16px] text-black tracking-[-0.32px] w-full">
      {children}
    </ul>
  );
}

/**
 * A numbered section: the rule, then its numeral and title (the first letter a swash) 24px over its blocks, 24px
 * apart. Its id (section-01, section-02, ...) is what the sidebar's contents link to. The title keeps to one line only
 * from 1280px: between 992 and 1279px the text column beside the contents is too narrow for the longer titles, which
 * ran past it and off the screen.
 */
export function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  const number = String(n).padStart(2, "0");
  return (
    <>
      <hr className="h-0 w-full shrink-0 border-0 border-t border-black/20" />
      <div className="flex flex-col items-start relative shrink-0 w-full scroll-mt-[112px]" id={`section-${number}`}>
        <div className="flex flex-col items-start pb-[24px] relative shrink-0 w-full">
          <div className="[word-break:break-word] flex gap-[16px] items-center relative shrink-0 w-full xl:whitespace-nowrap max-md:items-baseline">
            <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-calligraphy leading-[1.1] not-italic relative shrink-0 text-[#353535] text-[48px] max-md:text-[40px] tracking-[-2.4px]">
              {number}
            </p>
            <h2 className="font-serif font-light leading-[0] relative min-w-0 xl:shrink-0 text-[#040404] text-[0px] tracking-[-1.28px]">
              <span className="font-script leading-[1.18] not-italic text-[#141414] text-[53px] max-md:text-[42px]">{title[0]}</span>
              <span className="leading-[1.1] text-[32px] max-md:text-[26px]">{title.slice(1)}</span>
            </h2>
          </div>
        </div>
        <div className="flex flex-col gap-[24px] items-start relative shrink-0 w-full">{children}</div>
      </div>
    </>
  );
}
