"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Smooth scrolling on every page (Lenis): mouse-wheel and trackpad scrolling eases to a stop instead of stepping, and
 * in-page links (`#…`) glide to their target. It drives the page's own scroll position, so sticky sections, the hero
 * curtain, scroll listeners and IntersectionObservers all work as before.
 *
 * - Off on touch screens without a mouse: phones already scroll with momentum, and Lenis's frame loop would only add
 *   main-thread work there.
 * - A panel that scrolls on its own (a chat window, a list) still scrolls under the wheel (`allowNestedScroll`); mark
 *   any element that should never be smoothed with `data-lenis-prevent`.
 * - It stops while the page's overflow is hidden (`autoToggle`), e.g. while a dialog locks the page.
 * - Off for anyone who asks for reduced motion.
 */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  // Not in the Sanity Studio (/studio): it scrolls its own panes.
  const studio = pathname.startsWith("/studio");

  useEffect(() => {
    if (studio) return;
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      lenis.current?.destroy();
      lenis.current = reduce.matches
        ? null
        : new Lenis({
            autoRaf: true,
            lerp: 0.1,
            wheelMultiplier: 1,
            anchors: { offset: -72.5 },
            allowNestedScroll: true,
            autoToggle: true,
          });
    };
    start();
    reduce.addEventListener("change", start);
    return () => {
      reduce.removeEventListener("change", start);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, [studio]);

  // A glide still running when the page changes would carry on over the new page and undo where the router or the
  // browser put it (the top of a new page, or where a page was on back and forward): Next scrolls while it commits
  // the new page, and Lenis's next frame would scroll back. So the glide stops on the spot once that commit is done (a
  // microtask queued in a layout effect runs after all of the commit's layout effects, Next's scroll among them), and
  // again the moment back or forward is pressed, before the old page can glide on.
  useLayoutEffect(() => {
    queueMicrotask(() => settle(lenis.current));
  }, [pathname]);

  useEffect(() => {
    const onPop = () => settle(lenis.current);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return null;
}

/**
 * Stops any glide where the page is now. Lenis's sizes come up to date first, so a stop on a longer page isn't held to
 * the last page's length. Lenis skips the first native scroll after an instant one, so a scroll the router or the
 * browser makes in the same frame would leave it out of step: a frame later it checks again, unless a new glide has
 * begun.
 */
function settle(l: Lenis | null) {
  if (!l) return;
  const stop = () => {
    l.dimensions.resize();
    l.scrollTo(window.scrollY, { immediate: true, force: true });
  };
  stop();
  requestAnimationFrame(() => {
    if (l.isScrolling !== "smooth") stop();
  });
}
