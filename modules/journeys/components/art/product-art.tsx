import type { CSSProperties, ReactNode } from "react";
import { productPhotos } from "../../config/product-photos";
import { scenePhoto } from "../../config/scene-photos";
import type { Product } from "../../lib/types";
import { brandFile } from "./brand-mark";

/**
 * The demo brands' products: a photo where the product has one (config/product-photos.ts), else a drawing, flat
 * shapes with soft light and a shadow. Each drawing reads the colours it needs from the product (`colors`), so one
 * shoe drawing serves every colourway.
 *
 * Every photo and drawing sits in the same 400 × 260 frame, so products of a kind line up wherever they're shown. With
 * `fit`, the frame closes in on the product instead (see `artBox`), for a thumbnail or a flat lay that sizes each piece
 * on its own: a pair of trousers fills its tile's height, a tee its width. With `crop`, it shows only that region of the
 * frame (x, y, width, height), as a photo taken close up does.
 *
 * Gradient and filter ids come from the product's id and colours (no hooks), so a drawing works in server and client
 * components alike; the same product twice on a page shares identical definitions, which is harmless.
 */
export function ProductArt({
  product,
  className,
  style,
  fit = false,
  crop,
}: {
  product: Product;
  className?: string;
  style?: CSSProperties;
  fit?: boolean;
  crop?: [number, number, number, number];
}) {
  // A worn piece (`product.worn`) gets ids of its own, as it can sit beside the new one on a page.
  const id = `pa-${hash(product.id + JSON.stringify(product.colors) + (product.worn ? JSON.stringify(product.worn) : ""))}`;
  const photo = photoOf(product);
  const draw = drawings[product.art as keyof typeof drawings];
  const box = crop ?? (fit ? artBox(product) : [0, 0, 400, 260]);
  return (
    <svg viewBox={box.join(" ")} className={className} style={style} role="img" aria-label={`${product.label ? `${product.label} ` : ""}${product.name}`}>
      {photo ? (
        <image href={`/journeys/products/${photo.src ?? product.id}.webp`} x={photo.box[0]} y={photo.box[1]} width={photo.box[2]} height={photo.box[3]} />
      ) : draw ? (
        draw(product.colors, id, product)
      ) : (
        <Placeholder product={product} id={id} />
      )}
    </svg>
  );
}

/** A product's photo, if it has one; a piece drawn worn (`worn`) keeps its drawing, which shows the wear. */
const photoOf = (product: Product) => (product.worn ? undefined : productPhotos[product.id]);

/** Each drawing's own box in the frame (x, y, width, height), its shadow included, for `fit`. */
const boxes: Partial<Record<Product["art"], [number, number, number, number]>> = {
  "sneaker-terrace": [24, 60, 356, 176],
  "sneaker-court": [24, 58, 356, 178],
  "sneaker-trail": [26, 44, 352, 192],
  "sneaker-hiker": [24, 14, 358, 224],
  "sneaker-high": [24, 4, 356, 232],
  "sneaker-runner": [20, 46, 364, 190],
  tee: [44, 16, 312, 236],
  hoodie: [50, 0, 300, 246],
  cap: [50, 54, 290, 178],
  cargo: [116, 6, 168, 256],
  trousers: [116, 6, 168, 256],
  socks: [68, 22, 266, 200],
  "care-kit": [96, 18, 252, 220],
  wipes: [76, 52, 248, 172],
  "stain-spray": [128, 14, 144, 222],
  "gummy-jar": [80, 28, 240, 206],
  spray: [140, 20, 106, 212],
  pouch: [72, 18, 256, 218],
  mist: [146, 16, 108, 218],
  "ritual-kit": [80, 12, 240, 228],
  "habit-band": [74, 44, 252, 168],
  "test-kit": [64, 66, 278, 162],
  "tint-bottle": [126, 18, 166, 218],
  "blush-bottle": [112, 26, 182, 212],
  "tint-mini": [126, 18, 166, 218],
  "blush-mini": [112, 26, 182, 212],
  "lip-oil": [40, 140, 322, 94],
  compact: [92, 12, 216, 226],
  "mini-set": [84, 14, 232, 220],
  "pump-bottle": [100, 30, 162, 204],
  "metal-tube": [134, 14, 194, 220],
  "airless-pump": [148, 30, 150, 204],
  "cream-jar": [100, 60, 250, 174],
  "shampoo-bottle": [146, 38, 116, 196],
  "squeeze-tube": [140, 16, 120, 216],
  "curler-set": [120, 20, 160, 212],
  "detangling-brush": [158, 34, 84, 212],
  bangle: [62, 40, 276, 182],
  necklace: [126, 46, 148, 154],
  "charm-necklace": [122, 60, 156, 164],
  "letter-charm": [122, 70, 156, 154],
  cuff: [40, 56, 320, 148],
  stack: [110, 112, 180, 112],
  hoops: [96, 84, 214, 140],
  studs: [74, 76, 250, 114],
  signet: [140, 76, 120, 148],
  solitaire: [132, 44, 136, 184],
  ring: [132, 44, 136, 184],
  line: [62, 32, 276, 180],
  pendant: [140, 24, 120, 190],
  cloth: [96, 48, 212, 182],
  "travel-case": [96, 56, 210, 172],
};

/**
 * A product's box in the 400 × 260 frame (x, y, width, height), as `fit` draws it: its photo's (the box its photo names
 * for this, as a necklace's chain runs out of the frame, else where the photo sits), else its drawing's, or the whole
 * frame for a drawing with none.
 */
export const artBox = (product: Product): [number, number, number, number] => {
  const photo = photoOf(product);
  return photo?.fit ?? photo?.box ?? boxes[product.art] ?? [0, 0, 400, 260];
};

/** Whether a product's photo or drawing carries words or a logo, which a mirrored picture would print backwards. */
export const isPack = (product: Product) => Boolean(product.printed || product.logo || photoOf(product)?.words);

/**
 * A word printed on a label at most `width` across: at its set size and spacing, or both scaled down until it fits
 * (Space Grotesk's bold capitals run about 0.64 em).
 */
function fitWord(word: string, size: number, tracking: number, width: number) {
  const k = Math.min(1, width / (word.length * (0.64 * size + tracking)));
  return { fontSize: Math.round(size * k * 100) / 100, letterSpacing: Math.round(tracking * k * 100) / 100 };
}

/**
 * Stillblock's mark, the offset-block stair, filled, 24 × 22: on its own label's pieces (the tees, the hoodie, the cap,
 * a tongue tag), the one brand in the demos that sells clothes.
 */
const STAIR = "M15 2.3H24V12H17V21.7H0V16H8V9.6H15Z";

export function hash(text: string) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

type Colors = Record<string, string>;

/** The shadow a garment casts on the surface it's laid on: its shapes (the children), dark, blurred and dropped. */
function Drop({ id, children, dy = 5 }: { id: string; children: ReactNode; dy?: number }) {
  return (
    <>
      <filter id={`${id}-drop`} x="-20%" y="-20%" width="140%" height="150%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <g transform={`translate(0 ${dy})`} fill="#000" opacity={0.2} filter={`url(#${id}-drop)`}>
        {children}
      </g>
    </>
  );
}

/** The soft shadow under a drawing that stands upright: a shoe, a jar or a bottle. */
function Ground({ id, cx = 202, cy = 222, rx = 168 }: { id: string; cx?: number; cy?: number; rx?: number }) {
  return (
    <>
      <filter id={`${id}-blur`} x="-20%" y="-200%" width="140%" height="500%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <ellipse cx={cx} cy={cy} rx={rx} ry={9} fill="#000" opacity={0.16} filter={`url(#${id}-blur)`} />
      <ellipse cx={cx} cy={cy - 2} rx={rx * 0.8} ry={4} fill="#000" opacity={0.1} />
    </>
  );
}

/** Light from above: a white sheen at the top fading to a touch of shade at the foot, laid over a shape. */
function Sheen({ id, from = 0.38, to = 0.08 }: { id: string; from?: number; to?: number }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity={from} />
      <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={to} />
    </linearGradient>
  );
}

/**
 * Suede's nap: fine noise, darker and lighter flecks, laid over a shape (the children are drawn through it). Keeps a
 * suede or nubuck upper from reading as smooth leather.
 */
function Nap({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <filter id={`${id}-nap`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={1} seed={4} result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.3 -0.11" result="flecks" />
        <feComposite in="flecks" in2="SourceGraphic" operator="in" />
      </filter>
      <g fill="#000" filter={`url(#${id}-nap)`}>
        {children}
      </g>
    </>
  );
}

/** Laces across an eyestay: a short crossing stroke at each eyelet. */
function Laces({ points, color }: { points: [number, number][]; color: string }) {
  return (
    <g>
      {points.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 9} ${y + 5} L${x + 11} ${y - 9}`} stroke="rgba(0,0,0,0.18)" strokeWidth={5.5} strokeLinecap="round" />
          <path d={`M${x - 9} ${y + 4} L${x + 11} ${y - 10}`} stroke={color} strokeWidth={4.2} strokeLinecap="round" />
          <circle cx={x - 9} cy={y + 5} r={2.2} fill="rgba(0,0,0,0.45)" />
        </g>
      ))}
    </g>
  );
}

const sneakers = {
  /**
   * A low terrace shoe: suede toe, wing and heel over a pale upper, on a thin gum sole. In suede (`finish`), the upper
   * itself has a nap, under the toe, wing and heel pieces.
   */
  "sneaker-terrace": (c: Colors, id: string, product: Product) => {
    const upper =
      "M44 190C37 176 46 160 66 154C92 147 116 138 138 126C162 112 188 98 214 92L236 90C248 98 262 106 282 107C300 108 312 100 322 92C336 86 350 88 356 98C364 118 366 156 364 190Z";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={product.finish === "suede" ? 0.24 : 0.38} />
          <Sheen id={`${id}-so`} from={0.25} to={0.18} />
        </defs>
        <Ground id={id} />
        {/* Tongue, behind the upper. */}
        <path d="M212 94C212 80 224 70 239 72C250 74 253 86 247 99Z" fill={c.upper} stroke="rgba(0,0,0,0.12)" />
        <path d="M222 80l14 -3" stroke={c.accent} strokeWidth={5} strokeLinecap="round" />
        <path d={upper} fill={c.upper} />
        {product.finish === "suede" && (
          <Nap id={id}>
            <path d={upper} />
          </Nap>
        )}
        {/* Collar lining. */}
        <path d="M236 90C248 98 262 106 282 107C300 108 312 100 322 92C314 97 300 102 284 102C266 102 250 97 240 89Z" fill="rgba(0,0,0,0.22)" />
        {/* Suede toe, eyestay, wing and heel. */}
        <path d="M44 190C37 176 46 160 66 154C82 150 96 145 108 140C115 155 113 174 105 190Z" fill={c.overlay} />
        <path d="M124 134C150 121 178 105 208 95L234 89L240 99C214 106 188 120 162 138C152 145 141 150 132 152Z" fill={c.overlay} />
        <path d="M150 190C170 166 196 142 226 128L243 134C217 150 195 168 179 190Z" fill={c.overlay} />
        <path d="M326 90C338 86 350 88 356 98C364 118 366 156 364 190L331 190C337 158 335 120 326 90Z" fill={c.overlay} />
        <path d="M339 94L351 95L355 120L343 120Z" fill={c.accent} />
        <path d={upper} fill={`url(#${id}-sh)`} />
        <Laces points={[[142, 137], [164, 126], [186, 115], [208, 104], [228, 95]]} color={c.laces} />
        {/* Stitching above the sole. */}
        <path d="M50 184L360 184" stroke="rgba(0,0,0,0.16)" strokeWidth={1.2} strokeDasharray="3 4" />
        {/* Gum sole. */}
        <path d="M34 196C34 189 40 186 50 186L354 185C364 185 370 190 370 197L370 201C370 208 364 211 354 211L54 211C42 211 34 205 34 196Z" fill={c.sole} />
        <path d="M34 196C34 189 40 186 50 186L354 185C364 185 370 190 370 197L370 201C370 208 364 211 354 211L54 211C42 211 34 205 34 196Z" fill={`url(#${id}-so)`} />
        <path d="M40 202L366 202" stroke="rgba(0,0,0,0.14)" strokeWidth={1.2} />
      </>
    );
  },

  /**
   * A clean court shoe: perforated toe, a tall stitched cupsole. A toe cap in its own colour (`colors.toe`) moves the
   * perforations back to the vamp; with suede overlays (`finish: "suede-trim"`), the toe cap, eyestay and heel have a
   * nap; a tongue tag (`colors.tag`) carries Stillblock's stair, for its own pair.
   */
  "sneaker-court": (c: Colors, id: string, product: Product) => {
    const upper =
      "M46 184C38 170 46 156 66 150C94 143 120 134 142 122C166 108 190 96 216 90L238 88C250 96 264 104 284 105C302 106 314 98 324 90C338 84 352 86 358 96C366 116 368 152 366 184Z";
    const eyestay = "M128 132C152 120 180 104 210 94L236 88L240 98C216 104 190 118 164 136C154 143 143 148 134 150Z";
    const heel = "M330 88C342 84 352 86 358 96C366 116 368 152 366 184L338 184C342 152 340 118 330 88Z";
    // The toe cap: the upper in front of the toe seam, cut to the upper's outline.
    const toe = "M30 110L108 110L108 140C116 156 115 172 108 184L30 184Z";
    const perfs = c.toe ? { x: 124, y: 158 } : { x: 62, y: 164 };
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.5} to={0.1} />
          <Sheen id={`${id}-so`} from={0.4} to={0.12} />
          <clipPath id={`${id}-up`}>
            <path d={upper} />
          </clipPath>
        </defs>
        <Ground id={id} />
        <path d="M214 92C214 78 226 68 241 70C252 72 255 84 249 97Z" fill={c.upper} stroke="rgba(0,0,0,0.1)" />
        {c.tag && (
          <g transform="translate(225 75) rotate(-10)">
            <rect width={17} height={13} rx={1.5} fill="none" stroke="rgba(0,0,0,0.14)" />
            <path d={STAIR} transform="translate(3.5 2.3) scale(0.42)" fill={c.tag} />
          </g>
        )}
        <path d={upper} fill={c.upper} stroke="rgba(0,0,0,0.08)" />
        <path d="M238 88C250 96 264 104 284 105C302 106 314 98 324 90C316 95 302 100 286 100C268 100 252 95 242 87Z" fill="rgba(0,0,0,0.16)" />
        {c.toe && <path d={toe} fill={c.toe} clipPath={`url(#${id}-up)`} />}
        {/* Toe cap seam and perforations. */}
        <path d="M108 140C116 156 115 172 108 184" stroke="rgba(0,0,0,0.14)" strokeWidth={1.4} fill="none" />
        <path d="M112 140C120 156 119 172 112 184" stroke="rgba(0,0,0,0.1)" strokeWidth={1} strokeDasharray="2.5 3" fill="none" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <circle key={`${row}-${col}`} cx={perfs.x + col * 10 + row * 4} cy={perfs.y + row * 7 - col * 2} r={1.3} fill="rgba(0,0,0,0.2)" />
          )),
        )}
        {/* Side panel seam, eyestay and heel tab. */}
        <path d="M152 184C168 160 196 136 230 124" stroke="rgba(0,0,0,0.12)" strokeWidth={1.4} fill="none" />
        <path d={eyestay} fill={c.overlay} />
        <path d={heel} fill={c.overlay} />
        {product.finish === "suede-trim" && (
          <Nap id={id}>
            <path d={eyestay} />
            <path d={heel} />
            {c.toe && <path d={toe} clipPath={`url(#${id}-up)`} />}
          </Nap>
        )}
        <path d="M342 92L354 94L357 116L345 116Z" fill={c.accent} />
        <path d={upper} fill={`url(#${id}-sh)`} />
        <Laces points={[[146, 135], [168, 124], [190, 113], [212, 102], [231, 93]]} color={c.laces} />
        {/* Cupsole with its stitch line. */}
        <path d="M34 190C34 182 40 178 50 178L354 177C364 177 370 182 370 190L370 202C370 209 364 213 354 213L54 213C42 213 34 207 34 196Z" fill={c.sole} stroke="rgba(0,0,0,0.1)" />
        <path d="M34 190C34 182 40 178 50 178L354 177C364 177 370 182 370 190L370 202C370 209 364 213 354 213L54 213C42 213 34 207 34 196Z" fill={`url(#${id}-so)`} />
        <path d="M44 188L362 187" stroke="rgba(0,0,0,0.18)" strokeWidth={1.1} strokeDasharray="3 3.5" />
        <path d="M38 205L366 205" stroke="rgba(0,0,0,0.08)" strokeWidth={1} />
      </>
    );
  },

  /** A trail shoe: higher collar, toe bumper, pull loop and a lugged sole. */
  "sneaker-trail": (c: Colors, id: string) => {
    const upper =
      "M46 184C38 168 48 150 70 144C98 137 122 126 144 112C168 96 192 82 218 76L240 74C252 82 266 90 284 90C300 90 312 82 322 74C338 66 354 70 360 82C368 104 370 148 368 184Z";
    const lugs = Array.from({ length: 16 }, (_, i) => 52 + i * 20);
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.28} to={0.14} />
          <pattern id={`${id}-rip`} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 4h8M4 0v8" stroke="rgba(0,0,0,0.07)" strokeWidth={1} />
          </pattern>
        </defs>
        <Ground id={id} cy={224} />
        <path d="M216 78C216 62 228 52 244 54C256 56 259 70 252 84Z" fill={c.overlay} />
        <path d={upper} fill={c.upper} />
        <path d={upper} fill={`url(#${id}-rip)`} />
        <path d="M240 74C252 82 266 90 284 90C300 90 312 82 322 74C314 80 300 86 286 86C268 86 252 80 244 72Z" fill="rgba(0,0,0,0.3)" />
        {/* Bumper, cage and heel. */}
        <path d="M46 184C38 168 48 150 70 144C86 140 100 135 112 129C118 148 116 168 110 184Z" fill={c.overlay} />
        <path d="M134 120L160 106L176 184L150 184Z" fill={c.overlay} opacity={0.9} />
        <path d="M190 92L212 80L226 184L200 184Z" fill={c.overlay} opacity={0.9} />
        <path d="M322 74C338 66 354 70 360 82C368 104 370 148 368 184L330 184C338 148 334 106 322 74Z" fill={c.overlay} />
        {/* Pull loop. */}
        <path d="M344 70C346 58 356 54 362 60C366 66 364 76 358 82" stroke={c.laces} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={upper} fill={`url(#${id}-sh)`} />
        <Laces points={[[150, 118], [172, 106], [194, 94], [216, 83], [236, 76]]} color={c.laces} />
        <path d="M54 178L362 178" stroke={c.accent} strokeWidth={3} strokeLinecap="round" opacity={0.9} />
        {/* Midsole and lugs. */}
        <path d="M36 190C36 183 42 180 52 180L354 179C364 179 370 184 370 191L370 198C370 204 365 207 356 207L56 207C44 207 36 201 36 194Z" fill="#e9e6dc" />
        <path d="M40 206L366 206L366 214L40 214Z" fill={c.sole} />
        {lugs.map((x) => (
          <path key={x} d={`M${x - 6} 213L${x + 6} 213L${x + 4} 220L${x - 4} 220Z`} fill={c.sole} />
        ))}
      </>
    );
  },

  /**
   * A hiking shoe: a padded collar that rises at the heel, a rubber rand around the foot, a leather eyestay with metal
   * hooks at the top, on a pale midsole and a deep-lugged outsole. In suede or nubuck (`finish`), the upper has a nap.
   */
  "sneaker-hiker": (c: Colors, id: string, product: Product) => {
    const upper =
      "M44 180C36 162 46 142 70 136C98 130 122 118 144 104C166 90 186 74 206 60C216 52 226 46 238 44L250 44C266 52 284 56 300 54C316 52 326 44 336 38C350 34 360 40 364 54C370 84 372 136 370 180Z";
    const outsole = c.outsole ?? c.overlay;
    const lugs = Array.from({ length: 12 }, (_, i) => 54 + i * 28);
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={product.finish === "suede" ? 0.22 : 0.34} to={0.12} />
        </defs>
        <Ground id={id} cy={226} rx={170} />
        {/* Padded tongue above the collar. */}
        <path d="M226 50C222 30 234 18 250 20C262 22 266 34 260 48Z" fill={c.upper} stroke="rgba(0,0,0,0.12)" />
        <path d={upper} fill={c.upper} />
        {product.finish === "suede" && (
          <Nap id={id}>
            <path d={upper} />
          </Nap>
        )}
        {/* The collar's padding, then the rubber rand: toe cap, a band along the foot, the heel. */}
        <path d="M246 46C264 54 284 58 300 56C318 54 330 46 338 40L342 52C332 60 318 66 300 68C280 70 262 66 248 58Z" fill={c.overlay} />
        <path d="M44 180C36 162 46 142 70 136C86 132 98 128 110 122C116 142 116 162 112 180Z" fill={c.overlay} />
        <path d="M40 168C120 164 250 162 370 166L370 180L44 180Z" fill={c.overlay} />
        <path d="M328 166C334 132 334 96 326 66C334 52 350 44 360 50C368 80 372 128 370 166Z" fill={c.accent} />
        {/* Leather eyestay, a seam across the quarter, the pull loop. */}
        <path d="M128 116C150 104 170 90 190 74C204 62 220 52 236 46L246 46L248 58C232 62 220 70 208 80C188 98 166 114 142 128Z" fill={c.accent} />
        <path d="M150 166C178 138 220 108 272 86" stroke="rgba(0,0,0,0.14)" strokeWidth={1.4} fill="none" />
        {/* Stitching along the rand and under the eyestay. */}
        <path d="M50 163C120 159 250 157 366 161" stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} strokeDasharray="3 3.5" fill="none" />
        <path d="M138 124C162 110 186 92 206 74C218 64 230 56 244 52" stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} strokeDasharray="3 3.5" fill="none" />
        <path d="M352 42C354 30 364 26 370 32C374 38 372 48 366 54" stroke={c.laces} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={upper} fill={`url(#${id}-sh)`} />
        <Laces points={[[136, 120], [154, 108], [172, 95], [190, 82], [206, 70]]} color={c.laces} />
        {/* Hooks at the top of the eyestay, the laces wound round them. */}
        {[
          [220, 60],
          [238, 50],
        ].map(([x, y]) => (
          <g key={x}>
            <path d={`M${x - 10} ${y + 6}L${x + 4} ${y - 4}`} stroke={c.laces} strokeWidth={4.2} strokeLinecap="round" />
            <circle cx={x} cy={y} r={4.6} fill="none" stroke="#d9d4c6" strokeWidth={2.2} />
          </g>
        ))}
        {/* Midsole, outsole and its deep lugs. */}
        <path d="M32 186C32 178 38 174 48 174L358 173C368 173 374 178 374 186L374 196C374 200 370 202 364 202L46 202C38 202 32 198 32 192Z" fill={c.sole} />
        <path d="M32 186C32 178 38 174 48 174L358 173C368 173 374 178 374 186" stroke="rgba(0,0,0,0.08)" strokeWidth={1.4} fill="none" />
        <path d="M34 200L372 200L372 210C372 214 368 216 362 216L44 216C38 216 34 213 34 208Z" fill={outsole} />
        {lugs.map((x) => (
          <path key={x} d={`M${x - 10} 215L${x + 10} 215L${x + 8} 223L${x - 8} 223Z`} fill={outsole} />
        ))}
      </>
    );
  },

  /**
   * A basketball high-top: toe cap, eyestay and heel counter over a pale upper, a padded collar, a stitched cupsole. In
   * suede or nubuck (`finish`), the upper is matte, with a nap.
   */
  "sneaker-high": (c: Colors, id: string, product: Product) => {
    const upper =
      "M46 184C38 170 46 156 66 150C94 143 118 132 138 118C160 102 180 82 200 62C212 50 226 40 242 36L252 35C272 40 296 42 318 38C330 35 340 33 348 35C354 44 356 60 356 82C356 104 362 124 365 148C367 164 368 174 366 184Z";
    const sole =
      "M34 190C34 182 40 178 50 178L354 177C364 177 370 182 370 190L370 202C370 209 364 213 354 213L54 213C42 213 34 207 34 196Z";
    const suede = product.finish === "suede";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={suede ? 0.24 : 0.5} to={0.1} />
          <Sheen id={`${id}-so`} from={0.4} to={0.12} />
        </defs>
        <Ground id={id} />
        {/* Tongue above the collar, with its tag. */}
        <path d="M232 40C228 22 240 10 256 12C268 14 272 26 266 40Z" fill={c.upper} stroke="rgba(0,0,0,0.1)" />
        <path d="M240 24L262 24L261 31L241 31Z" fill={c.overlay} />
        <path d={upper} fill={c.upper} stroke="rgba(0,0,0,0.08)" />
        <path d="M252 35C272 40 296 42 318 38C330 35 340 33 348 35C338 38 326 41 316 44C294 49 270 47 256 41Z" fill="rgba(0,0,0,0.2)" />
        {/* Toe cap and perforations. */}
        <path d="M46 184C38 170 46 156 66 150C82 146 96 142 108 137C115 152 115 170 109 184Z" fill={c.overlay} />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => <circle key={`${row}-${col}`} cx={124 + col * 10 + row * 4} cy={156 + row * 7 - col * 3} r={1.3} fill="rgba(0,0,0,0.2)" />),
        )}
        {/* Eyestay, quarter seam, padded collar, heel counter and pull tab. */}
        <path d="M124 130C148 118 170 98 190 76C204 60 220 46 238 38L250 36L252 48C236 52 222 64 210 78C190 102 166 124 140 140C135 143 130 145 126 146Z" fill={c.overlay} />
        <path d="M150 184C176 150 214 112 262 84" stroke="rgba(0,0,0,0.12)" strokeWidth={1.4} fill="none" />
        <path d="M252 44C270 47 292 48 316 44C330 41 342 38 350 38C354 48 356 64 356 86C336 84 314 84 292 80C276 77 262 70 252 62Z" fill={c.accent} />
        <path d="M254 45C272 48 294 49 316 45C330 42 342 39 350 39" stroke="rgba(255,255,255,0.55)" strokeWidth={1.6} fill="none" />
        <path d="M318 184C324 156 330 128 340 104C346 98 354 96 358 100C362 124 366 156 366 184Z" fill={c.overlay} />
        <path d="M344 37C346 24 356 20 362 26C366 32 362 44 356 50" stroke={c.overlay} strokeWidth={5} fill="none" strokeLinecap="round" />
        {suede && (
          <Nap id={id}>
            <path d={upper} />
          </Nap>
        )}
        <path d={upper} fill={`url(#${id}-sh)`} />
        <Laces points={[[150, 121], [167, 106], [184, 91], [200, 76], [216, 62], [231, 50]]} color={c.laces} />
        {/* Cupsole: stitch line, and the outsole's colour along its foot. */}
        <path d={sole} fill={c.sole} stroke="rgba(0,0,0,0.1)" />
        <path d="M36 204L369 204L369 205C368 210 362 213 354 213L54 213C44 213 38 210 36 204Z" fill={c.outsole ?? c.accent} />
        <path d={sole} fill={`url(#${id}-so)`} />
        <path d="M44 188L362 187" stroke="rgba(0,0,0,0.18)" strokeWidth={1.1} strokeDasharray="3 3.5" />
      </>
    );
  },

  /** A road runner: mesh upper, reflective band, thick rocker foam. */
  "sneaker-runner": (c: Colors, id: string) => {
    const upper =
      "M52 172C44 158 52 144 72 138C98 131 122 120 144 108C168 94 192 82 218 78L240 76C252 84 266 92 284 92C300 92 312 84 322 78C338 72 352 76 358 88C366 108 368 142 366 172Z";
    const foam =
      "M30 178C28 170 36 166 48 166C120 162 220 160 300 158C330 157 356 156 368 162C378 168 380 186 374 200C368 212 356 216 340 216L90 216C60 216 36 206 32 194Z";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.35} to={0.12} />
          <linearGradient id={`${id}-fo`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.6} />
            <stop offset="1" stopColor="#000" stopOpacity={0.14} />
          </linearGradient>
          <pattern id={`${id}-mesh`} width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="3.5" cy="3.5" r="1.3" fill="rgba(0,0,0,0.14)" />
          </pattern>
        </defs>
        <Ground id={id} cy={224} rx={172} />
        <path d="M218 80C218 64 230 54 246 56C258 58 261 72 254 86Z" fill={c.upper} stroke="rgba(0,0,0,0.12)" />
        <path d={upper} fill={c.upper} />
        <path d={upper} fill={`url(#${id}-mesh)`} />
        <path d="M240 76C252 84 266 92 284 92C300 92 312 84 322 78C314 84 300 88 286 88C268 88 252 82 244 74Z" fill="rgba(0,0,0,0.28)" />
        <path d="M322 78C338 72 352 76 358 88C366 108 368 142 366 172L332 172C338 140 334 104 322 78Z" fill={c.overlay} />
        <path d="M120 170C150 146 196 124 250 114C276 110 300 112 318 118L316 130C298 124 276 122 252 126C204 134 166 152 140 172Z" fill={c.accent} />
        <path d="M132 168C162 146 204 128 252 120" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} fill="none" />
        <path d={upper} fill={`url(#${id}-sh)`} />
        <Laces points={[[150, 116], [172, 104], [194, 92], [216, 83], [236, 78]]} color={c.laces} />
        <path d={foam} fill={c.sole} />
        <path d={foam} fill={`url(#${id}-fo)`} />
        <path d="M60 192C140 186 260 182 360 186" stroke="rgba(0,0,0,0.1)" strokeWidth={1.4} fill="none" />
        <path d="M44 210C120 214 260 214 352 212" stroke={c.overlay} strokeWidth={5} strokeLinecap="round" fill="none" />
      </>
    );
  },
};

