import { cn } from "@/lib/cn";
import type { Product } from "../../lib/types";
import { ProductArt, artBox } from "./product-art";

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

/**
 * A set of products grouped on a tile, the way a store shoots one: all at one scale, so a jar stays shorter than a
 * bottle, the tallest at the back and the rest in front of them and a little lower, the group centred in the tile.
 * Each drawing stands on y 222 of the drawings' 400 × 260 frame.
 */
export function Lineup({ products, className }: { products: Product[]; className?: string }) {
  if (products.length > 1 && products.every((p) => p.art === "bangle")) return <BangleStack products={products} className={className} />;
  const boxes = products.map((p) => artBox(p));
  // Tallest first: the taller half stands at the back, the rest in a front row 44 units lower, each row centred.
  const order = products.map((_, i) => i).sort((a, b) => boxes[a][1] - boxes[b][1]);
  const back = order.slice(0, Math.ceil(order.length / 2));
  const front = order.slice(back.length);
  const row = (ids: number[], base: number) => {
    const widths = ids.map((i) => boxes[i][2]);
    const across = widths.reduce((sum, w) => sum + w, 0) + 6 * (ids.length - 1);
    return ids.map((i, k) => ({ i, x: widths.slice(0, k).reduce((sum, w) => sum + w + 6, 0) - across / 2, base }));
  };
  // Two products overlap side by side instead: the taller on the left, the other in front of its right edge.
  const spots =
    products.length === 2
      ? [
          { i: back[0], x: -boxes[back[0]][2] + 27, base: 0 },
          { i: front[0], x: -27, base: 34 },
        ]
      : [...row(back, 0), ...row(front, 44)];
  // The group's box in frame units, fitted to the tile (100 wide, 125 tall): at most 86% of its width and 74% of its
  // height, centred.
  const left = Math.min(...spots.map((s) => s.x));
  const right = Math.max(...spots.map((s) => s.x + boxes[s.i][2]));
  const top = Math.min(...spots.map((s) => s.base - (222 - boxes[s.i][1])));
  const bottom = Math.max(...spots.map((s) => s.base + boxes[s.i][1] + boxes[s.i][3] - 222));
  const scale = Math.min(86 / (right - left), 92.5 / (bottom - top));
  const dx = (100 - (right - left) * scale) / 2 - left * scale;
  const dy = (125 - (bottom - top) * scale) / 2 - top * scale;
  return (
    <div className={cn("relative aspect-[4/5]", className)}>
      {spots.map(({ i, x, base }) => {
        const [, y, w, h] = boxes[i];
        const style = {
          left: `${dx + x * scale}%`,
          top: `${((dy + (base - (222 - y)) * scale) / 125) * 100}%`,
          width: `${w * scale}%`,
          height: `${((h * scale) / 125) * 100}%`,
        };
        // Keyed by place as well, as a set can hold the same product twice.
        return <ProductArt key={`${i}-${products[i].id}`} product={products[i]} fit className="absolute" style={style} />;
      })}
    </div>
  );
}

/**
 * Bangles in a set, the way a store shoots a stack of them: one behind another, each a little lower and in front,
 * nudged left and right in turn, as wide as the tile allows, the steps between them shrinking to fit four.
 */
function BangleStack({ products, className }: { products: Product[]; className?: string }) {
  const [, , w, h] = artBox(products[0]);
  const width = 84;
  const height = (width * h) / w;
  const step = Math.min(30, (114 - height) / (products.length - 1));
  const top = (125 - height - step * (products.length - 1)) / 2;
  return (
    <div className={cn("relative aspect-[4/5]", className)}>
      {products.map((p, i) => (
        <ProductArt
          key={`${i}-${p.id}`}
          product={p}
          fit
          className="absolute"
          style={{ left: `${(100 - width) / 2 + (i % 2 ? 3 : -3)}%`, top: `${((top + i * step) / 125) * 100}%`, width: `${width}%`, height: `${(height / 125) * 100}%` }}
        />
      ))}
    </div>
  );
}
