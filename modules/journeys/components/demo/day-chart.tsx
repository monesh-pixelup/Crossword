import { cn } from "@/lib/cn";

/** An hour on a 24-hour clock as people say it: 13 is "1 PM". */
export const hourName = (hour: number) => `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;

/** An hour with its fraction as a clock shows it: 14.72 is "2:43 PM". */
export function timeName(hour: number) {
  const minutes = Math.round(hour * 60);
  const h = Math.floor(minutes / 60);
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/**
 * How alert most people feel, an hour apart from 7 AM to 11 PM, from 0 to 1: up through the morning, down after
 * midday to its low around 3 PM, up again into the evening, then down toward bed.
 */
const alertness = [0.42, 0.58, 0.72, 0.8, 0.83, 0.78, 0.64, 0.52, 0.5, 0.58, 0.68, 0.75, 0.78, 0.74, 0.62, 0.45, 0.3];
const dayStart = 7;
const dayHours = alertness.length - 1;

/** How alert at `hour` (7 to 23, with its fraction), on a smooth curve through the hourly points. */
function alertAt(hour: number) {
  const x = Math.min(Math.max(hour - dayStart, 0), dayHours);
  const i = Math.min(Math.floor(x), dayHours - 1);
  const t = x - i;
  const [p0, p1, p2, p3] = [i - 1, i, i + 1, i + 2].map((j) => alertness[Math.min(Math.max(j, 0), dayHours)]);
  return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
}

/** Where an hour sits across the chart, and a level up it, each as a share of the chart from its left and top. */
const across = (hour: number) => ((hour - dayStart) / dayHours) * 100;
const down = (level: number) => 100 - level * 88;

/** The curve through the day, four points an hour, in a 100 × 100 box that stretches to the chart. */
const curve = Array.from({ length: dayHours * 4 + 1 }, (_, k) => {
  const hour = dayStart + k / 4;
  return `${k ? "L" : "M"}${across(hour).toFixed(2)} ${down(alertAt(hour)).toFixed(2)}`;
}).join("");

/**
 * The chart of the day in a chat card, in the store's colour (--b-ink) and the card's greys: the slump's hours
 * (`slump`, from and to on a 24-hour clock) shaded and named (`label`), the curve, drawn from the left as the card
 * lands, a dot at the shopper's time (`now`, the hour with its fraction: 14.7 is 2:42 PM) with its name (`here`) under
 * it, and the hours along its foot.
 */
export function DayChart({ slump, label, now, here }: { slump: [number, number]; label: string; now: number; here: string }) {
  const [from, to] = slump;
  const dot = { left: `${across(now)}%`, top: `${down(alertAt(now))}%` };
  return (
    <div>
      <div className="relative h-[120px]">
        <span
          className="absolute inset-y-0 rounded-[6px] bg-[color-mix(in_srgb,var(--b-ink)_8%,white)]"
          style={{ left: `${across(from)}%`, width: `${across(to) - across(from)}%` }}
        >
          <span className="absolute inset-x-0 top-1 text-center text-[10.5px] leading-[14px] font-semibold text-(--b-ink)">{label}</span>
        </span>
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path d={`${curve}L100 100L0 100Z`} className="fill-(--b-ink)" fillOpacity={0.06} />
          <path d="M0 100H100" stroke="#ebebeb" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        </svg>
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full motion-safe:animate-[jd-wipe_1.2s_ease-out_both]">
          <path d={curve} fill="none" className="stroke-(--b-ink)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="absolute flex -translate-x-1/2 -translate-y-[5.5px] flex-col items-center motion-safe:animate-[jd-pop_450ms_ease-out_1.1s_both]" style={dot}>
          <span className="size-[11px] rounded-full bg-(--b-ink) shadow-[0_0_0_3px_white]" />
          <span className="mt-1 text-[10.5px] leading-[14px] font-semibold text-[#262626]">{here}</span>
        </span>
      </div>
      <div className="relative mt-1.5 h-4">
        {[7, 10, 13, 16, 19, 22].map((hour) => (
          <span key={hour} className={cn("absolute text-[10.5px] leading-4 whitespace-nowrap text-[#737373]", hour > dayStart && "-translate-x-1/2")} style={{ left: `${across(hour)}%` }}>
            {hourName(hour)}
          </span>
        ))}
      </div>
    </div>
  );
}
