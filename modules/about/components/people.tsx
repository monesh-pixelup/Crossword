import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/cn";
import frameInnerAnant from "../assets/people/frame-inner-anant.svg";
import frameInnerMelissa from "../assets/people/frame-inner-melissa.svg";
import frameOuterAnant from "../assets/people/frame-outer-anant.svg";
import frameOuterMelissa from "../assets/people/frame-outer-melissa.svg";
import photoAnant from "../assets/people/photo-anant.webp";
import photoMelissa from "../assets/people/photo-melissa.png";
import studAnantA from "../assets/people/stud-anant-a.svg";
import studAnantB from "../assets/people/stud-anant-b.svg";
import studAnantC from "../assets/people/stud-anant-c.svg";
import studMelissa from "../assets/people/stud-melissa.svg";
import textureAnant from "../assets/people/figure-texture-anant.png";
import textureMelissa from "../assets/people/figure-texture-melissa.png";

/** A stud: its centre, from the figure's centre, in px, and its artwork. */
type Stud = { x: number; y: number; src: StaticImageData };

type Portrait = {
  name: string;
  /** The figure's ground and its texture (darkened over it, at `textureOpacity`). */
  ground: string;
  texture: StaticImageData;
  textureOpacity?: number;
  /** The gold frame 20.22px in on every side (195.56 square). */
  frameOuter: StaticImageData;
  /** The turned photo: its centre from the figure's centre, its box, rotation, hairline and how the photo fills it. */
  photo: {
    src: StaticImageData;
    x: number;
    y: number;
    box: number;
    rotate: number;
    border: string;
    imageClassName: string;
  };
  /** The notched gold rule inside the photo, turned with it. */
  frameInner: { src: StaticImageData; size: number };
  studs: Stud[];
  studSize: number;
  copy: ReactNode;
};

const portraits: Portrait[] = [
  {
    name: "Anant Garg",
    ground: "bg-forest",
    texture: textureAnant,
    frameOuter: frameOuterAnant,
    photo: {
      src: photoAnant,
      x: 0,
      y: 0,
      box: 206.342,
      rotate: 0,
      border: "border-[#011f10]",
      imageClassName: "inset-0 size-full object-cover object-center",
    },
    frameInner: { src: frameInnerAnant, size: 193.866 },
    studs: [
      { x: 94.35, y: 94.35, src: studAnantA },
      { x: -94.35, y: 94.35, src: studAnantA },
      { x: 94.35, y: -94.35, src: studAnantB },
      { x: -94.35, y: -94.35, src: studAnantC },
    ],
    studSize: 5.144,
    copy: (
      <div className="flex flex-col gap-3">
        <Name>Anant Garg</Name>
        <Body>
          Anant founded CometChat and has spent years building technology around conversations. With Crossword, he&apos;s
          taking that experience into a new kind of interaction. Helping people figure out what they need, not just giving
          them a place to ask. He knows a thing or two about getting the message across.
        </Body>
      </div>
    ),
  },
  {
    name: "Melissa Ordway",
    ground: "bg-maroon",
    texture: textureMelissa,
    textureOpacity: 0.4,
    frameOuter: frameOuterMelissa,
    photo: {
      src: photoMelissa,
      x: 0,
      y: 0,
      box: 201.041,
      rotate: 0,
      border: "border-[#5d0429]",
      imageClassName: "inset-0 size-full object-cover object-top",
    },
    frameInner: { src: frameInnerMelissa, size: 188.886 },
    studs: [
      { x: 91.94, y: 91.94, src: studMelissa },
      { x: -91.94, y: 91.94, src: studMelissa },
      { x: 91.94, y: -91.94, src: studMelissa },
      { x: -91.94, y: -91.94, src: studMelissa },
    ],
    studSize: 5.012,
    copy: (
      <div className="flex flex-col gap-3">
        <Name>Melissa Ordway</Name>
        <Body>
          Good conversations are one thing. Making sure everything behind them works is another. Melissa keeps the moving
          parts moving, the details in check and the plans grounded in reality. Because somebody has to make sure we
          practice what we preach.
        </Body>
      </div>
    ),
  },
];