/**
 * A pair of trousers laid flat, front up: a waistband, a fly, slant pockets and two legs from one crotch point.
 * Cargos are roomier, with a drawcord waist and a bellows pocket on each thigh; trousers are straighter, with belt loops,
 * a button and a pressed crease down each leg.
 */
function pants(c: Colors, id: string, cargo: boolean) {
  const outline = cargo
    ? "M146 14L254 14L258 34C262 50 264 62 264 72L272 244C272 247 270 249 267 249L212 249C209 249 207 247 207 244L201 118C200.6 115 199.4 115 199 118L193 244C193 247 191 249 188 249L133 249C130 249 128 247 128 244L136 72C136 62 138 50 142 34Z"
    : "M148 14L252 14L255 32C259 48 261 60 261 70L258 244C258 247 256 249 253 249L210 249C207 249 205 247 205 244L201 114C200.6 111 199.4 111 199 114L195 244C195 247 193 249 190 249L147 249C144 249 142 247 142 244L139 70C139 60 141 48 145 32Z";
  const band = cargo ? 34 : 32;
  const line = { stroke: c.stitch, strokeWidth: 1.3, fill: "none" } as const;
  const stitch = { ...line, strokeDasharray: "3 3" } as const;
  return (
    <>
      <defs>
        <Sheen id={`${id}-sh`} from={0.16} to={0.12} />
      </defs>
      <Drop id={id}>
        <path d={outline} />
      </Drop>
      <path d={outline} fill={c.body} />
      {/* Waistband: gathered over elastic with a drawcord, or flat with belt loops and a button. */}
      <path d={`M${cargo ? 142 : 145} ${band}L${cargo ? 258 : 255} ${band}`} {...line} />
      {cargo ? (
        <>
          {Array.from({ length: 15 }, (_, i) => 151 + i * 7).map((x) => (
            <path key={x} d={`M${x} 18L${x} ${band - 3}`} stroke="rgba(0,0,0,0.16)" strokeWidth={1.2} />
          ))}
          <circle cx={194} cy={27} r={2} fill="rgba(0,0,0,0.35)" />
          <circle cx={206} cy={27} r={2} fill="rgba(0,0,0,0.35)" />
          <path d="M194 27C192 42 189 52 190 62M206 27C208 42 211 52 210 62" stroke={c.cord} strokeWidth={2.6} strokeLinecap="round" fill="none" />
          <path d="M190 60L190 68M210 60L210 68" stroke={c.stitch} strokeWidth={3.6} strokeLinecap="round" />
        </>
      ) : (
        <>
          {[160, 184, 216, 240].map((x) => (
            <rect key={x} x={x - 2.5} y={12} width={5} height={band - 8} rx={1.5} fill={c.body} stroke="rgba(0,0,0,0.16)" strokeWidth={1} />
          ))}
          <circle cx={205} cy={23} r={3.6} fill={c.button} stroke="rgba(0,0,0,0.2)" strokeWidth={0.8} />
        </>
      )}
      {/* The fly's J-stitch, the centre seam and the slant pockets. */}
      <path d={`M205 ${band}L205 78C205 86 201 90 196 92`} {...stitch} />
      <path d={`M200 ${band}L200 96`} {...line} />
      <path d={`M${cargo ? 158 : 160} ${band}C${cargo ? 157 : 159} 50 150 62 ${cargo ? 139 : 141} 70`} {...line} />
      <path d={`M${cargo ? 242 : 240} ${band}C${cargo ? 243 : 241} 50 250 62 ${cargo ? 261 : 259} 70`} {...line} />
      {cargo ? (
        // A bellows pocket on each thigh, under a snapped flap; a dart at each knee.
        [0, 1].map((side) => {
          const x = side ? 229 : 137;
          return (
            <g key={side}>
              <path
                d={`M${x} 136L${x + 34} 136L${x + 34} 182C${x + 34} 185 ${x + 32} 187 ${x + 29} 187L${x + 5} 187C${x + 2} 187 ${x} 185 ${x} 182Z`}
                fill={c.body}
                stroke="rgba(0,0,0,0.28)"
                strokeWidth={1.2}
              />
              <path d={`M${x + 17} 142L${x + 17} 186`} {...line} />
              <path d={`M${x - 1} 126L${x + 35} 126L${x + 35} 141L${x - 1} 141Z`} fill={c.body} stroke="rgba(0,0,0,0.3)" strokeWidth={1.2} />
              <circle cx={x + 17} cy={135} r={2.4} fill={c.stitch} />
              <path d={`M${x + 4} 206C${x + 14} 202 ${x + 22} 202 ${x + 32} 206`} {...line} />
            </g>
          );
        })
      ) : (
        <path d="M170 72L170 246M230 72L230 246" stroke="rgba(0,0,0,0.1)" strokeWidth={1.4} />
      )}
      {/* Hem stitching. */}
      <path d={cargo ? "M131 243L190 243M210 243L269 243" : "M145 243L192 243M208 243L255 243"} {...stitch} />
      {/* Ripstop (`colors.rip`): a fine grid of heavier threads over the whole cloth, pockets included. */}
      {c.rip && (
        <>
          <defs>
            <pattern id={`${id}-rip`} width="7" height="7" patternUnits="userSpaceOnUse">
              <path d="M0 3.5h7M3.5 0v7" stroke={c.rip} strokeWidth={0.6} opacity={0.7} />
            </pattern>
          </defs>
          <path d={outline} fill={`url(#${id}-rip)`} />
        </>
      )}
      <path d={outline} fill={`url(#${id}-sh)`} />
    </>
  );
}

const garments = {
  /** A tee laid flat: dropped shoulders, short wide sleeves, a ribbed collar over the back's inside, a small chest print. */
  tee: (c: Colors, id: string) => {
    const outline =
      "M170 28C150 32 128 38 106 46L56 108L90 134L114 114L112 224C112 229 115 232 120 232L280 232C285 232 288 229 288 224L286 114L310 134L344 108L294 46C272 38 250 32 230 28C220 34 210 36 200 36C190 36 180 34 170 28Z";
    const backCollar = "M170 28C180 34 190 36 200 36C210 36 220 34 230 28L227 33C218 39 209 41 200 41C191 41 182 39 173 33Z";
    const stitch = { stroke: "rgba(0,0,0,0.16)", strokeWidth: 1.2, strokeDasharray: "3 3", fill: "none" } as const;
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.3} to={0.1} />
        </defs>
        <Drop id={id}>
          <path d={outline} />
        </Drop>
        <path d={outline} fill={c.body} />
        {/* The back's inside, seen through the neck, with its collar; then the front collar over it. */}
        <path d="M170 28C180 34 190 36 200 36C210 36 220 34 230 28C222 42 212 48 200 48C188 48 178 42 170 28Z" fill="rgba(0,0,0,0.3)" />
        <path d={backCollar} fill={c.body} />
        <path d={backCollar} fill="rgba(0,0,0,0.14)" />
        <path d="M170 28C178 42 188 48 200 48C212 48 222 42 230 28L237 30C228 49 215 56 200 56C185 56 172 49 163 30Z" fill={c.body} />
        <path d="M163 30C172 49 185 56 200 56C215 56 228 49 237 30" stroke="rgba(0,0,0,0.16)" strokeWidth={1.2} fill="none" />
        {/* Dropped shoulder seams, and soft folds from the arms. */}
        <path d="M106 46C112 68 115 92 114 114M294 46C288 68 285 92 286 114" stroke="rgba(0,0,0,0.13)" strokeWidth={1.3} fill="none" />
        <path d="M121 121C133 130 141 142 145 158M279 121C267 130 259 142 255 158" stroke="rgba(0,0,0,0.035)" strokeWidth={10} strokeLinecap="round" fill="none" />
        {/* Hem and sleeve stitching. */}
        <path d="M116 224L284 224M59.6 103.2L93.6 129.2M340.4 103.2L306.4 129.2" {...stitch} />
        {/* The brand's mark, small, on the chest. */}
        <path d={STAIR} transform="translate(238 74) scale(0.66)" fill={c.print} />
        <path d={outline} fill={`url(#${id}-sh)`} />
      </>
    );
  },

  /**
   * A hoodie laid flat: the hood behind the neck with its lining showing, long sleeves down by the body, ribbed cuffs
   * and hem, a kangaroo pocket, drawcords with metal tips, a woven tag with the stair inside the neck, and the brand's
   * name embroidered across the chest in a tone of the cloth (`printed`, in `colors.print`).
   */
  hoodie: (c: Colors, id: string, product: Product) => {
    const outline =
      "M172 40C152 42 132 46 116 52L62 188L56 216C68 222 84 224 96 222L99 197L124 118L124 218L128 222L128 238L272 238L272 222L276 218L276 118L301 197L304 222C316 224 332 222 344 216L338 188L284 52C268 46 248 42 228 40C220 52 210 58 200 58C190 58 180 52 172 40Z";
    const hood = "M146 58C138 26 164 4 200 4C236 4 262 26 254 58Z";
    const lining = "M174 44C174 30 186 20 200 20C214 20 226 30 226 44C219 53 210 58 200 58C190 58 181 53 174 44Z";
    const cuffs = ["M62 188L99 197L96 222C84 224 68 222 56 216Z", "M338 188L301 197L304 222C316 224 332 222 344 216Z"];
    const pocket = "M150 150L250 150C252 172 256 196 262 218L138 218C144 196 148 172 150 150Z";
    const ribs = (x0: number, x1: number, step: number) => Array.from({ length: Math.floor((x1 - x0) / step) + 1 }, (_, i) => x0 + i * step);
    const stitch = { stroke: "rgba(0,0,0,0.2)", strokeWidth: 1.2, strokeDasharray: "3 3", fill: "none" } as const;
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.22} to={0.14} />
          <clipPath id={`${id}-cuffs`}>
            {cuffs.map((d) => (
              <path key={d} d={d} />
            ))}
          </clipPath>
        </defs>
        <Drop id={id}>
          <path d={hood} />
          <path d={outline} />
        </Drop>
        {/* The hood behind the neck: its outside, then its lining inside the opening, then the opening's edge. */}
        <path d={hood} fill={c.body} />
        <path d={hood} fill="rgba(0,0,0,0.12)" />
        <path d={lining} fill={c.body} />
        <path d={lining} fill="rgba(0,0,0,0.36)" />
        <path d="M174 44C174 30 186 20 200 20C214 20 226 30 226 44" stroke={c.body} strokeWidth={7} fill="none" />
        <rect x={193} y={33} width={14} height={11} rx={1} fill={c.tag} />
        <path d={STAIR} transform="translate(196 35) scale(0.34)" fill={c.mark} />
        <path d={outline} fill={c.body} />
        {/* Dropped shoulder seams, soft folds at the elbows. */}
        <path d="M116 52C122 72 125 96 124 118M284 52C278 72 275 96 276 118" stroke="rgba(0,0,0,0.14)" strokeWidth={1.3} fill="none" />
        <path d="M92 120C100 130 104 142 104 156M308 120C300 130 296 142 296 156" stroke="rgba(0,0,0,0.05)" strokeWidth={9} strokeLinecap="round" fill="none" />
        {/* Ribbed cuffs and hem. */}
        <g clipPath={`url(#${id}-cuffs)`}>
          {ribs(40, 360, 4).map((x) => (
            <path key={x} d={`M${x} 180L${x - 8} 230`} stroke="rgba(0,0,0,0.12)" strokeWidth={1.1} />
          ))}
        </g>
        <path d="M62 188L99 197M338 188L301 197" stroke="rgba(0,0,0,0.18)" strokeWidth={1.2} />
        {ribs(132, 268, 4).map((x) => (
          <path key={x} d={`M${x} 224L${x} 236`} stroke="rgba(0,0,0,0.12)" strokeWidth={1.1} />
        ))}
        <path d="M128 222L272 222" stroke="rgba(0,0,0,0.18)" strokeWidth={1.2} />
        {/* The kangaroo pocket: its stitched top, and the hand openings at its slanted sides. */}
        <path d={pocket} fill="rgba(0,0,0,0.04)" />
        <path d="M150 150L250 150" {...stitch} />
        <path d="M153 154C151 174 148 196 143 216M247 154C249 174 252 196 257 216" stroke="rgba(0,0,0,0.1)" strokeWidth={6} fill="none" />
        <path d="M150 150C148 172 144 196 138 218M250 150C252 172 256 196 262 218" stroke="rgba(0,0,0,0.3)" strokeWidth={1.5} fill="none" />
        {/* The name, embroidered in a tone of the cloth. */}
        {product.printed && (
          <text x={200} y={136} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={700} {...fitWord(product.printed, 14, 1.6, 104)} fill={c.print}>
            {product.printed}
          </text>
        )}
        {/* Drawcords from two eyelets, with metal tips. */}
        {[
          [190, 64, "M190 64C189 76 187 88 188 100", 188, 100],
          [210, 64, "M210 64C211 78 213 90 212 106", 212, 106],
        ].map(([x, y, d, tx, ty]) => (
          <g key={String(x)}>
            <circle cx={x} cy={y} r={2.6} fill="none" stroke={c.tip} strokeWidth={1.4} />
            <path d={String(d)} stroke={c.cord} strokeWidth={3} strokeLinecap="round" fill="none" />
            <rect x={Number(tx) - 2} y={Number(ty) - 1} width={4} height={10} rx={1.6} fill={c.tip} />
            <rect x={Number(tx) - 1.2} y={Number(ty)} width={1.2} height={8} rx={0.6} fill="#fff" opacity={0.6} />
          </g>
        ))}
        <path d={outline} fill={`url(#${id}-sh)`} />
      </>
    );
  },

  /**
   * A six-panel cap from the front left, its brim forward to the left as the shoes' toes are: a soft crown with its
   * seams, eyelets and top button, the stair embroidered on the front (`colors.mark`), and a curved brim, its underside
   * in shade along the near edge, with rows of stitching.
   */
  cap: (c: Colors, id: string) => {
    const crown = "M132 146C124 92 162 56 214 56C268 56 306 98 306 158C306 176 262 190 214 190C180 190 152 172 132 146Z";
    const brim = "M230 189C196 210 110 216 62 202C40 196 34 182 46 170C66 152 104 142 130 140C150 168 190 186 230 189Z";
    const under = "M230 189C196 210 110 216 62 202C42 196 34 184 40 174C36 190 46 202 62 207C112 222 198 216 230 189Z";
    const seam = { stroke: "rgba(0,0,0,0.2)", strokeWidth: 1.3, fill: "none" } as const;
    const stitch = { stroke: "rgba(0,0,0,0.16)", strokeWidth: 1.1, strokeDasharray: "3 3", fill: "none" } as const;
    return (
      <g transform="translate(22 6)">
        <defs>
          <Sheen id={`${id}-sh`} from={0.3} to={0.14} />
          <radialGradient id={`${id}-hi`} cx="0.36" cy="0.3" r="0.6">
            <stop offset="0" stopColor="#fff" stopOpacity={0.22} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${id}-bh`} cx="0.42" cy="0.55" r="0.55">
            <stop offset="0" stopColor="#fff" stopOpacity={0.16} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
        </defs>
        <Ground id={id} cx={178} cy={214} rx={140} />
        <path d={crown} fill={c.body} />
        <path d={crown} fill={`url(#${id}-hi)`} />
        {/* Seams from the button: the front's centre, then the side panels; an eyelet on two of the panels. */}
        <path d="M214 58C190 76 172 118 170 180M214 58C238 84 250 140 250 188M214 58C260 72 292 116 295 173" {...seam} />
        {[
          [200, 86],
          [266, 100],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={3.2} fill="rgba(0,0,0,0.14)" />
            <circle cx={x} cy={y} r={1.5} fill="rgba(0,0,0,0.4)" />
          </g>
        ))}
        <ellipse cx={214} cy={57} rx={8} ry={3.6} fill={c.body} stroke="rgba(0,0,0,0.25)" strokeWidth={1} />
        <path d={STAIR} transform="translate(171 107) scale(0.74 0.9)" fill={c.mark} />
        <path d={crown} fill={`url(#${id}-sh)`} />
        <path d="M230 189C256 188 288 178 300 169" stroke="rgba(0,0,0,0.2)" strokeWidth={1.3} fill="none" />
        {/* The brim: its underside shaded along the near edge, its top lit at the middle, stitched along its edge. */}
        <path d={under} fill={c.body} />
        <path d={under} fill="rgba(0,0,0,0.36)" />
        <path d={brim} fill={c.body} />
        <path d={brim} fill={`url(#${id}-bh)`} />
        <path d="M218 193C188 207 112 211 68 198C54 193 48 184 54 175M206 195C180 204 118 206 80 195C68 191 62 184 66 177" {...stitch} />
        <path d="M130 140C150 168 190 186 230 189" stroke="rgba(0,0,0,0.3)" strokeWidth={1.4} fill="none" />
      </g>
    );
  },

  cargo: (c: Colors, id: string) => pants(c, id, true),
  trousers: (c: Colors, id: string) => pants(c, id, false),

  /** A three-pack of crew socks, fanned out flat: ribbed cuffs, a stripe, darker heels and toes. */
  socks: (c: Colors, id: string) => {
    const sock =
      "M0 6C0 2.7 2.7 0 6 0L40 0C43.3 0 46 2.7 46 6L46 108C46 117 53 124 62 124L98 124C109 124 118 133 118 144C118 155 109 164 98 164L34 164C15 164 0 149 0 130Z";
    const places = [
      { color: c.a, at: "translate(86 30) rotate(-5)" },
      { color: c.b, at: "translate(142 40)" },
      { color: c.c, at: "translate(198 50) rotate(5)" },
    ];
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.32} to={0.1} />
        </defs>
        <Drop id={id}>
          {places.map((p) => (
            <path key={p.at} d={sock} transform={p.at} />
          ))}
        </Drop>
        {places.map((p) => (
          <g key={p.at} transform={p.at}>
            <path d={sock} fill={p.color} stroke="rgba(0,0,0,0.12)" strokeWidth={1} />
            {Array.from({ length: 9 }, (_, i) => 5 + i * 4.5).map((x) => (
              <path key={x} d={`M${x} 3L${x} 24`} stroke="rgba(0,0,0,0.09)" strokeWidth={1.2} />
            ))}
            <path d="M0 26L46 26" stroke="rgba(0,0,0,0.12)" strokeWidth={1} />
            {c.band && <path d="M0 33h46v5H0z" fill={c.band} />}
            <path d="M0 114L0 130C0 149 15 164 34 164L44 164C36 154 32 140 32 126C32 120 30 116 26 114Z" fill="rgba(0,0,0,0.08)" />
            <path d="M98 124C109 124 118 133 118 144C118 155 109 164 98 164L92 164C98 156 100 150 100 144C100 136 98 130 92 124Z" fill="rgba(0,0,0,0.08)" />
            <path d={sock} fill={`url(#${id}-sh)`} />
          </g>
        ))}
      </>
    );
  },
};

const kits = {
  /** A suede care kit: a cleaner bottle with the brand's label, a brush lying in front, an eraser block behind it. */
  "care-kit": (c: Colors, id: string, product: Product) => {
    const cap = "M134 34C134 30 137 28 141 28L157 28C161 28 164 30 164 34L164 58L134 58Z";
    const bottle = "M132 58L166 58C168 66 176 72 180 80L180 206C180 213 175 218 168 218L130 218C123 218 118 213 118 206L118 80C122 72 130 66 132 58Z";
    const brush = "M0 12C0 5 5 0 12 0L150 0C158 0 164 6 164 14L164 26L0 26Z";
    return (
      <>
        <defs>
          {/* Light across a round bottle: shade at both edges, a highlight left of centre. */}
          <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.12} />
            <stop offset="0.28" stopColor="#fff" stopOpacity={0.3} />
            <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.22} />
          </linearGradient>
          <Sheen id={`${id}-sh`} from={0.35} to={0.12} />
        </defs>
        <Ground id={id} cx={222} cy={220} rx={124} />
        {/* The eraser, behind the brush, in a paper band. */}
        <g transform="translate(250 132) rotate(8)">
          <rect width={60} height={40} rx={6} fill="#e9e4da" />
          <rect y={15} width={60} height={11} fill={c.label} />
          <rect width={60} height={40} rx={6} fill={`url(#${id}-sh)`} />
        </g>
        {/* The bottle: cap, body, label. */}
        <path d={cap} fill="#ece8df" />
        <path d={cap} fill={`url(#${id}-cyl)`} />
        <path d={bottle} fill={c.bottle} />
        <path d="M118 112L180 112L180 176L118 176Z" fill={c.label} />
        {product.printed && (
          <text x={149} y={146} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={700} {...fitWord(product.printed, 15, 1.5, 54)} fill="#fff">
            {product.printed}
          </text>
        )}
        <path d="M128 158L170 158" stroke="rgba(255,255,255,0.7)" strokeWidth={2} strokeLinecap="round" />
        <path d="M134 165L164 165" stroke="rgba(255,255,255,0.5)" strokeWidth={2} strokeLinecap="round" />
        <path d={bottle} fill={`url(#${id}-cyl)`} />
        {/* The brush, lying in front: a wooden back over dark bristles. */}
        <g transform="translate(166 178) rotate(-8)">
          <path d="M0 26L164 26L161 38L3 38Z" fill="#2b2622" />
          {Array.from({ length: 26 }, (_, i) => 8 + i * 6).map((x) => (
            <path key={x} d={`M${x} 28L${x} 37`} stroke="rgba(255,255,255,0.16)" strokeWidth={1} />
          ))}
          <path d={brush} fill={c.brush} />
          <path d="M14 8C60 6 110 7 150 10M18 17C70 15 120 16 156 19" stroke="rgba(0,0,0,0.12)" strokeWidth={1.2} fill="none" />
          <path d={brush} fill={`url(#${id}-sh)`} />
        </g>
      </>
    );
  },

  /** A soft pack of shoe wipes standing on its long edge: crimped seals at each end, a resealable flap, the brand's print. */
  wipes: (c: Colors, id: string, product: Product) => {
    const pack = "M96 88C96 80 101 76 109 76L291 76C299 76 304 80 304 88L306 198C306 206 301 210 293 210L107 210C99 210 94 206 94 198Z";
    const flap = "M146 92C146 87 150 84 155 84L245 84C250 84 254 87 254 92L254 120C254 125 250 128 245 128L155 128C150 128 146 125 146 120Z";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.42} to={0.16} />
        </defs>
        <Ground id={id} cx={200} cy={214} rx={104} />
        <path d={pack} fill={c.pack} />
        {/* Crimped seals at the two ends. */}
        {[100, 104, 108, 292, 296, 300].map((x) => (
          <path key={x} d={`M${x} 82L${x} 204`} stroke="rgba(0,0,0,0.1)" strokeWidth={1.2} />
        ))}
        <path d={flap} fill={c.flap} />
        <path d="M186 126L214 126L211 134C210 136 209 137 207 137L193 137C191 137 190 136 189 134Z" fill={c.flap} />
        <path d="M156 90L244 90" stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} strokeLinecap="round" />
        {product.printed && (
          <text x={200} y={170} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={700} {...fitWord(product.printed, 22, 3, 160)} fill={c.print}>
            {product.printed}
          </text>
        )}
        <path d="M164 184L236 184" stroke={c.print} strokeOpacity={0.7} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M176 192L224 192" stroke={c.print} strokeOpacity={0.5} strokeWidth={2.4} strokeLinecap="round" />
        <path d={pack} fill={`url(#${id}-sh)`} />
      </>
    );
  },

  /** A can of water and stain spray: a cap over a metal rim, the can with its label band and a water drop. */
  "stain-spray": (c: Colors, id: string, product: Product) => {
    const cap = "M170 62L170 30C170 24 175 20 181 20L219 20C225 20 230 24 230 30L230 62Z";
    const can = "M166 68L234 68L234 206C234 211 230 215 225 215L175 215C170 215 166 211 166 206Z";
    return (
      <>
        <defs>
          <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.14} />
            <stop offset="0.28" stopColor="#fff" stopOpacity={0.32} />
            <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.24} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={200} cy={218} rx={52} />
        <path d={cap} fill={c.cap} />
        <path d="M206 30L222 30L222 40L206 40Z" fill="rgba(0,0,0,0.18)" />
        <path d={cap} fill={`url(#${id}-cyl)`} />
        <path d={can} fill={c.can} />
        <path d="M166 106L234 106L234 180L166 180Z" fill={c.label} />
        <path d="M200 118C200 118 191 129 191 136C191 141.5 195 145.5 200 145.5C205 145.5 209 141.5 209 136C209 129 200 118 200 118Z" fill="#fff" fillOpacity={0.92} />
        {product.printed && (
          <text x={200} y={167} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={700} {...fitWord(product.printed, 12, 1.5, 58)} fill="#fff">
            {product.printed}
          </text>
        )}
        <path d={can} fill={`url(#${id}-cyl)`} />
        {/* Metal rims: where the cap meets the can, and at its foot. */}
        <rect x={164} y={62} width={72} height={7} rx={3.5} fill="#d5d0c6" />
        <rect x={164} y={62} width={72} height={7} rx={3.5} fill={`url(#${id}-cyl)`} />
        <rect x={167} y={209} width={66} height={6} rx={3} fill="#d5d0c6" />
      </>
    );
  },
};

