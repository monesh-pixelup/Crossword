"use client";

import {
  type ComponentType,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
  useEffect,
  useRef,
  useState,
} from "react";
import type { InsightVisual } from "../../config/insights";
import type { LifecycleVisual } from "../../config/lifecycle";
import {
  AdJourneyMotion,
  AiAssistantsMotion,
  AiSearchMotion,
  AnonymousTrafficMotion,
  AskInsightMotion,
  GiftJourneyMotion,
  HomeMotion,
  Mweb,
  PersonalAgentsMotion,
  RetentionGrowthMotion,
  RevenueAttributionMotion,
  RevenueAttributionMwebMotion,
  ServiceResolutionMotion,
  SponsoredComparisonMobileMotion,
  SponsoredComparisonMotion,
} from "./home-v2";
import frameTexture from "@/modules/shared/assets/motion/ill-frame/background-texture.webp";
import frameBackground from "./home-v2/assets/icons/scene-frame-background.svg";
import { SwapFade } from "@/components/ui/crossfade";

/** The Insights visuals' backdrop (home-motion.js's insightsBackground: Figma 3991:208694's hotel front desk). */
const insightsBackground = "/images/landing/home-v2/assets/insights-background-desk.webp";

/**
 * Home v2's chat window on 01, 04 and 05, as the source page wraps them: the visual inside a `display: contents`
 * `.hv2-r40` wrapper, so layout is unchanged and only these visuals' `.gj2-win` takes the page's outer-window standard
 * (24px corners under `.hv2`, home-motion.css).
 */
const r40 = (C: ComponentType) =>
  function R40() {
    return (
      <div className="hv2-r40">
        <C />
      </div>
    );
  };
const GiftJourneyR40 = r40(GiftJourneyMotion);
const ServiceResolutionR40 = r40(ServiceResolutionMotion);
const RetentionGrowthR40 = r40(RetentionGrowthMotion);

type Visual = {
  Component: ComponentType;
  /** What the mock-up shows, for assistive tech (the mock-up itself is decorative). */
  label: string;
};

type InsightVisualEntry = Visual & {
  /**
   * Its phone version, where the source's mobile-web layout needs a script of its own (10m: the thread, then Details,
   * as two slides); otherwise the visual itself, laid out for a phone by home-mweb.css.
   */
  PhoneComponent?: ComponentType;
  /**
   * How long the script takes to play out, in ms (the source's own beatsDurationMs over each dashboard's beats). Tabs stay open
   * this long plus a hold.
   */
  duration: number;
};

export const lifecycleVisuals: Record<LifecycleVisual, Visual> = {
  "gift-journey": {
    Component: GiftJourneyR40,
    label:
      "The Aurelia assistant helping a shopper find a birthday gift under budget, then adding a rose gold pendant and matching chain to the cart",
  },
  "ad-journey": {
    Component: AdJourneyMotion,
    label:
      "A shopper taps a Goodwell gummies ad, the store opens with the Crossword guide, and two quick questions narrow it down to evening gummies to compare",
  },
  "ai-search": {
    Component: AiSearchMotion,
    label:
      "A shopper asks the Amber & Oak search bar for warm lighting for their living room; Crossword answers with lamps and opens the tripod lamp they pick",
  },
  "service-resolution": {
    Component: ServiceResolutionR40,
    label:
      "The assistant answering where an order is, then handing the conversation to a support agent who adds a matching bracelet before dispatch",
  },
  "retention-growth": {
    Component: RetentionGrowthR40,
    label:
      "The assistant greeting a returning customer, suggesting anniversary jewelry looks and showing them on a photo of the shopper’s wife",
  },
  "ai-assistants": {
    Component: AiAssistantsMotion,
    label:
      "A shopper asking ChatGPT for skincare gets the brand's own picks, a set with a promotion, and an order summary once they take it",
  },
  "personal-agents": {
    Component: PersonalAgentsMotion,
    label:
      "A shopper asks their personal agent Muse for a daily moisturiser under $50; Muse asks Sorelle Labs through Crossword and answers with two picks, one with a free gift",
  },
};

