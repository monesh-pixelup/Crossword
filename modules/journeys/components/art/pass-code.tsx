/**
 * The scan code on a store pass: a 25 × 25 grid with the three corner squares scanners look for, filled from the pass
 * number so each pass draws its own. It's a drawing of a code, not one that scans. Draws in currentColor.
 */
export function PassCode({ code, className }: { code: string; className?: string }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${SIZE} ${SIZE}`} className={className} shapeRendering="crispEdges">
      <path d={modules(code)} fill="currentColor" />
    </svg>
  );
}

const SIZE = 25;

/** A corner square: dark ring, light ring, dark centre, at (x, y). */
function corner(x: number, y: number) {
  return `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
}

/** The squares, as one path: the corners, then the rest dark or light by a generator seeded with the pass number. */
function modules(code: string) {
  // FNV-1a gives the seed; mulberry32 the sequence. Both are plain integer maths, so the server and the browser agree.
  let seed = 2166136261;
  for (const ch of code) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  const next = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // A corner square and the light gap around it take an 8 × 8 block.
  const inCorner = (x: number, y: number) => (x < 8 && y < 8) || (x >= SIZE - 8 && y < 8) || (x < 8 && y >= SIZE - 8);
  let d = corner(0, 0) + corner(SIZE - 7, 0) + corner(0, SIZE - 7);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (inCorner(x, y)) continue;
      // The dotted lines between the corners, as on a real code.
      const dark = x === 6 || y === 6 ? (x + y) % 2 === 0 : next() < 0.5;
      if (dark) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return d;
}
