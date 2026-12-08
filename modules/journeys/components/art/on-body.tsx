import type { ReactNode } from "react";
import { neckChains, scenePhoto } from "../../config/scene-photos";
import type { Product } from "../../lib/types";
import { Charm, Dome, Gem, hash, tone } from "./product-art";

/**
 * Pieces on a body, to scale: bangles on a wrist and a necklace on a neck, both at one scale (`U` units to the inch),
 * so the pieces are as big next to the wrist and the neck as they are in life, and on a bigger wrist the charms keep
 * their size. No one's skin tone: the wrist and the neck are a display form's, in porcelain white. A photo where the
 * pieces have one at that size (config/scene-photos.ts), made to the same scale (the wrist's charms half an inch, the
 * drop 8 mm across), else a drawing.
 */

/** Units to the inch, for the body and the pieces alike. */
const U = 30;

/** A display form's porcelain white, lit and shaded by `tone`. */
const FORM = "#f4f1ee";

type Point = [number, number];

/** A soft shading across a rounded shape, from `from` to `to` (in its own units), lit a little left of its middle. */
function Rounded({ id, form, from, to }: { id: string; form: string; from: Point; to: Point }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}>
      <stop offset="0" stopColor={tone(form, -0.2)} />
      <stop offset="0.2" stopColor={tone(form, -0.04)} />
      <stop offset="0.44" stopColor={tone(form, 0.32)} />
      <stop offset="0.74" stopColor={tone(form, -0.02)} />
      <stop offset="1" stopColor={tone(form, -0.24)} />
    </linearGradient>
  );
}

/**
 * The hand and forearm's outline, drawn for a 6-inch wrist in inches: the wrist's middle at 0 0, the fingers up the
 * page at negative y, the arm's lower side at positive x. From the wrist's upper side: the thumb, out to the side and
 * up; the four fingers together, a little spread, from the index finger to the little one; the hand's lower edge; and
 * the forearm, widening toward the elbow.
 */
const HAND =
  "M-1.107 0C-1.13 -0.3 -1.16 -0.5 -1.22 -0.62C-1.5 -1.1 -1.85 -1.75 -2.12 -2.36C-2.3 -2.76 -2.22 -3.02 -1.98 -3.0" +
  "C-1.8 -2.98 -1.66 -2.74 -1.42 -2.42C-1.48 -2.9 -1.54 -3.5 -1.58 -4.2C-1.62 -4.9 -1.64 -5.5 -1.6 -5.86" +
  "C-1.56 -6.2 -1.04 -6.24 -0.98 -5.9C-0.9 -5.4 -0.84 -4.7 -0.8 -4.1" +
  "C-0.8 -4.9 -0.79 -5.7 -0.76 -6.3C-0.72 -6.7 -0.06 -6.72 -0.02 -6.3C0.02 -5.7 0.03 -4.9 0.03 -4.1" +
  "C0.06 -4.8 0.1 -5.5 0.14 -6.02C0.2 -6.42 0.82 -6.36 0.84 -5.96C0.86 -5.4 0.84 -4.7 0.8 -3.96" +
  "C0.86 -4.4 0.94 -4.9 1.02 -5.2C1.12 -5.56 1.62 -5.5 1.58 -5.08C1.54 -4.5 1.48 -3.8 1.44 -3.3" +
  "C1.48 -2.6 1.54 -1.6 1.4 -0.9C1.32 -0.5 1.2 -0.2 1.107 0L1.66 5L-1.66 5Z";

/** Where the fingers part, each a line down from between two fingers to the knuckles, and the thumb's crease. */
const PARTS = "M-0.8 -4.1L-0.8 -3.72M0.03 -4.1L0.03 -3.8M0.8 -3.96L0.8 -3.6M-1.42 -2.42C-1.36 -2.2 -1.3 -1.9 -1.26 -1.6";

/**
 * A hand raised from the bottom left, its back to us, with the forearm below it (see `HAND`; the caller turns and
 * scales it), shaded across and lit a little left of its middle.
 */