/** A small mushroom on a label (the cap over a short stem), for the functional-edibles brand's packs. */
function Mushroom({ x, y, color, size = 1 }: { x: number; y: number; color: string; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} fill={color}>
      <path d="M-8 0C-8 -5.5 -4.4 -9 0 -9C4.4 -9 8 -5.5 8 0Z" />
      <path d="M-2.6 0L2.6 0L2.2 6C2.1 7.2 1.3 8 0 8C-1.3 8 -2.1 7.2 -2.2 6Z" />
    </g>
  );
}

/**
 * Daygrove's pack art: a half sun (`colors.sun`) rising with its rays, and below it two rolling hills, the far one in
 * `colors.hill2` and the near one in `colors.hill`, wide enough to be cut to any pack by a clip path. `y` is the sun's
 * base, `r` its radius.
 */
function Sunrise({ x, y, r, c, hills = true }: { x: number; y: number; r: number; c: Colors; hills?: boolean }) {
  const rays = [-72, -48, -24, 0, 24, 48, 72].map((deg) => {
    const a = (deg * Math.PI) / 180;
    const [s, k] = [Math.sin(a), -Math.cos(a)];
    const at = (d: number) => `${Math.round((x + s * d) * 10) / 10} ${Math.round((y + k * d) * 10) / 10}`;
    return `M${at(r * 1.28)}L${at(r * 1.62)}`;
  });
  return (
    <>
      <path d={rays.join("")} stroke={c.sun} strokeWidth={r * 0.17} strokeLinecap="round" />
      <path d={`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z`} fill={c.sun} />
      {hills && (
        <>
          <path d={`M${x - 130} ${y + 2}C${x - 80} ${y - 14} ${x - 36} ${y - 8} ${x} ${y + 1}C${x + 36} ${y + 10} ${x + 76} ${y - 2} ${x + 130} ${y - 12}L${x + 130} ${y + 70}L${x - 130} ${y + 70}Z`} fill={c.hill2} />
          <path d={`M${x - 130} ${y + 18}C${x - 84} ${y + 4} ${x - 40} ${y + 8} ${x - 6} ${y + 17}C${x + 30} ${y + 26} ${x + 80} ${y + 18} ${x + 130} ${y + 5}L${x + 130} ${y + 70}L${x - 130} ${y + 70}Z`} fill={c.hill} />
        </>
      )}
    </>
  );
}

/** A soft gummy, domed like a pastille, with its gloss (`gloss`, a gradient's id) and a dusting of sugar. */
function Pastille({ x, y, r = 0, s = 1, color, gloss }: { x: number; y: number; r?: number; s?: number; color: string; gloss: string }) {
  const dome = "M-16 8C-17 -3 -10 -12 0 -12C10 -12 17 -3 16 8C15.6 10 14 11 12 11L-12 11C-14 11 -15.6 10 -16 8Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={dome} fill={color} />
      <path d={dome} fill={`url(#${gloss})`} />
      {[
        [-9, -6],
        [-2, -9],
        [6, -7],
        [11, -1],
        [-12, 2],
        [2, -2],
      ].map(([fx, fy]) => (
        <circle key={`${fx},${fy}`} cx={fx} cy={fy} r={1.2} fill="#fff" fillOpacity={0.5} />
      ))}
    </g>
  );
}

const wellness = {
  /**
   * A squat jar of gummies: a ribbed lid, the jar with its label (a small mushroom, the formula's word, two lines of
   * small print), and two mushroom-shaped gummies on the surface in front of it.
   */
  "gummy-jar": (c: Colors, id: string, product: Product) => {
    const lid = "M142 44C142 39 146 36 151 36L249 36C254 36 258 39 258 44L258 72L142 72Z";
    const jar = "M136 80L264 80C272 84 278 92 278 104L278 200C278 211 270 218 259 218L141 218C130 218 122 211 122 200L122 104C122 92 128 84 136 80Z";
    const cap = "M-24 0C-24 -14 -13 -24 0 -24C13 -24 24 -14 24 0C24 2 22 3 20 3L-20 3C-22 3 -24 2 -24 0Z";
    const stem = "M-9 2L9 2L8 15C7.8 17.5 6 19 3.5 19L-3.5 19C-6 19 -7.8 17.5 -8 15Z";
    const gummy = (x: number, y: number, r: number, s: number) => (
      <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
        <path d={stem} fill={c.gummy} />
        <path d={stem} fill={`url(#${id}-gl)`} />
        <path d={cap} fill={c.gummy} />
        <path d={cap} fill={`url(#${id}-gl)`} />
        {/* The sugar coat: a few white flecks on the cap. */}
        {[
          [-12, -10],
          [-3, -17],
          [8, -12],
          [14, -5],
          [-17, -3],
          [2, -7],
        ].map(([fx, fy]) => (
          <circle key={`${fx},${fy}`} cx={fx} cy={fy} r={1.3} fill="#fff" fillOpacity={0.55} />
        ))}
      </g>
    );
    return (
      <>
        <defs>
          <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.14} />
            <stop offset="0.24" stopColor="#fff" stopOpacity={0.3} />
            <stop offset="0.5" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.24} />
          </linearGradient>
          {/* A gummy's light: bright at the top of the cap, deeper at its foot, as through soft, clear sugar. */}
          <linearGradient id={`${id}-gl`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.45} />
            <stop offset="0.5" stopColor="#fff" stopOpacity={0.05} />
            <stop offset="1" stopColor="#000" stopOpacity={0.18} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={200} cy={220} rx={104} />
        {/* The lid: grip ribs, then the band where it meets the jar. */}
        <path d={lid} fill={c.lid} />
        {Array.from({ length: 13 }, (_, i) => 150 + i * 8.3).map((x) => (
          <path key={x} d={`M${x} 42L${x} 68`} stroke="#000" strokeOpacity={0.14} strokeWidth={1.4} />
        ))}
        <path d={lid} fill={`url(#${id}-cyl)`} />
        <rect x={138} y={70} width={124} height={10} rx={4} fill={c.lid} />
        <rect x={138} y={70} width={124} height={10} rx={4} fill="#000" fillOpacity={0.2} />
        {/* The jar and its label. */}
        <path d={jar} fill={c.jar} />
        <path d="M122 114L278 114L278 188L122 188Z" fill={c.label} />
        <Mushroom x={200} y={130} color={c.ink} size={0.9} />
        {product.printed && (
          <text x={200} y={162} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={700} {...fitWord(product.printed, 22, 2.5, 136)} fill={c.ink}>
            {product.printed}
          </text>
        )}
        <path d="M172 172L228 172" stroke={c.ink} strokeOpacity={0.55} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M182 179L218 179" stroke={c.ink} strokeOpacity={0.35} strokeWidth={2.2} strokeLinecap="round" />
        <path d={jar} fill={`url(#${id}-cyl)`} />
        {/* Two gummies in front: one standing, one tipped on its side. */}
        <Ground id={`${id}-g`} cx={112} cy={222} rx={26} />
        {gummy(112, 202, -6, 0.95)}
        {gummy(292, 208, 24, 0.8)}
      </>
    );
  },

  /**
   * A mouth spray: the pump's head with its nozzle and a little mist, a ribbed collar, then the slim bottle with its
   * label (a small mushroom, the formula's word and two lines of small print).
   */
  spray: (c: Colors, id: string, product: Product) => {
    const head = "M190 34C190 30 193 27 197 27L211 27C215 27 218 30 218 34L218 50L190 50Z";
    const nozzle = "M178 35L190 35L190 44L178 44C176.5 44 175.5 43 175.5 41.5L175.5 37.5C175.5 36 176.5 35 178 35Z";
    const bottle = "M188 72L220 72C224 78 238 82 238 96L238 206C238 211 234 215 229 215L179 215C174 215 170 211 170 206L170 96C170 82 184 78 188 72Z";
    return (
      <>
        <defs>
          <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.16} />
            <stop offset="0.26" stopColor="#fff" stopOpacity={0.34} />
            <stop offset="0.52" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.26} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={204} cy={218} rx={50} />
        {/* A little mist, fanning out of the nozzle. */}
        {[
          [166, 39.5, 2.2, 0.32],
          [158, 35, 1.7, 0.24],
          [157, 44, 1.6, 0.22],
          [149, 39, 1.4, 0.16],
          [146, 31, 1.1, 0.12],
          [145, 48, 1.1, 0.12],
        ].map(([x, y, r, o]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r={r} fill={c.cap} fillOpacity={o} />
        ))}
        <path d={nozzle} fill="#ece8df" />
        <path d={head} fill="#ece8df" />
        <path d={head} fill={`url(#${id}-cyl)`} />
        {/* The collar, ribbed for grip. */}
        <rect x={185} y={50} width={38} height={23} rx={3} fill={c.cap} />
        {Array.from({ length: 8 }, (_, i) => 189 + i * 4.3).map((x) => (
          <path key={x} d={`M${x} 53L${x} 70`} stroke="#000" strokeOpacity={0.16} strokeWidth={1.2} />
        ))}
        <rect x={185} y={50} width={38} height={23} rx={3} fill={`url(#${id}-cyl)`} />
        {/* The bottle and its label. */}
        <path d={bottle} fill={c.bottle} />
        <path d="M170 114L238 114L238 188L170 188Z" fill={c.label} />
        <Mushroom x={204} y={130} color={c.ink} size={0.7} />
        {product.printed && (
          <text x={204} y={158} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={700} {...fitWord(product.printed, 12, 1.4, 58)} fill={c.ink}>
            {product.printed}
          </text>
        )}
        <path d="M187 169L221 169" stroke={c.ink} strokeOpacity={0.55} strokeWidth={2} strokeLinecap="round" />
        <path d="M193 176L215 176" stroke={c.ink} strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" />
        <path d={bottle} fill={`url(#${id}-cyl)`} />
      </>
    );
  },

  /**
   * A stand-up pouch of gummies: the crimped seal and the zip across the top, the brand's logo (`logo`) and the
   * formula's word (`printed`) over "Mushroom gummies", a sunrise at its foot, soft crinkles in the film, and three
   * gummies (`colors.gummy`) on the surface in front.
   */
  pouch: (c: Colors, id: string, product: Product) => {
    const bag =
      "M134 26L266 26C269 26 271 28 271 31L273 66C277 104 277 160 275 212C275 218 271 222 265 222C228 227 172 227 135 222C129 222 125 218 125 212C123 160 123 104 127 66L129 31C129 28 131 26 134 26Z";
    return (
      <>
        <defs>
          <clipPath id={`${id}-bag`}>
            <path d={bag} />
          </clipPath>
          <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.18} />
            <stop offset="0.2" stopColor="#fff" stopOpacity={0.16} />
            <stop offset="0.5" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.22} />
          </linearGradient>
          <linearGradient id={`${id}-gl`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.45} />
            <stop offset="0.5" stopColor="#fff" stopOpacity={0.05} />
            <stop offset="1" stopColor="#000" stopOpacity={0.18} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={200} cy={222} rx={100} />
        <path d={bag} fill={c.body} />
        <g clipPath={`url(#${id}-bag)`}>
          <Sunrise x={200} y={194} r={24} c={c} />
          {/* The seal, crimped, then the zip. */}
          <rect x={120} y={26} width={160} height={14} fill="#fff" fillOpacity={0.14} />
          <path d={Array.from({ length: 47 }, (_, i) => `M${131 + i * 3} 27.5L${131 + i * 3} 38.5`).join("")} stroke="#000" strokeOpacity={0.08} strokeWidth={1} />
          <path d="M120 48L280 48" stroke="#000" strokeOpacity={0.16} strokeWidth={1.4} />
          <path d="M120 50.5L280 50.5" stroke="#fff" strokeOpacity={0.24} strokeWidth={1} />
          {/* Crinkles in the film: a band of light down the left, a soft fold of shade on the right. */}
          <path d="M152 40C148 90 151 150 147 224" stroke="#fff" strokeOpacity={0.12} strokeWidth={7} fill="none" />
          <path d="M246 44C251 100 248 160 253 224" stroke="#000" strokeOpacity={0.06} strokeWidth={6} fill="none" />
        </g>
        {product.logo && <image href={brandFile({ id: product.logo }, "logo-white")} x={165} y={58} width={70} height={28.2} />}
        {product.printed && (
          <text x={200} y={119} textAnchor="middle" fontFamily="var(--font-crimson-pro)" fontWeight={700} {...fitWord(product.printed, 31, 1.6, 118)} fill={c.ink}>
            {product.printed}
          </text>
        )}
        <text x={200} y={133} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={600} fontSize={7} letterSpacing={1.3} fill={c.ink}>
          MUSHROOM GUMMIES
        </text>
        <path d={bag} fill={`url(#${id}-cyl)`} />
        {/* Gummies in front: two at the left, one at the right. */}
        <Ground id={`${id}-g`} cx={114} cy={224} rx={30} />
        <Pastille x={102} y={212} r={-4} color={c.gummy} gloss={`${id}-gl`} />
        <Pastille x={130} y={217} r={6} s={0.82} color={c.gummy} gloss={`${id}-gl`} />
        <Pastille x={298} y={214} r={3} s={0.9} color={c.gummy} gloss={`${id}-gl`} />
      </>
    );
  },

  /**
   * A pocket mouth spray: a clear overcap over the white pump, a white collar, then the slim bottle (`colors.body`)
   * with the brand's logo (`logo`), the formula's word (`printed`) and a sun rising at its foot.
   */
  mist: (c: Colors, id: string, product: Product) => {
    const cap = "M181 30C181 25 184 22 189 22L211 22C216 22 219 25 219 30L219 74L181 74Z";
    const bottle = "M174 92C174 86 178 82 184 82L216 82C222 82 226 86 226 92L227 212C227 218 223 222 217 222L183 222C177 222 173 218 173 212Z";
    return (
      <>
        <defs>
          <clipPath id={`${id}-bt`}>
            <path d={bottle} />
          </clipPath>
          <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.16} />
            <stop offset="0.26" stopColor="#fff" stopOpacity={0.3} />
            <stop offset="0.52" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.24} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={200} cy={220} rx={44} />
        {/* The pump inside the clear cap: its head and nozzle, then the collar. */}
        <path d="M195 34C195 32.5 196 31.5 197.5 31.5L204.5 31.5C206 31.5 207 32.5 207 34L207 58L195 58Z" fill="#ece8df" />
        <path d="M189 37L195 37L195 43L189 43C188 43 187.5 42.4 187.5 41.5L187.5 38.5C187.5 37.6 188 37 189 37Z" fill="#ece8df" />
        <rect x={186} y={56} width={28} height={27} rx={3} fill="#f7f4ee" />
        <path d={Array.from({ length: 6 }, (_, i) => `M${191 + i * 3.6} 59L${191 + i * 3.6} 80`).join("")} stroke="#000" strokeOpacity={0.12} strokeWidth={1} />
        <path d={cap} fill="#fff" fillOpacity={0.18} stroke="#000" strokeOpacity={0.18} strokeWidth={1.2} />
        <path d="M187 31L187 68" stroke="#fff" strokeOpacity={0.8} strokeWidth={2.4} strokeLinecap="round" />
        <path d={cap} fill={`url(#${id}-cyl)`} />
        {/* The bottle: its sunrise, logo and word. */}
        <path d={bottle} fill={c.body} />
        <g clipPath={`url(#${id}-bt)`}>
          <Sunrise x={200} y={213} r={15} c={c} hills={false} />
        </g>
        {product.logo && <image href={brandFile({ id: product.logo }, "logo-white")} x={179} y={104} width={42} height={16.9} />}
        {product.printed && (
          <text x={200} y={152} textAnchor="middle" fontFamily="var(--font-crimson-pro)" fontWeight={700} {...fitWord(product.printed, 17, 0.8, 46)} fill={c.ink}>
            {product.printed}
          </text>
        )}
        <path d={bottle} fill={`url(#${id}-cyl)`} />
      </>
    );
  },

  /**
   * A tin kit, open: its lid stands behind (the brand's logo, the kit's name in `printed` and a sunrise on its inside)
   * and its tray holds a small pouch and two small sprays, seen over the tray's front wall. `colors.tin` is the tin,
   * `colors.pouch`, `colors.spray` and `colors.spray2` the pieces inside.
   */
  "ritual-kit": (c: Colors, id: string, product: Product) => {
    const lid = "M102 30C102 24 106 20 112 20L288 20C294 20 298 24 298 30L298 122L102 122Z";
    const face = "M110 32C110 29 112 27 115 27L285 27C288 27 290 29 290 32L290 118L110 118Z";
    const wall = "M92 188L308 188L308 216C308 222 304 226 298 226L102 226C96 226 92 222 92 216Z";
    const mini = (x: number, color: string, word: string) => (
      <g key={word}>
        <rect x={x + 5} y={124} width={8} height={10} rx={1.5} fill="#f4f1ea" />
        <rect x={x + 3} y={132} width={12} height={8} rx={1.5} fill="#f7f4ee" />
        <path d={`M${x} 144C${x} 141 ${x + 2} 139 ${x + 5} 139L${x + 13} 139C${x + 16} 139 ${x + 18} 141 ${x + 18} 144L${x + 18} 196L${x} 196Z`} fill={color} />
        <text x={x + 9} y={170} textAnchor="middle" fontFamily="var(--font-crimson-pro)" fontWeight={700} fontSize={4.6} letterSpacing={0.2} fill={c.ink2}>
          {word}
        </text>
        <path d={`M${x} 144C${x} 141 ${x + 2} 139 ${x + 5} 139L${x + 13} 139C${x + 16} 139 ${x + 18} 141 ${x + 18} 144L${x + 18} 196L${x} 196Z`} fill={`url(#${id}-cyl)`} />
      </g>
    );
    return (
      <>
        <defs>
          <clipPath id={`${id}-face`}>
            <path d={face} />
          </clipPath>
          <clipPath id={`${id}-mp`}>
            <rect x={120} y={130} width={74} height={70} rx={4} />
          </clipPath>
          <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.14} />
            <stop offset="0.26" stopColor="#fff" stopOpacity={0.26} />
            <stop offset="0.52" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.22} />
          </linearGradient>
          <Sheen id={`${id}-sh`} from={0.3} to={0.12} />
        </defs>
        <Ground id={id} cx={200} cy={226} rx={118} />
        {/* The lid, standing open behind the tray, and what's printed inside it. */}
        <path d={lid} fill={c.tin} />
        <path d={lid} fill="#000" fillOpacity={0.08} />
        <path d={face} fill={c.tin} />
        <path d={face} fill="#fff" fillOpacity={0.3} />
        <g clipPath={`url(#${id}-face)`}>
          <Sunrise x={200} y={109} r={14} c={c} />
        </g>
        {product.logo && <image href={brandFile({ id: product.logo }, "logo")} x={164} y={36} width={72} height={29} />}
        {product.printed && (
          <text x={200} y={77} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={600} {...fitWord(product.printed, 8.4, 1.6, 120)} fill={c.ink}>
            {product.printed}
          </text>
        )}
        {/* The tray: its inside in shade, the three pieces standing in it, then its front wall. */}
        <rect x={96} y={120} width={208} height={72} rx={6} fill={c.tin} />
        <rect x={96} y={120} width={208} height={72} rx={6} fill="#8a4b00" fillOpacity={0.1} />
        <g clipPath={`url(#${id}-mp)`}>
          <rect x={120} y={130} width={74} height={70} fill={c.pouch} />
          <Sunrise x={157} y={186} r={10} c={c} hills={false} />
          {product.logo && <image href={brandFile({ id: product.logo }, "logo-white")} x={143} y={136} width={28} height={11.3} />}
          <text x={157} y={164} textAnchor="middle" fontFamily="var(--font-crimson-pro)" fontWeight={700} fontSize={12} letterSpacing={0.6} fill={c.ink2}>
            RISE
          </text>
          <rect x={120} y={130} width={74} height={70} fill={`url(#${id}-cyl)`} />
        </g>
        {mini(222, c.spray, "PAUSE")}
        {mini(260, c.spray2, "SETTLE")}
        <path d={wall} fill={c.tin} />
        <path d="M92 188L308 188" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
        <path d={wall} fill={`url(#${id}-sh)`} />
      </>
    );
  },

  /**
   * A habit band lying on its side, seen from a little above: a short tube of soft strap (its top edge catching the
   * light, the inside of the far side in shade, the table showing through the middle) with a groove along it, and on
   * the near side the small sensor pod with its light.
   */
  "habit-band": (c: Colors, id: string) => {
    const [cx, top, bottom, rx, ry, irx, iry] = [200, 104, 140, 116, 50, 106, 45.7];
    return (
      <>
        <defs>
          <clipPath id={`${id}-in`}>
            <ellipse cx={cx} cy={top} rx={irx} ry={iry} />
          </clipPath>
          {/* The tube's outline: its top edge, its foot, and the strap between them. */}
          <clipPath id={`${id}-out`}>
            <ellipse cx={cx} cy={top} rx={rx} ry={ry} />
            <ellipse cx={cx} cy={bottom} rx={rx} ry={ry} />
            <rect x={cx - rx} y={top} width={rx * 2} height={bottom - top} />
          </clipPath>
          {/* The middle of the ring, where the table shows through: inside both the top and the foot of the inner edge. */}
          <mask id={`${id}-hole`} maskUnits="userSpaceOnUse" x={0} y={0} width={400} height={260}>
            <rect x={0} y={0} width={400} height={260} fill="#fff" />
            <ellipse cx={cx} cy={bottom} rx={irx} ry={iry} fill="#000" clipPath={`url(#${id}-in)`} />
          </mask>
          <linearGradient id={`${id}-light`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.3} />
            <stop offset="0.3" stopColor="#fff" stopOpacity={0.16} />
            <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.32} />
          </linearGradient>
          <linearGradient id={`${id}-pod`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.24} />
            <stop offset="0.45" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.3} />
          </linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor={c.glow} stopOpacity={0.9} />
            <stop offset="1" stopColor={c.glow} stopOpacity={0} />
          </radialGradient>
        </defs>
        <Ground id={id} cx={cx} cy={194} rx={122} />
        <g mask={`url(#${id}-hole)`} clipPath={`url(#${id}-out)`}>
          <rect x={cx - rx} y={top - ry} width={rx * 2} height={bottom - top + ry * 2} fill={c.strap} />
          {/* The inside of the far side, in shade; the top edge all round, in light. */}
          <ellipse cx={cx} cy={top} rx={irx} ry={iry} fill="#000" fillOpacity={0.3} />
          <path
            d={`M${cx - rx} ${top}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0ZM${cx - irx} ${top}a${irx} ${iry} 0 1 0 ${irx * 2} 0a${irx} ${iry} 0 1 0 ${-irx * 2} 0Z`}
            fill="#fff"
            fillOpacity={0.24}
            fillRule="evenodd"
          />
          {/* A groove along the near side, halfway down the strap. */}
          <path d={`M${cx - rx} ${(top + bottom) / 2}a${rx} ${ry} 0 0 0 ${rx * 2} 0`} fill="none" stroke="#000" strokeOpacity={0.14} strokeWidth={1.6} />
          <rect x={cx - rx} y={top - ry} width={rx * 2} height={bottom - top + ry * 2} fill={`url(#${id}-light)`} />
        </g>
        {/* The sensor pod on the near side, a little proud of the strap, with its light. */}
        <rect x={164} y={144} width={72} height={48} rx={15} fill={c.body} />
        <rect x={164} y={144} width={72} height={48} rx={15} fill={`url(#${id}-pod)`} />
        <rect x={170} y={148} width={60} height={4} rx={2} fill="#fff" fillOpacity={0.18} />
        <circle cx={cx} cy={168} r={12} fill={`url(#${id}-glow)`} />
        <circle cx={cx} cy={168} r={3.6} fill={c.glow} />
      </>
    );
  },

  /**
   * A lab kit for a blood test at home: a box seen from a little above and to the left (its top in light, its right
   * side in shade) in a band of the brand's second color with its print, the clinic's mark over it, and a collection
   * tube with a capped top standing in front.
   */
  "test-kit": (c: Colors, id: string, product: Product) => {
    // The front face, then how far back and up the box goes.
    const [x0, x1, top, foot, dx, dy] = [128, 280, 100, 214, 40, -26];
    const side = `M${x1} ${top}L${x1 + dx} ${top + dy}L${x1 + dx} ${foot + dy}L${x1} ${foot}Z`;
    const lid = `M${x0} ${top}L${x1} ${top}L${x1 + dx} ${top + dy}L${x0 + dx} ${top + dy}Z`;
    const tube = "M80 150L104 150L104 204C104 211 99 216 92 216C85 216 80 211 80 204Z";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.22} to={0.1} />
          <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.05} />
            <stop offset="0.3" stopColor="#fff" stopOpacity={0.8} />
            <stop offset="0.6" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.08} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={204} cy={216} rx={130} />
        {/* The box: its front, its lid in light and its right side in shade. */}
        <rect x={x0} y={top} width={x1 - x0} height={foot - top} fill={c.box} />
        <path d={lid} fill={c.box} />
        <path d={lid} fill="#fff" fillOpacity={0.3} />
        <path d={side} fill={c.box} />
        <path d={side} fill="#000" fillOpacity={0.24} />
        {/* The band round the box, with the print on its front. */}
        <rect x={x0} y={136} width={x1 - x0} height={26} fill={c.band} />
        <path d={`M${x1} 136L${x1 + dx} ${136 + dy}L${x1 + dx} ${162 + dy}L${x1} 162Z`} fill={c.band} />
        <path d={`M${x1} 136L${x1 + dx} ${136 + dy}L${x1 + dx} ${162 + dy}L${x1} 162Z`} fill="#000" fillOpacity={0.2} />
        {product.printed && (
          <text x={(x0 + x1) / 2} y={154} textAnchor="middle" fontFamily="var(--font-space-grotesk)" fontWeight={700} fontSize={14} letterSpacing={2} fill={c.ink}>
            {product.printed}
          </text>
        )}
        {/* The clinic's mark, a circle with a cross, and two lines of small print beside it. */}
        <g fill="none" stroke={c.ink} strokeLinecap="round">
          <circle cx={150} cy={118} r={8} strokeWidth={1.8} />
          <path d="M150 113.5L150 122.5M145.5 118L154.5 118" strokeWidth={1.8} />
          <path d="M166 114L214 114" strokeWidth={3} strokeOpacity={0.85} />
          <path d="M166 122L196 122" strokeWidth={2.4} strokeOpacity={0.55} />
        </g>
        <path d={`M${x0} ${top}L${x1} ${top}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.2} />
        <rect x={x0} y={top} width={x1 - x0} height={foot - top} fill={`url(#${id}-sh)`} />
        {/* The collection tube in front: clear, with a label and a cap in the band's color. */}
        <path d={tube} fill="#f3f6ff" />
        <rect x={80} y={166} width={24} height={28} fill="#fff" />
        <path d="M84 174L100 174M84 180L96 180M84 186L98 186" stroke={c.box} strokeWidth={1.8} strokeLinecap="round" strokeOpacity={0.8} />
        <path d={tube} fill={`url(#${id}-glass)`} />
        <path d={tube} fill="none" stroke="#000" strokeOpacity={0.14} strokeWidth={1} />
        <rect x={77} y={136} width={30} height={18} rx={4} fill={c.band} />
        <path d="M80 142L104 142M80 147L104 147" stroke="#000" strokeOpacity={0.12} strokeWidth={1} />
        <rect x={77} y={136} width={30} height={18} rx={4} fill={`url(#${id}-sh)`} />
      </>
    );
  },
};

