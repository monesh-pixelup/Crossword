import { cn } from "@/lib/cn";
import type { StoreInfo } from "../../lib/types";

const green = "#5e9c72";
const glass = "rgb(255 255 255 / 0.82)";
const shade = "rgb(0 0 0 / 0.14)";

/**
 * A shop's front, for the store's page about its shops: a flat drawing with its floors, its sign in the brand's ink,
 * a striped awning in the brand's accent over the shop window, and the one thing that marks it out (a roof terrace, a
 * tree beside it, a balcony, arched windows). Drawn in a 272 × 128 box, standing on a street that runs past both sides,
 * so the box can be wider than the drawing.
 */
export function StoreArt({ look, name, className }: { look: StoreInfo["look"]; name: string; className?: string }) {
  const { floors, tone, extra } = look;
  const street = 116;
  const shop = street - 38;
  const floorHeight = 23;
  // A one-floor shop keeps a strip of wall above its sign, so it doesn't read as a sign on its own.
  const top = floors === 1 ? shop - 14 : shop - floorHeight * (floors - 1);
  const [left, right] = [60, 212];
  return (
    <svg aria-hidden viewBox="0 0 272 128" preserveAspectRatio="xMidYMax meet" className={cn("overflow-visible", className)}>
      <rect x={-400} y={street} width={1072} height={40} fill="rgb(0 0 0 / 0.07)" />
      {extra === "tree" && (
        <g>
          <rect x={228} y={street - 30} width={5} height={30} rx={2} fill="#7a5a3c" />
          <circle cx={230} cy={street - 42} r={16} fill={green} />
          <circle cx={219} cy={street - 33} r={10} fill={green} />
          <circle cx={242} cy={street - 33} r={10} fill={green} />
        </g>
      )}

      <rect x={left} y={top} width={right - left} height={street - top} fill={tone} />
      <rect x={left - 4} y={top - 5} width={right - left + 8} height={6} rx={1.5} fill={tone} />
      <rect x={left - 4} y={top - 5} width={right - left + 8} height={6} rx={1.5} fill={shade} />

      {Array.from({ length: floors - 1 }, (_, i) => {
        const y = top + 5 + i * floorHeight;
        return [0, 1, 2].map((j) => {
          const x = left + 17 + j * 44;
          return extra === "arches" ? (
            <path key={`${i}-${j}`} d={`M${x} ${y + 14}V${y + 7}a15 7 0 0 1 30 0V${y + 14}Z`} fill={glass} />
          ) : (
            <rect key={`${i}-${j}`} x={x} y={y} width={30} height={14} rx={1.5} fill={glass} />
          );
        });
      })}

      {extra === "balcony" && floors > 1 && (
        <g>
          <circle cx={left + 12} cy={shop - 9} r={5.5} fill={green} />
          <circle cx={right - 12} cy={shop - 9} r={5.5} fill={green} />
          <rect x={left + 6} y={shop - 4} width={right - left - 12} height={2.2} fill="var(--b-ink)" />
          {Array.from({ length: 13 }, (_, k) => (
            <rect key={k} x={left + 7 + k * 11.3} y={shop - 9} width={1.5} height={6} fill="var(--b-ink)" />
          ))}
        </g>
      )}

      {extra === "terrace" && (
        <g>
          <rect x={left + 40} y={top - 25} width={1.6} height={20} fill="var(--b-ink)" />
          <path d={`M${left + 23} ${top - 22}Q${left + 41} ${top - 36} ${left + 59} ${top - 22}Z`} fill="var(--b-accent2)" />
          <rect x={right - 52} y={top - 25} width={1.6} height={20} fill="var(--b-ink)" />
          <path d={`M${right - 69} ${top - 22}Q${right - 51} ${top - 36} ${right - 33} ${top - 22}Z`} fill="var(--b-accent)" />
          <circle cx={left + 6} cy={top - 12} r={6} fill={green} />
          <circle cx={right - 6} cy={top - 12} r={6} fill={green} />
          <rect x={left - 2} y={top - 11} width={right - left + 4} height={1.8} fill="var(--b-ink)" />
          {Array.from({ length: 14 }, (_, k) => (
            <rect key={k} x={left + k * 11.5} y={top - 10} width={1.3} height={6} fill="var(--b-ink)" />
          ))}
        </g>
      )}

      <rect x={left} y={shop} width={right - left} height={10} fill="var(--b-ink)" />
      <text
        x={(left + right) / 2}
        y={shop + 7.2}
        textAnchor="middle"
        fontSize={6.2}
        fontWeight={700}
        letterSpacing={1.8}
        fill="#fff"
        style={{ fontFamily: "var(--font-dm-sans)" }}
      >
        {name.toUpperCase()}
      </text>
      {Array.from({ length: 13 }, (_, k) => (
        <rect key={k} x={left + 8 + k * 8} y={shop + 10} width={8} height={6} fill={k % 2 ? "#fff" : "var(--b-accent)"} />
      ))}
      <rect x={left + 8} y={shop + 16} width={104} height={street - shop - 16} fill={glass} />
      <rect x={left + 59} y={shop + 16} width={2} height={street - shop - 16} fill={shade} />
      <rect x={left + 120} y={shop + 14} width={24} height={street - shop - 14} rx={1.5} fill={shade} />
      <circle cx={left + 125} cy={street - 12} r={1.3} fill="#fff" />
    </svg>
  );
}
