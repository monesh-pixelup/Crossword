"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

type Router = ReturnType<typeof useRouter>;

/**
 * Asks for the whole page, not only the frame every link fetches ahead (`kind: "full"`, which Next types as an enum
 * it doesn't export; an unknown kind falls back to the frame).
 */
const WHOLE_PAGE = { kind: "full" } as unknown as Parameters<Router["prefetch"]>[1];

/**
 * The journey the reader last opened from the hub's list in this tab (its path), until they open another journey or
 * the list shows again. It lives in memory, so a reload or a new tab starts without it. While it's set, that journey's
 * "All journeys" link goes back in the browser's history (see AllJourneysLink).
 */
let fromList: string | null = null;

/** Whether the reader opened this journey (its path) from the hub's list, which is then the page before it. */
export const openedFromList = (path: string) => fromList === path;

/** Forgets the journey opened from the list, once the reader moves on to another journey or the list shows again. */
export const forgetList = () => {
  fromList = null;
};

/**
 * A link to a journey page. Like every link it fetches the page's frame ahead; when a mouse moves onto it, it fetches
 * the whole journey too, so the page is there by the click. A touch doesn't: on a phone, scrolling the list starts on
 * a card, and each touch would fetch a whole page. A plain click on the hub's list notes the journey, so its page can
 * lead back to the list as the reader left it; a click with a key held opens it in another tab or window.
 */
export function JourneyLink({ href, onMouseEnter, onClick, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      onMouseEnter={(e) => {
        onMouseEnter?.(e);
        router.prefetch(href, WHOLE_PAGE);
      }}
      onClick={(e) => {
        onClick?.(e);
        const plain = e.button === 0 && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
        if (!e.defaultPrevented && plain && window.location.pathname === "/journeys") fromList = href;
      }}
      {...props}
    />
  );
}
