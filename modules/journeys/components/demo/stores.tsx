import { cn } from "@/lib/cn";
import { scenePhoto } from "../../config/scene-photos";
import type { Brand, PdpDemo, StoreInfo } from "../../lib/types";
import { StoreArt } from "../art/store-art";
import { DesktopHeader, PhoneHeader } from "./pdp";
import type { DemoView } from "./script";
import { ChatPanel } from "./chat";
import type { Device } from "./parts";
import { AskBlock } from "./pieces";
import { InlineFit } from "./widget";

type Stores = NonNullable<PdpDemo["stores"]>;
type Props = { demo: PdpDemo; stores: Stores; view: DemoView; brand: Brand };

/**
 * The store's page about its shops, with Crossword on it: desktop (1000 × 600, the heading and Crossword's note or Ask
 * Block beside the shops, two by two) or phone (360 × 740, the note or Ask Block under the heading and the shops one
 * under another). Each shop shows its front (a photo, or drawn where it has none), its corner, what it has besides the
 * shoes and today's hours. The Ask Block (`demo.askBlock`) stands from the start; the note shows once a step sets
 * `fit`.
 */
export function StoresPage({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { stores } = demo;
  if (!stores) return null;
  return device === "phone" ? (
    <StoresPhone demo={demo} stores={stores} view={view} brand={brand} />
  ) : (
    <StoresDesktop demo={demo} stores={stores} view={view} brand={brand} />
  );
}

function Heading({ stores, brand, device }: { stores: Stores; brand: Brand; device: Device }) {
  const phone = device === "phone";
  return (
    <>
      <p className={cn("font-semibold tracking-[0.14em] text-(--b-ink)/55 uppercase", phone ? "text-[10.5px]" : "text-[11.5px]")}>{brand.name} stores</p>
      <p className={cn("mt-1 font-semibold tracking-[-0.01em]", phone ? "text-[25px] leading-[30px]" : "text-[32px] leading-[36px]")} style={{ fontFamily: brand.wordmark.font }}>
        {stores.title}
      </p>
      <p className={cn("mt-2 text-(--b-ink)/65", phone ? "text-[13px] leading-[19px]" : "text-[14px] leading-[21px]")}>{stores.intro}</p>
    </>
  );
}

function StoreCard({ store, brand, device }: { store: StoreInfo; brand: Brand; device: Device }) {
  const phone = device === "phone";
  const photo = scenePhoto("stores", `${brand.name} ${store.name}`);
  return (
    <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">
      <div className={cn("relative overflow-hidden bg-(--b-soft)", phone ? "h-[118px]" : "h-[124px]")}>
        {photo ? (
          <>
            {/* The photos are WebP already cut to 1000 wide, three times the widest card, so the image optimizer would
                add nothing. On a card flatter than the photo, most of what's cut comes off its foot, so the roof
                stays. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
            <img
              src={photo}
              alt=""
              width={1000}
              height={429}
              decoding="async"
              draggable={false}
              className="absolute inset-0 size-full object-cover object-[50%_20%]"
            />
          </>
        ) : (
          <StoreArt look={store.look} name={brand.name} className="absolute inset-0 size-full" />
        )}
      </div>
      <div className={phone ? "px-3.5 pt-2.5 pb-3" : "px-4 pt-3 pb-3.5"}>
        <p className="flex items-baseline justify-between gap-2">
          <span className="text-[15px] leading-5 font-semibold">{store.name}</span>
          <span className="text-[12px] text-(--b-ink)/55">{store.street}</span>
        </p>
        <p className="mt-0.5 truncate text-[12.5px] leading-[18px] text-(--b-ink)/65">{store.has}</p>
        <p className="mt-2 flex items-center gap-1.5 text-[12px] leading-4 font-medium">
          <span className="size-1.5 rounded-full bg-[#2f9e62]" />
          Open today, {store.hours}
        </p>
      </div>
    </div>
  );
}

function StoresDesktop({ demo, stores, view, brand }: Props) {
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)">
      <DesktopHeader demo={demo} view={view} brand={brand} active="Stores" />
      <div className="flex min-h-0 flex-1 gap-9 px-8 pt-7">
        <div className="flex w-[344px] shrink-0 flex-col">
          <Heading stores={stores} brand={brand} device="desktop" />
          {demo.askBlock ? (
            <AskBlock questions={demo.askBlock} view={view} device="desktop" className="mt-6" />
          ) : (
            <InlineFit demo={demo} view={view} device="desktop" at="stores" />
          )}
        </div>
        <div className="grid flex-1 grid-cols-2 content-start gap-4">
          {stores.list.map((s) => (
            <StoreCard key={s.name} store={s} brand={brand} device="desktop" />
          ))}
        </div>
      </div>
      <ChatPanel demo={demo} view={view} brand={brand} device="desktop" />
    </div>
  );
}

function StoresPhone({ demo, stores, view, brand }: Props) {
  return (
    <div className="relative h-[740px] w-[360px] bg-white font-dm-sans text-(--b-ink)">
      <PhoneHeader demo={demo} view={view} brand={brand} />
      <div className="absolute inset-x-0 top-[94px] bottom-0 overflow-hidden bg-(--b-paper)">
        {brand.promo && <p className="grid h-7 place-items-center bg-(--b-ink) px-3 text-center text-[10.5px] text-white/90">{brand.promo}</p>}
        <div className="px-4 pt-4">
          <Heading stores={stores} brand={brand} device="phone" />
          {demo.askBlock ? (
            <AskBlock questions={demo.askBlock} view={view} device="phone" className="mt-4" />
          ) : (
            <InlineFit demo={demo} view={view} device="phone" at="stores" />
          )}
        </div>
        <div className="flex flex-col gap-3 px-4 pt-4 pb-6">
          {stores.list.map((s) => (
            <StoreCard key={s.name} store={s} brand={brand} device="phone" />
          ))}
        </div>
      </div>
      <ChatPanel demo={demo} view={view} brand={brand} device="phone" />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}
