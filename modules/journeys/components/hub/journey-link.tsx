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
 * A link to a journey page. Like every link it fetches the page's frame ahead; when a mouse moves onto it, it fetches
 * the whole journey too, so the page is there by the click. A touch doesn't: on a phone, scrolling the list starts on
 * a card, and each touch would fetch a whole page.
 */
export function JourneyLink({ href, onMouseEnter, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      onMouseEnter={(e) => {
        onMouseEnter?.(e);
        router.prefetch(href, WHOLE_PAGE);
      }}
      {...props}
    />
  );
}
