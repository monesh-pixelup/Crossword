import { cn } from "@/lib/cn";

/**
 * Where the hand goes for each habit, and where the elbow is on the way there: out to the side for the hair, from the
 * shoulder; below the frame for the face and the mouth, so only the forearm shows.
 */
const reach = {
  hair: { hand: [97, 25], elbow: [134, 56] },
  face: { hand: [96, 47], elbow: [124, 118] },
  mouth: { hand: [84, 54], elbow: [102, 120] },
} as const;

/** No skin tone of anyone's: the figure is drawn in a soft lilac, its hair and sweater in the page's ink. */
const lilac = "#c8bdf6";

/**
 * A figure, head and shoulders, raising a hand to its hair, its face or its mouth, with the band on its wrist. A white
 * edge keeps the forearm clear of the head and body. Buzzing, the band glows, with two rings round it (they pulse where
 * motion is allowed).
 */
export function HabitFigure({ spot, buzzing }: { spot: keyof typeof reach; buzzing: boolean }) {
  const [sx, sy] = [113, 84];
  const [ex, ey] = reach[spot].elbow;
  const [hx, hy] = reach[spot].hand;
  // The band sits across the forearm, just short of the hand.
  const length = Math.hypot(hx - ex, hy - ey);
  const [dx, dy] = [(hx - ex) / length, (hy - ey) / length];
  const [bx, by] = [hx - dx * 15, hy - dy * 15];
  const [ux, uy] = [dx * 5, dy * 5];
  const ring = "[transform-box:fill-box] [transform-origin:center]";
  return (
    <svg aria-hidden viewBox="0 0 160 104" className="mx-auto block h-full">
      <circle cx={80} cy={46} r={34} fill="var(--b-soft)" />
      <path d="M34 104C34 90 47 80 66 78L94 78C113 80 126 90 126 104Z" fill="var(--b-ink)" />
      <rect x={73} y={56} width={14} height={26} rx={6} fill={lilac} />
      <circle cx={80} cy={40} r={19} fill={lilac} />
      <path d="M61 40C61 25 70 18 81 18C93 18 100 27 99 39C95 33 88 30 80 30C71 30 65 34 61 40Z" fill="var(--b-ink)" />
      <path d={`M${ex} ${ey}L${hx} ${hy}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" />
      {ey < 104 && <path d={`M${sx} ${sy}L${ex} ${ey}`} stroke="var(--b-ink)" strokeWidth={14} strokeLinecap="round" />}
      <path d={`M${ex} ${ey}L${hx} ${hy}`} stroke={lilac} strokeWidth={10} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={7} fill={lilac} />
      {buzzing && (
        <g fill="none" stroke="var(--b-accent)">
          <circle cx={bx} cy={by} r={10} fill="var(--b-accent2)" fillOpacity={0.45} stroke="none" />
          <circle cx={bx} cy={by} r={12} strokeWidth={1.6} strokeOpacity={0.9} />
          <circle cx={bx} cy={by} r={18} strokeWidth={1.4} strokeOpacity={0.45} />
          <circle cx={bx} cy={by} r={12} strokeWidth={1.6} className={cn(ring, "opacity-0 motion-safe:animate-ping")} />
        </g>
      )}
      <path d={`M${bx - ux} ${by - uy}L${bx + ux} ${by + uy}`} stroke="var(--b-accent)" strokeWidth={13} />
      <circle cx={bx} cy={by} r={2.2} fill="var(--b-accent2)" />
    </svg>
  );
}