export const insightVisuals: Record<InsightVisual, InsightVisualEntry> = {
  "ask-insight": {
    Component: AskInsightMotion,
    label:
      "Crossword Insights finding the 3,284 people who reached checkout without buying in the last 7 days, most of them dropping off at shipping costs",
    duration: 9900,
  },
  "revenue-attribution": {
    Component: RevenueAttributionMotion,
    PhoneComponent: RevenueAttributionMwebMotion,
    label:
      "A shopper conversation with a 20% off offer, followed through to checkout and traced by Crossword Insights to $186 of influenced revenue",
    duration: 6800,
  },
  "anonymous-traffic": {
    Component: AnonymousTrafficMotion,
    label:
      "Crossword Insights tracing 340 anonymous sessions to a Reddit thread comparing skincare brands, then offering returning visitors 10% off",
    duration: 11200,
  },
};

/**
 * Below 768px, a visual in its mobile-web layout (Mweb), as the source sizes it (Crossword-Homev2-Motion, the `m`
 * visuals): its 353 × 440 frame at 1:1, the window 313 × 400 shown at 85% inside it, the whole frame zoomed to the
 * column's width. `backdrop` is the frame's ground, drawn under the visual (home-mweb.css leaves the source's frame
 * backgrounds out, and the panels strip the visuals' own). From 768px the desktop layout shows instead; each visual
 * only plays once on screen, so the hidden one never runs.
 */
function PhoneFrame({
  backdrop,
  swapKey,
  className,
  children,
  ref,
  ...rest
}: { backdrop: ReactNode; swapKey: string; className?: string; children: ReactNode; ref?: Ref<HTMLDivElement> } & Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
>) {
  return (
    <div {...rest} ref={ref} className={["relative h-[440px] w-[353px] shrink-0 overflow-clip md:hidden", className].filter(Boolean).join(" ")}>
      <div aria-hidden className="absolute inset-0">
        {backdrop}
      </div>
      {/*
        The visual over the whole frame. HomeMotion (`.hv2`) outside Mweb (`.smw`), as home-mweb.css's `.hv2 .smw …`
        rules read them; a new tab crossfades over the last (SwapFade), a replay just restarts in place.
      */}
      <div inert className="absolute inset-0">
        <SwapFade swapKey={swapKey}>
          <HomeMotion>
            <Mweb>{children}</Mweb>
          </HomeMotion>
        </SwapFade>
      </div>
    </div>
  );
}

/**
 * Every backdrop a visual can draw is stripped (the chat scenes' frame and its sized variant, the sponsored and insight
 * frames, the others' crimson and stage photos): only the panel's own frame shows, and switching tabs changes the
 * visual alone. Both are `!important`: home-motion.css is outside any @layer, so it beats a plain utility, and the
 * visuals' own backdrops (a crimson picture with its gold rule baked in about 1px off this frame's) drew over the
 * frame, its inner border jumping between tabs.
 */
/**
 * The phone frame's ground, as the source draws its 353 × 440 frame (SellMweb.css): the maroon damask (788 × 579,
 * centred) under the gold rule with its notched corners and rivets, drawn for this size.
 */
const phoneFrameGround: CSSProperties = {
  background:
    'url("/images/sell/motion-v2/assets/frame-border-CJiwddGb.svg") center / 100% 100% no-repeat, url("/images/shared/damask_bg-vQOwYXR_.webp") center / 788px 579px no-repeat',
};

const stripBackdrops = [
  "[&_:is(.adj,.ais,.pa,.pap-canvas,.aia-canvas,.ask,.hm-ill-scene-frame--sized,.hm-ill-sponsored-frame)]:[background:none]!",
  "[&_:is(.hm-ill-scene-frame\\_\\_background,.hm-ill-scene-frame\\_\\_texture,.hm-ill-sponsored-frame\\_\\_texture,.hm-ill-sponsored-frame\\_\\_outline,.hm-ill-sponsored-frame\\_\\_dot,.hm-ill-insight-frame\\_\\_background)]:hidden!",
].join(" ");

