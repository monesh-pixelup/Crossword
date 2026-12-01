import { type CSSProperties, Fragment } from "react";
import { cn } from "@/lib/cn";
import { boldParts } from "./script";

/** Pieces the demo's screens, Crossword's on-page component, its chat and its cards all draw with. */

export type Device = "desktop" | "phone";

/** The font Crossword's widget sets its words in (the chat, and the pieces it sets into a store's pages). */
export const widgetFont: CSSProperties = { fontFamily: '-apple-system, "system-ui", "SF Pro Text", "SF Pro Display", system-ui, "Segoe UI", Roboto, sans-serif' };

/** The pointer (desktop) or a fingertip (phone) on whatever is being tapped or hovered. */
export function Pointer({ device, pressing = false }: { device: Device; pressing?: boolean }) {
  if (device === "phone") {
    return (
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-10 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/15 ring-2 ring-white/70 motion-safe:animate-[jd-press_700ms_ease-out]" />
    );
  }
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 24"
      className={cn("pointer-events-none absolute top-[55%] left-[60%] z-10 h-[22px] w-[18px] drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]", pressing && "motion-safe:animate-[jd-click_700ms_ease-out]")}
    >
      <path d="M2 1.5v18l4.6-4.4 3 6.6 3-1.4-3-6.4h6.4Z" fill="#141414" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  );
}

/** A line with its `**bold**` runs set bold. */
export function Text({ text }: { text: string }) {
  return (
    <>
      {boldParts(text).map((p, i) =>
        p.bold ? (
          <strong key={i} className="font-semibold">
            {p.text}
          </strong>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}
