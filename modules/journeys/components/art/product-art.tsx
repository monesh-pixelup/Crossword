import type { ReactNode } from "react";
import type { Product } from "../../lib/types";

/**
 * The demo brands' products, drawn: flat shapes with soft light and a ground shadow, so every fictional store has
 * real-looking stock without photos that carry another brand's marks. Each drawing reads the colours it needs from
 * the product (`colors`), so one shoe drawing serves every colourway.
 *
 * Gradient and filter ids come from the product's id and colours (no hooks), so a drawing works in server and client
 * components alike; the same product twice on a page shares identical definitions, which is harmless.
 */
export function ProductArt({ product, className }: { product: Product; className?: string }) {
  const id = `pa-${hash(product.id + JSON.stringify(product.colors))}`;
  const draw = drawings[product.art as keyof typeof drawings];
  return (
    <svg viewBox="0 0 400 260" className={className} role="img" aria-label={`${product.label ? `${product.label} ` : ""}${product.name}`}>
      {draw ? draw(product.colors, id) : <Placeholder product={product} id={id} />}
    </svg>
  );
}

function hash(text: string) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

type Colors = Record<string, string>;

/** The soft ground shadow every drawing stands on. */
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
  /** A low terrace shoe: suede toe, wing and heel over a pale upper, on a thin gum sole. */
  "sneaker-terrace": (c: Colors, id: string) => {
    const upper =
      "M44 190C37 176 46 160 66 154C92 147 116 138 138 126C162 112 188 98 214 92L236 90C248 98 262 106 282 107C300 108 312 100 322 92C336 86 350 88 356 98C364 118 366 156 364 190Z";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} />
          <Sheen id={`${id}-so`} from={0.25} to={0.18} />
        </defs>
        <Ground id={id} />
        {/* Tongue, behind the upper. */}
        <path d="M212 94C212 80 224 70 239 72C250 74 253 86 247 99Z" fill={c.upper} stroke="rgba(0,0,0,0.12)" />
        <path d="M222 80l14 -3" stroke={c.accent} strokeWidth={5} strokeLinecap="round" />
        <path d={upper} fill={c.upper} />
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

  /** A clean court shoe: one colour, perforated toe, a tall stitched cupsole. */
  "sneaker-court": (c: Colors, id: string) => {
    const upper =
      "M46 184C38 170 46 156 66 150C94 143 120 134 142 122C166 108 190 96 216 90L238 88C250 96 264 104 284 105C302 106 314 98 324 90C338 84 352 86 358 96C366 116 368 152 366 184Z";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.5} to={0.1} />
          <Sheen id={`${id}-so`} from={0.4} to={0.12} />
        </defs>
        <Ground id={id} />
        <path d="M214 92C214 78 226 68 241 70C252 72 255 84 249 97Z" fill={c.upper} stroke="rgba(0,0,0,0.1)" />
        <path d={upper} fill={c.upper} stroke="rgba(0,0,0,0.08)" />
        <path d="M238 88C250 96 264 104 284 105C302 106 314 98 324 90C316 95 302 100 286 100C268 100 252 95 242 87Z" fill="rgba(0,0,0,0.16)" />
        {/* Toe cap seam and perforations. */}
        <path d="M108 140C116 156 115 172 108 184" stroke="rgba(0,0,0,0.14)" strokeWidth={1.4} fill="none" />
        <path d="M112 140C120 156 119 172 112 184" stroke="rgba(0,0,0,0.1)" strokeWidth={1} strokeDasharray="2.5 3" fill="none" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <circle key={`${row}-${col}`} cx={62 + col * 10 + row * 4} cy={164 + row * 7 - col * 2} r={1.3} fill="rgba(0,0,0,0.2)" />
          )),
        )}
        {/* Side panel seam, eyestay and heel tab. */}
        <path d="M152 184C168 160 196 136 230 124" stroke="rgba(0,0,0,0.12)" strokeWidth={1.4} fill="none" />
        <path d="M128 132C152 120 180 104 210 94L236 88L240 98C216 104 190 118 164 136C154 143 143 148 134 150Z" fill={c.overlay} />
        <path d="M330 88C342 84 352 86 358 96C366 116 368 152 366 184L338 184C342 152 340 118 330 88Z" fill={c.overlay} />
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

  /** A basketball high-top: toe cap, eyestay and heel counter over a pale upper, a padded collar, a stitched cupsole. */
  "sneaker-high": (c: Colors, id: string) => {
    const upper =
      "M46 184C38 170 46 156 66 150C94 143 118 132 138 118C160 102 180 82 200 62C212 50 226 40 242 36L252 35C272 40 296 42 318 38C330 35 340 33 348 35C354 44 356 60 356 82C356 104 362 124 365 148C367 164 368 174 366 184Z";
    const sole =
      "M34 190C34 182 40 178 50 178L354 177C364 177 370 182 370 190L370 202C370 209 364 213 354 213L54 213C42 213 34 207 34 196Z";
    return (
      <>
        <defs>
          <Sheen id={`${id}-sh`} from={0.5} to={0.1} />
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

const drawings: Partial<Record<Product["art"], (c: Colors, id: string) => ReactNode>> = { ...sneakers };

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