/**
 * Whether the element has come within a screen of the viewport, and stays true after. The mock-ups mount their visual
 * only then: each visual brings dozens of images and running animations, and drawn from the start (all of them, the
 * whole page down) they held up the first paint on phones and kept the main thread busy. Their panels are fixed-size,
 * so nothing moves when a visual arrives.
 *
 * The phone and desktop frames are watched one by one. An element with `display: none` (the layout this width hides) or
 * `display: contents` never intersects, so the hidden layout's visual never mounts, and the watched element must draw
 * a box of its own.
 */
function useNearScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [near]);
  return [ref, near] as const;
}

/**
 * Replays a mock-up's visual each time it comes back into view (at least 30% on screen) after being mostly scrolled
 * away: the visuals only restart themselves once fully off screen, which a sticky or tall mock-up rarely is. Returns
 * the ref for the mock-up and a count to key its visual with.
 */
function useReplayOnReturn() {
  const ref = useRef<HTMLDivElement>(null);
  const [replay, setReplay] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let away = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.3) away = true;
        else if (away) {
          away = false;
          setReplay((n) => n + 1);
        }
      },
      { threshold: [0, 0.3] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, replay] as const;
}

/**
 * The Lifecycle mock-up: the open feature's visual over one shared 738 × 680 frame (the visuals' own backdrops are
 * hidden, so only the illustration changes between features). Drawn at that size and zoomed to its column: filling the
 * width when stacked, fitting beside the list from 1280px. `run` restarts the script, as does coming back into view;
 * each visual starts itself once it's on screen.
 *
 * Below 768px it's the visual's mobile-web layout at the source's size instead: the 353 × 440 frame (the same maroon
 * damask, with the gold rule and its notched corners drawn for that size, as the source's phone frame) zoomed to the
 * column's width.
 */
export function LifecyclePanel({ visual, run }: { visual?: LifecycleVisual; run: number }) {
  // A feature without a visual yet shows nothing (decorative).
  const entry = visual ? lifecycleVisuals[visual] : null;
  const [ref, replay] = useReplayOnReturn();
  const [deskRef, deskNear] = useNearScreen();
  const [phoneRef, phoneNear] = useNearScreen();
  const a11y = entry ? { role: "img", "aria-label": entry.label } : { "aria-hidden": true };
  return (
    <div ref={ref} className="w-full xl:contents">
      <div
        ref={deskRef}
        {...a11y}
        className={[
          "relative h-[680px] w-[738px] shrink-0 overflow-clip [--fit-gutter:0px] [--fit-height:680px] [--fit-width:738px] scale-to-container max-md:hidden xl:ml-auto xl:fit-to-container",
          stripBackdrops,
        ].join(" ")}
      >
        {/*
          One frame for every feature, outside the keyed visual so it never redraws as the tabs change: Figma's 738 × 680
          maroon with a gold ring in each corner, and the damask texture with its notched gold rule 13.16px / 15.98px in.
        */}
        <div aria-hidden className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- fixed 738 × 680 frame art */}
          <img src={frameBackground.src} alt="" loading="lazy" className="absolute inset-0 size-full" />
          {/* eslint-disable-next-line @next/next/no-img-element -- fixed 738 × 680 frame art */}
          <img src={frameTexture.src} alt="" loading="lazy" className="absolute top-[15.98px] left-[13.16px] h-[648.036px] w-[711.68px]" />
        </div>
        <div inert className="contents">
          {entry && deskNear && (
            // Keyed by the feature (not by replays): changing tabs crossfades the new mock-up over the last one, on the
            // frame, with the site's tab crossfade (SwapFade).
            <SwapFade swapKey={visual ?? ""}>
              <HomeMotion>
                <div className="contents max-md:hidden">
                  <entry.Component key={`${visual}-${run}-${replay}`} />
                </div>
              </HomeMotion>
            </SwapFade>
          )}
        </div>
      </div>
      <PhoneFrame
        ref={phoneRef}
        {...a11y}
        swapKey={visual ?? ""}
        className={["scale-to-container [--fit-width:353px]", stripBackdrops].join(" ")}
        backdrop={<span className="absolute inset-0" style={phoneFrameGround} />}
      >
        {entry && phoneNear && <entry.Component key={`m-${visual}-${run}-${replay}`} />}
      </PhoneFrame>
    </div>
  );
}

