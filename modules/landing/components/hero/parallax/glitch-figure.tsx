"use client";

import { type CSSProperties, type RefObject, useEffect, useRef, useState } from "react";
import type { HoloMosaic } from "./holo-mosaic";
import { GlitchCursor } from "./motion";

export type GlitchSettings = {
  /** Glitch on its own, every `interval` seconds (±30%), up to `peak`. */
  auto: boolean;
  interval: number;
  peak: number;
  /** How far the cursor's glitch is calmed over the face (0 none … 1 fully). */
  faceCalm: number;
  cursor: { radius: number; strength: number; rest: number; motion: number; warp: number };
};

export const defaultGlitch: GlitchSettings = {
  auto: true,
  interval: 2.6,
  peak: 0.6,
  cursor: { radius: 110, strength: 1, rest: 0.55, motion: 1, warp: 0.8 },
  faceCalm: 0.6,
};

/** The concierge's mosaic look. */
const LOOK = { tileSize: 1.2, shift: 0.75, erase: 0.72, vanish: 0.2, flicker: 0.16, scan: 1, edge: 0.22, warm: 0.12, tint: "#ffc875" };

/** The face's centre in the cutout (fractions of its box), and the calm's inner and outer radius (of its height). */
const FACE = { x: 0.539, y: 0.385 };
const FACE_INNER = 0.13;
const FACE_OUTER = 0.3;

/**
 * The hit mask: the cutout's alpha drawn 240px wide (whatever the image's resolution), over 96,
 * grown by 2px. Built once per source.
 */
const MASK_WIDTH = 240;
const MASK_ALPHA = 96;
const MASK_GROW = 2;

type Mask = { w: number; h: number; bits: Uint8Array };

const masks = new Map<string, Promise<Mask>>();

function loadMask(src: string): Promise<Mask> {
  const cached = masks.get(src);
  if (cached) return cached;
  const mask = buildMask(src);
  masks.set(src, mask);
  return mask;
}

async function buildMask(src: string): Promise<Mask> {
  const img = new Image();
  img.src = src;
  await img.decode();
  const scale = MASK_WIDTH / img.naturalWidth;
  const w = MASK_WIDTH;
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = Object.assign(document.createElement("canvas"), { width: w, height: h }).getContext("2d")!;
  ctx.drawImage(img, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h).data;
  const solid = new Uint8Array(w * h);
  for (let i = 0; i < solid.length; i++) solid[i] = data[i * 4 + 3] > MASK_ALPHA ? 1 : 0;
  const r = MASK_GROW;
  const bits = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let hit = 0;
      for (let dy = -r; dy <= r && !hit; dy++) {
        for (let dx = -r; dx <= r && !hit; dx++) {
          const px = x + dx;
          const py = y + dy;
          if (px >= 0 && py >= 0 && px < w && py < h) hit = solid[py * w + px];
        }
      }
      bits[y * w + x] = hit;
    }
  }
  return { w, h, bits };
}

/** Screens that show the concierge as a still image: phone widths, and touch screens without a mouse. */
const STILL_ON = "(max-width: 759px), (hover: none) and (pointer: coarse)";

const smoothstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

type GlitchFigureProps = {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** The element whose pointer moves drive the cursor glitch (the scene's frame). */
  frame: RefObject<HTMLElement | null>;
  settings?: Partial<GlitchSettings>;
};

/**
 * The concierge cutout as a HoloMosaic: it glitches on a timer, and breaks up under the cursor
 * wherever the pointer is over the figure itself (not its transparent box), calmer over the face.
 */
export function GlitchFigure({ src, alt, className, style, frame, settings }: GlitchFigureProps) {
  const host = useRef<HTMLDivElement>(null);
  const mosaic = useRef<HoloMosaic | null>(null);
  const [cursor] = useState(() => new GlitchCursor());
  const s = { ...defaultGlitch, ...settings, cursor: { ...defaultGlitch.cursor, ...settings?.cursor } };
  const { auto, interval, peak, faceCalm } = s;
  const { radius, strength, rest, motion, warp } = s.cursor;

  // The server draws the cutout as a plain image, so the concierge is there at first paint. The mosaic (three.js, about
  // 120 KB compressed) loads after, off the critical path, and takes over: the plain image is hidden at once and then
  // dropped, so the two never show together.
  const plain = useRef<HTMLImageElement>(null);
  const [built, setBuilt] = useState(false);

  // Phones and tablets keep the plain image: they have no cursor to glitch it, and three.js plus its render loop are
  // the heaviest work on the home page's main thread there. Elsewhere the mosaic loads once the page has finished
  // loading and the browser is idle, so it never competes with the first paint.
  useEffect(() => {
    let m: HoloMosaic | null = null;
    let alive = true;
    if (window.matchMedia(STILL_ON).matches) return;
    const build = () =>
      import("./holo-mosaic").then(({ HoloMosaic }) => {
        if (!alive || !host.current) return;
        if (plain.current) plain.current.style.display = "none";
        m = new HoloMosaic(host.current, src, { alt, cursor });
        m.setLook(LOOK);
        mosaic.current = m;
        setBuilt(true);
      });
    let idle = 0;
    const whenIdle = () => {
      idle = window.requestIdleCallback ? window.requestIdleCallback(build, { timeout: 2000 }) : window.setTimeout(build, 200);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      alive = false;
      window.removeEventListener("load", whenIdle);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      m?.dispose();
      mosaic.current = null;
    };
    // The mosaic is built once; a new source is swapped in below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const m = mosaic.current;
    if (m && m.img.getAttribute("src") !== src) m.setSource(src);
  }, [src]);

  useEffect(() => {
    cursor.setLook({ radius, rest, motion });
  }, [cursor, radius, rest, motion]);

  useEffect(() => {
    if (!auto) return;
    let cancelled = false;
    let timer = 0;
    const run = async () => {
      await mosaic.current?.glitch({ peak });
      if (!cancelled) timer = window.setTimeout(run, interval * 1000 * (0.7 + Math.random() * 0.6));
    };
    timer = window.setTimeout(run, 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [auto, interval, peak]);

  useEffect(() => {
    const target = frame.current;
    const el = host.current;
    if (!target || !el) return;
    let mask: Mask | null = null;
    let alive = true;
    loadMask(src).then((m) => {
      if (alive) mask = m;
    });
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !mask) return;
      const box = el.getBoundingClientRect();
      const u = (e.clientX - box.left) / box.width;
      const v = (e.clientY - box.top) / box.height;
      const mx = Math.floor(u * mask.w);
      const my = Math.floor(v * mask.h);
      if (!(mx >= 0 && my >= 0 && mx < mask.w && my < mask.h && mask.bits[my * mask.w + mx] === 1)) return cursor.leave();
      const toFace = Math.hypot((u - FACE.x) * (box.width / box.height), v - FACE.y);
      const calm = faceCalm * (1 - smoothstep(FACE_INNER, FACE_OUTER, toFace));
      cursor.setLook({ strength: strength * (1 - calm), warp: warp * (1 - calm) });
      cursor.move(e.clientX, e.clientY);
    };
    const onLeave = () => cursor.leave();
    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerleave", onLeave);
    return () => {
      alive = false;
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
      cursor.leave();
    };
  }, [frame, src, cursor, strength, warp, faceCalm]);

  return (
    <div ref={host} className={className ? `holo-mosaic ${className}` : "holo-mosaic"} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element -- stand-in for the mosaic's own <img>, same class and source */}
      {!built && <img ref={plain} src={src} alt={alt} className="holo-mosaic__img" decoding="async" />}
    </div>
  );
}
