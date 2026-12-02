import { cn } from "@/lib/cn";
import type { Product } from "../../lib/types";
import { ProductArt, isPack } from "./product-art";

/** A play button: a triangle in a disc of the current colour. */
function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className}>
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d="M8.1 6.1v7.8l6.2-3.9Z" fill="white" />
    </svg>
  );
}

/**
 * A frame of the video, paused: the product on a dark set under a soft light (a pair seen from its other side; a pack,
 * which would print backwards, as it stands), with a play button and the video's bar; `at` puts a time in the corner
 * (the frame's, or the video's length on a tile), `channel` the channel's name. `small` leaves just the product and
 * the play button, for a thumbnail.
 */
export function VideoStill({ product, at, channel, small, className }: { product: Product; at?: string; channel?: string; small?: boolean; className?: string }) {
  return (
    <span className={cn("relative block overflow-hidden bg-(--b-ink)", className)}>
      <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,0.2),transparent_68%)]" />
      <span className={cn("absolute", small ? "inset-x-[10%] top-[12%] bottom-[14%]" : "inset-x-[14%] top-[13%] bottom-[24%]")}>
        <ProductArt product={product} fit className={cn("size-full", !isPack(product) && "-scale-x-100")} />
      </span>
      <PlayGlyph className={cn("absolute top-1/2 left-1/2 -translate-1/2 text-(--b-accent)", small ? "size-3.5" : "size-7")} />
      {!small && (
        <>
          {channel && <span className="absolute top-1.5 left-2 text-[9.5px] leading-3 font-semibold text-white/75">{channel}</span>}
          {at && <span className="absolute right-2 bottom-[13px] rounded-[4px] bg-black/55 px-1 py-px text-[10px] leading-3 font-semibold text-white">{at}</span>}
          <span aria-hidden className="absolute inset-x-2 bottom-1.5 h-[3px] overflow-hidden rounded-full bg-white/25">
            <span className="block h-full w-[36%] bg-(--b-accent)" />
          </span>
        </>
      )}
    </span>
  );
}