/**
 * Melloa's copper, for its caps: brushed metal, dark at both edges, with a warm highlight left of center and a softer
 * one near the right edge. Across a cap that stands up, or (`vertical`) down one lying on its side.
 */
function Copper({ id, vertical = false }: { id: string; vertical?: boolean }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={vertical ? 0 : 1} y2={vertical ? 1 : 0}>
      <stop offset="0" stopColor="#5e2a14" />
      <stop offset="0.08" stopColor="#8d4322" />
      <stop offset="0.24" stopColor="#d98a5a" />
      <stop offset="0.34" stopColor="#eaa97a" />
      <stop offset="0.47" stopColor="#b8622f" />
      <stop offset="0.64" stopColor="#7a3418" />
      <stop offset="0.84" stopColor="#a5532a" />
      <stop offset="0.93" stopColor="#c97a4c" />
      <stop offset="1" stopColor="#6a2e15" />
    </linearGradient>
  );
}

/**
 * A swipe of tint or blush on the surface, as a shade is shown beside its bottle: a round head at `x`, `y`, thinning to
 * a streaky end 58 across (times `s`; `sy` makes it thinner), its light (`gloss`, a gradient's id) and a shine along
 * its top.
 */
function Swipe({ x, y, s = 1, sy = 1, r = -3, color, gloss }: { x: number; y: number; s?: number; sy?: number; r?: number; color: string; gloss: string }) {
  const d =
    "M0 0C0 -6.1 4.9 -11 11 -11C26 -11 42 -8.6 57 -4.6C60.4 -3.7 60.8 -0.9 57.6 -0.2C52.5 0.9 51.5 2.1 55.4 3.3C58.2 4.2 57.2 6.8 53.6 7.2C40 9.2 26 11 11 11C4.9 11 0 6.1 0 0Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${sy})`}>
      <path d={d} transform="translate(0.6 1.4)" fill="#000" fillOpacity={0.07} />
      <path d={d} fill={color} />
      <path d={d} fill={`url(#${gloss})`} />
      <path d="M6 -5.6C16 -8.4 30 -7.6 44 -4.6" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.6} strokeLinecap="round" />
      <path d="M30 2.6L48 3.6M24 6.4L40 6.8" stroke="#000" strokeOpacity={0.07} strokeWidth={0.9} strokeLinecap="round" />
    </g>
  );
}

/** A swipe's light: bright along its top, shaded underneath, so it reads as cream with some body. */
function SwipeGloss({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity={0.3} />
      <stop offset="0.45" stopColor="#fff" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.12} />
    </linearGradient>
  );
}

/** Where a buyer's photo has its swipe, by `pose` (see WearPhoto): a little apart, as four buyers would frame it. */
const wearPoses = [
  { x: 14, y: 56, r: -12 },
  { x: 20, y: 44, r: 6 },
  { x: 12, y: 64, r: -24 },
  { x: 18, y: 52, r: -2 },
];

/**
 * A buyer's photo of a shade on their skin, as a store's reviews show them: the swipe they made, close up, across their
 * skin (`skin`), in the shade they wear (`shade`). A photo where the pair has one (config/scene-photos.ts), each taken
 * on its own part of the arm and in its own light; else a drawing, lit from the top left and shaded toward the bottom
 * right, where `pose` (0 to 3) moves and turns the swipe a little, so four photos side by side don't look the same.
 */
export function WearPhoto({ skin, shade, pose = 0, className }: { skin: string; shade: string; pose?: number; className?: string }) {
  const photo = scenePhoto("wear", `${skin} ${shade}`);
  if (photo)
    return (
      <svg aria-hidden viewBox="0 0 100 100" className={className}>
        <image href={photo} width={100} height={100} />
      </svg>
    );
  const id = `wp-${hash(skin + shade + pose)}`;
  const at = wearPoses[pose % wearPoses.length];
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <defs>
        <radialGradient id={`${id}-l`} cx="0.28" cy="0.18" r="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0.26} />
          <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.16} />
        </radialGradient>
        <SwipeGloss id={`${id}-sw`} />
      </defs>
      <rect width={100} height={100} fill={skin} />
      <rect width={100} height={100} fill={`url(#${id}-l)`} />
      <Swipe x={at.x} y={at.y} s={1.22} sy={1.12} r={at.r} color={shade} gloss={`${id}-sw`} />
    </svg>
  );
}

/**
 * Melloa's print on a bottle: the product's name (`name`) in spaced capitals, a word to a line, centered on `x` with its
 * first line at `y`; then a short rule and, smaller, what it is (`kind`, a line each).
 */
function MelloaPrint({ x, y, name, kind, color, size, width }: { x: number; y: number; name: string; kind: string[]; color: string; size: number; width: number }) {
  const words = name.split(" ");
  const last = y + (words.length - 1) * size * 1.3;
  return (
    <g fill={color} fontFamily="var(--font-quicksand)" textAnchor="middle">
      {words.map((w, i) => (
        <text key={w} x={x} y={y + i * size * 1.3} fontWeight={700} {...fitWord(w, size, size * 0.24, width)}>
          {w}
        </text>
      ))}
      <path d={`M${x - 5} ${last + size}L${x + 5} ${last + size}`} stroke={color} strokeOpacity={0.8} strokeWidth={0.9} />
      {kind.map((k, i) => (
        <text key={k} x={x} y={last + size * 2.4 + i * size * 0.74} fontWeight={600} fontSize={size * 0.58}>
          {k}
        </text>
      ))}
    </g>
  );
}

/** Whether a colour ("#rrggbb") is light, by how bright it looks: print in a light ink goes with the white logo. */
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 186;
};

const beauty = {
  /**
   * A complexion tint: a tall frosted bottle (`colors.glass`, the tint inside in `colors.body`) under a squared copper
   * cap, with the brand's logo and the name printed on the glass, and beside it a column of six swipes, its shades
   * from very fair to deep (`colors.s1` to `colors.s6`). A deep tint's print is light (`colors.ink`), its logo white.
   */
  "tint-bottle": (c: Colors, id: string, product: Product) => {
    const body = "M198 94C198 89.6 201.6 86 206 86L266 86C270.4 86 274 89.6 274 94L274 212C274 217.5 269.5 222 264 222L208 222C202.5 222 198 217.5 198 212Z";
    const tint = "M203 96C203 92.7 205.7 90 209 90L263 90C266.3 90 269 92.7 269 96L269 202C269 205.3 266.3 208 263 208L209 208C205.7 208 203 205.3 203 202Z";
    const cap = "M205 33C205 29.1 208.1 26 212 26L260 26C263.9 26 267 29.1 267 33L267 86C267 87.1 266.1 88 265 88L207 88C205.9 88 205 87.1 205 86Z";
    return (
      <>
        <defs>
          <Copper id={`${id}-cu`} />
          <SwipeGloss id={`${id}-sw`} />
          <linearGradient id={`${id}-frost`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity={0.34} />
            <stop offset="0.1" stopColor="#fff" stopOpacity={0.08} />
            <stop offset="0.3" stopColor="#fff" stopOpacity={0.2} />
            <stop offset="0.56" stopColor="#fff" stopOpacity={0} />
            <stop offset="0.9" stopColor="#000" stopOpacity={0.06} />
            <stop offset="1" stopColor="#000" stopOpacity={0.16} />
          </linearGradient>
        </defs>
        {[c.s1, c.s2, c.s3, c.s4, c.s5, c.s6].map((shade, i) => (
          <Swipe key={i} x={[134, 131, 133, 131, 134, 132][i]} y={58 + i * 26.5} s={1.04} r={[-4, -2, -3, -1, -3, -2][i]} color={shade} gloss={`${id}-sw`} />
        ))}
        <Ground id={id} cx={236} cy={222} rx={46} />
        {/* The bottle: frosted glass, thick at the foot, with the tint inside it. */}
        <path d={body} fill={c.glass} />
        <path d={tint} fill={c.body} />
        <path d={body} fill="#fff" fillOpacity={0.14} />
        {product.logo && <image href={brandFile({ id: product.logo }, isLight(c.ink) ? "logo-white" : "logo")} x={208} y={108} width={56} height={15.3} />}
        {product.printed && <MelloaPrint x={236} y={152} name={product.printed} kind={["sheer", "complexion tint"]} color={c.ink} size={9.6} width={58} />}
        <path d={body} fill={`url(#${id}-frost)`} />
        {/* The cap, with the light along its top edge and a shade where it meets the bottle. */}
        <path d={cap} fill={`url(#${id}-cu)`} />
        <path d="M209 27.4L263 27.4" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.2} />
        <rect x={205} y={84} width={62} height={4} fill="#000" fillOpacity={0.2} />
      </>
    );
  },

  /**
   * A liquid blush: a small frosted bottle in its shade (`colors.glass` round `colors.body`) under a tall copper cap,
   * the logo and the name printed in `colors.ink`, and a swipe of it on the surface beside (`colors.swipe`).
   */
  "blush-bottle": (c: Colors, id: string, product: Product) => {
    const body = "M128 112C128 107.6 131.6 104 136 104L200 104C204.4 104 208 107.6 208 112L208 213C208 218 204 222 199 222L137 222C132 222 128 218 128 213Z";
    const blush = "M132.5 113.5C132.5 110.5 135 108 138 108L198 108C201 108 203.5 110.5 203.5 113.5L203.5 202.5C203.5 205.5 201 208 198 208L138 208C135 208 132.5 205.5 132.5 202.5Z";
    const cap = "M137 40C137 36.7 139.7 34 143 34L193 34C196.3 34 199 36.7 199 40L199 104.5C199 105.3 198.3 106 197.5 106L138.5 106C137.7 106 137 105.3 137 104.5Z";
    return (
      <>
        <defs>
          <Copper id={`${id}-cu`} />
          <SwipeGloss id={`${id}-sw`} />
          <linearGradient id={`${id}-frost`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity={0.3} />
            <stop offset="0.12" stopColor="#fff" stopOpacity={0.06} />
            <stop offset="0.32" stopColor="#fff" stopOpacity={0.18} />
            <stop offset="0.58" stopColor="#fff" stopOpacity={0} />
            <stop offset="0.9" stopColor="#000" stopOpacity={0.06} />
            <stop offset="1" stopColor="#000" stopOpacity={0.16} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={168} cy={222} rx={48} />
        <Swipe x={214} y={212} s={1.2} sy={1.18} r={-8} color={c.swipe} gloss={`${id}-sw`} />
        <path d={body} fill={c.glass} />
        <path d={blush} fill={c.body} />
        <path d={body} fill="#fff" fillOpacity={0.1} />
        {product.logo && <image href={brandFile({ id: product.logo }, "logo-white")} x={145} y={122} width={46} height={12.6} />}
        {product.printed && <MelloaPrint x={168} y={158} name={product.printed} kind={["liquid blush"]} color={c.ink} size={9.6} width={62} />}
        <path d={body} fill={`url(#${id}-frost)`} />
        <path d={cap} fill={`url(#${id}-cu)`} />
        <path d="M141 35.4L195 35.4" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.2} />
        <rect x={137} y={102} width={62} height={4} fill="#000" fillOpacity={0.2} />
      </>
    );
  },

  /**
   * A tinted lip oil, lying on its side: a clear tube (`colors.glass`) full of the oil (`colors.body`), with a few
   * bubbles in it, the logo and the name printed along it in `colors.ink`, and a copper cap at the right.
   */
  "lip-oil": (c: Colors, id: string, product: Product) => {
    const tube = "M50 161C50 156 54 152 59 152L284 152L284 214L59 214C54 214 50 210 50 205Z";
    const oil = "M58 164C58 160.7 60.7 158 64 158L284 158L284 208L64 208C60.7 208 58 205.3 58 202Z";
    const cap = "M282 152C282 150.9 282.9 150 284 150L343 150C347.4 150 351 153.6 351 158L351 208C351 212.4 347.4 216 343 216L284 216C282.9 216 282 215.1 282 214Z";
    return (
      <>
        <defs>
          <Copper id={`${id}-cu`} vertical />
          <linearGradient id={`${id}-tb`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.42} />
            <stop offset="0.16" stopColor="#fff" stopOpacity={0.06} />
            <stop offset="0.7" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.12} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={200} cy={220} rx={150} />
        <path d={tube} fill={c.glass} />
        <path d={oil} fill={c.body} />
        {/* A few bubbles caught in the oil. */}
        {[
          [70, 172, 1.4],
          [96, 199, 1.1],
          [142, 166, 1.2],
          [226, 201, 1.5],
          [252, 170, 1],
          [268, 192, 1.2],
        ].map(([x, y, r]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={0.8} />
        ))}
        <path d="M64 161.5L280 161.5" stroke="#fff" strokeOpacity={0.5} strokeWidth={2.2} strokeLinecap="round" />
        {product.logo && <image href={brandFile({ id: product.logo }, "logo-white")} x={76} y={173} width={64} height={17.5} />}
        <path d="M152 171L152 197" stroke={c.ink} strokeOpacity={0.7} strokeWidth={1} />
        {product.printed && (
          <text x={163} y={182} fontFamily="var(--font-quicksand)" fontWeight={700} fontSize={10} letterSpacing={2.2} fill={c.ink}>
            {product.printed}
          </text>
        )}
        <text x={163} y={194.5} fontFamily="var(--font-quicksand)" fontWeight={600} fontSize={7} letterSpacing={0.3} fill={c.ink}>
          tinted lip oil
        </text>
        <path d={tube} fill={`url(#${id}-tb)`} />
        <path d={tube} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={1.2} />
        {/* The cap, brushed along its length, and the seam where it meets the tube. */}
        <path d={cap} fill={`url(#${id}-cu)`} />
        <path d={Array.from({ length: 7 }, (_, i) => `M288 ${158 + i * 8}L346 ${158 + i * 8}`).join("")} stroke="#fff" strokeOpacity={0.06} strokeWidth={1} />
        <path d="M284 151L284 215" stroke="#000" strokeOpacity={0.25} strokeWidth={1.4} />
      </>
    );
  },

  /**
   * A pressed powder in an open compact, seen from the front and a little above: the lid standing behind with the logo
   * inside it (`colors.lid`), the hinge, then the base (`colors.case`), its front wall in shade, with the powder's pan
   * (`colors.powder`) in its well and the name printed under it in `colors.ink`.
   */
  compact: (c: Colors, id: string, product: Product) => {
    const lid = "M126 40C126 27.8 135.8 18 148 18L252 18C264.2 18 274 27.8 274 40L274 100C274 112.2 264.2 122 252 122L148 122C135.8 122 126 112.2 126 100Z";
    const face = "M134 42C134 33.2 141.2 26 150 26L250 26C258.8 26 266 33.2 266 42L266 98C266 106.8 258.8 114 250 114L150 114C141.2 114 134 106.8 134 98Z";
    const wall = "M120 152C120 141 129 132 140 132L260 132C271 132 280 141 280 152L280 202C280 213 271 222 260 222L140 222C129 222 120 213 120 202Z";
    const top = "M120 138C120 127 129 118 140 118L260 118C271 118 280 127 280 138L280 188C280 199 271 208 260 208L140 208C129 208 120 199 120 188Z";
    const pan = "M140 138C140 132.5 144.5 128 150 128L250 128C255.5 128 260 132.5 260 138L260 172C260 177.5 255.5 182 250 182L150 182C144.5 182 140 177.5 140 172Z";
    return (
      <>
        <defs>
          <radialGradient id={`${id}-pw`} cx="0.42" cy="0.3" r="0.75">
            <stop offset="0" stopColor="#fff" stopOpacity={0.38} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
          <Sheen id={`${id}-sh`} from={0.3} to={0.08} />
        </defs>
        <Ground id={id} cx={200} cy={222} rx={102} />
        {/* The lid, open behind: its rim, then the inside, with the logo. */}
        <path d={lid} fill={c.case} />
        <path d={lid} fill="#000" fillOpacity={0.08} />
        <path d={face} fill={c.lid} />
        <path d={face} fill={`url(#${id}-sh)`} />
        {product.logo && <image href={brandFile({ id: product.logo }, "logo")} x={168} y={58} width={64} height={17.5} />}
        {[180, 204].map((x) => (
          <g key={x}>
            <rect x={x} y={114} width={16} height={9} rx={2} fill={c.case} />
            <rect x={x} y={114} width={16} height={9} rx={2} fill="#000" fillOpacity={0.14} />
          </g>
        ))}
        {/* The base: its front wall in shade, its top, the pan in its well (the back of the well in shade), the print. */}
        <path d={wall} fill={c.case} />
        <path d={wall} fill="#000" fillOpacity={0.16} />
        <path d={top} fill={c.case} />
        <path d={top} fill="#fff" fillOpacity={0.12} />
        <path d={pan} fill={c.powder} />
        <path d={pan} fill={`url(#${id}-pw)`} />
        <path d="M148 129.6L252 129.6" stroke="#000" strokeOpacity={0.1} strokeWidth={2.2} strokeLinecap="round" />
        <path d={pan} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={1.2} />
        <rect x={192} y={181} width={16} height={4} rx={1.5} fill={c.case} />
        {product.printed && (
          <text x={200} y={195} textAnchor="middle" fontFamily="var(--font-quicksand)" fontWeight={700} fontSize={7.6} letterSpacing={1.7} fill={c.ink}>
            {product.printed}
          </text>
        )}
        <text x={200} y={203} textAnchor="middle" fontFamily="var(--font-quicksand)" fontWeight={600} fontSize={5.4} fill={c.ink}>
          pressed powder
        </text>
        <path d={top} fill={`url(#${id}-sh)`} />
      </>
    );
  },

  /**
   * A set of three mini liquid blushes in their box, seen from the front: the lid standing open behind (`colors.lid`,
   * its inside in `colors.face`) with the logo and the set's name (`printed`) in `colors.ink`, then the tray, where the
   * three small frosted bottles stand in their shades (`colors.s1` to `colors.s3`) under copper caps, and the box's
   * front wall (`colors.wall`) with each shade's name under its bottle, from the variant ("Ember, Fig, Frost · 3 ml").
   */
  "mini-set": (c: Colors, id: string, product: Product) => {
    const lid = "M104 32C104 25.4 109.4 20 116 20L284 20C290.6 20 296 25.4 296 32L296 124L104 124Z";
    const face = "M112 34C112 30.7 114.7 28 118 28L282 28C285.3 28 288 30.7 288 34L288 120L112 120Z";
    const wall = "M94 184L306 184L306 214C306 220.6 300.6 226 294 226L106 226C99.4 226 94 220.6 94 214Z";
    const mini = (x: number, shade: string, name: string) => {
      const body = `M${x - 15} 150C${x - 15} 147.2 ${x - 12.8} 145 ${x - 10} 145L${x + 10} 145C${x + 12.8} 145 ${x + 15} 147.2 ${x + 15} 150L${x + 15} 196L${x - 15} 196Z`;
      return (
        <g key={name}>
          <path d={body} fill={c.glass} />
          <rect x={x - 12.5} y={148} width={25} height={48} rx={3} fill={shade} />
          <path d={body} fill={`url(#${id}-frost)`} />
          <rect x={x - 11} y={116} width={22} height={30} rx={2.5} fill={`url(#${id}-cu)`} />
          <path d={`M${x - 9} 117.2L${x + 9} 117.2`} stroke="#fff" strokeOpacity={0.35} strokeWidth={1} />
          <rect x={x - 11} y={143} width={22} height={3} fill="#000" fillOpacity={0.2} />
        </g>
      );
    };
    const names = product.variant?.split(" · ")[0].split(", ") ?? [];
    const shades: [number, string, string][] = [
      [148, c.s1, names[0] ?? ""],
      [200, c.s2, names[1] ?? ""],
      [252, c.s3, names[2] ?? ""],
    ];
    return (
      <>
        <defs>
          <Copper id={`${id}-cu`} />
          <linearGradient id={`${id}-frost`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity={0.3} />
            <stop offset="0.3" stopColor="#fff" stopOpacity={0.12} />
            <stop offset="0.6" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.16} />
          </linearGradient>
          <Sheen id={`${id}-sh`} from={0.3} to={0.1} />
        </defs>
        <Ground id={id} cx={200} cy={226} rx={116} />
        {/* The lid, open behind the tray: its rim, then its inside, with the logo and the set's name. */}
        <path d={lid} fill={c.lid} />
        <path d={lid} fill="#000" fillOpacity={0.08} />
        <path d={face} fill={c.face} />
        <path d={face} fill={`url(#${id}-sh)`} />
        {product.logo && <image href={brandFile({ id: product.logo }, "logo")} x={166} y={40} width={68} height={18.6} />}
        {product.printed && (
          <text x={200} y={78} textAnchor="middle" fontFamily="var(--font-quicksand)" fontWeight={700} {...fitWord(product.printed, 9, 2.2, 150)} fill={c.ink}>
            {product.printed}
          </text>
        )}
        <text x={200} y={90} textAnchor="middle" fontFamily="var(--font-quicksand)" fontWeight={600} fontSize={6.4} fill={c.ink}>
          three liquid blush minis
        </text>
        {/* The tray in shade behind the bottles, the bottles, then the front wall over their feet. */}
        <rect x={98} y={122} width={204} height={66} rx={5} fill={c.wall} />
        <rect x={98} y={122} width={204} height={66} rx={5} fill="#000" fillOpacity={0.12} />
        {shades.map(([x, shade, name]) => mini(x, shade, name))}
        <path d={wall} fill={c.wall} />
        <path d="M94 184L306 184" stroke="#fff" strokeOpacity={0.55} strokeWidth={2} />
        {shades.map(([x, , name]) => (
          <text key={name} x={x} y={206} textAnchor="middle" fontFamily="var(--font-quicksand)" fontWeight={700} fontSize={7} letterSpacing={1.4} fill={c.ink}>
            {name.toUpperCase()}
          </text>
        ))}
        <path d={wall} fill={`url(#${id}-sh)`} />
      </>
    );
  },
};

/**
 * Doseline's print on a pack, set left at `x` as its board sets it: the logo (`logo`, its navy or white file) `width`
 * across at `y`, then the active and its strength a line each in bold capitals, a short sage rule (`rule`), and what it
 * is in small spaced capitals.
 */
function DoselinePrint(props: { x: number; y: number; width: number; lines: string[]; kind: string; color: string; rule: string; size: number; logo?: "logo" | "logo-white" }) {
  const { x, y, width, lines, kind, color, rule, size, logo } = props;
  const first = y + width / 6.847 + size * 2.1;
  const last = first + (lines.length - 1) * size * 1.18;
  return (
    <g fill={color} fontFamily="var(--font-geist)">
      {logo && <image href={brandFile({ id: "doseline" }, logo)} x={x} y={y} width={width} height={width / 6.847} />}
      {lines.map((line, i) => (
        <text key={line} x={x} y={first + i * size * 1.18} fontWeight={600} {...fitWord(line, size, size * 0.05, width * 1.12)}>
          {line}
        </text>
      ))}
      <path d={`M${x} ${last + size * 0.85}h${width * 0.92}`} stroke={rule} strokeWidth={Math.max(1, size * 0.15)} />
      <text x={x} y={last + size * 2.05} fontWeight={500} fontSize={size * 0.52} letterSpacing={size * 0.09}>
        {kind}
      </text>
    </g>
  );
}

/** A dab of serum or gel on the surface beside its pack: a low blob in `color` (a clear gel in a pale tint), with its shine. */
function Gel({ x, y, s = 1, color }: { x: number; y: number; s?: number; color: string }) {
  const d = "M-20 1C-20 -5 -11 -8 0 -8C12 -8 21 -5 21 1C21 6 12 8 0 8C-11 8 -20 6 -20 1Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} transform="translate(1 2)" fill="#000" fillOpacity={0.07} />
      <path d={d} fill={color} />
      <path d="M-20 1C-20 6 -11 8 0 8C12 8 21 6 21 1" fill="none" stroke="#000" strokeOpacity={0.1} strokeWidth={1} />
      <path d="M-13 -3.4C-8 -6 3 -6.6 10 -4.8" fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={13} cy={1.6} r={1.3} fill="#fff" fillOpacity={0.85} />
      <circle cx={-9} cy={3} r={0.9} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={0.6} />
    </g>
  );
}

/** Light across an upright cylinder (a bottle, a tube, a jar): bright left of center, shaded at both edges. */
function Round({ id, light = 0.3, shade = 0.16 }: { id: string; light?: number; shade?: number }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#000" stopOpacity={shade} />
      <stop offset="0.12" stopColor="#fff" stopOpacity={light * 0.2} />
      <stop offset="0.3" stopColor="#fff" stopOpacity={light} />
      <stop offset="0.5" stopColor="#fff" stopOpacity={0} />
      <stop offset="0.86" stopColor="#000" stopOpacity={shade * 0.4} />
      <stop offset="1" stopColor="#000" stopOpacity={shade} />
    </linearGradient>
  );
}

