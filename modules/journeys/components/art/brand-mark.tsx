import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Brand } from "../../lib/types";

type MarkBrand = Pick<Brand, "mark"> & { palette: Pick<Brand["palette"], "accent" | "paper"> };

/** A demo brand's mark: its 24 × 24 line drawing in paper colour on a rounded tile of its accent. */
export function BrandMark({ brand, size = 28, className }: { brand: MarkBrand; size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-grid shrink-0 place-items-center rounded-[30%]", className)}
      style={{ width: size, height: size, background: brand.palette.accent }}
    >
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

/** A demo brand's name set in its own typeface, case and spacing. */
export function Wordmark({ brand, size = 18, className, color }: { brand: Brand; size?: number; className?: string; color?: string }) {
  const { font, weight, case: textCase, tracking, italic } = brand.wordmark;
  const style: CSSProperties = {
    fontFamily: font,
    fontWeight: weight,
    fontSize: size,
    lineHeight: 1,
    letterSpacing: tracking ?? "0",
    fontStyle: italic ? "italic" : "normal",
    textTransform: textCase === "upper" ? "uppercase" : textCase === "lower" ? "lowercase" : "none",
    color: color ?? brand.palette.ink,
  };
  return (
    <span className={cn("whitespace-nowrap", className)} style={style}>
      {brand.name}
    </span>
  );
}