function Arm({ id, form }: { id: string; form: string }) {
  const edge = tone(form, -0.32);
  return (
    <g>
      <defs>
        <Rounded id={`${id}-arm`} form={form} from={[-2.2, 0]} to={[1.7, 0]} />
      </defs>
      <path d={HAND} fill={`url(#${id}-arm)`} stroke={edge} strokeWidth={0.028} strokeLinejoin="round" />
      <path d={PARTS} fill="none" stroke={edge} strokeWidth={0.024} strokeLinecap="round" />
    </g>
  );
}

/** Half the width of a wrist `size` inches round, in inches: a wrist is an oval about 1.4 times as wide as deep. */
const halfWidth = (size: number) => size / 5.42;

/** Where a bangle sits round the wrist, in inches on the arm (see `Arm`), and how big it is. */
function placeBangle(wrist: number, i: number) {
  const a = halfWidth(wrist);
  // Each bangle a little further down the arm than the one before; the arm widens as it goes.
  const y = 0.22 + i * 0.3;
  const reach = a + 0.11 * y * Math.sqrt(6 / wrist);
  // Open enough to pass over the hand: about 0.3 in wider than the wrist. It hangs from the top of the arm, so it
  // touches the upper side and stands off the lower one.
  const r = a + 0.15;
  return { cx: -reach + r, cy: y, rx: r, ry: r * 0.24 };
}

/**
 * Bangles on a wrist `size` inches round, the first one nearest the hand, with their charms (`product.charms`)
 * hanging under the wrist. Its picture is 200 by 220.
 */
export function WristPicture({ size, products, className }: { size: number; products: Product[]; className?: string }) {
  const photo = scenePhoto("on-body", `wrist ${size} ${products.map((p) => p.id).join(" ")}`);
  if (photo)
    return (
      <svg viewBox="0 0 200 220" className={className} aria-hidden>
        <image href={photo} width={200} height={220} />
      </svg>
    );
  const form = FORM;
  const id = `wr-${hash(`${size}${products.map((p) => p.id).join()}`)}`;
  const k = halfWidth(size) / halfWidth(6);
  const [ox, oy, turn] = [82, 140, 40];
  const [c, s] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)];
  /** A point on the arm, in inches (see `Arm`), in the picture. */
  const at = (x: number, y: number): Point => [ox + U * (x * c - y * s), oy + U * (x * s + y * c)];
  const rings = products.map((p, i) => ({ p, i, ...placeBangle(size, i) }));
  /** The point `deg` round a bangle's ring, 0 at its lower end, toward us at 90. */
  const onRing = (r: (typeof rings)[number], deg: number) =>
    at(r.cx + r.rx * Math.cos((deg * Math.PI) / 180), r.cy + r.ry * Math.sin((deg * Math.PI) / 180));
  // The charms hang from the lowest stretch of each ring, spread round it, the back ones first.
  const charms = rings.flatMap((r) => {
    const kinds = r.p.charms ?? [];
    const spots = kinds.length === 1 ? [20] : kinds.length === 2 ? [-6, 52] : [-24, 22, 70];
    return kinds.map((kind, j) => ({ r, kind, deg: spots[j], key: `${r.p.id}-${kind}-${j}` }));
  });
  charms.sort((x, y) => Math.sin((x.deg * Math.PI) / 180) + x.r.i * 0.3 - (Math.sin((y.deg * Math.PI) / 180) + y.r.i * 0.3));
  const charm = (m: (typeof charms)[number], body: boolean) => {
    const [px, py] = onRing(m.r, m.deg);
    // The product drawings' charms are 30 across; these are half an inch.
    const scale = (U * 0.5) / 30;
    return (
      <g key={`${m.key}-${body}`} transform={`translate(${px} ${py}) scale(${scale}) translate(${-px} ${-py})`}>
        <Charm kind={m.kind} x={px} y={py} id={`${id}-${m.r.i}`} c={m.r.p.colors} body={body} />
      </g>
    );
  };
  const wire = U * 0.075;
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden>
      <defs>
        {rings.map((r) => (
          <g key={r.i}>
            <Dome id={`${id}-${r.i}-dome`} metal={r.p.colors.metal} />
            {r.p.colors.stone && <Gem id={`${id}-${r.i}-gem`} stone={r.p.colors.stone} />}
          </g>
        ))}
      </defs>
      <g transform={`translate(${ox} ${oy}) rotate(${turn}) scale(${U})`}>
        {/* The back of each ring, mostly behind the wrist. */}
        {rings.map((r) => (
          <path
            key={r.i}
            d={`M${r.cx + r.rx} ${r.cy}A${r.rx} ${r.ry} 0 0 0 ${r.cx - r.rx} ${r.cy}`}
            fill="none"
            stroke={tone(r.p.colors.metal, -0.38)}
            strokeWidth={wire / U}
          />
        ))}
      </g>
      {charms.filter((m) => Math.sin((m.deg * Math.PI) / 180) < 0).map((m) => [charm(m, false), charm(m, true)])}
      <g transform={`translate(${ox} ${oy}) rotate(${turn}) scale(${U}) scale(${k} ${Math.sqrt(k)})`}>
        <Arm id={id} form={form} />
      </g>
      <g transform={`translate(${ox} ${oy}) rotate(${turn}) scale(${U})`}>
        {/* The front of each ring, over the wrist, with a line of light along it. */}
        {rings.map((r) => (
          <g key={r.i} fill="none" strokeLinecap="round">
            <path d={`M${r.cx + r.rx} ${r.cy}A${r.rx} ${r.ry} 0 0 1 ${r.cx - r.rx} ${r.cy}`} stroke={tone(r.p.colors.metal, -0.08)} strokeWidth={wire / U} />
            <path
              d={`M${r.cx + r.rx * 0.9} ${r.cy + r.ry * 0.44}A${r.rx} ${r.ry} 0 0 1 ${r.cx - r.rx * 0.6} ${r.cy + r.ry * 0.8}`}
              stroke={tone(r.p.colors.metal, 0.62)}
              strokeWidth={wire / U / 3}
            />
          </g>
        ))}
      </g>
      {charms.filter((m) => Math.sin((m.deg * Math.PI) / 180) >= 0).map((m) => [charm(m, false), charm(m, true)])}
    </svg>
  );
}