const skincare = {
  /**
   * A serum in a frosted glass bottle (`colors.glass`) with round shoulders, under a white pump (`colors.pump`) with its
   * spout to the left, Doseline's print on the glass in `colors.ink` with its rule in `colors.rule`, and a dab of the
   * clear serum beside it (`colors.gel`).
   */
  "pump-bottle": (c: Colors, id: string, product: Product) => {
    const body = "M152 128C152 113 160 106 175 106L225 106C240 106 248 113 248 128L248 211C248 217.1 243.1 222 237 222L163 222C156.9 222 152 217.1 152 211Z";
    const collar = "M176 74C176 71.8 177.8 70 180 70L220 70C222.2 70 224 71.8 224 74L224 101L176 101Z";
    const head = "M186 44C186 41.8 187.8 40 190 40L210 40C212.2 40 214 41.8 214 44L214 70L186 70Z";
    const spout = "M163 45C163 42.8 164.8 41 167 41L188 41L188 51.5L167 51.5C164.8 51.5 163 49.7 163 47.5Z";
    return (
      <>
        <defs>
          <Round id={`${id}-rd`} light={0.36} shade={0.14} />
          <Round id={`${id}-pm`} light={0.5} shade={0.12} />
        </defs>
        <Ground id={id} cx={200} cy={222} rx={52} />
        <Gel x={128} y={215} s={1.05} color={c.gel} />
        {/* The glass: frosted, a touch clearer where the serum fills it, and thick at the foot. */}
        <rect x={182} y={96} width={36} height={12} fill={c.glass} />
        <rect x={182} y={96} width={36} height={12} fill="#000" fillOpacity={0.08} />
        <path d={body} fill={c.glass} />
        <path d="M158 130C158 118 164 113 176 113L224 113C236 113 242 118 242 130L242 206L158 206Z" fill="#000" fillOpacity={0.025} />
        <path d="M156 208L244 208" stroke="#fff" strokeOpacity={0.55} strokeWidth={1.4} />
        {product.printed && <DoselinePrint x={165} y={140} width={58} lines={product.printed.split("\n")} kind="SERUM" color={c.ink} rule={c.rule} size={9.6} logo={product.logo && "logo"} />}
        <path d={body} fill={`url(#${id}-rd)`} />
        <path d="M160 124C160 116 165 112 172 111" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={2} strokeLinecap="round" />
        {/* The pump: its collar, the head and the spout, in white plastic with the light from the left. */}
        <path d={spout} fill={c.pump} />
        <path d={spout} fill="#000" fillOpacity={0.06} />
        <path d={head} fill={c.pump} />
        <path d={head} fill={`url(#${id}-pm)`} />
        <path d={collar} fill={c.pump} />
        <path d={collar} fill={`url(#${id}-pm)`} />
        <rect x={176} y={70} width={48} height={3} fill="#000" fillOpacity={0.08} />
        <rect x={176} y={98} width={48} height={3} fill="#000" fillOpacity={0.1} />
      </>
    );
  },

  /**
   * A cream in a brushed aluminum tube standing on its ribbed cap (`colors.cap`), crimped flat at the top, Doseline's
   * print on the metal in `colors.ink` with its rule in `colors.rule`, and a swipe of the cream beside it (`colors.cream`).
   */
  "metal-tube": (c: Colors, id: string, product: Product) => {
    const tube = "M148 36L252 36L243.5 168C242.8 178 235 186 225 186L175 186C165 186 157.2 178 156.5 168Z";
    const cap = "M177 184L223 184L223 218C223 220.2 221.2 222 219 222L181 222C178.8 222 177 220.2 177 218Z";
    return (
      <>
        <defs>
          <linearGradient id={`${id}-al`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8f969d" />
            <stop offset="0.08" stopColor="#c4c9ce" />
            <stop offset="0.22" stopColor="#eef0f2" />
            <stop offset="0.34" stopColor="#d4d8dc" />
            <stop offset="0.56" stopColor="#b8bec4" />
            <stop offset="0.78" stopColor="#d8dce0" />
            <stop offset="0.93" stopColor="#a9afb6" />
            <stop offset="1" stopColor="#868d94" />
          </linearGradient>
          <Round id={`${id}-cp`} light={0.22} shade={0.3} />
          <SwipeGloss id={`${id}-sw`} />
        </defs>
        <Ground id={id} cx={200} cy={222} rx={40} />
        <Swipe x={246} y={213} s={1.12} sy={1.1} r={-6} color={c.cream} gloss={`${id}-sw`} />
        {/* The tube: brushed metal, a seam of crimp lines at the top, the shoulder easing into the cap. */}
        <path d={tube} fill={`url(#${id}-al)`} />
        <path d={Array.from({ length: 16 }, (_, i) => `M${153 + i * 6} 40L${160 + i * 5.2} 180`).join("")} stroke="#fff" strokeOpacity={0.06} strokeWidth={1} />
        <rect x={145} y={22} width={110} height={16} rx={1.5} fill={`url(#${id}-al)`} />
        <path d={[25, 28.5, 32, 35.5].map((y) => `M147 ${y}L253 ${y}`).join("")} stroke="#000" strokeOpacity={0.1} strokeWidth={0.8} />
        <path d="M148 38L252 38" stroke="#000" strokeOpacity={0.16} strokeWidth={1.4} />
        {product.printed && <DoselinePrint x={162} y={62} width={60} lines={product.printed.split("\n")} kind="CREAM" color={c.ink} rule={c.rule} size={11.6} logo={product.logo && "logo"} />}
        {/* The cap, navy and ribbed, with its rim under the shoulder. */}
        <path d={cap} fill={c.cap} />
        <path d={Array.from({ length: 12 }, (_, i) => `M${180.5 + i * 3.6} 188L${180.5 + i * 3.6} 219`).join("")} stroke="#000" strokeOpacity={0.22} strokeWidth={1.1} />
        <path d={cap} fill={`url(#${id}-cp)`} />
        <rect x={177} y={184} width={46} height={3} fill="#000" fillOpacity={0.25} />
      </>
    );
  },

  /**
   * A night serum in an opaque airless pump (`colors.body`): a tall cylinder under a stepped collar and head, with the
   * spout's hole on top, Doseline's print in `colors.ink` (white, so its white logo) with its rule in `colors.rule`, and
   * a dab of the serum beside it (`colors.gel`).
   */
  "airless-pump": (c: Colors, id: string, product: Product) => {
    const body = "M162 100L234 100L234 214C234 218.4 230.4 222 226 222L170 222C165.6 222 162 218.4 162 214Z";
    const collar = "M168 75C168 73.3 169.3 72 171 72L225 72C226.7 72 228 73.3 228 75L228 101L168 101Z";
    const head = "M180 43C180 41.3 181.3 40 183 40L213 40C214.7 40 216 41.3 216 43L216 73L180 73Z";
    return (
      <>
        <defs>
          <Round id={`${id}-rd`} light={0.2} shade={0.32} />
        </defs>
        <Ground id={id} cx={198} cy={222} rx={44} />
        <Gel x={266} y={215} s={0.95} color={c.gel} />
        <path d={body} fill={c.body} />
        {product.printed && <DoselinePrint x={173} y={128} width={52} lines={product.printed.split("\n")} kind="NIGHT SERUM" color={c.ink} rule={c.rule} size={10.4} logo={product.logo && "logo-white"} />}
        <path d={body} fill={`url(#${id}-rd)`} />
        {/* The collar and the head, each a step narrower, with a shade under each step and the spout's hole on top. */}
        <path d={collar} fill={c.body} />
        <path d={collar} fill={`url(#${id}-rd)`} />
        <rect x={162} y={98} width={72} height={4} fill="#000" fillOpacity={0.28} />
        <path d={head} fill={c.body} />
        <path d={head} fill={`url(#${id}-rd)`} />
        <rect x={168} y={71} width={60} height={3} fill="#000" fillOpacity={0.3} />
        <path d="M180 58L216 58" stroke="#000" strokeOpacity={0.22} strokeWidth={1} />
        <ellipse cx={198} cy={44.5} rx={5.5} ry={2.2} fill="#000" fillOpacity={0.5} />
        <path d="M182 41.2L214 41.2" stroke="#fff" strokeOpacity={0.22} strokeWidth={1} />
      </>
    );
  },

  /**
   * A moisturizer in a wide matte jar (`colors.body`) under its lid (`colors.lid`), Doseline's print on the jar in
   * `colors.ink` with its rule in `colors.rule`, and a swipe of the cream beside it (`colors.cream`).
   */
  "cream-jar": (c: Colors, id: string, product: Product) => {
    const jar = "M116 120L276 120L276 208C276 215.7 269.7 222 262 222L130 222C122.3 222 116 215.7 116 208Z";
    const lid = "M112 84C112 76.3 118.3 70 126 70L266 70C273.7 70 280 76.3 280 84L280 120C280 121.1 279.1 122 278 122L114 122C112.9 122 112 121.1 112 120Z";
    return (
      <>
        <defs>
          <Round id={`${id}-rd`} light={0.26} shade={0.14} />
          <SwipeGloss id={`${id}-sw`} />
        </defs>
        <Ground id={id} cx={196} cy={222} rx={92} />
        <Swipe x={284} y={214} s={0.95} sy={1.05} r={-5} color={c.cream} gloss={`${id}-sw`} />
        <path d={jar} fill={c.body} />
        {product.printed && <DoselinePrint x={133} y={140} width={74} lines={product.printed.split("\n")} kind="CERAMIDE MOISTURIZER" color={c.ink} rule={c.rule} size={11} logo={product.logo && "logo"} />}
        <path d={jar} fill={`url(#${id}-rd)`} />
        <path d={lid} fill={c.lid} />
        <path d={lid} fill={`url(#${id}-rd)`} />
        <path d="M124 72.6L268 72.6" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.4} />
        <rect x={116} y={120} width={160} height={5} fill="#000" fillOpacity={0.12} />
      </>
    );
  },
};

/**
 * Swayloom's print on a pack, centered on `x` as its board sets it: the logo (`logo`, its cocoa or white file) `width`
 * across at `y`, then the product's name a word to a line in spaced capitals, a short wave under it, and what it is
 * (`kind`) in small type.
 */
function SwayloomPrint(props: { x: number; y: number; width: number; lines: string[]; kind?: string; color: string; size: number; logo?: "logo" | "logo-white" }) {
  const { x, y, width, lines, kind, color, size, logo } = props;
  const first = y + (logo ? width / 4.063 + size * 1.8 : size);
  const last = first + (lines.length - 1) * size * 1.32;
  const w = size * 1.25;
  return (
    <g fill={color} fontFamily="var(--font-geist)" textAnchor="middle">
      {logo && <image href={brandFile({ id: "swayloom" }, logo)} x={x - width / 2} y={y} width={width} height={width / 4.063} />}
      {lines.map((line, i) => (
        <text key={line} x={x} y={first + i * size * 1.32} fontWeight={500} {...fitWord(line, size, size * 0.34, width * 1.3)}>
          {line}
        </text>
      ))}
      <path
        d={`M${x - w} ${last + size * 0.95}c${w * 0.33} ${-size * 0.32} ${w * 0.67} ${-size * 0.32} ${w} 0s${w * 0.67} ${size * 0.32} ${w} 0`}
        fill="none"
        stroke={color}
        strokeWidth={Math.max(0.6, size * 0.09)}
        strokeLinecap="round"
      />
      {kind && (
        <text x={x} y={last + size * 2.35} fontWeight={500} fontSize={size * 0.52} letterSpacing={size * 0.05}>
          {kind}
        </text>
      )}
    </g>
  );
}

/**
 * A vented brush's head (see the detangling brush): its open slots and the rows of pins on the ribs between them, as
 * the slots' paths and each pin's base. Slots and ribs dip a little in the middle, as the pack's brush curves them, and
 * stop short of the solid rim (`rim` inside the head's edge); each other row of pins is set half a step across.
 */
function brushVents(cx: number, cy: number, rx: number, ry: number, rim: number) {
  const inner = (y: number) => (rx - rim) * Math.sqrt(Math.max(0, 1 - ((y - cy) / (ry - rim)) ** 2));
  const dip = (dx: number) => 2 - 3.5 * (dx / (rx - rim)) ** 2;
  const round = (n: number) => Math.round(n * 10) / 10;
  const slots = [-42, -29, -16, -3, 10, 23, 36].map((d) => {
    const y = cy + d;
    const half = inner(y) - 5.5;
    const end = round(y + dip(half));
    return `M${round(cx - half)} ${end}Q${cx} ${round(y + 4 - dip(half))} ${round(cx + half)} ${end}`;
  });
  const pins: [number, number][] = [];
  [-48.5, -35.5, -22.5, -9.5, 3.5, 16.5, 29.5, 42.5].forEach((d, row) => {
    const y = cy + d;
    const half = inner(y) - 3.5;
    const step = 8.6;
    for (let dx = row % 2 ? -Math.floor(half / step - 0.5) * step - step / 2 : -Math.floor(half / step) * step; dx <= half; dx += step) {
      pins.push([round(cx + dx), round(y + dip(dx))]);
    }
  });
  return { slots, pins };
}

const haircare = {
  /**
   * A shampoo in a tall opaque bottle (`colors.body`) with round shoulders, under a pump (`colors.pump`) with a long
   * spout to the right, Swayloom's print on it in `colors.ink`, and a cream wave across its foot (`colors.wave`, with a
   * line of `colors.wave2` under it), as on the brand's board.
   */
  "shampoo-bottle": (c: Colors, id: string, product: Product) => {
    const body = "M160 112C160 102 166 96 176 96L224 96C234 96 240 102 240 112L240 214C240 218.4 236.4 222 232 222L168 222C163.6 222 160 218.4 160 214Z";
    const collar = "M183 84C183 82.3 184.3 81 186 81L214 81C215.7 81 217 82.3 217 84L217 97L183 97Z";
    const head = "M186 51C186 48.8 187.8 47 190 47L210 47C212.2 47 214 48.8 214 51L214 60L186 60Z";
    const spout = "M212 48.5L244 48.5C247.6 48.5 250 51 250 54.5L250 60.5L245 60.5L245 56C245 55.2 244.4 54.5 243.6 54.5L212 54.5Z";
    return (
      <>
        <defs>
          <Round id={`${id}-rd`} light={0.32} shade={0.16} />
          <clipPath id={`${id}-cl`}>
            <path d={body} />
          </clipPath>
        </defs>
        <Ground id={id} cx={200} cy={222} rx={46} />
        <path d={body} fill={c.body} />
        <g clipPath={`url(#${id}-cl)`}>
          <path d="M156 190C182 172 208 204 244 180L244 197C208 220 184 190 156 207Z" fill={c.wave} />
          <path d="M156 210C186 194 210 222 244 202L244 205C210 226 186 198 156 213Z" fill={c.wave2} fillOpacity={0.7} />
        </g>
        {product.printed && <SwayloomPrint x={200} y={118} width={50} lines={product.printed.split("\n")} kind="Daily Shampoo" color={c.ink} size={9.6} logo={product.logo && "logo"} />}
        <path d={body} fill={`url(#${id}-rd)`} />
        <path d="M167 116C167 108 170 104 176 103" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} strokeLinecap="round" />
        {/* The pump: its collar, the stem, the head and the spout, in a deeper peach, with the light from the left. */}
        <rect x={195} y={59} width={10} height={23} fill={c.pump} />
        <rect x={195} y={59} width={10} height={23} fill={`url(#${id}-rd)`} />
        <path d={spout} fill={c.pump} />
        <path d={spout} fill="#000" fillOpacity={0.06} />
        <path d={head} fill={c.pump} />
        <path d={head} fill={`url(#${id}-rd)`} />
        <path d={collar} fill={c.pump} />
        <path d={collar} fill={`url(#${id}-rd)`} />
        <rect x={183} y={94} width={34} height={3} fill="#000" fillOpacity={0.1} />
        <path d="M186 86L214 86M186 90L214 90" stroke="#000" strokeOpacity={0.08} strokeWidth={1} />
      </>
    );
  },

  /**
   * A conditioner in a soft squeeze tube (`colors.body`) standing on its flip cap (`colors.cap`), sealed flat at the
   * top with a ridged crimp, Swayloom's print on it in `colors.ink`, and a cream wave across its lower half
   * (`colors.wave`, edged in `colors.wave2`).
   */
  "squeeze-tube": (c: Colors, id: string, product: Product) => {
    const tube = "M151 40L249 40L241 168C240.4 178 232.6 186 222.6 186L177.4 186C167.4 186 159.6 178 159 168Z";
    const cap = "M174 184L226 184L226 216C226 219.3 223.3 222 220 222L180 222C176.7 222 174 219.3 174 216Z";
    return (
      <>
        <defs>
          <Round id={`${id}-rd`} light={0.3} shade={0.15} />
          <clipPath id={`${id}-cl`}>
            <path d={tube} />
          </clipPath>
        </defs>
        <Ground id={id} cx={200} cy={222} rx={42} />
        <path d={tube} fill={c.body} />
        <g clipPath={`url(#${id}-cl)`}>
          <path d="M146 150C176 132 206 168 254 138L254 158C206 188 176 152 146 170Z" fill={c.wave} />
          <path d="M146 170C176 152 206 188 254 158L254 162C206 192 176 156 146 174Z" fill={c.wave2} />
        </g>
        {product.printed && <SwayloomPrint x={200} y={60} width={56} lines={product.printed.split("\n")} kind="Conditioner" color={c.ink} size={11} logo={product.logo && "logo"} />}
        <path d={tube} fill={`url(#${id}-rd)`} />
        {/* The crimp: a flat band, ridged across, a shade under it where the tube swells. */}
        <rect x={148} y={24} width={104} height={17} rx={2} fill={c.cap} />
        <rect x={148} y={24} width={104} height={17} rx={2} fill={`url(#${id}-rd)`} />
        <path d={[28, 31.5, 35, 38.5].map((y) => `M150 ${y}L250 ${y}`).join("")} stroke="#000" strokeOpacity={0.08} strokeWidth={0.8} />
        <path d="M151 42L249 42" stroke="#000" strokeOpacity={0.12} strokeWidth={1.4} />
        {/* The flip cap, its lid's seam and the notch for a thumb. */}
        <path d={cap} fill={c.cap} />
        <path d={cap} fill={`url(#${id}-rd)`} />
        <rect x={174} y={184} width={52} height={3} fill="#000" fillOpacity={0.16} />
        <path d="M174 199L226 199" stroke="#000" strokeOpacity={0.16} strokeWidth={1} />
        <path d="M194 199C194 202.5 206 202.5 206 199" fill="none" stroke="#000" strokeOpacity={0.16} strokeWidth={1} />
      </>
    );
  },

  /**
   * A heatless curler set in a clear box: the satin rod (`colors.satin`, gathered in `colors.shade`) looped over the
   * top, two scrunchies of the same satin at the foot, and a paper sleeve (`colors.sleeve`) across the middle with
   * Swayloom's print in `colors.ink` and a lilac wave in its corner (`colors.wave`).
   */
  "curler-set": (c: Colors, id: string, product: Product) => {
    const box = "M134 34C134 30.7 136.7 28 140 28L260 28C263.3 28 266 30.7 266 34L266 216C266 219.3 263.3 222 260 222L140 222C136.7 222 134 219.3 134 216Z";
    const rod = "M160 158C152 118 152 74 170 60C188 46 212 46 230 60C248 74 248 118 240 158";
    const scrunchie = (x: number, y: number, r: number) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="none" stroke={c.satin} strokeWidth={r * 0.72} />
        <circle cx={x} cy={y} r={r} fill="none" stroke={`url(#${id}-st)`} strokeWidth={r * 0.72} />
        <path
          d={Array.from({ length: 9 }, (_, i) => {
            const a = (i / 9) * Math.PI * 2;
            const [x1, y1] = [x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7];
            const [x2, y2] = [x + Math.cos(a + 0.18) * r * 1.3, y + Math.sin(a + 0.18) * r * 1.3];
            return `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
          }).join("")}
          stroke={c.shade}
          strokeOpacity={0.55}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      </g>
    );
    return (
      <>
        <defs>
          <linearGradient id={`${id}-st`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.45} />
            <stop offset="0.45" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.14} />
          </linearGradient>
          <linearGradient id={`${id}-gl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity={0.5} />
            <stop offset="0.1" stopColor="#fff" stopOpacity={0.12} />
            <stop offset="0.5" stopColor="#fff" stopOpacity={0.04} />
            <stop offset="0.92" stopColor="#fff" stopOpacity={0.14} />
            <stop offset="1" stopColor="#fff" stopOpacity={0.4} />
          </linearGradient>
        </defs>
        <Ground id={id} cx={200} cy={222} rx={74} />
        {/* Inside the box: the rod looped over the top, gathered along its length, and the scrunchies at the foot. */}
        <path d={box} fill="#fff" fillOpacity={0.35} />
        <path d={rod} fill="none" stroke={c.shade} strokeWidth={25} strokeLinecap="round" />
        <path d={rod} fill="none" stroke={c.satin} strokeWidth={22} strokeLinecap="round" />
        <path d={rod} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={6} strokeLinecap="round" transform="translate(-3 -3)" />
        <path
          d="M158 96C165 92 169 96 172 101M160 124C167 120 171 124 174 129M171 70C177 69 180 74 181 79M198 52C200 58 199 63 196 66M226 62C223 68 224 73 228 76M240 96C233 92 229 96 226 101M240 124C233 120 229 124 226 129"
          fill="none"
          stroke={c.shade}
          strokeOpacity={0.7}
          strokeWidth={1.3}
          strokeLinecap="round"
        />
        {scrunchie(178, 190, 15)}
        {scrunchie(222, 194, 14)}
        {/* The sleeve: paper across the middle, its lilac wave, and the print. */}
        <rect x={134} y={116} width={132} height={50} fill={c.sleeve} />
        <path d="M134 116L150 116C146 132 142 148 134 158Z" fill={c.wave} />
        <path d="M266 150C252 154 244 160 240 166L266 166Z" fill={c.wave} fillOpacity={0.8} />
        {product.printed && <SwayloomPrint x={202} y={121} width={46} lines={[product.printed]} kind="Heatless Curler" color={c.ink} size={8.4} logo={product.logo && "logo"} />}
        <rect x={134} y={164} width={132} height={2} fill="#000" fillOpacity={0.06} />
        {/* The box's clear face: a sheen at each side, its edge, and a fold of light at the top. */}
        <path d={box} fill={`url(#${id}-gl)`} />
        <path d={box} fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={1.6} />
        <path d={box} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={0.8} />
        <path d="M138 32L262 32" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.4} />
      </>
    );
  },

  /**
   * A vented detangling brush standing on its handle, one piece in `colors.body`, as the pack's board draws it: an oval
   * head with a solid rim, open slots across it that the ground shows through, rows of flexible pins on the ribs
   * between them (`colors.pin`), each with its rounded tip molded on (`colors.tip`), and Swayloom's print in white on
   * the handle.
   */
  "detangling-brush": (c: Colors, id: string, product: Product) => {
    const handle = "M189 128C189.5 138 189 144 189 150C189 162 180 175 180 198C180 218 189 230 200 230C211 230 220 218 220 198C220 175 211 162 211 150C211 144 210.5 138 211 128Z";
    const { slots, pins } = brushVents(200, 76, 35, 61, 7);
    return (
      <>
        <defs>
          <Round id={`${id}-rd`} light={0.26} shade={0.28} />
          {/* The slots, cut through the head. */}
          <mask id={`${id}-vt`} maskUnits="userSpaceOnUse" x={0} y={0} width={400} height={260}>
            <rect width={400} height={260} fill="#fff" />
            {slots.map((d) => (
              <path key={d} d={d} fill="none" stroke="#000" strokeWidth={6} strokeLinecap="round" />
            ))}
          </mask>
        </defs>
        {/* Drawn tall, then set a little smaller, so the head clears the top of the phone's gallery as it scrolls. */}
        <g transform="matrix(0.89 0 0 0.89 22 27.3)">
          <Ground id={id} cx={200} cy={228} rx={30} />
          <path d={handle} fill={c.body} />
          <path d={handle} fill={`url(#${id}-rd)`} />
          {/* Each slot's far wall, in shade along its top: it shows only through the slot. */}
          {slots.map((d) => (
            <path key={d} d={d} transform="translate(0 -2.2)" fill="none" stroke={c.pin} strokeOpacity={0.55} strokeWidth={1.6} strokeLinecap="round" />
          ))}
          <g mask={`url(#${id}-vt)`}>
            <ellipse cx={200} cy={76} rx={35} ry={61} fill={c.body} />
            <ellipse cx={200} cy={76} rx={35} ry={61} fill={`url(#${id}-rd)`} />
            <ellipse cx={200} cy={76} rx={28} ry={54} fill="none" stroke="#000" strokeOpacity={0.16} strokeWidth={1} />
          </g>
          <path d="M169.6 61.1A31.5 57.5 0 0 1 191.9 20.5" fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} strokeLinecap="round" />
          {/* The pins: each stem leans a touch to the left, toward the light, and ends in its rounded tip. */}
          <g strokeLinecap="round">
            {pins.map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <path d={`M${x} ${y}L${x - 1} ${y - 3.2}`} stroke={c.pin} strokeWidth={1.6} />
                <circle cx={x - 1.1} cy={y - 3.5} r={2.1} fill={c.tip} />
                <circle cx={x - 1.7} cy={y - 4.2} r={0.7} fill="#fff" fillOpacity={0.45} />
              </g>
            ))}
          </g>
          {product.printed && <SwayloomPrint x={200} y={180} width={26} lines={product.printed.split("\n")} color="#f6ebe4" size={4.8} logo={product.logo && "logo-white"} />}
        </g>
      </>
    );
  },
};

/**
 * Melloa's small sizes (a travel size, a mini): the full size's drawing at three fifths, shrunk toward the foot of its
 * bottle, so it stands on the same line and, beside the full size in the bag, reads as the small one. Their boxes are
 * the full size's, so a thumbnail keeps the room the full size would fill.
 */
/** A metal's colour made lighter (`t` above 0, toward white) or darker (below 0, toward a warm black). */
export function tone(hex: string, t: number) {
  const n = parseInt(hex.slice(1), 16);
  const to = t > 0 ? [255, 255, 255] : [34, 24, 12];
  const k = Math.abs(t);
  const channels = [n >> 16, (n >> 8) & 255, n & 255].map((v, i) => Math.round(v + (to[i] - v) * k));
  return `#${channels.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Polished metal: bands of light and shade across a piece (left to right, or top to bottom with `vertical`), made from
 * its colour, so one drawing serves a gold and a silver tone alike.
 */
function Polish({ id, metal, vertical = false }: { id: string; metal: string; vertical?: boolean }) {
  const bands: [number, number][] = [
    [0, -0.42],
    [0.16, -0.08],
    [0.3, 0.58],
    [0.4, 0.2],
    [0.6, -0.22],
    [0.78, 0.18],
    [1, -0.4],
  ];
  return (
    <linearGradient id={id} x1="0" y1="0" x2={vertical ? 0 : 1} y2={vertical ? 1 : 0}>
      {bands.map(([offset, t]) => (
        <stop key={offset} offset={offset} stopColor={tone(metal, t)} />
      ))}
    </linearGradient>
  );
}

/**
 * Light on a rounded piece of metal (a puffed heart, a charm's disc): bright up and to the left, shaded down and right.
 */
export function Dome({ id, metal }: { id: string; metal: string }) {
  return (
    <radialGradient id={id} cx="0.34" cy="0.3" r="0.78">
      <stop offset="0" stopColor={tone(metal, 0.7)} />
      <stop offset="0.35" stopColor={tone(metal, 0.12)} />
      <stop offset="0.75" stopColor={tone(metal, -0.2)} />
      <stop offset="1" stopColor={tone(metal, -0.42)} />
    </radialGradient>
  );
}

/** Light in a faceted crystal (`stone`): bright up and to the left, deep down and right. */
export function Gem({ id, stone }: { id: string; stone: string }) {
  return (
    <radialGradient id={id} cx="0.36" cy="0.32" r="0.8">
      <stop offset="0" stopColor={tone(stone, 0.55)} />
      <stop offset="0.4" stopColor={stone} />
      <stop offset="1" stopColor={tone(stone, -0.55)} />
    </radialGradient>
  );
}

/**
 * A round brilliant seen from above, `r` across its girdle, about 0 0 (a diamond in a line bracelet's setting, or on a
 * pendant): its crown in eight facets, brightest where they face the light at the top left and every other one a shade
 * darker, its table, and the girdle's edge. Its shades are the stone's colour (`stone`) cooled toward steel, as the
 * solitaire's are, since white lines wouldn't show on a clear stone.
 */
function Brilliant({ r, stone }: { r: number; stone: string }) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const steel = (t: number) => {
    const [a, b] = [parseInt(stone.slice(1), 16), 0x5b616d];
    const mix = [16, 8, 0].map((s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t));
    return `#${mix.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
  };
  // A point `d` from the stone's middle, `deg` clockwise from the right.
  const pt = (d: number, deg: number) => `${(d * Math.cos(rad(deg))).toFixed(2)} ${(d * Math.sin(rad(deg))).toFixed(2)}`;
  const octagon = (d: number) => `M${Array.from({ length: 8 }, (_, i) => pt(d, i * 45 + 22.5)).join("L")}Z`;
  return (
    <>
      <circle r={r} fill={steel(0.5)} />
      {Array.from({ length: 8 }, (_, i) => {
        const [a0, a1] = [i * 45 + 22.5, i * 45 + 67.5];
        const facing = Math.cos(rad(a0 + 22.5 - 225));
        return <path key={i} d={`M${pt(r * 0.48, a0)}L${pt(r * 0.48, a1)}L${pt(r, a1)}L${pt(r, a0)}Z`} fill={steel(Math.min(0.9, Math.max(0, 0.42 - facing * 0.42 + (i % 2) * 0.4)))} />;
      })}
      <path d={octagon(r * 0.48)} fill={steel(0.06)} stroke={steel(0.4)} strokeWidth={0.25} />
      <circle r={r} fill="none" stroke={steel(0.7)} strokeWidth={0.35} />
    </>
  );
}

