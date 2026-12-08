import type { ReactNode } from "react";

/** The desktop demo's browser window: 1000 × 640, a 40px bar with the store's address over a 1000 × 600 page. */
export const DESKTOP = { width: 1000, height: 640 } as const;

/** The phone demo: a 360 × 740 screen in a 12px bezel. */
export const PHONE = { width: 384, height: 764, screen: { width: 360, height: 740 } } as const;

export function BrowserFrame({ address, children }: { address: string; children: ReactNode }) {
  return (
    <div className="flex h-[640px] w-[1000px] flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_24px_60px_-12px_rgba(20,12,4,0.35)]">
      <div className="flex h-10 shrink-0 items-center gap-4 border-b border-black/[0.07] bg-[#f4f1ec] px-4">
        <span className="flex gap-[7px]">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} className="size-3 rounded-full" style={{ background: c }} />
          ))}
        </span>
        <span className="flex gap-3 text-black/30">
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="m6 3 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="mx-auto flex h-[26px] w-[420px] items-center justify-center gap-1.5 rounded-full bg-white font-sans text-[12.5px] text-black/55 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
          <svg viewBox="0 0 16 16" className="size-3" fill="currentColor">
            <path d="M5 7V5a3 3 0 1 1 6 0v2h.5A1.5 1.5 0 0 1 13 8.5v4A1.5 1.5 0 0 1 11.5 14h-7A1.5 1.5 0 0 1 3 12.5v-4A1.5 1.5 0 0 1 4.5 7H5Zm1.5 0h3V5a1.5 1.5 0 0 0-3 0v2Z" />
          </svg>
          {address}
        </span>
        <span className="w-[76px]" />
      </div>
      <div className="relative h-[600px] w-[1000px] overflow-hidden">{children}</div>
    </div>
  );
}

/** A desktop app's window, the same size as the browser's, for an app that draws its own bar (Messages on a Mac). */
export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[640px] w-[1000px] overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_24px_60px_-12px_rgba(20,12,4,0.35)]">
      {children}
    </div>
  );
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[764px] w-[384px] rounded-[54px] bg-[#16130f] p-3 shadow-[0_0_0_1.5px_#3a342c,0_30px_60px_-16px_rgba(20,12,4,0.45)]">
      <div className="relative h-[740px] w-[360px] overflow-hidden rounded-[43px] bg-white">
        {children}
        {/* The island over the status bar, above whatever the screen draws there. */}
        <span className="absolute top-[11px] left-1/2 z-50 h-[26px] w-[96px] -translate-x-1/2 rounded-full bg-[#16130f]" />
      </div>
    </div>
  );
}

/** The phone's status bar: the time on the left (9:41 unless the demo keeps its own), signal and battery on the right. */
export function StatusBar({ tone = "dark", time = "9:41" }: { tone?: "dark" | "light"; time?: string }) {
  const color = tone === "dark" ? "#141414" : "#ffffff";
  return (
    <div className="flex h-[46px] items-center justify-between px-7 pt-1 font-sans text-[14px] font-semibold" style={{ color }}>
      <span>{time}</span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 18 12" className="h-[11px] w-[17px]" fill={color}>
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-[12px] w-[25px]" fill="none">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3.5" stroke={color} strokeOpacity={0.4} />
          <rect x="2" y="2" width="17" height="8" rx="2" fill={color} />
          <path d="M24.5 4v4" stroke={color} strokeOpacity={0.4} strokeWidth={1.5} strokeLinecap="round" />
        </svg>
      </span>
    </div>
  );
}