/**
 * The Insights mock-up, centred in its slot and cropped to it: the 738 × 640 visual (its hotel front desk backdrop).
 * Below 768px it's the visual's mobile-web layout at the source's size instead: the 353 × 440 frame on the same desk
 * photo (cropped to the frame, as the source fits it) with the window at 1:1, the whole frame covering the slot (shaped
 * 353:440 on phones, see InsightTabs).
 */
export function InsightPanel({ visual, run }: { visual: InsightVisual; run: number }) {
  const { label } = insightVisuals[visual];
  const [ref, replay] = useReplayOnReturn();
  const { Component, PhoneComponent = Component } = insightVisuals[visual];
  const [deskRef, deskNear] = useNearScreen();
  const [phoneRef, phoneNear] = useNearScreen();

  return (
    <div ref={ref} className="absolute inset-0">
      <div
        ref={deskRef}
        role="img"
        aria-label={label}
        className="absolute top-1/2 left-1/2 h-[640px] w-[738px] -translate-x-1/2 -translate-y-1/2 overflow-clip cover-container [--fit-height:640px] [--fit-width:738px] max-md:hidden"
      >
        <div inert className="contents">
          {/* A new tab crossfades over the last; the same visual restarting (`run`) just replays in place. */}
          {deskNear && (
            <SwapFade swapKey={visual}>
              <HomeMotion>
                <Component key={`${visual}-${run}-${replay}`} />
              </HomeMotion>
            </SwapFade>
          )}
        </div>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cover-container [--fit-height:440px] [--fit-width:353px] md:hidden">
        <PhoneFrame
          ref={phoneRef}
          role="img"
          aria-label={label}
          swapKey={visual}
          className={"[&_.hm-ill-insight-frame\\_\\_background]:hidden!"}
          backdrop={
            // eslint-disable-next-line @next/next/no-img-element -- the visuals' own desk backdrop, cropped to the frame
            <img src={insightsBackground} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          }
        >
          {phoneNear && <PhoneComponent key={`m-${visual}-${run}-${replay}`} />}
        </PhoneFrame>
      </div>
    </div>
  );
}

/**
 * The Shopper experience mock-up: a shopper searches for Gillette, taps Harry's sponsored comparison and lands on
 * its product page, where Crossword makes the case. The visual draws its own 1280 × 599 aubergine frame; drawn at
 * that size and zoomed as a whole to the column width. Replays when it comes back into view.
 *
 * Below 768px it's 08m instead, the same story laid out for a phone (353 × 440 at 1:1, its own gold-edged browser
 * window), zoomed to the column the same way. Each only plays once on screen, so the hidden one never runs.
 *
 * Both loop on their own, as the source plays them: the finished comparison holds 7s, the page dissolves and the
 * window closes back to the search results, then it plays again (the ad held more briefly on replays).
 */
export function ShopperPanel() {
  const [ref, replay] = useReplayOnReturn();
  const [deskRef, deskNear] = useNearScreen();
  const [phoneRef, phoneNear] = useNearScreen();
  const label =
    "A shopper searches for Gillette, clicks Harry's sponsored comparison, and lands on a Harry's product page where Crossword compares the razor with Gillette's to win the sale";
  return (
    <div ref={ref} className="w-full">
      <div
        ref={deskRef}
        role="img"
        aria-label={label}
        className="relative h-[599px] w-[1280px] shrink-0 overflow-clip select-none scale-to-container [--fit-width:1280px] max-md:hidden"
      >
        <div inert className="contents">
          {deskNear && (
            <HomeMotion>
              <SponsoredComparisonMotion key={replay} />
            </HomeMotion>
          )}
        </div>
      </div>
      <div
        ref={phoneRef}
        role="img"
        aria-label={label}
        className="relative h-[440px] w-[353px] shrink-0 overflow-clip select-none scale-to-container [--fit-width:353px] md:hidden"
      >
        <div inert className="contents">
          {phoneNear && (
            <HomeMotion>
              <SponsoredComparisonMobileMotion key={replay} />
            </HomeMotion>
          )}
        </div>
      </div>
    </div>
  );
}