/** Whether a stone is clear (a diamond, or a crystal as clear): each of its channels light. */
const isClear = (stone: string) => [16, 8, 0].every((s) => ((parseInt(stone.slice(1), 16) >> s) & 255) >= 0xe0);

/** A wishbone, 30 tall with its middle at 0 0: the knob at the top, the arms spreading to a foot each, open between. */
const WISHBONE =
  "M0 -15.4C2.4 -15.4 3.9 -13.8 3.8 -11.8C6.6 -8.6 10.4 -4.4 11.4 1.6C12.2 6.2 12.3 10.2 12 12.6C11.8 14.4 10.6 15.2 9.3 15.2" +
  "C8 15.2 7.1 14.3 7.1 12.9C7.2 9.8 7.2 5.6 6.6 2.4C5.8 -1.2 3.2 -4.2 0 -6.2C-3.2 -4.2 -5.8 -1.2 -6.6 2.4" +
  "C-7.2 5.6 -7.2 9.8 -7.1 12.9C-7.1 14.3 -8 15.2 -9.3 15.2C-10.6 15.2 -11.8 14.4 -12 12.6C-12.3 10.2 -12.2 6.2 -11.4 1.6" +
  "C-10.4 -4.4 -6.6 -8.6 -3.8 -11.8C-3.9 -13.8 -2.4 -15.4 0 -15.4Z";

/** A heart with its point at the foot, 30 across, its middle at 0 0. */
const HEART ="M0 12C-4 8 -15 1.6 -15 -5.6C-15 -11.2 -10.8 -14 -7.2 -14C-3.6 -14 -1.2 -11.8 0 -9.4C1.2 -11.8 3.6 -14 7.2 -14C10.8 -14 15 -11.2 15 -5.6C15 1.6 4 8 0 12Z";

/**
 * One charm on a bangle or a chain, hung at `x`, `y` where its jump ring meets the metal (the ring goes first, under
 * the wire, and the charm with `body`): a beveled star, a puffed heart, a disc engraved with flowers, a round crystal
 * (`colors.stone`) in a polished bezel, a wishbone in rounded metal, a four-leaf clover in green enamel
 * (`colors.charm`) set in the metal, a letter cut from polished metal (`letter-M`), a Shaker Heart (a glass heart in a
 * polished rim, with the crystals `inside` it loose at its foot), or a small round tag for an engraving. A letter needs
 * the vertical polish (`-pv`) in the drawing's defs, as the dome (`-dome`) the others.
 */
export function Charm(props: { kind: string; x: number; y: number; id: string; c: Colors; body?: boolean; inside?: string[] }) {
  const { kind, x, y, id, c, body = false, inside = [] } = props;
  if (!body) return <ellipse cx={x} cy={y + 5.5} rx={3.8} ry={5.4} fill="none" stroke={tone(c.metal, -0.12)} strokeWidth={2.1} />;
  const cy = y + 27;
  if (kind.startsWith("letter-")) {
    // The letter's top meets the ring, a shadow down and to the right giving it depth.
    const type = { textAnchor: "middle" as const, fontFamily: "var(--font-playfair-display)", fontWeight: 600, fontSize: 33 };
    const letter = kind.slice("letter-".length);
    return (
      <g {...type}>
        <text x={x + 1.3} y={y + 37.4} fill={tone(c.metal, -0.5)}>
          {letter}
        </text>
        <text x={x} y={y + 36} fill={`url(#${id}-pv)`} stroke={tone(c.metal, -0.32)} strokeWidth={0.6}>
          {letter}
        </text>
      </g>
    );
  }
  if (kind === "shaker") {
    // The heart, half as big again as the puffed one, hangs from a bail at its notch. Through its glass, the
    // crystals lie at its foot, a little apart, each lit like the bangle's crystal; the glass catches the light on
    // its left lobe.
    const k = 1.55;
    const hy = y + 33;
    const spots: [number, number][] = [
      [-4.4, 3.2],
      [4.2, 3.8],
      [-0.2, -3.4],
    ];
    return (
      <g>
        <defs>
          {inside.map((stone, i) => (
            <Gem key={stone + i} id={`${id}-in${i}`} stone={stone} />
          ))}
          {/* Clear glass: the surface shows through, misted a little towards the foot. */}
          <linearGradient id={`${id}-glass`} x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.5} />
            <stop offset="0.45" stopColor="#fff" stopOpacity={0.14} />
            <stop offset="1" stopColor="#fff" stopOpacity={0.36} />
          </linearGradient>
        </defs>
        <rect x={x - 2.6} y={y + 8} width={5.2} height={11} rx={2.2} fill={`url(#${id}-pol)`} stroke={tone(c.metal, -0.35)} strokeWidth={0.5} />
        <g transform={`translate(${x} ${hy}) scale(${k})`}>
          <path d={HEART} fill={`url(#${id}-glass)`} />
          {inside.map((stone, i) => {
            const [sx, sy] = spots[i % spots.length];
            return (
              <g key={stone + i}>
                <circle cx={sx} cy={sy + 0.8} r={3.9} fill="#000" fillOpacity={0.12} />
                <circle cx={sx} cy={sy} r={3.9} fill={`url(#${id}-in${i})`} stroke={tone(stone, -0.45)} strokeWidth={0.3} />
                <path d={`M${sx - 2.6} ${sy}H${sx + 2.6}M${sx} ${sy - 2.6}V${sy + 2.6}`} stroke="#fff" strokeOpacity={0.3} strokeWidth={0.35} />
                <circle cx={sx - 1.3} cy={sy - 1.4} r={1.05} fill="#fff" fillOpacity={0.9} />
              </g>
            );
          })}
          {/* The light along the glass inside the rim, then the rim, polished, with a dark line at its edge. */}
          <path d={HEART} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={1} transform="scale(0.86)" />
          <path d={HEART} fill="none" stroke={`url(#${id}-pol)`} strokeWidth={2.4} />
          <path d={HEART} fill="none" stroke={tone(c.metal, -0.4)} strokeWidth={0.35} transform="scale(1.08)" />
          <path d="M-10.2 -9.6C-12.2 -7.6 -12.4 -4.6 -11.2 -2.2" fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={1.3} strokeLinecap="round" />
          <path d="M-8.4 -1.4L-1.4 -8.4" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M4.2 -10.6C6 -11.6 8.4 -11.4 9.8 -10.2" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={0.8} strokeLinecap="round" />
        </g>
      </g>
    );
  }
  if (kind === "tag") {
    // A small round tag, polished, its engraving too small to read at this size: two short lines.
    const at = y + 17.5;
    return (
      <g>
        <circle cx={x} cy={at} r={8.6} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.4)} strokeWidth={0.7} />
        <path d={`M${x - 4.4} ${at - 1.7}H${x + 4.4}M${x - 3.2} ${at + 2.1}H${x + 3.2}`} stroke={tone(c.metal, -0.45)} strokeWidth={0.9} strokeLinecap="round" />
        <path d={`M${x - 5.8} ${at - 3.4}A6.8 6.8 0 0 1 ${x - 1.8} ${at - 6.5}`} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={1.1} strokeLinecap="round" />
      </g>
    );
  }
  if (kind === "star") {
    const tip = (i: number): [number, number] => {
      const a = ((-90 + i * 36) * Math.PI) / 180;
      const d = i % 2 ? 6.6 : 15.5;
      return [x + d * Math.cos(a), cy + d * Math.sin(a)];
    };
    // Ten facets, each lit by how far it faces the light at the top left.
    return (
      <g>
        {Array.from({ length: 10 }, (_, i) => {
          const [a, b] = [tip(i), tip(i + 1)];
          const facing = Math.cos((((-90 + (i + 0.5) * 36) + 135) * Math.PI) / 180);
          return <path key={i} d={`M${x} ${cy}L${a[0]} ${a[1]}L${b[0]} ${b[1]}Z`} fill={tone(c.metal, facing * 0.42)} />;
        })}
        <path d={`M${Array.from({ length: 10 }, (_, i) => tip(i).join(" ")).join("L")}Z`} fill="none" stroke={tone(c.metal, -0.35)} strokeWidth={0.7} />
      </g>
    );
  }
  if (kind === "heart") {
    return (
      <g transform={`translate(${x} ${cy - 1})`}>
        <path d={HEART} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.35)} strokeWidth={0.7} />
        <path d="M-9.5 -10C-11.5 -8.6 -12 -6 -11.2 -3.6" fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={1.6} strokeLinecap="round" />
      </g>
    );
  }
  if (kind === "flower") {
    const floret = (fx: number, fy: number, r: number) => (
      <g key={`${fx}-${fy}`}>
        {Array.from({ length: 5 }, (_, i) => {
          const a = ((i * 72 - 90) * Math.PI) / 180;
          return <circle key={i} cx={fx + r * Math.cos(a)} cy={fy + r * Math.sin(a)} r={r * 0.62} fill="none" />;
        })}
        <circle cx={fx} cy={fy} r={r * 0.32} fill={tone(c.metal, -0.45)} />
      </g>
    );
    return (
      <g>
        <circle cx={x} cy={cy} r={14.5} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.35)} strokeWidth={0.8} />
        <circle cx={x} cy={cy} r={12.2} fill="none" stroke={tone(c.metal, -0.25)} strokeOpacity={0.6} strokeWidth={0.6} />
        {/* The engraving: three stems from the foot, each with a flower. */}
        <g fill="none" stroke={tone(c.metal, -0.45)} strokeWidth={0.75} strokeLinecap="round">
          <path d={`M${x} ${cy + 9}C${x} ${cy + 3} ${x - 1} ${cy - 1} ${x - 2} ${cy - 4}M${x} ${cy + 6}C${x + 2} ${cy + 3} ${x + 4} ${cy} ${x + 5} ${cy - 2}M${x} ${cy + 7}C${x - 2} ${cy + 5} ${x - 4} ${cy + 3} ${x - 6} ${cy + 2}`} />
          {floret(x - 2, cy - 6.5, 2.1)}
          {floret(x + 5.6, cy - 4, 1.8)}
          {floret(x - 7, cy, 1.7)}
        </g>
      </g>
    );
  }
  if (kind === "crystal") {
    // As the necklace's drop, smaller: the bezel, the crystal in it, its facets and a glint at the top left.
    const at = y + 25;
    return (
      <g>
        <circle cx={x} cy={at} r={12.5} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.4)} strokeWidth={0.8} />
        <circle cx={x} cy={at} r={9.4} fill={`url(#${id}-gem)`} />
        <g stroke="#fff" strokeOpacity={0.28} strokeWidth={0.6} fill="none">
          <path d={`M${x} ${at - 9.4}V${at + 9.4}M${x - 9.4} ${at}H${x + 9.4}M${x - 6.6} ${at - 6.6}L${x + 6.6} ${at + 6.6}M${x + 6.6} ${at - 6.6}L${x - 6.6} ${at + 6.6}`} />
          <circle cx={x} cy={at} r={4.7} />
        </g>
        <ellipse cx={x - 3.5} cy={at - 4.3} rx={2.7} ry={1.75} transform={`rotate(-35 ${x - 3.5} ${at - 4.3})`} fill="#fff" fillOpacity={0.85} />
      </g>
    );
  }
  if (kind === "wishbone") {
    // A knob at the top where the two arms meet, the arms spreading down to a rounded foot each, the gap between them
    // open; light along the left arm's outer edge.
    return (
      <g transform={`translate(${x} ${cy})`}>
        <path d={WISHBONE} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.35)} strokeWidth={0.7} strokeLinejoin="round" />
        <path d="M-3.4 -12.4C-6 -9.4 -9.4 -4.8 -10.2 1C-10.7 4.6 -10.8 8.4 -10.7 11.2" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={1.3} strokeLinecap="round" />
      </g>
    );
  }
  // The four-leaf clover: each leaf a small heart with its point at the middle, in enamel ringed with metal.
  return (
    <g transform={`translate(${x} ${cy - 1})`}>
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d={HEART} transform={`rotate(${r + 45}) scale(0.6) translate(0 -12.5)`} fill={c.charm} stroke={c.metal} strokeWidth={2.8} />
      ))}
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d="M-6.5 -10C-6.8 -12.4 -5.4 -14 -3.4 -14.4" transform={`rotate(${r + 45})`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={1.2} strokeLinecap="round" />
      ))}
      <circle r={2.6} fill={tone(c.metal, 0.2)} stroke={tone(c.metal, -0.3)} strokeWidth={0.6} />
    </g>
  );
}

/**
 * One charm on its own, for a tile in a store's builder: its jump ring and the charm (see Charm), in the piece's metal,
 * a Shaker Heart with the piece's crystals `inside` it. A photo where the charm has one (config/scene-photos.ts), else
 * a drawing. Every charm sits in the same box, its jump ring at the top, so a letter shows smaller than the heart, as
 * it is: the photos all come from one, taken of the four side by side.
 */
export function CharmArt({ kind, product, className }: { kind: string; product: Product; className?: string }) {
  const c = product.colors;
  const photo = scenePhoto("charms", [c.metal, kind, ...(kind === "shaker" ? (product.inside ?? []) : [])].join(" "));
  if (photo)
    return (
      <svg viewBox="-27 -3 54 58" className={className} aria-hidden>
        <image href={photo} x={-27} y={-3} width={54} height={58} />
      </svg>
    );
  const id = `ca-${hash(product.id + kind + JSON.stringify(product.inside ?? []))}`;
  return (
    <svg viewBox="-27 -3 54 58" className={className} aria-hidden>
      <defs>
        <Polish id={`${id}-pol`} metal={c.metal} />
        <Polish id={`${id}-pv`} metal={c.metal} vertical />
        <Dome id={`${id}-dome`} metal={c.metal} />
        {c.stone && <Gem id={`${id}-gem`} stone={c.stone} />}
      </defs>
      <Charm kind={kind} x={0} y={0} id={id} c={c} />
      <Charm kind={kind} x={0} y={0} id={id} c={c} body inside={product.inside} />
    </svg>
  );
}

/** Numbers from 0 to 1 that look random but come out the same on every render, so a hammer's marks stay put. */
function scatter(seed: number, count: number) {
  let s = seed;
  return Array.from({ length: count }, () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  });
}

/**
 * Hammered metal: a band split into small flat facets, each lit by which way the band faces there (`light(t, k)`, from
 * -1 to 1) and by the blow that made it. `edge(t, k)` is the point `t` of the way along the band and `k` of the way
 * across it (each from 0 to 1); the lines between the facets wander a little, as hammer marks do.
 */
function Hammered(props: {
  edge: (t: number, k: number) => [number, number];
  light: (t: number, k: number) => number;
  cols: number;
  rows: number;
  seed: number;
  metal: string;
}) {
  const { edge, light, cols, rows, seed, metal } = props;
  const corners = (cols + 1) * (rows + 1);
  const r = scatter(seed, corners * 2 + cols * rows);
  const at = (i: number, j: number) => {
    const n = i * (rows + 1) + j;
    const t = i / cols + (i > 0 && i < cols ? (r[n * 2] - 0.5) * (0.7 / cols) : 0);
    const k = j / rows + (j > 0 && j < rows ? (r[n * 2 + 1] - 0.5) * (0.5 / rows) : 0);
    return edge(t, k);
  };
  const facets = Array.from({ length: cols * rows }, (_, n) => {
    const [i, j] = [Math.floor(n / rows), n % rows];
    const points = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
    const lit = Math.max(-0.5, Math.min(0.62, light((i + 0.5) / cols, (j + 0.5) / rows) + (r[corners * 2 + n] - 0.5) * 0.55));
    return { d: `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`, lit };
  });
  return (
    <g strokeLinejoin="round">
      {facets.map((f) => (
        <path key={f.d} d={f.d} fill={tone(metal, f.lit)} stroke={tone(metal, -0.12)} strokeWidth={0.3} />
      ))}
    </g>
  );
}

