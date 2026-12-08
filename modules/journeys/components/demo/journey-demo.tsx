"use client";

import { type CSSProperties, type ReactNode, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { useInViewAndFocused, usePrefersReducedMotion } from "@/modules/shared/motion/motion";
import { brands, findProduct } from "../../config/brands";
import { detail, stepOf } from "../../config/detail";
import type { AppId, BrandId, JourneyDemo as Demo } from "../../lib/types";
import "./demo.css";
import { ArticlePage } from "./article";
import { CheckoutPage } from "./checkout";
import { CollectionPage } from "./collection";
import { AppFrame, BrowserFrame, DESKTOP, PHONE, PhoneFrame } from "./frames";
import { HomePage } from "./home";
import { AdScreen, LandingPage } from "./landing";
import { MessagesScreen } from "./messages";
import { PdpPage } from "./pdp";
import { StoresPage } from "./stores";
import { WhatsAppScreen } from "./whatsapp";
import { type Crop, forApp, hasMessages, type Phase, posterStep, shownProduct, timeline, viewAt } from "./script";
import type { Device } from "./parts";

type FrameProps = { demo: Demo; brandId: BrandId; device: Device; index: number; phase?: Phase; className?: string };

/**
 * One frame of a journey's demo, drawn at its design size (the desktop browser or the phone) and zoomed to fill the
 * width it's given. The brand's colours go on as --b-* custom properties for the storefront and Crossword's widget.
 */
export function DemoFrame({ demo, brandId, device, index, phase = "done", className }: FrameProps) {
  const brand = brands[brandId];
  const view = viewAt(demo, index, phase);
  const size = device === "phone" ? PHONE : DESKTOP;
  const vars = {
    "--b-ink": brand.palette.ink,
    "--b-accent": brand.palette.accent,
    "--b-accent2": brand.palette.accent2,
    "--b-paper": brand.palette.paper,
    "--b-soft": brand.palette.soft,
  } as CSSProperties;
  const { screen: on } = view.page;
  // Switching to Messages, the checkout, the stores page, a collection, the home page, a story in the journal, the ad
  // or the page built to match it (or to the product page) is a new screen, so it comes in as one.
  const screen = (
    <div key={on} className="motion-safe:animate-[jd-in_400ms_ease-out]">
      {on === "ad" ? (
        <AdScreen demo={demo} view={view} brand={brand} device={device} />
      ) : on === "landing" ? (
        <LandingPage demo={demo} view={view} brand={brand} device={device} />
      ) : on === "messages" ? (
        demo.app === "whatsapp" ? (
          <WhatsAppScreen view={view} brand={brand} device={device} />
        ) : (
          <MessagesScreen view={view} brand={brand} device={device} />
        )
      ) : on === "home" ? (
        <HomePage demo={demo} view={view} brand={brand} device={device} />
      ) : on === "article" ? (
        <ArticlePage demo={demo} view={view} brand={brand} device={device} />
      ) : on === "checkout" ? (
        <CheckoutPage demo={demo} view={view} brand={brand} device={device} />
      ) : on === "stores" ? (
        <StoresPage demo={demo} view={view} brand={brand} device={device} />
      ) : on === "collection" ? (
        <CollectionPage demo={demo} view={view} brand={brand} device={device} />
      ) : (
        <PdpPage demo={demo} view={view} brand={brand} device={device} />
      )}
    </div>
  );
  const collection = demo.collection && (demo.collection.path ?? `collections/${demo.collection.title.toLowerCase()}`);
  // A piece built in the store's builder is on its personalize page, named for its base ("personalize/charm-necklace").
  const site = demo.builder
    ? `personalize/${findProduct(shownProduct(demo, view)).product.name.toLowerCase().replaceAll(" ", "-")}`
    : `products/${shownProduct(demo, view)}`;
  const path = on === "site" ? site : on === "collection" ? collection : on === "landing" ? demo.landing?.path : on === "article" ? demo.article?.path : on;
  const whatsapp = on === "messages" && demo.app === "whatsapp";
  // The ad is on Instagram, at the store's stories or in Reels, or in another short-video feed, at the store's page on
  // its site; WhatsApp on a desktop is WhatsApp Web.
  const ad = demo.landing?.ad;
  const adAddress = ad?.video?.reels
    ? `${ad.video.site}/reels/`
    : ad?.video
      ? `${ad.video.site}/@${ad.handle}`
      : `instagram.com/stories/${ad?.handle}`;
  const address = on === "home" ? brand.domain : on === "ad" ? adAddress : whatsapp ? "web.whatsapp.com" : `${brand.domain}/${path}`;
  // On a desktop, Messages is an app of its own: its window has no address bar.
  const frame =
    device === "phone" ? (
      <PhoneFrame>{screen}</PhoneFrame>
    ) : on === "messages" && !whatsapp ? (
      <AppFrame>{screen}</AppFrame>
    ) : (
      <BrowserFrame address={address}>{screen}</BrowserFrame>
    );
  return (
    <div className={cn("@container w-full", className)} style={{ aspectRatio: `${size.width} / ${size.height}` }}>
      <div
        className="scale-to-container"
        style={{ ...vars, "--fit-width": `${size.width}px`, "--fit-height": `${size.height}px`, width: size.width, height: size.height } as CSSProperties}
      >
        {frame}
      </div>
    </div>
  );
}

/**
 * The demo playing on a loop: it starts once it's on screen with the tab in focus, plays its beats, holds the end, and
 * starts again. `short` plays the demo's hero loop (demo.loop: some of the steps, a little faster) where it has one.
 * Under the frame, the step's caption and a mark per step, the current one filled. The caption keeps the height of the
 * loop's longest, so the page under it holds still as the loop plays. With reduced motion it shows one still frame, the
 * poster step.
 */
export function DemoAutoplay({ demo: written, brandId, device, short = false, className }: Omit<FrameProps, "index" | "phase"> & { short?: boolean }) {
  const demo = useMemo(() => forApp(written), [written]);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const playing = useInViewAndFocused(ref) && !reduced;
  const loop = short ? demo.loop : undefined;
  const beats = useMemo(() => timeline(demo, loop), [demo, loop]);
  const endHold = Math.round(2400 * (loop?.pace ?? 1));
  const [at, setAt] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const last = at === beats.length - 1;
    const timer = window.setTimeout(
      () => {
        if (last) setRound((n) => n + 1);
        setAt(last ? 0 : at + 1);
      },
      beats[at].ms + (last ? endHold : 0),
    );
    return () => window.clearTimeout(timer);
  }, [playing, at, beats, endHold]);

  const beat = reduced ? { index: demo.poster ?? posterStep(demo), phase: "done" as Phase } : beats[at];
  const order = loop?.steps ?? demo.steps.map((_, i) => i);
  // Every caption it plays, stacked in one cell, the current one alone showing: the cell is as tall as the longest.
  const captions = reduced ? [beat.index] : order;

  return (
    <figure ref={ref} className={cn("flex flex-col gap-4", className)}>
      <div key={round} className="motion-safe:animate-[jd-in_500ms_ease-out]">
        <DemoFrame demo={demo} brandId={brandId} device={device} index={beat.index} phase={beat.phase} />
      </div>
      <figcaption className="flex flex-col items-center gap-2.5 text-center">
        {!reduced && (
          <span aria-hidden className="flex gap-1">
            {order.map((i) => (
              <span key={i} className={cn("h-0.5 w-4 transition-colors duration-300", i === beat.index ? "bg-current" : "bg-current/25")} />
            ))}
          </span>
        )}
        <span className="grid max-w-[340px] font-sans text-[13.5px] leading-5 text-current/80">
          {captions.map((i) => (
            <span key={i} className={cn("col-start-1 row-start-1 min-h-10", i !== beat.index && "invisible")}>
              {demo.steps[i].caption}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Part of one frame, enlarged: `crop` is the region in the frame's design pixels (momentCrop gives each demo's), drawn
 * to fill the width it's given. Used for the moment a journey starts.
 */
export function DemoCrop({ demo, brandId, device, index, phase, crop, className }: FrameProps & { crop: Crop }) {
  const size = device === "phone" ? PHONE : DESKTOP;
  const played = forApp(demo);
  return (
    <div className={cn("@container relative w-full overflow-hidden", className)} style={{ aspectRatio: `${crop.width} / ${crop.height}` }}>
      <div
        className="scale-to-container relative overflow-hidden"
        style={{ "--fit-width": `${crop.width}px`, "--fit-height": `${crop.height}px`, width: crop.width, height: crop.height } as CSSProperties}
      >
        <div className="absolute" style={{ left: -crop.x, top: -crop.y, width: size.width }}>
          <DemoFrame demo={played} brandId={brandId} device={device} index={index} phase={phase} />
        </div>
      </div>
    </div>
  );
}

const narrowQuery = "(width < 768px)";

function subscribeNarrow(onChange: () => void) {
  const query = window.matchMedia(narrowQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** A row of buttons that picks one of `options` (a device, an app), the picked one dark. */
function Switch<T extends string>({ label, options, value, onPick }: { label: string; options: { id: T; label: string }[]; value: T; onPick: (id: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex bg-[#fffdf6] p-1 shadow-[inset_0_0_0_0.5px_var(--color-engraved)]">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onPick(o.id)}
          className={cn("cursor-pointer px-4 py-1.5 font-sans text-[13.5px] transition-colors", value === o.id ? "bg-ink text-cream" : "text-ink-soft hover:bg-sand")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/**
 * The demo one step at a time on its sand panel, with a desktop and phone switch, and for a demo with the store's
 * messages an iMessage and WhatsApp switch (it starts in the demo's own app; see forApp). Where the frame and the steps
 * fit side by side (the phone from 1024px, the desktop from 1280px) the steps are listed beside it, the current one
 * marked, each a button; narrower, the current step's caption sits under the frame instead, so a tap never changes a
 * frame scrolled out of view. Back and Next under both. Phones start on the phone view. Under the panel, the
 * transcript of the app it's playing in (`transcripts`).
 */
export function DemoStepper({ demo: written, brandId, transcripts }: { demo: Demo; brandId: BrandId; transcripts?: Partial<Record<AppId, ReactNode>> }) {
  const labels = detail.sees;
  const [index, setIndex] = useState(0);
  const [app, setApp] = useState<AppId>(written.app ?? "texts");
  const demo = useMemo(() => forApp(written, app), [written, app]);
  const messages = hasMessages(written);
  // The device the reader picked; until they pick, the phone on narrow screens (desktop while hydrating, as the server draws it).
  const [picked, setDevice] = useState<Device>();
  const narrow = useSyncExternalStore(subscribeNarrow, () => window.matchMedia(narrowQuery).matches, () => false);
  const device = picked ?? (narrow ? "phone" : "desktop");
  const last = demo.steps.length - 1;
  const phone = device === "phone";

  return (
    <>
      <div className="bg-sand p-8 shadow-[inset_0_0_0_0.5px_var(--color-engraved)] max-md:-mx-[calc(var(--page-pad)-var(--frame-inset))] max-md:px-4 max-md:py-6">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <Switch
                label="Device"
                options={(["desktop", "phone"] as const).map((d) => ({ id: d, label: labels[d] }))}
                value={device}
                onPick={setDevice}
              />
              {messages && (
                <Switch label={labels.app} options={(["texts", "whatsapp"] as const).map((a) => ({ id: a, label: labels[a] }))} value={app} onPick={setApp} />
              )}
            </div>
            <p className="font-sans text-[13.5px] text-ink-muted tabular-nums" aria-live="polite">
              {stepOf(index + 1, demo.steps.length)}
            </p>
          </div>

          <div className={cn("grid items-start gap-6", phone ? "lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-10" : "xl:grid-cols-[minmax(0,1fr)_340px]")}>
            <div className={cn("flex flex-col gap-4", phone && "mx-auto w-full max-w-[360px]")}>
              <DemoFrame demo={demo} brandId={brandId} device={device} index={index} />
              <p className={cn("flex min-h-10 gap-3 font-sans text-[14.5px] leading-5 text-ink-soft", phone ? "lg:hidden" : "xl:hidden")}>
                <span className="font-serif text-[20px] leading-5 font-light text-label-olive tabular-nums">{index + 1}</span>
                {demo.steps[index].caption}
              </p>
            </div>
            <ol className={cn("grid gap-2", phone ? "max-lg:hidden" : "max-xl:hidden")}>
              {demo.steps.map((s, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-current={i === index ? "step" : undefined}
                    className={cn(
                      "flex h-full w-full cursor-pointer gap-3 px-4 py-3 text-left font-sans text-[14px] leading-5 transition-colors",
                      i === index ? "bg-ink text-cream" : "bg-[#fffdf6] text-ink-soft shadow-[inset_0_0_0_0.5px_var(--color-engraved)] hover:bg-sand",
                    )}
                  >
                    <span className={cn("font-serif text-[20px] leading-5 font-light tabular-nums", i === index ? "text-gold" : "text-label-olive")}>{i + 1}</span>
                    <span>{s.caption}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex justify-center gap-3">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="cursor-pointer bg-[#fffdf6] px-5 py-2.5 font-sans text-[14px] text-ink-soft shadow-[inset_0_0_0_0.5px_var(--color-engraved)] hover:bg-sand disabled:cursor-default disabled:opacity-40"
            >
              {labels.back}
            </button>
            <button
              type="button"
              disabled={index === last}
              onClick={() => setIndex((i) => Math.min(last, i + 1))}
              className="cursor-pointer bg-maroon px-5 py-2.5 font-sans text-[14px] text-cream hover:bg-wine disabled:cursor-default disabled:opacity-40"
            >
              {labels.next}
            </button>
          </div>
        </div>
      </div>
      {transcripts?.[app]}
    </>
  );
}
