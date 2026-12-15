import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import twillTile from "@/modules/landing/assets/blog/damask-tile.webp";
import { Studs } from "@/modules/dynamic-landing-pages/components/shared/livery";
import ctaStamp from "../../assets/cta-stamp.webp";

type TwillPanelProps = {
  /** The 0.75px gold hairline frame, this many px in from the edges. */
  frameInset: number;
  /** The four gold studs, this many px into the corners; left out, no studs. */
  studInset?: number;
  /**
   * The green postage stamp, turned 4° anticlockwise (as the original leaned) and centred at the top of the panel (the CTA banners), at its original size (the
   * stamp itself, without the tilt's bounds): 75.5px wide (60.4px on tablets, 46px on phones), set midway between the
   * frame's top line (14.75px down) and the tops of the headline's letters, which sit 27.5px (at the title's 60px size,
   * so 27.5px × --h2-scale) under the content's 96px top padding: the gaps above and below it match.
   */
  stamp?: boolean;
  /** Another twill tile in place of the default (Managed Launch's CTA uses Figma's own export). */
  tile?: StaticImageData;
  /**
   * The finished surface, cut from Figma's own 2x render (two periods of the weave, 691px, lossless), drawn at
   * 345.65px with no blending in place of the maroon and tile. Figma blends the tile over #7D0034 at full size and
   * then scales the result; a browser scales the tile first and blends after, which loses the weave's dark threads
   * and leaves the panel lighter than Figma's. Baked, the colour is Figma's at any screen density.
   */
  surface?: StaticImageData;
  className?: string;
  children: ReactNode;
};

/**
 * The pricing page's maroon livery (Figma's featured plan and CTA panel): maroon under the twill
 * tile at 172.82px with darken, a 0.75px gold hairline frame inside it, and either four corner studs or (the CTA
 * banners) a postage stamp centred at the top.
 */
export function TwillPanel({ frameInset, studInset, stamp, tile = twillTile, surface, className, children }: TwillPanelProps) {
  return (
    <div className={cn("relative isolate", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-1">
        <div className="absolute inset-0 bg-maroon" />
        {surface ? (
          <div
            className="absolute inset-0 bg-size-[345.64909994602204px_345.64909994602204px] bg-top-left"
            style={{ backgroundImage: `url(${surface.src})` }}
          />
        ) : (
          <div
            className="absolute inset-0 bg-size-[172.82454997301102px_172.82454997301102px] bg-top-left mix-blend-darken"
            style={{ backgroundImage: `url(${tile.src})` }}
          />
        )}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute shadow-[inset_0_0_0_0.75px_var(--color-gold)]"
        style={{ inset: frameInset }}
      />
      {studInset !== undefined && <Studs inset={studInset} />}
      {stamp && (
        <Image
          src={ctaStamp}
          alt=""
          aria-hidden
          sizes="96px"
          // The Managed launch Commitment note's quill stamp (Figma 4374:6802, 3x), turned upright and cut to its own edge, lossless, served as it is: resized and re-encoded by the image optimiser, its fine print blurred.
          unoptimized
          className="pointer-events-none absolute top-[calc(19.6px+13.75px*var(--h2-scale))] left-1/2 h-auto w-[75.5px] -translate-x-1/2 -rotate-4 select-none max-lg:top-[calc(26.7px+13.75px*var(--h2-scale))] max-lg:w-[60.4px] max-md:top-[calc(33.6px+13.75px*var(--h2-scale))] max-md:w-[46px]"
        />
      )}
      {children}
    </div>
  );
}