const jewelry = {
  /**
   * An expandable wire bangle standing on its edge, seen from a little above: the back of the wire, then the front in
   * polished metal (`colors.metal`), where the two ends overlap and slide through two coiled loops, and the charms on
   * it (`product.charms`) hanging at the front, as they sit on the surface.
   */
  bangle: (c: Colors, id: string, product: Product) => {
    const [cx, cy, rx, ry] = [200, 108, 124, 58];
    const at = (deg: number, inset = 0): [number, number] => [cx + (rx - inset) * Math.cos((deg * Math.PI) / 180), cy + (ry - inset) * Math.sin((deg * Math.PI) / 180)];
    const arc = (from: number, to: number, inset = 0) => {
      const [a, b] = [at(from, inset), at(to, inset)];
      return `M${a[0]} ${a[1]}A${rx - inset} ${ry - inset} 0 ${to - from > 180 ? 1 : 0} 1 ${b[0]} ${b[1]}`;
    };
    const charms = product.charms ?? [];
    const spots = charms.length === 1 ? [90] : charms.length === 2 ? [101, 79] : [114, 90, 66];
    const coil = (deg: number) => {
      const [x, y] = at(deg, 2);
      const r = (deg * Math.PI) / 180;
      const tilt = (Math.atan2(ry * Math.cos(r), -rx * Math.sin(r)) * 180) / Math.PI;
      return <ellipse key={deg} cx={x} cy={y} rx={2.6} ry={6.6} transform={`rotate(${tilt} ${x} ${y})`} fill="none" stroke={tone(c.metal, -0.1)} strokeWidth={2.4} />;
    };
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          <Polish id={`${id}-pv`} metal={c.metal} vertical />
          <Dome id={`${id}-dome`} metal={c.metal} />
          {c.stone && <Gem id={`${id}-gem`} stone={c.stone} />}
        </defs>
        <Ground id={id} cx={200} cy={210} rx={122} />
        {/* The back of the wire, in shade, with a thin line of light along its top. */}
        <path d={arc(180, 360)} fill="none" stroke={tone(c.metal, -0.3)} strokeWidth={5.6} />
        <path d={arc(180, 360)} transform="translate(0 -1.6)" fill="none" stroke={tone(c.metal, 0.3)} strokeOpacity={0.8} strokeWidth={1.1} />
        {charms.map((kind, i) => {
          const [x, y] = at(spots[i]);
          return <Charm key={`r-${kind}-${i}`} kind={kind} x={x} y={y} id={id} c={c} />;
        })}
        {/* The front: polished, light along its top edge and shade along its foot. */}
        <path d={arc(0, 180)} fill="none" stroke={`url(#${id}-pol)`} strokeWidth={7.2} />
        <path d={arc(8, 172)} transform="translate(0 -2)" fill="none" stroke={tone(c.metal, 0.75)} strokeOpacity={0.85} strokeWidth={1.5} strokeLinecap="round" />
        <path d={arc(6, 174)} transform="translate(0 2.3)" fill="none" stroke={tone(c.metal, -0.45)} strokeOpacity={0.55} strokeWidth={1.1} strokeLinecap="round" />
        {/* The ends overlap at the front right, the inner one sliding through the loops. */}
        <path d={arc(14, 54, 5.5)} fill="none" stroke={`url(#${id}-pol)`} strokeWidth={6} strokeLinecap="round" />
        <path d={arc(16, 52, 5.5)} transform="translate(0 -1.8)" fill="none" stroke={tone(c.metal, 0.6)} strokeOpacity={0.8} strokeWidth={1.2} strokeLinecap="round" />
        {coil(22)}
        {coil(46)}
        {/* A built bangle's tag for the engraving hangs from the second loop. */}
        {product.tag && (
          <>
            <Charm kind="tag" x={at(46, 2)[0]} y={at(46, 2)[1] + 2} id={id} c={c} />
            <Charm kind="tag" x={at(46, 2)[0]} y={at(46, 2)[1] + 2} id={id} c={c} body />
          </>
        )}
        {charms.map((kind, i) => {
          const [x, y] = at(spots[i]);
          return <Charm key={`b-${kind}-${i}`} kind={kind} x={x} y={y} id={id} c={c} body inside={product.inside} />;
        })}
      </>
    );
  },
  /**
   * A pendant necklace laid out from above: a fine chain (`colors.metal`) from the top of the frame to a bail, and a
   * round faceted stone (`colors.stone`) in a polished bezel, with its shadow on the surface. A clear stone is cut as
   * a round brilliant (see Brilliant), as a diamond is.
   */
  necklace: (c: Colors, id: string) => {
    const chain = ["M128 2C138 72 172 128 195 145", "M272 2C262 72 228 128 205 145"];
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          <Dome id={`${id}-dome`} metal={c.metal} />
          <Gem id={`${id}-gem`} stone={c.stone} />
        </defs>
        <Drop id={id} dy={4}>
          {chain.map((d) => (
            <path key={d} d={d} fill="none" stroke="#000" strokeWidth={2.4} />
          ))}
          <circle cx={200} cy={176} r={16} />
        </Drop>
        {chain.map((d) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} stroke={tone(c.metal, -0.25)} strokeWidth={2.3} strokeDasharray="3.1 1.3" />
            <path d={d} stroke={tone(c.metal, 0.55)} strokeWidth={0.9} strokeDasharray="1.2 3.2" />
          </g>
        ))}
        {/* The bail, then the bezel and the stone in it. */}
        <ellipse cx={200} cy={150} rx={5} ry={6.6} fill="none" stroke={`url(#${id}-pol)`} strokeWidth={2.6} />
        <rect x={197} y={154} width={6} height={7} rx={2} fill={`url(#${id}-pol)`} />
        <circle cx={200} cy={176} r={16} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.4)} strokeWidth={0.8} />
        {isClear(c.stone) ? (
          // A diamond (Arvell's pendant): a round brilliant, with light caught at its top left.
          <>
            <g transform="translate(200 176)">
              <Brilliant r={12} stone={c.stone} />
            </g>
            <path d="M0 -7L1.3 -1.3L7 0L1.3 1.3L0 7L-1.3 1.3L-7 0L-1.3 -1.3Z" transform="translate(194.5 170) scale(0.85)" fill="#fff" />
          </>
        ) : (
          <>
            <circle cx={200} cy={176} r={12} fill={`url(#${id}-gem)`} />
            <g stroke="#fff" strokeOpacity={0.28} strokeWidth={0.7} fill="none">
              <path d="M200 164L200 188M188 176L212 176M191.5 167.5L208.5 184.5M208.5 167.5L191.5 184.5" />
              <circle cx={200} cy={176} r={6} />
            </g>
            <ellipse cx={195.5} cy={170.5} rx={3.4} ry={2.2} transform="rotate(-35 195.5 170.5)" fill="#fff" fillOpacity={0.85} />
          </>
        )}
      </>
    );
  },
  /**
   * A charm necklace laid out from above: a fine chain (`colors.metal`) from the top of the frame down to a curve, and
   * the charms on it (`product.charms`), each on its jump ring, hanging straight down: the middle one at the curve's
   * foot, the others either side along the chain, with their shadows on the surface.
   */
  "charm-necklace": (c: Colors, id: string, product: Product) => {
    const charms = product.charms ?? [];
    // The chain's left half, from the top of the frame to the curve's foot (the right half mirrors it), and a point
    // on it `t` of the way along.
    const half: [number, number][] = [
      [118, 0],
      [126, 84],
      [158, 146],
      [200, 150],
    ];
    const along = (t: number): [number, number] => {
      const u = 1 - t;
      const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      return [0, 1].map((k) => half.reduce((sum, point, i) => sum + point[k] * w[i], 0)) as [number, number];
    };
    const chain = ["M118 0C126 84 158 146 200 150", "M282 0C274 84 242 146 200 150"];
    // Three charms: the middle at the foot, the others 0.56 of the way down each half; two sit either side of the foot.
    // Each is drawn a third bigger than on a bangle, so the letters and the crystals read in the gallery.
    const spots: [number, number][] =
      charms.length === 3
        ? [along(0.56), [200, 150], [400 - along(0.56)[0], along(0.56)[1]]]
        : charms.length === 2
          ? [along(0.8), [400 - along(0.8)[0], along(0.8)[1]]]
          : [[200, 150]];
    const k = 1.32;
    const big = (x: number, y: number) => `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`;
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          <Polish id={`${id}-pv`} metal={c.metal} vertical />
          <Dome id={`${id}-dome`} metal={c.metal} />
          {c.stone && <Gem id={`${id}-gem`} stone={c.stone} />}
        </defs>
        <Drop id={id} dy={4}>
          {chain.map((d) => (
            <path key={d} d={d} fill="none" stroke="#000" strokeWidth={2.4} />
          ))}
          {/* A Shaker Heart's glass lets the light through, so only its rim casts a shadow. */}
          {spots.map(([x, y], i) =>
            charms[i] === "shaker" ? (
              <path key={i} transform={`${big(x, y)} translate(${x} ${y + 31}) scale(1.55)`} d={HEART} fill="none" stroke="#000" strokeWidth={2.6} />
            ) : (
              <ellipse key={i} transform={big(x, y)} cx={x} cy={y + 26} rx={10} ry={12} />
            ),
          )}
        </Drop>
        {chain.map((d) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} stroke={tone(c.metal, -0.25)} strokeWidth={2.3} strokeDasharray="3.1 1.3" />
            <path d={d} stroke={tone(c.metal, 0.55)} strokeWidth={0.9} strokeDasharray="1.2 3.2" />
          </g>
        ))}
        {charms.map((kind, i) => (
          <g key={`r-${kind}-${i}`} transform={big(spots[i][0], spots[i][1])}>
            <Charm kind={kind} x={spots[i][0]} y={spots[i][1] - 2} id={id} c={c} />
          </g>
        ))}
        {charms.map((kind, i) => (
          <g key={`b-${kind}-${i}`} transform={big(spots[i][0], spots[i][1])}>
            <Charm kind={kind} x={spots[i][0]} y={spots[i][1] - 2} id={id} c={c} body inside={product.inside} />
          </g>
        ))}
      </>
    );
  },
  /**
   * A letter charm (the letter in `product.printed`) cut from polished metal with some depth, in a high-contrast serif,
   * standing on its foot with its jump ring at the top.
   */
  "letter-charm": (c: Colors, id: string, product: Product) => {
    const letter = product.printed ?? "A";
    const type = { textAnchor: "middle" as const, fontFamily: "var(--font-playfair-display)", fontWeight: 600, fontSize: 150 };
    return (
      <>
        <defs>
          <Polish id={`${id}-pv`} metal={c.metal} vertical />
          <Polish id={`${id}-pol`} metal={c.metal} />
        </defs>
        <Ground id={id} cx={200} cy={214} rx={66} />
        <ellipse cx={200} cy={93} rx={9.5} ry={11.5} fill="none" stroke={`url(#${id}-pol)`} strokeWidth={3.4} />
        <text x={203.5} y={212.5} {...type} fill={tone(c.metal, -0.5)}>
          {letter}
        </text>
        <text x={200} y={209} {...type} fill={`url(#${id}-pv)`} stroke={tone(c.metal, -0.3)} strokeWidth={0.8}>
          {letter}
        </text>
      </>
    );
  },
  /**
   * An open cuff standing on its edge, seen from a little above: the inside of the band at the back, open at the top
   * right, then the polished front (`colors.metal`) with the words in `product.printed` engraved across it.
   */
  cuff: (c: Colors, id: string, product: Product) => {
    const [cx, cy, rx, ry, h] = [200, 102, 150, 49, 30];
    const at = (deg: number, dy = 0): [number, number] => [cx + rx * Math.cos((deg * Math.PI) / 180), cy + dy + ry * Math.sin((deg * Math.PI) / 180)];
    // A stretch of the band's inside, at the back, from one angle to another.
    const back = (from: number, to: number) => {
      const [a, b, d, e] = [at(from), at(to), at(to, h), at(from, h)];
      return `M${a[0]} ${a[1]}A${rx} ${ry} 0 0 1 ${b[0]} ${b[1]}L${d[0]} ${d[1]}A${rx} ${ry} 0 0 0 ${e[0]} ${e[1]}Z`;
    };
    const front = `M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}L${cx + rx} ${cy + h}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy + h}Z`;
    const words = `M${cx - rx} ${cy + h / 2 + 6}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy + h / 2 + 6}`;
    const gap = [276, 298];
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          <filter id={`${id}-blur`} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <path id={`${id}-words`} d={words} />
        </defs>
        <ellipse cx={cx} cy={cy + h + 4} rx={rx + 6} ry={ry + 3} fill="#000" opacity={0.13} filter={`url(#${id}-blur)`} />
        {[back(180, gap[0]), back(gap[1], 360)].map((d) => (
          <g key={d}>
            <path d={d} fill={`url(#${id}-pol)`} />
            <path d={d} fill="#000" fillOpacity={0.24} />
          </g>
        ))}
        {/* The band's cut ends, either side of the opening. */}
        {gap.map((deg) => {
          const [a, b] = [at(deg), at(deg, h)];
          return <path key={deg} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={tone(c.metal, 0.3)} strokeWidth={2.4} strokeLinecap="round" />;
        })}
        <path d={front} fill={`url(#${id}-pol)`} />
        <path d={`M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`} fill="none" stroke={tone(c.metal, 0.7)} strokeWidth={1.6} />
        <path d={`M${cx - rx} ${cy + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy + h}`} fill="none" stroke={tone(c.metal, -0.45)} strokeWidth={1.2} />
        {product.printed && (
          <g fontFamily="var(--font-playfair-display)" fontStyle="italic" fontWeight={500} fontSize={19}>
            <text fill={tone(c.metal, 0.55)} transform="translate(0 0.8)">
              <textPath href={`#${id}-words`} startOffset="50%" textAnchor="middle">
                {product.printed}
              </textPath>
            </text>
            <text fill={tone(c.metal, -0.5)}>
              <textPath href={`#${id}-words`} startOffset="50%" textAnchor="middle">
                {product.printed}
              </textPath>
            </text>
          </g>
        )}
      </>
    );
  },
  /**
   * Three slim stacking rings lying one on another, seen from a little above: through the top ring, the inside of the
   * stack at the back and the surface it stands on; then each ring's front (`colors.metal`), hammered all round into
   * small flat facets, lit along its upper half and shaded along its lower, as a rounded band is; and the top ring's
   * rim, hammered too, in the light.
   */
  stack: (c: Colors, id: string) => {
    const [cx, rx, ry, h, wall] = [200, 82, 32, 14, 10];
    const tops = [146, 160, 174];
    const [irx, iry] = [rx - wall, ry - (wall * ry) / rx];
    const floor = tops[2] + h;
    const hole = `M${cx - irx} ${tops[0]}A${irx} ${iry} 0 1 1 ${cx + irx} ${tops[0]}A${irx} ${iry} 0 1 1 ${cx - irx} ${tops[0]}Z`;
    return (
      <>
        <defs>
          <linearGradient id={`${id}-in`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={tone(c.metal, -0.5)} />
            <stop offset="1" stopColor={tone(c.metal, -0.12)} />
          </linearGradient>
          <clipPath id={`${id}-hole`}>
            <path d={hole} />
          </clipPath>
          <mask id={`${id}-floor`} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="260">
            <rect width="400" height="260" fill="#fff" />
            <ellipse cx={cx} cy={floor} rx={irx} ry={iry} fill="#000" />
          </mask>
        </defs>
        <Ground id={id} cx={200} cy={216} rx={90} />
        {/* Through the top ring: the surface under the stack, in its shade, and the inside of the stack at the back,
            with the joins between the rings. */}
        <g clipPath={`url(#${id}-hole)`}>
          <ellipse cx={cx} cy={floor} rx={irx} ry={iry} fill="#000" opacity={0.1} />
          <g mask={`url(#${id}-floor)`}>
            <rect x={cx - irx} y={tops[0] - iry} width={irx * 2} height={floor - tops[0] + iry} fill={`url(#${id}-in)`} />
            {[1, 2].map((i) => (
              <path key={i} d={`M${cx - irx} ${tops[i]}A${irx} ${iry} 0 0 1 ${cx + irx} ${tops[i]}`} fill="none" stroke={tone(c.metal, -0.6)} strokeWidth={1} />
            ))}
          </g>
        </g>
        {[2, 1, 0].map((ring) => (
          <g key={ring}>
            <Hammered
              seed={21 + ring * 13}
              cols={16}
              rows={2}
              metal={c.metal}
              edge={(t, k) => {
                const a = Math.PI * (0.005 + 0.99 * t);
                return [cx + rx * Math.cos(a), tops[ring] + ry * Math.sin(a) + h * k];
              }}
              // Light from the top left: bright on the left and along each band's upper half, dark on the right.
              light={(t, k) => 0.42 * Math.sin(Math.PI * t) - 0.45 * Math.cos(Math.PI * t) + (k < 0.5 ? 0.06 : -0.2)}
            />
            <path d={`M${cx - rx} ${tops[ring] + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${tops[ring] + h}`} fill="none" stroke={tone(c.metal, -0.55)} strokeWidth={1.1} />
          </g>
        ))}
        {/* The top ring's rim, facing up into the light, brightest at the back on the left, with its inner edge. */}
        <Hammered
          seed={5}
          cols={28}
          rows={1}
          metal={c.metal}
          edge={(t, k) => {
            const a = 2 * Math.PI * t;
            return [cx + (irx + wall * k) * Math.cos(a), tops[0] + (iry + (ry - iry) * k) * Math.sin(a)];
          }}
          light={(t) => 0.4 - 0.12 * Math.cos(2 * Math.PI * t) - 0.1 * Math.sin(2 * Math.PI * t)}
        />
        <path d={hole} fill="none" stroke={tone(c.metal, -0.3)} strokeWidth={0.8} />
      </>
    );
  },
  /**
   * A pair of chunky hoops standing side by side, the right one a little behind: each a band that swells toward its
   * foot (`colors.metal`), hammered all over into small flat facets, with the thin wire that closes it at the top.
   */
  hoops: (c: Colors, id: string) => {
    const hoop = (hx: number, hy: number, s: number, seed: number) => {
      const [R, Ry, r, ry, lift, gap] = [52 * s, 58 * s, 31 * s, 35 * s, 8 * s, 16];
      // A point on the hoop, `deg` clockwise from the top: on the hole's edge (k = 0) or the outside (k = 1).
      const at = (deg: number, k: number): [number, number] => {
        const a = ((deg - 90) * Math.PI) / 180;
        const [ox, oy] = [hx + R * Math.cos(a), hy + Ry * Math.sin(a)];
        const [ix, iy] = [hx + r * Math.cos(a), hy - lift + ry * Math.sin(a)];
        return [ix + (ox - ix) * k, iy + (oy - iy) * k];
      };
      const [a, b] = [at(gap, 0.5), at(360 - gap, 0.5)];
      return (
        <g>
          <Hammered
            seed={seed}
            cols={19}
            rows={2}
            metal={c.metal}
            edge={(t, k) => at(gap + (360 - gap * 2) * t, k)}
            // Light from the top left: bright where the band faces it, dark where it faces away.
            light={(t) => 0.55 * Math.cos(((gap + (360 - gap * 2) * t - 315) * Math.PI) / 180)}
          />
          <path d={`M${a[0]} ${a[1]}Q${hx} ${hy - Ry * 1.02} ${b[0]} ${b[1]}`} fill="none" stroke={tone(c.metal, -0.2)} strokeWidth={2.6 * s} strokeLinecap="round" />
          <path d={`M${a[0]} ${a[1] - 0.6}Q${hx} ${hy - Ry * 1.02 - 0.6} ${b[0]} ${b[1] - 0.6}`} fill="none" stroke={tone(c.metal, 0.55)} strokeWidth={0.9 * s} strokeLinecap="round" />
        </g>
      );
    };
    return (
      <>
        <Ground id={id} cx={204} cy={217} rx={104} />
        {hoop(252, 154, 0.95, 7)}
        {hoop(156, 158, 1, 3)}
      </>
    );
  },
  /**
   * A pair of studs laid on the surface, seen from above, with their shadows: on the left one face up, a round faceted
   * crystal (`colors.stone`) in a polished bezel (`colors.metal`), or a round brilliant where the stone is clear (a
   * diamond); on the right the other on its side, its stone edge on, with the cup behind it, its post and the
   * butterfly back on the post, so the pair reads as earrings.
   */
  studs: (c: Colors, id: string) => {
    const [x, y, R, r] = [164, 128, 33, 25];
    const clear = isClear(c.stone);
    // The stud on its side, turned a little: its middle, and its height (the bezel's width, seen edge on).
    const [sx, sy, h] = [248, 132, 33];
    const turn = `rotate(-16 ${sx} ${sy})`;
    const d = r * 0.71;
    return (
      <>
        <defs>
          <Polish id={`${id}-pv`} metal={c.metal} vertical />
          <Dome id={`${id}-dome`} metal={c.metal} />
          <Gem id={`${id}-gem`} stone={c.stone} />
        </defs>
        {/* Drawn 1.3 times the sizes above, the pair's middle (218 130) moved to the frame's. */}
        <g transform="translate(200 130) scale(1.3) translate(-218 -130)">
        <Drop id={id} dy={4}>
          <circle cx={x} cy={y} r={R} />
          <g transform={turn}>
            <path d={`M${sx - 6} ${sy - h}C${sx + 20} ${sy - h + 4} ${sx + 20} ${sy + h - 4} ${sx - 6} ${sy + h}Z`} />
            <rect x={sx + 8} y={sy - 2} width={52} height={4} rx={2} />
            <rect x={sx + 38} y={sy - 15} width={7} height={30} rx={3.5} />
          </g>
        </Drop>
        {/* The stud face up: the bezel, the stone in it (a crystal with its facets, or a brilliant), and a glint at the
            top left. */}
        <circle cx={x} cy={y} r={R} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.4)} strokeWidth={1} />
        {clear ? (
          <g transform={`translate(${x} ${y})`}>
            <Brilliant r={r} stone={c.stone} />
          </g>
        ) : (
          <>
            <circle cx={x} cy={y} r={r} fill={`url(#${id}-gem)`} />
            <g stroke="#fff" strokeOpacity={0.28} strokeWidth={1.2} fill="none">
              <path d={`M${x} ${y - r}V${y + r}M${x - r} ${y}H${x + r}M${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}`} />
              <circle cx={x} cy={y} r={r / 2} />
            </g>
          </>
        )}
        <ellipse cx={x - 9} cy={y - 11} rx={7} ry={4.5} transform={`rotate(-35 ${x - 9} ${y - 11})`} fill="#fff" fillOpacity={0.85} />
        {/* The stud on its side: the post and the butterfly back on it, the cup, then the stone's face edge on. */}
        <g transform={turn}>
          <rect x={sx + 8} y={sy - 2} width={52} height={4} rx={2} fill={tone(c.metal, 0.1)} stroke={tone(c.metal, -0.35)} strokeWidth={0.6} />
          <path d={`M${sx + 38} ${sy - 5}C${sx + 28} ${sy - 9} ${sx + 28} ${sy - 1} ${sx + 38} ${sy - 1}M${sx + 38} ${sy + 5}C${sx + 28} ${sy + 9} ${sx + 28} ${sy + 1} ${sx + 38} ${sy + 1}`} fill="none" stroke={tone(c.metal, -0.15)} strokeWidth={2} />
          <rect x={sx + 38} y={sy - 15} width={7} height={30} rx={3.5} fill={`url(#${id}-pv)`} stroke={tone(c.metal, -0.4)} strokeWidth={0.6} />
          <path d={`M${sx - 6} ${sy - h}C${sx + 20} ${sy - h + 4} ${sx + 20} ${sy + h - 4} ${sx - 6} ${sy + h}Z`} fill={`url(#${id}-pv)`} stroke={tone(c.metal, -0.4)} strokeWidth={0.8} />
          <ellipse cx={sx - 6} cy={sy} rx={7} ry={h} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.4)} strokeWidth={0.8} />
          <ellipse cx={sx - 7} cy={sy} rx={4.6} ry={h - 7} fill={`url(#${id}-gem)`} />
          <ellipse cx={sx - 8.5} cy={sy - 12} rx={1.6} ry={5} fill="#fff" fillOpacity={0.8} />
        </g>
        </g>
      </>
    );
  },
  /**
   * A signet ring standing on its band, seen from the front and a little above: the band, hammered (`colors.metal`),
   * and on top its face, an oval plate holding a domed moss agate (`colors.stone`, with its moss in `colors.moss`).
   */
  signet: (c: Colors, id: string) => {
    const [cx, by, bR, bRy, hR, hRy] = [200, 168, 54, 54, 40, 40];
    const [fy, fR, fRy, edge] = [112, 50, 29, 9];
    // A point on the band, `deg` clockwise from the top: on the hole's edge (k = 0) or the outside (k = 1).
    const at = (deg: number, k: number): [number, number] => {
      const a = ((deg - 90) * Math.PI) / 180;
      const [ox, oy] = [cx + bR * Math.cos(a), by + bRy * Math.sin(a)];
      const [ix, iy] = [cx + hR * Math.cos(a), by - 3 + hRy * Math.sin(a)];
      return [ix + (ox - ix) * k, iy + (oy - iy) * k];
    };
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          <radialGradient id={`${id}-agate`} cx="0.4" cy="0.32" r="0.75">
            <stop offset="0" stopColor={tone(c.stone, 0.6)} />
            <stop offset="0.55" stopColor={c.stone} />
            <stop offset="1" stopColor={tone(c.stone, -0.35)} />
          </radialGradient>
          <clipPath id={`${id}-stone`}>
            <ellipse cx={cx} cy={fy} rx={fR - 11} ry={fRy - 7} />
          </clipPath>
        </defs>
        <Ground id={id} cx={200} cy={219} rx={60} />
        <Hammered
          seed={11}
          cols={16}
          rows={2}
          metal={c.metal}
          edge={(t, k) => at(36 + 288 * t, k)}
          light={(t) => 0.55 * Math.cos(((36 + 288 * t - 315) * Math.PI) / 180)}
        />
        {/* The face: the plate's side, its top, the bezel and the domed stone, with its moss and a glint. */}
        <path d={`M${cx - fR} ${fy}A${fR} ${fRy} 0 0 0 ${cx + fR} ${fy}L${cx + fR} ${fy + edge}A${fR} ${fRy} 0 0 1 ${cx - fR} ${fy + edge}Z`} fill={`url(#${id}-pol)`} />
        <path d={`M${cx - fR} ${fy + edge}A${fR} ${fRy} 0 0 0 ${cx + fR} ${fy + edge}`} fill="none" stroke={tone(c.metal, -0.45)} strokeWidth={1} />
        <ellipse cx={cx} cy={fy} rx={fR} ry={fRy} fill={tone(c.metal, 0.4)} />
        <ellipse cx={cx} cy={fy} rx={fR - 8} ry={fRy - 5} fill={tone(c.metal, -0.25)} />
        <ellipse cx={cx} cy={fy} rx={fR - 11} ry={fRy - 7} fill={`url(#${id}-agate)`} />
        <g clipPath={`url(#${id}-stone)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d={`M${cx - 34} ${fy + 12}C${cx - 24} ${fy + 2} ${cx - 20} ${fy + 10} ${cx - 10} ${fy - 2}C${cx - 4} ${fy - 9} ${cx + 2} ${fy - 4} ${cx + 8} ${fy - 14}M${cx - 18} ${fy + 4}C${cx - 22} ${fy - 4} ${cx - 16} ${fy - 8} ${cx - 20} ${fy - 16}M${cx + 2} ${fy + 2}C${cx + 10} ${fy + 8} ${cx + 18} ${fy} ${cx + 30} ${fy + 8}M${cx + 14} ${fy + 4}C${cx + 16} ${fy - 6} ${cx + 24} ${fy - 6} ${cx + 26} ${fy - 14}`}
            stroke={c.moss}
            strokeWidth={2.4}
            opacity={0.8}
          />
          <path
            d={`M${cx - 28} ${fy + 16}C${cx - 18} ${fy + 12} ${cx - 8} ${fy + 18} ${cx + 4} ${fy + 12}M${cx - 6} ${fy - 4}C${cx - 2} ${fy - 12} ${cx - 8} ${fy - 16} ${cx - 4} ${fy - 22}M${cx + 20} ${fy + 2}C${cx + 26} ${fy + 2} ${cx + 30} ${fy - 4} ${cx + 36} ${fy - 2}`}
            stroke={tone(c.moss, 0.25)}
            strokeWidth={1.3}
            opacity={0.75}
          />
          {scatter(5, 14).map((r, k) => (
            <circle key={k} cx={cx - 32 + k * 4.8} cy={fy - 8 + (r - 0.5) * 26} r={0.8 + r} fill={c.moss} opacity={0.5} />
          ))}
        </g>
        <ellipse cx={cx - 13} cy={fy - 9} rx={12} ry={4.6} transform={`rotate(-12 ${cx - 13} ${fy - 9})`} fill="#fff" fillOpacity={0.5} />
        <ellipse cx={cx - 17} cy={fy - 11} rx={4} ry={1.9} transform={`rotate(-12 ${cx - 17} ${fy - 11})`} fill="#fff" fillOpacity={0.9} />
      </>
    );
  },
  /**
   * A solitaire standing on its band, seen from the front and a little above: a slim polished band (`colors.metal`),
   * and on its top, held by four claws, an oval diamond (`colors.stone`) with its long side along the finger: its crown
   * cut in facets lit from the top left, its table, and under it the front of its pavilion, light and dark by turns, as
   * a diamond's are.
   */
  solitaire: (c: Colors, id: string) => {
    const [cx, cy, R, r] = [200, 166, 50, 44.5];
    // The stone's girdle (flattened by the view from above), its table above it, and its culet below.
    const [gy, gR, gRy, ty, tR, tRy, culet] = [98.4, 20.5, 6.3, 92.2, 10.9, 3.4, 114.5];
    const ring = (deg: number, x: number, y: number, rx: number, ry: number): [number, number] => {
      const a = (deg * Math.PI) / 180;
      return [x + rx * Math.cos(a), y + ry * Math.sin(a)];
    };
    // A point on the girdle or the table, `deg` clockwise from the right (90 is the front, 270 the back).
    const girdle = (deg: number) => ring(deg, cx, gy, gR, gRy);
    const table = (deg: number) => ring(deg, cx, ty, tR, tRy);
    const pt = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    // The stone's colour, cooled toward steel (k from 0 to 1) for its shaded facets.
    const steel = (k: number) => {
      const [a, b] = [parseInt(c.stone.slice(1), 16), 0x56647c];
      const mix = [16, 8, 0].map((s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * k));
      return `#${mix.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
    };
    const facets = 16;
    const step = 360 / facets;
    // The crown's facets, all round: brightest where they face the light at the top left, every other one a shade
    // darker, so the crown reads as cut.
    const crown = Array.from({ length: facets }, (_, i) => {
      const [a0, a1] = [i * step, (i + 1) * step];
      const facing = Math.cos(((a0 + step / 2 - 225) * Math.PI) / 180);
      const k = Math.min(0.6, Math.max(0, 0.18 - facing * 0.18 + (i % 2) * 0.2 + (i % 5 === 1 ? 0.22 : 0)));
      return { d: `M${pt(table(a0))}L${pt(table(a1))}L${pt(girdle(a1))}L${pt(girdle(a0))}Z`, fill: steel(k) };
    });
    // The pavilion's front, under the girdle: facets from the girdle down to the culet.
    const pavilion = Array.from({ length: facets / 2 }, (_, i) => {
      const [a0, a1] = [i * step, (i + 1) * step];
      return { d: `M${pt(girdle(a0))}L${pt(girdle(a1))}L${cx} ${culet}Z`, fill: steel([0.08, 0.62, 0.2, 0.78, 0.05, 0.5, 0.15, 0.7][i]) };
    });
    // A claw at `deg` round the girdle: a post from the head up to the girdle, its bead bent over onto the crown.
    const claw = (deg: number) => {
      const top = girdle(deg);
      const foot: [number, number] = [cx + (top[0] - cx) * 0.42, culet];
      const bead = ring(deg, cx, gy - 1.6, gR - 1.8, gRy - 0.8);
      return { d: `M${pt(foot)}L${pt(top)}`, bead };
    };
    const [backLeft, backRight, frontLeft, frontRight] = [230, 310, 128, 52].map(claw);
    // The shade inside the band at its foot, the glint on its outside at the top left, and the head it rises into.
    const [hole, rim] = [(deg: number) => ring(deg, cx, cy - 2, r, r), (deg: number) => ring(deg, cx, cy, R - 1.5, R - 1.5)];
    const shade = `M${pt(hole(20))}A${r} ${r} 0 0 1 ${pt(hole(160))}`;
    const glint = `M${pt(rim(196))}A${R - 1.5} ${R - 1.5} 0 0 1 ${pt(rim(246))}`;
    const head =
      `M${cx - 8} ${cy - R + 1.5}C${cx - 5} ${cy - R - 1} ${cx - 4} ${culet - 1} ${cx - 3} ${culet - 3}L${cx + 3} ${culet - 3}` +
      `C${cx + 4} ${culet - 1} ${cx + 5} ${cy - R - 1} ${cx + 8} ${cy - R + 1.5}Z`;
    const sparkle = "M0 -7L1.3 -1.3L7 0L1.3 1.3L0 7L-1.3 1.3L-7 0L-1.3 -1.3Z";
    const bead = (w: ReturnType<typeof claw>) => (
      <circle key={pt(w.bead)} cx={w.bead[0]} cy={w.bead[1]} r={1.7} fill={tone(c.metal, 0.15)} stroke={tone(c.metal, -0.35)} strokeWidth={0.5} />
    );
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          <linearGradient id={`${id}-tab`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.65" stopColor={c.stone} />
            <stop offset="1" stopColor={steel(0.25)} />
          </linearGradient>
        </defs>
        {/* Drawn a fifth larger than the frame's other pieces, about the middle of its foot: a ring is small. */}
        <g transform="translate(200 219) scale(1.2) translate(-200 -219)">
          <Ground id={id} cx={200} cy={219} rx={58} />
          {/* The band, its hole shifted up so its inside shows at the foot, a shade inside and a glint outside. */}
          <path
            d={`M${cx - R} ${cy}a${R} ${R} 0 1 0 ${R * 2} 0a${R} ${R} 0 1 0 ${-R * 2} 0ZM${cx - r} ${cy - 2}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0Z`}
            fill={`url(#${id}-pol)`}
            fillRule="evenodd"
          />
          <path d={shade} fill="none" stroke={tone(c.metal, -0.4)} strokeWidth={1.6} />
          <path d={glint} fill="none" stroke={tone(c.metal, 0.65)} strokeWidth={1.3} strokeLinecap="round" />
          {/* The head on the band, and the back claws behind the stone. */}
          <path d={head} fill={`url(#${id}-pol)`} />
          {[backLeft, backRight].map((w) => (
            <path key={w.d} d={w.d} fill="none" stroke={tone(c.metal, -0.3)} strokeWidth={2.2} strokeLinecap="round" />
          ))}
          {/* The pavilion's front, the crown and its table, and the girdle's edge in front. */}
          {pavilion.map((f) => (
            <path key={f.d} d={f.d} fill={f.fill} stroke={steel(0.4)} strokeWidth={0.25} strokeLinejoin="round" />
          ))}
          {crown.map((f) => (
            <path key={f.d} d={f.d} fill={f.fill} stroke={steel(0.35)} strokeWidth={0.25} strokeLinejoin="round" />
          ))}
          <ellipse cx={cx} cy={ty} rx={tR} ry={tRy} fill={`url(#${id}-tab)`} stroke={steel(0.3)} strokeWidth={0.3} />
          <path d={`M${pt(girdle(0))}A${gR} ${gRy} 0 0 1 ${pt(girdle(180))}`} fill="none" stroke={steel(0.5)} strokeWidth={0.6} />
          {/* The claws' beads over the crown at the back, then the front claws, each with a glint. */}
          {[backLeft, backRight].map(bead)}
          {[frontLeft, frontRight].map((w) => (
            <g key={w.d} strokeLinecap="round" fill="none">
              <path d={w.d} stroke={tone(c.metal, -0.15)} strokeWidth={2.4} />
              <path d={w.d} stroke={tone(c.metal, 0.55)} strokeWidth={0.8} />
            </g>
          ))}
          {[frontLeft, frontRight].map(bead)}
          <path d={sparkle} transform={`translate(${cx - 4.5} ${ty - 0.6}) scale(0.62)`} fill="#fff" />
          <path d={sparkle} transform={`translate(${cx + 7} ${gy + 6}) scale(0.4)`} fill="#fff" fillOpacity={0.9} />
        </g>
      </>
    );
  },
  /**
   * A moonstone ring standing on its band, seen from the front and a little above, as the solitaire is: a slim polished
   * band (`colors.metal`), and on its top a low bezel holding an oval cabochon (`colors.stone`), smooth and domed, with
   * the soft blue sheen that floats across a moonstone (`colors.sheen`) and a glint where the light falls.
   */
  ring: (c: Colors, id: string) => {
    const [cx, cy, R, r] = [200, 166, 50, 44.5];
    // The bezel's rim (flattened by the view from above), its foot on the band, and how high the dome's curve pulls.
    const [by, bR, bRy, fy, fR, fRy, pull] = [101, 21, 6.6, 113, 15, 4.6, 80];
    const ring = (deg: number, x: number, y: number, rx: number, ry: number): [number, number] => {
      const a = (deg * Math.PI) / 180;
      return [x + rx * Math.cos(a), y + ry * Math.sin(a)];
    };
    const pt = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    // The shade inside the band at its foot and the glint on its outside at the top left, as on the solitaire.
    const [hole, rim] = [(deg: number) => ring(deg, cx, cy - 2, r, r), (deg: number) => ring(deg, cx, cy, R - 1.5, R - 1.5)];
    const shade = `M${pt(hole(20))}A${r} ${r} 0 0 1 ${pt(hole(160))}`;
    const glint = `M${pt(rim(196))}A${R - 1.5} ${R - 1.5} 0 0 1 ${pt(rim(246))}`;
    // The bezel's side, from its rim down to its foot and back up, and the stone's dome over the front of the rim.
    const side = `M${cx - bR} ${by}L${cx - fR} ${fy}A${fR} ${fRy} 0 0 0 ${cx + fR} ${fy}L${cx + bR} ${by}A${bR} ${bRy} 0 0 1 ${cx - bR} ${by}Z`;
    const [sR, sRy] = [bR - 2.4, bRy - 0.8];
    const dome = `M${cx - sR} ${by}C${cx - sR + 0.6} ${pull} ${cx + sR - 0.6} ${pull} ${cx + sR} ${by}A${sR} ${sRy} 0 0 1 ${cx - sR} ${by}Z`;
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          <radialGradient id={`${id}-moon`} cx="0.38" cy="0.28" r="0.85">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.45" stopColor={c.stone} />
            <stop offset="1" stopColor={tone(c.stone, -0.3)} />
          </radialGradient>
          <radialGradient id={`${id}-sheen`}>
            <stop offset="0" stopColor={c.sheen} stopOpacity={0.85} />
            <stop offset="1" stopColor={c.sheen} stopOpacity={0} />
          </radialGradient>
          <clipPath id={`${id}-dome`}>
            <path d={dome} />
          </clipPath>
        </defs>
        {/* Drawn a fifth larger than the frame's other pieces, about the middle of its foot: a ring is small. */}
        <g transform="translate(200 219) scale(1.2) translate(-200 -219)">
          <Ground id={id} cx={200} cy={219} rx={58} />
          <path
            d={`M${cx - R} ${cy}a${R} ${R} 0 1 0 ${R * 2} 0a${R} ${R} 0 1 0 ${-R * 2} 0ZM${cx - r} ${cy - 2}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0Z`}
            fill={`url(#${id}-pol)`}
            fillRule="evenodd"
          />
          <path d={shade} fill="none" stroke={tone(c.metal, -0.4)} strokeWidth={1.6} />
          <path d={glint} fill="none" stroke={tone(c.metal, 0.65)} strokeWidth={1.3} strokeLinecap="round" />
          {/* The bezel's side and the top of its rim, the stone with its sheen and glint, and the rim's front lip. */}
          <path d={side} fill={`url(#${id}-pol)`} />
          <ellipse cx={cx} cy={by} rx={bR} ry={bRy} fill={tone(c.metal, 0.3)} stroke={tone(c.metal, -0.3)} strokeWidth={0.5} />
          <path d={dome} fill={`url(#${id}-moon)`} stroke={tone(c.stone, -0.4)} strokeWidth={0.4} />
          <g clipPath={`url(#${id}-dome)`}>
            <ellipse cx={cx + 3} cy={by - 6} rx={14} ry={5.5} transform={`rotate(-10 ${cx + 3} ${by - 6})`} fill={`url(#${id}-sheen)`} />
          </g>
          <ellipse cx={cx - 8} cy={by - 9.5} rx={4.4} ry={1.7} transform={`rotate(-14 ${cx - 8} ${by - 9.5})`} fill="#fff" fillOpacity={0.9} />
          <path d={`M${cx - bR} ${by}A${bR} ${bRy} 0 0 0 ${cx + bR} ${by}`} fill="none" stroke={tone(c.metal, 0.55)} strokeWidth={1.4} />
          <path d={`M${cx - sR} ${by}A${sR} ${sRy} 0 0 0 ${cx + sR} ${by}`} fill="none" stroke={tone(c.metal, -0.35)} strokeWidth={0.5} />
        </g>
      </>
    );
  },
  /**
   * A diamond line bracelet laid flat in a loose oval, seen from above and in front: a row of round settings in
   * polished metal (`colors.metal`), linked side by side, each holding a round diamond (`colors.stone`) by four prongs,
   * the far ones smaller and in shade; and at the front right its box clasp, in the place of three settings, with the
   * figure-eight safety catch on its outer side.
   */
  line: (c: Colors, id: string) => {
    // The oval it lies in, squashed by the view (`k`), and where the clasp sits on it: degrees clockwise from the
    // right, on the middle one of the three settings it stands in for.
    const [cx, cy, R, k, clasp] = [200, 116, 128, 0.6, 2.8 + 5.625 * 9];
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const at = (deg: number): [number, number] => [cx + R * Math.cos(rad(deg)), cy + R * k * Math.sin(rad(deg))];
    const stone = (r: number) => <Brilliant r={r} stone={c.stone} />;
    // The settings, all round but where the clasp is, nearest last; those at the back drawn smaller and in shade. Each
    // is linked to the next by a short bar either side.
    const gap = (deg: number) => Math.abs(((((deg - clasp) % 360) + 540) % 360) - 180);
    const settings = Array.from({ length: 64 }, (_, i) => i * 5.625 + 2.8)
      .filter((deg) => gap(deg) > 8.5)
      .map((deg) => ({ deg, near: (Math.sin(rad(deg)) + 1) / 2 }))
      .sort((a, b) => a.near - b.near);
    const sparkle = "M0 -7L1.3 -1.3L7 0L1.3 1.3L0 7L-1.3 1.3L-7 0L-1.3 -1.3Z";
    const glints = [8, 31, 40, 47, 56];
    // Each setting turns to follow the oval; its stone turns back, so the light on it still comes from the top left.
    const place = (deg: number, s: number) => `translate(${at(deg).map((v) => v.toFixed(2)).join(" ")}) scale(1 ${k}) rotate(${deg + 90}) scale(${s.toFixed(3)})`;
    const clS = 0.88 + 0.16 * ((Math.sin(rad(clasp)) + 1) / 2);
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          <filter id={`${id}-soft`} x="-10%" y="-25%" width="120%" height="150%">
            <feGaussianBlur stdDeviation="3.4" />
          </filter>
        </defs>
        {/* Its shadow on the surface it lies on, a little in front of it. */}
        <ellipse cx={cx} cy={cy + 6} rx={R} ry={R * k} fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={9} filter={`url(#${id}-soft)`} />
        {settings.map(({ deg, near }) => {
          const s = 0.88 + 0.16 * near;
          return (
            <g key={deg} transform={place(deg, s)}>
              <path d="M-7.2 -1.7H7.2V1.7H-7.2Z" fill={tone(c.metal, -0.22)} />
              <circle r={5.7} fill={`url(#${id}-pol)`} stroke={tone(c.metal, -0.35)} strokeWidth={0.45} />
              <g transform={`rotate(${-(deg + 90)})`}>{stone(4.9)}</g>
              {[45, 135, 225, 315].map((a) => (
                <circle key={a} cx={4.9 * Math.cos(rad(a))} cy={4.9 * Math.sin(rad(a))} r={1.1} fill={tone(c.metal, 0.45)} stroke={tone(c.metal, -0.3)} strokeWidth={0.3} />
              ))}
              {near < 0.5 && <circle r={5.9} fill="#000" opacity={(0.5 - near) * 0.26} />}
            </g>
          );
        })}
        {/* The box clasp, its tongue's seam across it and its lever at the end; the safety catch, a figure eight of
            wire, lies along its outer side over the seam. */}
        <g transform={`${place(clasp, clS)} translate(0 0.7)`}>
          <rect x={-18.6} y={-5.6} width={37.2} height={11.2} rx={2.4} fill={`url(#${id}-pol)`} stroke={tone(c.metal, -0.35)} strokeWidth={0.6} />
          <path d="M7 -5.6V5.6" stroke={tone(c.metal, -0.45)} strokeWidth={0.7} />
          <rect x={12.6} y={-2.3} width={4.4} height={4.6} rx={1.1} fill={tone(c.metal, 0.35)} stroke={tone(c.metal, -0.3)} strokeWidth={0.4} />
          <ellipse cx={3.4} cy={-6.9} rx={3.6} ry={1.5} fill="none" stroke={tone(c.metal, -0.3)} strokeWidth={0.9} />
          <ellipse cx={10.2} cy={-6.9} rx={3.6} ry={1.5} fill="none" stroke={tone(c.metal, -0.3)} strokeWidth={0.9} />
        </g>
        {/* Light caught in a few of the near stones. */}
        {settings
          .filter((_, i) => glints.includes(i))
          .map(({ deg, near }) => {
            const [x, y] = at(deg);
            return <path key={deg} d={sparkle} transform={`translate(${(x - 1.2).toFixed(2)} ${(y - 1).toFixed(2)}) scale(${(0.5 + 0.3 * near).toFixed(3)})`} fill="#fff" />;
          })}
      </>
    );
  },
  /**
   * A pendant on its chain, laid flat and seen from above: the chain's two runs down to the bail, a small ring under
   * it, and an oval labradorite in a polished rim (`colors.metal`) held by six claws. The stone's grey body
   * (`colors.stone`) shows a flash of colour (`colors.flash`, brightest in `colors.glow`) lying across it the way
   * `product.flash` says, with the fine dark lines labradorite shows through its flash, and a glint on its dome. Worn
   * (`product.worn`), vermeil's gold has rubbed through to the sterling silver under it in patches: on the sides of
   * the bail, along the rim's outer edge, most at its foot, and on the claws' tips. One claw, bent up and out by a
   * snag, stands off the stone, shorter as it tips toward us and catching the light, and a dark gap shows between the
   * stone and the rim beside it.
   */
  pendant: (c: Colors, id: string, product: Product) => {
    const [cx, cy, rx, ry] = [200, 150, 36, 50];
    const angle = product.flash ?? 0;
    const worn = product.worn;
    const chain = ["M142 2C150 32 176 54 197 63", "M258 2C250 32 224 54 203 63"];
    // A point `out` beyond the stone's edge (inside it, if negative), `deg` clockwise from the top.
    const edge = (deg: number, out: number): [number, number] => {
      const a = (deg * Math.PI) / 180;
      return [cx + (rx + out) * Math.sin(a), cy - (ry + out) * Math.cos(a)];
    };
    const pt = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    const held = [30, 90, 150, 210, 270, 330].filter((deg) => deg !== worn?.claw);
    const claws = held.map((deg) => `M${pt(edge(deg, 4.2))}L${pt(edge(deg, -4.4))}`);
    // Worn, the silver showing through: sterling's own colour, a little dulled.
    const silver = "#c4c7cf";
    // A band of metal between two ellipses round (x, y), outer then inner radii, which the silver is kept inside.
    const band = (x: number, y: number, [a, b]: [number, number], [c, d]: [number, number]) =>
      `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0ZM${x - c} ${y}a${c} ${d} 0 1 0 ${2 * c} 0a${c} ${d} 0 1 0 ${-2 * c} 0Z`;
    // The claw a snag lifted, bent back off the stone and out past the rim, and a little aside: from its foot on the
    // rim, short, as it tips up toward us.
    const bent = (deg: number): [[number, number], [number, number]] => {
      const foot = edge(deg, 3.6);
      const a = ((deg - 25) * Math.PI) / 180;
      return [foot, [foot[0] + 6 * Math.sin(a), foot[1] - 6 * Math.cos(a)]];
    };
    // Worn, each claw from its foot to its tip, where the gold goes first: the ones still holding, then the lifted one.
    const ends: [number, [number, number], [number, number]][] = worn
      ? [...held.map((deg): [number, [number, number], [number, number]] => [deg, edge(deg, 4.2), edge(deg, -4.4)]), [worn.claw, ...bent(worn.claw)]]
      : [];
    const lifted = worn && `M${pt(bent(worn.claw)[0])}L${pt(bent(worn.claw)[1])}`;
    // The gap where the lifted claw held the stone: an arc just inside the stone's edge, either side of it.
    const gap = worn && `M${pt(edge(worn.claw - 14, -0.3))}A${rx - 0.3} ${ry - 0.3} 0 0 1 ${pt(edge(worn.claw + 14, -0.3))}`;
    // Silver from halfway along a claw to its tip, fading into the gold toward its foot.
    const fade = (key: string, [x1, y1]: [number, number], [x2, y2]: [number, number], color: string) => (
      <linearGradient key={key} id={`${id}-${key}`} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
        <stop offset="0.4" stopColor={color} stopOpacity={0} />
        <stop offset="0.8" stopColor={color} />
      </linearGradient>
    );
    // The dark lines run with the flash, each bowed a little and of its own length: across, from, to and bow, drawn
    // upright, then turned with it.
    const lines = [
      [-15, -46, 40, 2.5],
      [-6, -30, 54, -2],
      [4, -54, 22, 3],
      [13, -20, 48, -2.5],
    ].map(([d, from, to, bow]) => `M${cx + d} ${cy + from}Q${cx + d + bow} ${cy + (from + to) / 2} ${cx + d} ${cy + to}`);
    const stone = <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />;
    return (
      <>
        <defs>
          <Polish id={`${id}-pol`} metal={c.metal} />
          {/* Vermeil is gold over sterling silver, so where the gold has worn through, the silver shows, its edges
              feathered into the gold and kept inside the rim and the bail. */}
          {worn && (
            <>
              <Polish id={`${id}-silver`} metal={silver} />
              <filter id={`${id}-feather`} x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="0.8" />
              </filter>
              <filter id={`${id}-lift`} filterUnits="userSpaceOnUse" x={cx - rx - 20} y={cy - ry - 20} width={2 * rx + 40} height={2 * ry + 40}>
                <feGaussianBlur stdDeviation="1.1" />
              </filter>
              <clipPath id={`${id}-rim`}>
                <path clipRule="evenodd" d={band(cx, cy, [rx + 4.2, ry + 4.2], [rx + 1, ry + 1])} />
              </clipPath>
              <clipPath id={`${id}-bail`}>
                <path clipRule="evenodd" d={band(cx, 74, [9.1, 14.6], [4.9, 10.4])} />
              </clipPath>
              {ends.flatMap(([deg, foot, tip]) => [fade(`tip${deg}`, foot, tip, tone(silver, -0.15)), fade(`glint${deg}`, foot, tip, tone(silver, 0.55))])}
            </>
          )}
          <radialGradient id={`${id}-body`} cx="0.42" cy="0.38" r="0.7">
            <stop offset="0" stopColor={tone(c.stone, 0.2)} />
            <stop offset="0.6" stopColor={c.stone} />
            <stop offset="1" stopColor={tone(c.stone, -0.4)} />
          </radialGradient>
          {/* Across the band, upright before it's turned: clear at its sides, the flash, then the glow at its heart. */}
          <linearGradient
            id={`${id}-flash`}
            gradientUnits="userSpaceOnUse"
            x1={cx - rx}
            y1={cy}
            x2={cx + rx}
            y2={cy}
            gradientTransform={`rotate(${angle} ${cx} ${cy})`}
          >
            <stop offset="0" stopColor={c.flash} stopOpacity={0} />
            <stop offset="0.18" stopColor={c.flash} stopOpacity={0.3} />
            <stop offset="0.38" stopColor={c.flash} stopOpacity={0.85} />
            <stop offset="0.68" stopColor={c.flash} stopOpacity={0.75} />
            <stop offset="0.86" stopColor={c.flash} stopOpacity={0.25} />
            <stop offset="1" stopColor={c.flash} stopOpacity={0} />
          </linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor={c.glow} stopOpacity={0.9} />
            <stop offset="0.5" stopColor={c.glow} stopOpacity={0.45} />
            <stop offset="1" stopColor={c.glow} stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${id}-dome`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.62" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.38} />
          </radialGradient>
          <clipPath id={`${id}-stone`}>{stone}</clipPath>
        </defs>
        <Drop id={id} dy={4}>
          {chain.map((d) => (
            <path key={d} d={d} fill="none" stroke="#000" strokeWidth={2.4} />
          ))}
          <ellipse cx={cx} cy={cy} rx={rx + 4} ry={ry + 4} />
          <ellipse cx={cx} cy={74} rx={8} ry={14} />
        </Drop>
        {/* The bail, the chain over its top, and the ring that joins it to the rim. */}
        <ellipse cx={cx} cy={74} rx={7} ry={12.5} fill="none" stroke={`url(#${id}-pol)`} strokeWidth={4.2} />
        <ellipse cx={cx} cy={74} rx={4.9} ry={10.4} fill="none" stroke={tone(c.metal, -0.4)} strokeWidth={0.7} />
        <path d={`M${cx - 6.2} 70C${cx - 6.6} 74 ${cx - 6.2} 79 ${cx - 5} 82`} fill="none" stroke={tone(c.metal, 0.7)} strokeWidth={1} strokeLinecap="round" />
        {/* Worn: the silver through the gold on the bail's sides (its length runs clockwise from the right). */}
        {worn && (
          <g clipPath={`url(#${id}-bail)`}>
            <ellipse
              cx={cx}
              cy={74}
              rx={7}
              ry={12.5}
              pathLength={100}
              fill="none"
              stroke={`url(#${id}-silver)`}
              strokeWidth={3.2}
              strokeDasharray="12 27 20 31 10"
              filter={`url(#${id}-feather)`}
            />
          </g>
        )}
        {chain.map((d) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} stroke={tone(c.metal, -0.25)} strokeWidth={2.3} strokeDasharray="3.1 1.3" />
            <path d={d} stroke={tone(c.metal, 0.55)} strokeWidth={0.9} strokeDasharray="1.2 3.2" />
          </g>
        ))}
        <ellipse cx={cx} cy={cy - ry - 9.2} rx={3.4} ry={4.6} fill="none" stroke={`url(#${id}-pol)`} strokeWidth={2} />
        {/* The rim round the stone, then the stone: its body, its flash and the lines in it, its dome and glint. */}
        <ellipse cx={cx} cy={cy} rx={rx + 2} ry={ry + 2} fill="none" stroke={`url(#${id}-pol)`} strokeWidth={4} />
        <ellipse cx={cx} cy={cy} rx={rx + 4} ry={ry + 4} fill="none" stroke={tone(c.metal, -0.4)} strokeWidth={0.6} />
        {/* Worn: the silver along the rim's outer edge, in patches, the longest at its foot. */}
        {worn && (
          <g clipPath={`url(#${id}-rim)`}>
            <ellipse
              cx={cx}
              cy={cy}
              rx={rx + 3.2}
              ry={ry + 3.2}
              pathLength={100}
              fill="none"
              stroke={`url(#${id}-silver)`}
              strokeWidth={2.8}
              strokeDasharray="0 6 5 8 18 8 4 14 3 26 3 5"
              filter={`url(#${id}-feather)`}
            />
          </g>
        )}
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id}-body)`} />
        <g clipPath={`url(#${id}-stone)`}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id}-flash)`} />
          <g transform={`rotate(${angle} ${cx} ${cy})`}>
            <ellipse cx={cx + 2} cy={cy - 10} rx={17} ry={30} fill={`url(#${id}-glow)`} />
            <g fill="none" stroke={tone(c.stone, -0.6)} strokeWidth={0.6} strokeOpacity={0.45} strokeLinecap="round">
              {lines.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </g>
        </g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id}-dome)`} stroke={tone(c.metal, -0.45)} strokeWidth={0.8} />
        <ellipse cx={cx - 13} cy={cy - 24} rx={8} ry={15} transform={`rotate(24 ${cx - 13} ${cy - 24})`} fill="#fff" fillOpacity={0.22} />
        <ellipse cx={cx - 15} cy={cy - 30} rx={2.6} ry={5.6} transform={`rotate(24 ${cx - 15} ${cy - 30})`} fill="#fff" fillOpacity={0.8} />
        {/* The claws, bent over the stone's edge, each with a glint. */}
        {claws.map((d) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} stroke={tone(c.metal, -0.2)} strokeWidth={4.6} />
            <path d={d} stroke={tone(c.metal, 0.5)} strokeWidth={1.4} />
          </g>
        ))}
        {worn && (
          <g fill="none" strokeLinecap="round">
            {gap && <path d={gap} stroke="#000" strokeOpacity={0.5} strokeWidth={1.4} />}
            {/* The lifted claw, its shadow down and to the right on the counter, as it stands off it. */}
            {lifted && (
              <>
                <path d={lifted} transform="translate(1.4 2)" stroke="#000" strokeOpacity={0.35} strokeWidth={4.6} filter={`url(#${id}-lift)`} />
                <path d={lifted} stroke={tone(c.metal, -0.2)} strokeWidth={4.6} />
                <path d={lifted} stroke={tone(c.metal, 0.5)} strokeWidth={1.4} />
              </>
            )}
            {ends.map(([deg, foot, tip]) => (
              <g key={deg}>
                <path d={`M${pt(foot)}L${pt(tip)}`} stroke={`url(#${id}-tip${deg})`} strokeWidth={4} />
                <path d={`M${pt(foot)}L${pt(tip)}`} stroke={`url(#${id}-glint${deg})`} strokeWidth={1.2} />
              </g>
            ))}
          </g>
        )}
      </>
    );
  },
  /**
   * A care cloth, folded in a square and laid flat, seen from above and turned a little: plain microfiber
   * (`colors.cloth`, with a fine nap), the edges of the folds under it showing along two sides, a fine stitched hem in
   * a thread (`colors.stitch`), and a small woven tag sewn into its left edge (`colors.tag`).
   */
  cloth: (c: Colors, id: string) => {
    const square = "M132 62H268C275 62 280 67 280 74V196C280 203 275 208 268 208H132C125 208 120 203 120 196V74C120 67 125 62 132 62Z";
    return (
      <g transform="rotate(-6 200 135)">
        <defs>
          <Sheen id={`${id}-sh`} from={0.55} to={0.08} />
          {/* The fold along the left edge: rounded, so a shade runs down it. */}
          <linearGradient id={`${id}-fold`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.12} />
            <stop offset="0.08" stopColor="#000" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Drop id={id} dy={5}>
          <path d={square} transform="translate(5 9)" />
        </Drop>
        {/* The folds under the top layer, each a little lower and to the right, and a little darker. */}
        <path d={square} transform="translate(5 9)" fill={tone(c.cloth, -0.14)} />
        <path d={square} transform="translate(2.5 4.5)" fill={tone(c.cloth, -0.07)} />
        <path d={square} fill={c.cloth} />
        <Nap id={id}>
          <path d={square} />
        </Nap>
        <path d={square} fill={`url(#${id}-fold)`} />
        <path
          d="M134 69H266C270 69 273 72 273 76V194C273 198 270 201 266 201H134C130 201 127 198 127 194V76C127 72 130 69 134 69Z"
          fill="none"
          stroke={c.stitch}
          strokeOpacity={0.8}
          strokeWidth={1.2}
          strokeDasharray="2.6 2.2"
        />
        {/* The woven tag, folded over the edge, its stitched ends and the brand's two woven lines. */}
        <rect x={110} y={150} width={24} height={20} rx={2} fill={c.tag} />
        <path d="M115 156H129M115 163H125" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.5} strokeLinecap="round" />
        <path d={square} fill={`url(#${id}-sh)`} />
      </g>
    );
  },
  /**
   * A small travel case for jewelry, zipped shut and laid flat, seen from above and a little in front: its lid and the
   * band of its side under it (`colors.case`), the zip round the lid with its teeth in metal (`colors.zip`), the pull
   * at the top right corner, and a small metal plate in the middle of the lid.
   */
  "travel-case": (c: Colors, id: string) => {
    const lid = "M140 64H260C280 64 296 80 296 100V170C296 190 280 206 260 206H140C120 206 104 190 104 170V100C104 80 120 64 140 64Z";
    const zip = "M142 75H258C273.5 75 285 86.5 285 102V168C285 183.5 273.5 195 258 195H142C126.5 195 115 183.5 115 168V102C115 86.5 126.5 75 142 75Z";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.32} to={0.14} />
          <Polish id={`${id}-pol`} metal={c.zip} />
        </defs>
        <Drop id={id} dy={6}>
          <path d={lid} transform="translate(0 12)" />
        </Drop>
        {/* The side, showing under the lid at the front. */}
        <path d={lid} transform="translate(0 12)" fill={tone(c.case, -0.28)} />
        <path d={lid} fill={c.case} />
        {/* The zip: its tape, then its teeth in metal. */}
        <path d={zip} fill="none" stroke={tone(c.case, -0.22)} strokeWidth={7} />
        <path d={zip} fill="none" stroke={c.zip} strokeWidth={2.6} strokeDasharray="1.6 1.6" />
        {/* The pull: the slider on the zip at the top right, and the tab hanging off it. */}
        <rect x={262} y={70} width={14} height={10} rx={3} fill={`url(#${id}-pol)`} stroke={tone(c.zip, -0.4)} strokeWidth={0.6} />
        <path d="M272 78L290 92C292 93.6 292 96 290.4 97.6L288.6 99.4C287 101 284.6 101 283 99.4L268 84" fill={`url(#${id}-pol)`} stroke={tone(c.zip, -0.4)} strokeWidth={0.6} />
        {/* The metal plate in the middle of the lid. */}
        <rect x={180} y={126} width={40} height={16} rx={8} fill={`url(#${id}-pol)`} stroke={tone(c.zip, -0.4)} strokeWidth={0.6} />
        <path d={lid} fill={`url(#${id}-sh)`} />
      </>
    );
  },
};

