import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Brand } from "../../lib/types";

type MarkBrand = Pick<Brand, "id" | "mark" | "logo"> & { palette: Pick<Brand["palette"], "accent" | "paper"> };

/** A file from the brand's pack, cut to size in public/journeys/brands/<id>/ (see Brand.logo). */
export const brandFile = (brand: Pick<Brand, "id">, file: "logo" | "logo-white" | "logo-ink" | "icon") => `/journeys/brands/${brand.id}/${file}.webp`;

/**
 * A demo brand's mark on a tile, rounded or (`round`) a circle: its own icon on its ground where the brand pack gives
 * one, else its 24 × 24 line drawing in paper colour on its accent.
 */
export function BrandMark({ brand, size = 28, round, className }: { brand: MarkBrand; size?: number; round?: boolean; className?: string }) {
  const tile = cn("inline-grid shrink-0 place-items-center", round ? "rounded-full" : "rounded-[30%]", className);
  if (brand.logo) {
    const icon = Math.round(size * 0.64);
    return (
      <span aria-hidden className={cn(tile, "inset-ring inset-ring-[rgba(0,0,0,0.06)]")} style={{ width: size, height: size, background: brand.logo.ground }}>
        <BrandImage src={brandFile(brand, "icon")} alt="" width={icon} height={icon} />
      </span>
    );
  }
  return (
    <span aria-hidden className={tile} style={{ width: size, height: size, background: brand.palette.accent }}>
      <svg
        viewBox="0 0 24 24"
        width={size * 0.66}
        height={size * 0.66}
        fill="none"
        stroke={brand.palette.paper}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={brand.mark} />
      </svg>
    </span>
  );
}

/**
 * A demo brand's name: its own logo where the brand pack gives one (white on a dark ground, `onDark`), its height the
 * name's size times the logo's scale; else the name set in the brand's typeface, case and spacing.
 */
export function Wordmark({ brand, size = 18, className, color, onDark }: { brand: Brand; size?: number; className?: string; color?: string; onDark?: boolean }) {
  if (brand.logo) {
    const height = Math.round(size * brand.logo.scale);
    const file = onDark ? "logo-white" : brand.logo.light ? "logo-ink" : "logo";
    return <BrandImage src={brandFile(brand, file)} alt={brand.name} width={Math.round(height * brand.logo.ratio)} height={height} className={cn("shrink-0", className)} />;
  }
  const { font, weight, case: textCase, tracking, italic } = brand.wordmark;
  const style: CSSProperties = {
    fontFamily: font,
    fontWeight: weight,
    fontSize: size,
    lineHeight: 1,
    letterSpacing: tracking ?? "0",
    fontStyle: italic ? "italic" : "normal",
    textTransform: textCase === "upper" ? "uppercase" : textCase === "lower" ? "lowercase" : "none",
    color: color ?? (onDark ? "#fff" : brand.palette.ink),
  };
  return (
    <span className={cn("whitespace-nowrap", className)} style={style}>
      {brand.name}
    </span>
  );
}

/**
 * The brand at the head of its store's pages: its own logo where it has one (the mark is part of it), else its mark
 * and its name.
 */
export function BrandLockup({ brand, size, className }: { brand: Brand; size: number; className?: string }) {
  if (brand.logo) return <Wordmark brand={brand} size={size} className={className} />;
  return (
    <span className={cn("flex items-center", size >= 18 ? "gap-2.5" : "gap-2", className)}>
      <BrandMark brand={brand} size={Math.round(size * 1.375)} />
      <Wordmark brand={brand} size={size} />
    </span>
  );
}

function BrandImage({ src, alt, width, height, className }: { src: string; alt: string; width: number; height: number; className?: string }) {
  // The files are a few KB of WebP already cut to the sizes drawn here, so the image optimizer would add nothing.
  // eslint-disable-next-line @next/next/no-img-element -- see above
  return <img src={src} alt={alt} width={width} height={height} decoding="async" draggable={false} className={cn("block", className)} />;
}
