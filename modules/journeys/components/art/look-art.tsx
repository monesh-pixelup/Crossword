import { cn } from "@/lib/cn";
import type { Product } from "../../lib/types";
import { ProductArt } from "./product-art";

/** A piece's place in a flat lay, in percent of its 4 : 5 tile: left, top, width, height. */
type Slot = [number, number, number, number];

/**
 * Where each piece lies. An outfit puts the trousers in the middle, the top (a tee or a hoodie) over their waistband
 * and the shoe at the foot over a hem; a kit without clothes (socks, a care kit) lays two pieces side by side over the
 * shoe.
 * Pieces are drawn in this order, so each lies on the ones before it.
 */
const layouts = {
  outfit: { bottom: [22, 30, 56, 66], top: [5, 2, 90, 46], shoe: [40, 74, 58, 25] },
  kit: { first: [0, 4, 58, 46], second: [46, 18, 52, 44], shoe: [6, 64, 88, 32] },
} satisfies Record<string, Record<string, Slot>>;

const isShoe = (p: Product) => p.art.startsWith("sneaker");

/** The slot each piece takes, in drawing order. */
function placed(pieces: Product[]): [Product, Slot][] {
  const shoe = pieces.find(isShoe);
  const top = pieces.find((p) => p.art === "tee" || p.art === "hoodie");
  const bottom = pieces.find((p) => p.art === "cargo" || p.art === "trousers");
  const [first, second] = pieces.filter((p) => !isShoe(p));
  const order: [Product | undefined, Slot][] =
    top || bottom
      ? [
          [bottom, layouts.outfit.bottom],
          [top, layouts.outfit.top],
          [shoe, layouts.outfit.shoe],
        ]
      : [
          [first, layouts.kit.first],
          [second, layouts.kit.second],
          [shoe, layouts.kit.shoe],
        ];
  return order.filter((o): o is [Product, Slot] => Boolean(o[0]));
}

/**
 * A look laid out flat, the way a store's lookbook shoots one: each piece fitted to its own slot by what it is (a top,
 * trousers, a shoe, or extras like socks), so a look reads the same whatever order its pieces are listed in.
 */
export function FlatLay({ pieces, className }: { pieces: Product[]; className?: string }) {
  return (
    <div className={cn("relative aspect-[4/5]", className)}>
      {placed(pieces).map(([p, [left, top, width, height]]) => (
        <ProductArt key={p.id} product={p} fit className="absolute" style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} />
      ))}
    </div>
  );
}