const small = (drawing: ReactNode, x: number, y: number) => <g transform={`translate(${x} ${y}) scale(0.6) translate(${-x} ${-y})`}>{drawing}</g>;

const minis = {
  "tint-mini": (c: Colors, id: string, product: Product) => small(beauty["tint-bottle"](c, id, product), 236, 222),
  "blush-mini": (c: Colors, id: string, product: Product) => small(beauty["blush-bottle"](c, id, product), 168, 222),
};

const drawings: Partial<Record<Product["art"], (c: Colors, id: string, product: Product) => ReactNode>> = {
  ...sneakers,
  ...garments,
  ...kits,
  ...wellness,
  ...beauty,
  ...minis,
  ...skincare,
  ...haircare,
  ...jewelry,
};

/** Until a kind has its drawing: a soft tile with the product's name, in its first colour. */
function Placeholder({ product, id }: { product: Product; id: string }) {
  const tint = Object.values(product.colors)[0] ?? "#d9d2c3";
  return (
    <>
      <defs>
        <Sheen id={`${id}-sh`} from={0.5} to={0.12} />
      </defs>
      <Ground id={id} rx={110} />
      <rect x={110} y={40} width={180} height={176} rx={28} fill={tint} />
      <rect x={110} y={40} width={180} height={176} rx={28} fill={`url(#${id}-sh)`} />
      <text x={200} y={136} textAnchor="middle" fontFamily="var(--font-geist)" fontSize={18} fill="rgba(0,0,0,0.55)">
        {product.name}
      </text>
    </>
  );
}
