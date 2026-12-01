import { cn } from "@/lib/cn";
import { findProduct } from "../../config/brands";
import type { Brand, PdpDemo } from "../../lib/types";
import { ProductArt } from "../art/product-art";
import { Facts } from "./facts";
import type { Device } from "./parts";
import { AskBlock } from "./pieces";
import { type DemoView, shownProduct } from "./script";
import { Asking, Reveal, Sparkle } from "./widget";

type Label = NonNullable<PdpDemo["label"]>;

/**
 * The part of a supplement's product page that holds its label (`demo.label`), which the page opens scrolled down to:
 * its heading and the line under it, then the FDA's Supplement Facts panel, with the other ingredients under it. On
 * desktop, Crossword's component (`inline.at: "label"`) and the label's notes sit to the panel's left, with the Ask
 * Block under the notes (`demo.askBlock`), where the chat covers them once it opens and leaves the label in view, and
 * the pack to its right; on the phone the component and the Ask Block sit under the panel.
 */
export function LabelSection({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { label } = demo;
  if (!label) return null;
  const phone = device === "phone";
  return (
    <section className={phone ? "px-4 pt-5 pb-10" : "px-8 pt-8"}>
      <p className={cn("font-semibold tracking-[-0.01em]", phone ? "text-[19px] leading-6" : "text-[23px] leading-7")} style={{ fontFamily: brand.wordmark.font }}>
        {label.title}
      </p>
      <p className={cn("text-(--b-ink)/60", phone ? "mt-0.5 text-[12px] leading-4" : "mt-1 text-[13px] leading-[18px]")}>{label.line}</p>
      {phone ? (
        <div className="mt-3.5 flex flex-col">
          <Facts facts={label} proof={view.page.proof} phone />
          <LabelNote demo={demo} view={view} device={device} />
          {demo.askBlock && <AskBlock questions={demo.askBlock} view={view} device={device} className="mt-4" />}
        </div>
      ) : (
        <div className="mt-5 flex items-start">
          <div className="flex w-[400px] shrink-0 flex-col">
            <LabelNote demo={demo} view={view} device={device} />
            <Notes label={label} />
            {demo.askBlock && <AskBlock questions={demo.askBlock} view={view} device={device} className="mt-5" />}
          </div>
          <div className="ml-10">
            <Facts facts={label} proof={view.page.proof} />
          </div>
          <span className="relative ml-8 h-[296px] w-[160px] shrink-0 rounded-[16px] bg-(--b-soft)">
            <span className="absolute inset-x-4 inset-y-10">
              <ProductArt product={findProduct(shownProduct(demo, view)).product} fit className="size-full" />
            </span>
          </span>
        </div>
      )}
    </section>
  );
}

/**
 * Crossword beside the label: its heading, the facts it leads with side by side on white tiles (`inline.facts`), then
 * the agent's note and its chips. It grows into place once it opens.
 */
function LabelNote({ demo, view, device }: { demo: PdpDemo; view: DemoView; device: Device }) {
  const phone = device === "phone";
  return (
    <Reveal shown={view.page.fit !== "hidden"} gap={phone ? "mt-4" : "mb-5"}>
      <div className="rounded-[14px] bg-(--b-soft) p-3.5">
        <p className="flex items-center gap-1.5 text-[11px] leading-4 font-semibold tracking-[0.12em] text-(--b-ink)/75 uppercase">
          <Sparkle className="size-3.5 text-(--b-accent)" />
          {demo.inline.title}
        </p>
        {demo.inline.facts && (
          // The middle fact is the longest ("Fruiting body"), so its tile is the widest.
          <div className="mt-2.5 grid grid-cols-[1fr_1.35fr_1fr] gap-1.5">
            {demo.inline.facts.map((f) => (
              <span key={f.value} className="flex min-w-0 flex-col rounded-[10px] bg-white px-2.5 py-2">
                <span className={cn("font-semibold", phone ? "text-[13.5px] leading-[17px]" : "text-[14.5px] leading-[18px]")}>{f.value}</span>
                <span className={cn("text-(--b-ink)/60", phone ? "text-[10.5px] leading-[13px]" : "text-[11px] leading-[14px]")}>{f.line}</span>
              </span>
            ))}
          </div>
        )}
        <Asking view={view} device={device} />
      </div>
    </Reveal>
  );
}

/** The label's notes on desktop, each under its title: how to take it, who should ask a doctor first, how it's tested. */
function Notes({ label }: { label: Label }) {
  return (
    <div className="flex flex-col gap-3.5">
      {label.side.map((n) => (
        <p key={n.title} className="flex flex-col">
          <span className="text-[13.5px] leading-[18px] font-semibold">{n.title}</span>
          <span className="text-[12.5px] leading-[17px] text-(--b-ink)/65">{n.text}</span>
        </p>
      ))}
    </div>
  );
}