/**
 * A necklace on a neck, from the front: the neck and the top of the chest, the necklace's chain at `length` inches with
 * its drop (`colors.stone`) at the foot, and with `max`, the chain let out to that length, dashed. A photo, where the
 * piece has one at that length; else drawn, with the collarbones and a dark top (`top`). Its picture is 200 by 220.
 */
export function NeckPicture({ length, max, product, top, className }: { length: number; max?: number; product: Product; top: string; className?: string }) {
  const label = (y: number, text: string, strong: boolean): ReactNode => (
    <text x={110} y={y + 5} fontSize={15} fontWeight={strong ? 600 : 500} fill={strong ? "#262626" : "#737373"}>
      {text}
    </text>
  );
  const key = `neck ${length} ${product.id}`;
  const photo = scenePhoto("on-body", key);
  const worn = neckChains[key];
  if (photo && worn) {
    // The chain let out to `max`, dashed: the photo's chain with its ends where they are and its foot lower by half the
    // extra length (as `foot` below has it), each point between moved down in proportion.
    const [sy, low] = [worn[0][1], worn[3][1]];
    const lower = max ? U * ((max - length) / 2) : 0;
    const [a, b, c, d, e, f, g] = worn.map(([x, y]) => `${x} ${Math.round((sy + ((y - sy) * (low + lower - sy)) / (low - sy)) * 10) / 10}`);
    return (
      <svg viewBox="0 0 200 220" className={className} aria-hidden>
        <image href={photo} width={200} height={220} />
        {max && <path d={`M${a}C${b} ${c} ${d}C${e} ${f} ${g}`} fill="none" stroke={tone(product.colors.metal, -0.1)} strokeWidth={0.9} strokeDasharray="2.4 2.4" opacity={0.8} />}
        {label(low + 6, `${length} in`, true)}
        {max && label(low + lower + 2, `${max} in`, false)}
      </svg>
    );
  }
  const form = FORM;
  const id = `nk-${hash(`${length}${max}${product.id}`)}`;
  // Where the chain comes round from the back of the neck, and how low it falls at each length: a 13-inch neck, so
  // the front of a chain falls about half its spare length below the neck's foot.
  const [lx, rx, sy] = [47, 153, 86];
  const foot = (inches: number) => sy + U * ((inches - 13) / 2) - 3;
  const chain = (inches: number) => {
    const y = foot(inches);
    return `M${lx} ${sy}C${lx + 6} ${sy + (y - sy) * 0.62} ${100 - 24} ${y} 100 ${y}C${100 + 24} ${y} ${rx - 6} ${sy + (y - sy) * 0.62} ${rx} ${sy}`;
  };
  const drop = foot(length);
  const metal = product.colors.metal;
  const scale = (U * 0.315) / 25;
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden>
      <defs>
        <Rounded id={`${id}-neck`} form={form} from={[36, 0]} to={[164, 0]} />
        <radialGradient id={`${id}-chest`} cx="0.5" cy="0.1" r="0.8">
          <stop offset="0" stopColor={tone(form, 0.22)} />
          <stop offset="1" stopColor={tone(form, -0.12)} />
        </radialGradient>
        <linearGradient id={`${id}-jaw`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tone(form, -0.4)} stopOpacity={0.55} />
          <stop offset="0.3" stopColor={tone(form, -0.4)} stopOpacity={0} />
        </linearGradient>
        <Dome id={`${id}-dome`} metal={metal} />
        {product.colors.stone && <Gem id={`${id}-gem`} stone={product.colors.stone} />}
      </defs>
      {/* The shoulders and chest, then the neck over them, in shade under the jaw. */}
      <path d="M-4 112C30 96 44 86 46 64L154 64C156 86 170 96 204 112L204 220L-4 220Z" fill={`url(#${id}-chest)`} stroke={tone(form, -0.3)} strokeWidth={0.8} />
      <path d="M40 0C42 30 44 60 48 78C60 92 140 92 152 78C156 60 158 30 160 0Z" fill={`url(#${id}-neck)`} />
      <path d="M40 0C42 30 44 60 48 78C60 92 140 92 152 78C156 60 158 30 160 0Z" fill={`url(#${id}-jaw)`} />
      <path d="M40 0C42 30 44 60 48 78M160 0C158 30 156 60 152 78" fill="none" stroke={tone(form, -0.3)} strokeWidth={0.8} />
      {/* The collarbones and the dip between them, faint. */}
      <g fill="none" strokeLinecap="round">
        <path d="M91 111C72 105 46 101 6 107M109 111C128 105 154 101 194 107" stroke={tone(form, 0.45)} strokeWidth={1.6} opacity={0.8} />
        <path d="M91 113.5C72 107.5 46 103.5 6 109.5M109 113.5C128 107.5 154 103.5 194 109.5" stroke={tone(form, -0.16)} strokeWidth={0.9} opacity={0.7} />
        <path d="M94 105Q100 111 106 105" stroke={tone(form, -0.2)} strokeWidth={1} />
      </g>
      {/* A dark top, scooped low. */}
      <path d="M-4 170C40 178 70 196 100 198C130 196 160 178 204 170L204 220L-4 220Z" fill={top} />
      {/* The chain let out to its longest, dashed; then the chain as worn, and its drop. */}
      {max && <path d={chain(max)} fill="none" stroke={tone(metal, -0.1)} strokeWidth={0.9} strokeDasharray="2.4 2.4" opacity={0.8} />}
      <path d={chain(length)} fill="none" stroke={tone(metal, -0.12)} strokeWidth={1.1} />
      <path d={chain(length)} fill="none" stroke={tone(metal, 0.5)} strokeWidth={0.45} strokeDasharray="1 2" />
      <g transform={`translate(100 ${drop}) scale(${scale}) translate(-100 ${-drop})`}>
        <Charm kind="crystal" x={100} y={drop - 12} id={id} c={product.colors} body />
      </g>
      {label(drop + 6, `${length} in`, true)}
      {max && label(foot(max) + 2, `${max} in`, false)}
    </svg>
  );
}