function Name({ children }: { children: ReactNode }) {
  return (
    <h3 className="pt-1 font-serif text-[34px] leading-10 font-light tracking-[-1.36px] text-ink max-md:text-[30px] max-md:leading-9 max-md:tracking-[-1.2px]">
      {children}
    </h3>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <p className="font-sans text-[15px] leading-[23px] tracking-[-0.32px] text-ink-muted">{children}</p>;
}

/** Centred on the figure's centre, offset by (x, y). */
const fromCentre = (x: number, y: number, size: number): CSSProperties => ({
  left: `calc(50% + ${x}px - ${size / 2}px)`,
  top: `calc(50% + ${y}px - ${size / 2}px)`,
  width: size,
  height: size,
});

/**
 * The "Figure" (236 square, so the photo sits as far from the top and bottom as from the sides): the ground with its texture darkened over it, the outer gold frame, and the photo turned
 * a few degrees in its hairline with the notched rule and four studs turned with it.
 */
function Figure({ portrait: p }: { portrait: Portrait }) {
  return (
    <div className="relative size-[236px] shrink-0">
      <div className={cn("absolute inset-0 overflow-clip", p.ground)}>
        <Image
          src={p.texture}
          alt=""
          aria-hidden
          sizes="275px"
          className="absolute top-0 left-0 size-[275.017px] max-w-none mix-blend-darken"
          style={p.textureOpacity !== undefined ? { opacity: p.textureOpacity } : undefined}
        />
        <Image src={p.frameOuter} alt="" aria-hidden unoptimized className="absolute top-[20.22px] left-[20.22px] size-[195.559px] max-w-none" />

        <div className="absolute flex items-center justify-center" style={fromCentre(p.photo.x, p.photo.y, p.photo.box)}>
          <div className="absolute inset-0" style={{ transform: `rotate(${p.photo.rotate}deg)` }}>
            <div className={cn("absolute inset-0 overflow-hidden border border-solid", p.photo.border)}>
              <Image src={p.photo.src} alt={p.name} sizes="264px" className={cn("absolute max-w-none", p.photo.imageClassName)} />
            </div>
          </div>
        </div>
        <Image
          src={p.frameInner.src}
          alt=""
          aria-hidden
          unoptimized
          className="absolute max-w-none"
          style={{ ...fromCentre(p.photo.x, p.photo.y, p.frameInner.size), transform: `rotate(${p.photo.rotate}deg)` }}
        />
        {p.studs.map((stud, i) => (
          <Image key={i} src={stud.src} alt="" aria-hidden unoptimized className="absolute max-w-none" style={fromCentre(stud.x, stud.y, p.studSize)} />
        ))}
      </div>
    </div>
  );
}

/**
 * Figma "Container (About us · 16 Arc)" (4464:37657): the People eyebrow 24px over the one-line swash headline, then
 * 72px under it the two people side by side (80px apart): each a 236 × 236 framed portrait, 36px left of their name
 * (Crimson Light 34/40) and one paragraph of Geist 15/23 in ink muted.
 *
 * Below 1280px the two stack (64px apart), each portrait beside its copy; below 640px the copy sits under the portrait.
 */
export function People() {
  return (
    <section aria-labelledby="about-people-title" className="relative section-pad bg-cream">
      <div className="flex content-width flex-col items-start">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow>People</Eyebrow>
          <SectionTitle
            id="about-people-title"
            initial="M"
            firstLine="eet the people behind the replies"
            width={769}
            variant="people"
            weight="light"
          />
        </div>

        <div className="mt-[72px] grid w-full grid-cols-1 gap-16 max-md:mt-12 max-md:gap-14 xl:grid-cols-2 xl:gap-20">
          {portraits.map((portrait) => (
            <article key={portrait.name} className="flex items-start gap-9 max-sm:flex-col max-sm:gap-6">
              <Figure portrait={portrait} />
              <div className="flex min-w-0 flex-1 flex-col items-start gap-3.5 sm:max-w-[420px] xl:max-w-none">{portrait.copy}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
