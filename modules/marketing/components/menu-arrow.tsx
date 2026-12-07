import { cn } from "@/lib/cn";

/** Figma's 13 × 10 ArrowRight (a 1.25px stroke), in the colour of the text it sits beside. */
export function MenuArrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0.625 0.625 13 10" fill="none" className={cn("h-[10px] w-[13px] shrink-0 overflow-visible", className)}>
      <path d="M.625 5.625h13m-5 5 5-5-5-5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
