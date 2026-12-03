import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { findProduct, formatPrice } from "../../config/brands";
import type { Brand, PayIcon, PdpDemo } from "../../lib/types";
import { BrandLockup } from "../art/brand-mark";
import { ProductArt } from "../art/product-art";
import { StatusBar } from "./frames";
import { BagLine, Icon, PointsLine, QueueBanner } from "./pdp";
import { type DemoView, addedPrice, inlineSpot, isTapping, planOf, planPrice, planWords, pointsOff, rewardOf, shipOf, shownProduct, sizePrice, sizeWords } from "./script";
import { ChatPanel } from "./chat";
import { type Device, Pointer } from "./parts";
import { InlineFit } from "./widget";

type Checkout = NonNullable<PdpDemo["checkout"]>;
type Props = { demo: PdpDemo; checkout: Checkout; view: DemoView; brand: Brand };

/**
 * The store's checkout at its payment step, with Crossword on it: desktop (1000 × 600, the delivery address and the
 * payment options beside the order summary, with the Pay button at the summary's foot, clear of the chat's orb and its
 * proactive message at the left) or phone (360 × 740, the summary folded into a bar and the Pay button fixed at the
 * foot). The options come from the demo's `checkout`: the one the shopper picks (`page.pay`) is marked, one the
 * order can't use is greyed, and Crossword's note opens under the option it's about. Once the shopper taps Pay, a
 * message over the page waits for the payment and says if it fails (`page.payment`), with Crossword's note in it for a
 * demo whose note sits there; once the shopper pays (`page.placed`), the order's confirmation takes the payment step's place.
 * After a drop's line (`demo.queue`), the banner counting down the hold on the shopper's size stays over the checkout
 * until they pay. A checkout with `methods` can open at its shipping step instead (`page.shipping`): the ways the order
 * can ship in place of the payment options, and a button on to payment in place of Pay.
 */
export function CheckoutPage({ demo, view, brand, device }: { demo: PdpDemo; view: DemoView; brand: Brand; device: Device }) {
  const { checkout } = demo;
  if (!checkout) return null;
  return device === "phone" ? (
    <CheckoutPhone demo={demo} checkout={checkout} view={view} brand={brand} />
  ) : (
    <CheckoutDesktop demo={demo} checkout={checkout} view={view} brand={brand} />
  );
}

const payIcons: Record<PayIcon, string> = {
  card: "M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5ZM3 9.5h18M6.5 15h4",
  wallet: "M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3Zm1.5 5.5h5v4h-5Zm1.5 9.5h2",
  account: "M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 20c.8-3.4 3.6-5.5 7-5.5s6.2 2.1 7 5.5",
  later: "M4 6.5h16v13H4ZM4 10.5h16M8.5 4v4M15.5 4v4",
  store: "M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12v8h13v-8M10 20v-4.5h4V20",
};

const icons = {
  lock: "M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5M5.5 10.5h13v10h-13ZM12 14.5V17",
  // A thermometer, for the store's line on how it packs orders in the heat.
  heat: "M10 13.6V5.5a2 2 0 0 1 4 0v8.1a4 4 0 1 1-4 0ZM12 10v6.5",
  // A shield with a tick, for the store's package protection.
  shield: "M12 3.5 18.5 6v5.3c0 4.1-2.7 7.2-6.5 8.7-3.8-1.5-6.5-4.6-6.5-8.7V6ZM9.2 11.8l2 2 3.6-3.9",
  // A globe, for the duties and taxes on an order abroad.
  globe: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5s1.1-6.1 3.4-8.5Z",
  // A closed box with its flaps' seam, for a store that packs its orders by hand.
  box: "M4 7.8 12 4l8 3.8v8.4L12 20l-8-3.8ZM4 7.8l8 3.8 8-3.8M12 11.6V20M8 5.9l8 3.8",
  back: "M15 5l-7 7 7 7",
  down: "m6 9 6 6 6-6",
  alert: "M12 7.5v5.5M12 16.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  close: "M6.5 6.5l11 11M17.5 6.5l-11 11",
};

function Tick({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Whether the checkout shows the banner from a drop's line: while the shopper's size is held, until they pay. */
const holding = (demo: PdpDemo, view: DemoView) => Boolean(demo.queue && view.page.held && !view.page.placed);

/**
 * What the shopper pays for: the page's shoe in the chosen size ("US 10"), or a product sold by subscription the way
 * they buy it, at that way's price ("Every 30 days", or how often it ships where the app asks), less any reward the
 * shopper won (`off`, on a line of its own under the product's name), times how many they buy (`qty`); anything added
 * to the bag (a gift with purchase at nothing); the points the shopper used (`points`, off the subtotal); the subtotal;
 * shipping, when the checkout charges for it (the way it ships, at a checkout with `methods`; nothing once the order
 * reaches the store's free-shipping line, `freeShipping`); the store's package protection, once the shopper adds it
 * (`page.protect`); the sales tax the store adds on the goods (to the cent); and the total.
 */
function orderOf(demo: PdpDemo, view: DemoView, brand: Brand) {
  const { product } = findProduct(shownProduct(demo, view));
  const extras = view.page.added.map((id) => findProduct(id).product);
  const plan = planOf(demo, view);
  const reward = rewardOf(demo);
  const qty = demo.qty ?? 1;
  const unit = sizePrice(demo, product, view.page.size);
  const price = (planPrice(unit, plan?.save) - reward.off) * qty;
  const points = pointsOff(demo, view);
  const subtotal = extras.reduce((sum, p) => sum + addedPrice(demo, p), price) - points;
  const fee = shipOf(demo, view)?.price ?? demo.checkout?.shipping ?? 0;
  const shipping = demo.freeShipping !== undefined && subtotal >= demo.freeShipping ? 0 : fee;
  const protection = view.page.protect ? (demo.checkout?.protection?.price ?? 0) : 0;
  const tax = Math.round(subtotal * (brand.tax ?? 0) * 100) / 100;
  // A product with neither sizes nor ways to buy (a supplement bought once) has nothing to show there, and a shade
  // (picked by its swatch) is in the product's variant already. "Select size (US)" gives "US 10".
  const size = plan ? planWords(demo, view) : demo.sizes && !demo.sizes.swatches ? sizeWords(demo, view.page.size, "Size") : "";
  // Its line in the summary: the variant, then the size or the way they buy it and how many; else as an added item's,
  // with how many when it's more than one. A reward the shopper won follows, on a line of its own.
  const count = `Qty ${qty}`;
  const lines = size ? [product.variant, `${size} · ${count}`] : qty > 1 ? [product.variant, count] : [product.variant ?? count];
  const details = [...lines.filter((l): l is string => Boolean(l)), ...(reward.line ? [reward.line] : [])];
  const total = Math.round((subtotal + shipping + protection + tax) * 100) / 100;
  return { product, qty, price, unit, extras, points, subtotal, shipping, protection, tax, total, size, details, off: reward.off };
}

/** What the option picked takes today, when that's less than the total (a split plan's first payment). */
const dueToday = (checkout: Checkout, view: DemoView) => checkout.options.find((o) => o.label === view.page.pay)?.due;

/** The Pay button's words: the total, or what the option picked takes today. A step taps the button by these words. */
const payLabel = (checkout: Checkout, view: DemoView, total: number) => `Pay ${formatPrice(dueToday(checkout, view) ?? total)}`;

/**
 * The checkout's steps in the header, the ones done ticked: the bag, shipping (or pickup at a shop), then payment. On
 * the shipping step, only the bag is done.
 */
function Trail({ placed, pickup, shipping }: { placed: boolean; pickup?: boolean; shipping?: boolean }) {
  return (
    <span className="flex shrink-0 items-center gap-2.5 text-[12.5px]">
      {["Bag", pickup ? "Pickup" : "Shipping", "Payment"].map((s, i) => {
        const done = i < (shipping ? 1 : 2) || placed;
        return (
          <Fragment key={s}>
            {i > 0 && <span className="h-px w-6 bg-black/15" />}
            <span className={cn("flex items-center gap-1.5", done ? "text-(--b-ink)/60" : "font-semibold text-(--b-ink)")}>
              <span
                className={cn(
                  "grid size-[18px] place-items-center rounded-full text-[10px] font-semibold",
                  done ? "bg-(--b-ink) text-white" : "text-(--b-ink) shadow-[inset_0_0_0_1.5px_var(--b-ink)]",
                )}
              >
                {done ? <Tick className="size-3" /> : i + 1}
              </span>
              {s}
            </span>
          </Fragment>
        );
      })}
    </span>
  );
}

/**
 * The address the order goes to, or the shop it's collected from, filled in at the step before; with `lead`, another
 * choice made there, in the same row (the way the order ships).
 */
function Delivery({ address, pickup, lead, device }: { address: string; pickup?: boolean; lead?: string; device: Device }) {
  const phone = device === "phone";
  return (
    <div className={cn("flex h-12 items-center gap-3 rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.05)]", phone ? "px-3.5" : "px-4")}>
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_40%,white)]">
        <Tick className="size-3.5" />
      </span>
      <span className={cn("min-w-0 flex-1 truncate", phone ? "text-[12.5px]" : "text-[13.5px]")}>
        <span className="font-semibold">{lead ?? (pickup ? "Pick up at " : "Deliver to ")}</span>
        <span className="text-(--b-ink)/65">{address}</span>
      </span>
      <span className={cn("shrink-0 text-(--b-ink)/65 underline underline-offset-2", phone ? "text-[12px]" : "text-[12.5px]")}>Change</span>
    </div>
  );
}

function Radio({ picked, off }: { picked: boolean; off?: boolean }) {
  return (
    <span
      className={cn(
        "size-[18px] shrink-0 rounded-full bg-white transition-shadow duration-300",
        picked ? "shadow-[inset_0_0_0_5.5px_var(--b-ink)]" : off ? "shadow-[inset_0_0_0_1.5px_rgba(0,0,0,0.12)]" : "shadow-[inset_0_0_0_1.5px_rgba(0,0,0,0.32)]",
      )}
    />
  );
}

/**
 * The payment options, each with its icon and the line under its name: the one picked marked, one the order can't use
 * greyed. Crossword's note opens under the option it's about (`inline.option`), or above the list without one.
 */
function Options({ demo, checkout, view, device }: Omit<Props, "brand"> & { device: Device }) {
  const at = demo.inline.option;
  return (
    <>
      {!at && <InlineFit demo={demo} view={view} device={device} at="pay" />}
      <div className="mt-3 overflow-hidden rounded-[12px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]">
        {checkout.options.map((o, i) => {
          const picked = view.page.pay === o.label;
          return (
            <Fragment key={o.label}>
              <div
                className={cn(
                  "relative flex h-11 items-center gap-3 px-3.5 transition-colors duration-300",
                  i > 0 && "border-t border-black/[0.07]",
                  picked && "bg-[color-mix(in_srgb,var(--b-soft)_55%,white)]",
                )}
              >
                <Radio picked={picked} off={o.off} />
                <span
                  className={cn(
                    "grid size-[30px] shrink-0 place-items-center rounded-[9px]",
                    o.off ? "bg-[rgb(0_0_0/0.04)] text-(--b-ink)/35" : "bg-(--b-soft) text-(--b-ink)",
                  )}
                >
                  <Icon d={payIcons[o.icon]} className="size-[17px]" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={cn("text-[13.5px] leading-[17px] font-semibold", o.off && "text-(--b-ink)/45")}>{o.label}</span>
                  <span className={cn("truncate text-[11.5px] leading-[15px]", o.off ? "text-(--b-ink)/45" : "text-(--b-ink)/55")}>{o.note}</span>
                </span>
                {isTapping(view, o.label, "page") && <Pointer device={device} pressing />}
              </div>
              {/* The note opens inside the list, under its option, as a picked option's details would. */}
              {o.label === at && (
                <div className={cn("px-3 transition-[padding] duration-500", view.page.fit !== "hidden" && "pb-3")}>
                  <InlineFit demo={demo} view={view} device={device} at="pay" />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </>
  );
}

/**
 * The shipping step's ways to ship (a checkout with `methods`), each with when it arrives and its price, the one picked
 * marked; then the store's package protection (`protection`) and its line on how it packs orders (`packing`), as a
 * pill under them.
 */
function Methods({ demo, checkout, view, device }: Omit<Props, "brand"> & { device: Device }) {
  const picked = shipOf(demo, view);
  const phone = device === "phone";
  return (
    <div className={cn("bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.05)]", phone ? "rounded-[14px] px-3.5 pt-3 pb-3.5" : "rounded-[16px] px-5 pt-3.5 pb-4")}>
      <p className={cn("leading-5 font-semibold", phone ? "text-[14.5px]" : "text-[15px]")}>Shipping method</p>
      <div className="mt-3 overflow-hidden rounded-[12px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]">
        {checkout.methods?.map((m, i) => {
          const on = m.label === picked?.label;
          return (
            <div
              key={m.label}
              className={cn(
                "relative flex h-12 items-center gap-3 px-3.5 transition-colors duration-300",
                i > 0 && "border-t border-black/[0.07]",
                on && "bg-[color-mix(in_srgb,var(--b-soft)_55%,white)]",
              )}
            >
              <Radio picked={on} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[13.5px] leading-[17px] font-semibold">{m.label}</span>
                <span className="truncate text-[11.5px] leading-[15px] text-(--b-ink)/55">{m.note}</span>
              </span>
              <span className={cn("shrink-0 text-[13.5px]", !m.price && "font-semibold")}>{m.price ? formatPrice(m.price) : "Free"}</span>
              {isTapping(view, m.label, "page") && <Pointer device={device} pressing />}
            </div>
          );
        })}
      </div>
      {checkout.protection && <Protection protection={checkout.protection} on={view.page.protect} />}
      {checkout.packing && <StorePill text={checkout.packing} icon={icons[checkout.packingIcon ?? "heat"]} device={device} className="mt-3" />}
    </div>
  );
}

/**
 * The store's package protection under the ways to ship: its shield, its name and the line on what it covers, its price
 * and its switch, which turns on (in the store's ink) once the shopper adds it. On an order abroad, the same switch can
 * pay the duties and taxes at checkout instead, beside a globe.
 */
function Protection({ protection, on }: { protection: NonNullable<Checkout["protection"]>; on: boolean }) {
  return (
    <div
      className={cn(
        "mt-3 flex h-[52px] items-center gap-3 rounded-[12px] px-3.5 shadow-[0_0_0_1px_rgba(0,0,0,0.1)] transition-colors duration-300",
        on ? "bg-[color-mix(in_srgb,var(--b-soft)_55%,white)]" : "bg-white",
      )}
    >
      <span className="grid size-[30px] shrink-0 place-items-center rounded-[9px] bg-(--b-soft) text-(--b-ink)">
        <Icon d={icons[protection.icon ?? "shield"]} className="size-[17px]" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[13.5px] leading-[17px] font-semibold">{protection.label}</span>
        <span className="truncate text-[11.5px] leading-[15px] text-(--b-ink)/55">{protection.note}</span>
      </span>
      <span className="shrink-0 text-[13.5px]">{formatPrice(protection.price)}</span>
      <span className={cn("relative h-5 w-9 shrink-0 rounded-full transition-colors duration-300", on ? "bg-(--b-ink)" : "bg-black/15")}>
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.25)] transition-transform duration-300",
            on && "translate-x-4",
          )}
        />
      </span>
    </div>
  );
}

/** A line of the store's own at its checkout, beside its icon, as a pill: how it packs orders, or paying over time. */
function StorePill({ text, icon, device, className }: { text: string; icon: string; device: Device; className?: string }) {
  return (
    <p
      className={cn(
        "flex w-fit items-center gap-1.5 rounded-full bg-(--b-soft) py-1.5 pr-3 pl-2 font-medium",
        device === "phone" ? "text-[11.5px] leading-[15px]" : "text-[12px] leading-4",
        className,
      )}
    >
      <Icon d={icon} className="size-4 shrink-0" />
      {text}
    </p>
  );
}

/** The shipping step's button on to payment; a step taps it by these words. */
const toPayment = "Continue to payment";

function ContinueButton({ view, device }: { view: DemoView; device: Device }) {
  return (
    <span className="relative flex h-12 items-center justify-center rounded-[12px] bg-(--b-ink) text-[15px] font-semibold text-white">
      {toPayment}
      {isTapping(view, toPayment, "page") && <Pointer device={device} pressing />}
    </span>
  );
}

/** The Pay button, with the order's total: dark until an option is picked, then the brand's accent, ringed until tapped. */
function PayButton({ view, label, device }: { view: DemoView; label: string; device: Device }) {
  const ready = view.page.pay !== "";
  const tapped = view.page.payment !== "none";
  return (
    <span
      className={cn(
        "relative flex h-12 items-center justify-center gap-2 rounded-[12px] text-[15px] font-semibold text-white transition-colors duration-300",
        ready ? cn("bg-(--b-accent)", !tapped && "motion-safe:animate-[jd-ready_1.6s_ease-in-out_infinite]") : "bg-(--b-ink)",
      )}
    >
      <Icon d={icons.lock} className="size-4" />
      {label}
      {isTapping(view, label, "page") && <Pointer device={device} pressing />}
    </span>
  );
}

function ConfirmationLines({ lines }: { lines: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {lines.map((l) => (
        <li key={l} className="flex items-center gap-2.5 text-left text-[13.5px] leading-[18px]">
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-(--b-soft)">
            <Tick className="size-3" />
          </span>
          {l}
        </li>
      ))}
    </ul>
  );
}

/**
 * The order summary beside the payment step: each line in the bag, the subtotal, shipping (free unless the checkout
 * charges for it) or pickup, the package protection once added, the sales tax and the total, then what is due today when the option picked takes less (a
 * split plan), which says paid once the order is placed. Beside the shipping step, its button goes on to payment.
 */
function Summary({ demo, checkout, view, brand }: Props) {
  const { product, qty, price, unit, extras, points, subtotal, shipping, protection, tax, total, details } = orderOf(demo, view, brand);
  const due = dueToday(checkout, view);
  const label = payLabel(checkout, view, total);
  const row = "flex items-baseline justify-between";
  return (
    <aside className="flex w-[336px] shrink-0 flex-col self-start rounded-[16px] bg-white px-5 pt-4 pb-4 shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">
      <p className="text-[15px] leading-5 font-semibold">Order summary</p>
      <BagLine product={product} price={price} unit={unit} qty={qty} details={details} tag={demo.badges[0]} />
      {extras.map((p) => (
        <BagLine key={p.id} product={p} details={[p.variant ?? "Qty 1"]} price={addedPrice(demo, p)} tag={demo.bagTags?.[p.id]} />
      ))}
      {points > 0 && demo.points && <PointsLine count={demo.points.count} off={points} />}
      <dl className="mt-3 flex flex-col gap-1.5 text-[13px]">
        <div className={row}>
          <dt className="text-(--b-ink)/65">Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className={row}>
          <dt className="text-(--b-ink)/65">{checkout.pickup ? "Pickup" : "Shipping"}</dt>
          <dd className={shipping ? undefined : "font-semibold"}>{shipping ? formatPrice(shipping) : "Free"}</dd>
        </div>
        {protection > 0 && checkout.protection && (
          <div className={cn(row, "motion-safe:animate-[jd-in_400ms_ease-out]")}>
            <dt className="text-(--b-ink)/65">{checkout.protection.label}</dt>
            <dd>{formatPrice(protection)}</dd>
          </div>
        )}
        {tax > 0 && (
          <div className={row}>
            <dt className="text-(--b-ink)/65">Sales tax</dt>
            <dd>{formatPrice(tax)}</dd>
          </div>
        )}
      </dl>
      <p className={cn(row, "mt-3 border-t border-black/[0.07] pt-3")}>
        <span className="text-[14.5px] font-semibold">Total</span>
        <span className="text-[19px] font-semibold">{formatPrice(total)}</span>
      </p>
      {due !== undefined && (
        <p className={cn(row, "mt-3 rounded-[10px] bg-[color-mix(in_srgb,var(--b-soft)_55%,white)] px-3 py-2 motion-safe:animate-[jd-in_400ms_ease-out]")}>
          <span className="text-[13px] font-semibold">{view.page.placed ? "Paid today" : "Due today"}</span>
          <span className="text-[15px] font-semibold">{formatPrice(due)}</span>
        </p>
      )}
      {!view.page.placed && (
        <div className="mt-4">
          {view.page.shipping ? <ContinueButton view={view} device="desktop" /> : <PayButton view={view} label={label} device="desktop" />}
        </div>
      )}
    </aside>
  );
}

/**
 * What the checkout says once the shopper taps Pay: that it's finishing the payment (or, for Apple Pay, waiting for them
 * to confirm it with Face ID or Touch ID), then, if the payment fails, what went wrong (a card's bank declined it), with
 * Crossword's note under it (`inline.at: "failed"`).
 */
function PaymentStatus({ demo, checkout, view, brand, device }: Props & { device: Device }) {
  const { payment } = view.page;
  const failed = payment === "failed";
  const option = checkout.options.find((o) => o.label === view.page.pay);
  const wallet = option?.icon === "wallet";
  const amount = formatPrice(dueToday(checkout, view) ?? orderOf(demo, view, brand).total);
  const phone = device === "phone";
  return (
    // Keyed by the state, so the failure eases in over the wait instead of swapping in place.
    <div key={payment} className="flex flex-col items-center text-center motion-safe:animate-[jd-in_400ms_ease-out]">
      <span
        className={cn(
          "relative grid size-12 place-items-center rounded-full",
          failed ? "bg-[color-mix(in_srgb,var(--b-accent)_16%,white)] text-(--b-accent)" : "bg-(--b-soft) text-(--b-ink)",
        )}
      >
        <Icon d={failed ? icons.alert : payIcons[option?.icon ?? "card"]} className="size-6" />
        {!failed && <span className="absolute -inset-1 rounded-full border-2 border-[rgb(0_0_0/0.08)] border-t-(--b-ink) motion-safe:animate-spin" />}
      </span>
      <p className={cn("mt-4 font-semibold tracking-[-0.01em]", phone ? "text-[19px] leading-6" : "text-[21px] leading-[26px]")} style={{ fontFamily: brand.wordmark.font }}>
        {failed ? "Payment didn’t go through" : wallet ? "Confirm the payment" : "Just a moment"}
      </p>
      <p className={cn("mt-1 text-(--b-ink)/65", phone ? "text-[13px] leading-[18px]" : "text-[13.5px] leading-[19px]")}>
        {failed
          ? option?.icon === "card"
            ? `Your bank declined the payment of ${amount}.`
            : `Your payment of ${amount} didn’t complete.`
          : wallet
            ? `Confirm ${amount} with Face ID or Touch ID.`
            : `Finishing your payment of ${amount}.`}
      </p>
      {failed && (
        <div className="w-full text-left">
          <InlineFit demo={demo} view={view} device={device} at="failed" />
        </div>
      )}
    </div>
  );
}

/** The page dims while the checkout's message is up (rgb, since Tailwind mixes black/40 in oklab, a hair outside sRGB). */
const dim = "absolute inset-0 z-[25] bg-[rgb(20_18_40/0.4)] motion-safe:animate-[jd-fade_300ms_ease-out]";

function CheckoutDesktop({ demo, checkout, view, brand }: Props) {
  const { placed } = view.page;
  const method = shipOf(demo, view);
  return (
    <div className="relative flex h-[600px] w-[1000px] flex-col bg-(--b-paper) font-dm-sans text-(--b-ink)">
      {holding(demo, view) && <QueueBanner demo={demo} view={view} device="desktop" />}
      <header className="flex h-14 shrink-0 items-center gap-6 border-b border-black/[0.06] bg-white px-8">
        <span className="flex flex-1 items-center">
          <BrandLockup brand={brand} size={19} />
        </span>
        <Trail placed={placed} pickup={checkout.pickup} shipping={view.page.shipping} />
        <span className="flex flex-1 items-center justify-end gap-1.5 text-[12.5px] font-medium text-(--b-ink)/65">
          <Icon d={icons.lock} className="size-4" />
          Secure checkout
        </span>
      </header>

      <div className="flex min-h-0 flex-1 gap-7 px-8 pt-4">
        <div className="flex w-[572px] shrink-0 flex-col gap-2.5">
          {placed ? (
            <div className="flex flex-col rounded-[16px] bg-white px-7 py-6 shadow-[0_0_0_1px_rgba(0,0,0,0.05)] motion-safe:animate-[jd-in_400ms_ease-out]">
              <span className="grid size-12 place-items-center rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_40%,white)]">
                <Tick className="size-6" />
              </span>
              <p className="mt-4 text-[26px] leading-8 font-semibold tracking-[-0.01em]" style={{ fontFamily: brand.wordmark.font }}>
                Order placed
              </p>
              <p className="mt-1 text-[14px] text-(--b-ink)/60">Order {checkout.placed.order}</p>
              <div className="mt-5 border-t border-black/[0.07] pt-5">
                <ConfirmationLines lines={checkout.placed.lines} />
              </div>
              <span className="mt-6 self-start rounded-[12px] px-5 py-3 text-[14px] font-semibold shadow-[inset_0_0_0_1.5px_var(--b-ink)]">Continue shopping</span>
            </div>
          ) : view.page.shipping ? (
            <>
              <Delivery address={checkout.address} device="desktop" />
              <div>
                <InlineFit demo={demo} view={view} device="desktop" at="ship" />
                <Methods demo={demo} checkout={checkout} view={view} device="desktop" />
              </div>
            </>
          ) : (
            <>
              <Delivery address={checkout.address} pickup={checkout.pickup} device="desktop" />
              {method && <Delivery lead="Ship by " address={`${method.label} · ${method.note}`} device="desktop" />}
              <div className="rounded-[16px] bg-white px-5 pt-3.5 pb-4 shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">
                <p className="text-[15px] leading-5 font-semibold">Payment</p>
                {checkout.offer && <StorePill text={checkout.offer} icon={payIcons.later} device="desktop" className="mt-2.5" />}
                <Options demo={demo} checkout={checkout} view={view} device="desktop" />
              </div>
            </>
          )}
        </div>
        <Summary demo={demo} checkout={checkout} view={view} brand={brand} />
      </div>

      {/* A little over the middle, so the chat's proactive message at the foot of the left edge stays clear of it. */}
      {view.page.payment !== "none" && (
        <div className={cn(dim, "grid place-items-center pb-16")}>
          <div className="relative w-[460px] rounded-[20px] bg-white px-7 pt-7 pb-6 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)]">
            <Icon d={icons.close} className="absolute top-4 right-4 size-[18px] text-(--b-ink)/40" />
            <PaymentStatus demo={demo} checkout={checkout} view={view} brand={brand} device="desktop" />
          </div>
        </div>
      )}

      <ChatPanel demo={demo} view={view} brand={brand} device="desktop" />
    </div>
  );
}

function CheckoutPhone({ demo, checkout, view, brand }: Props) {
  const { product, qty, price, unit, extras, points, total, size, details, off } = orderOf(demo, view, brand);
  const { placed, fit, shipping } = view.page;
  const method = shipOf(demo, view);
  const label = payLabel(checkout, view, total);
  return (
    <div className="relative h-[740px] w-[360px] bg-white font-dm-sans text-(--b-ink)">
      <div className="relative z-10 bg-white">
        <StatusBar time={view.clock} />
        <nav className="flex h-12 items-center justify-between border-b border-black/[0.06] px-4">
          <Icon d={icons.back} />
          <BrandLockup brand={brand} size={16} />
          <Icon d={icons.lock} className="size-[18px] text-(--b-ink)/70" />
        </nav>
        {holding(demo, view) && <QueueBanner demo={demo} view={view} device="phone" />}
      </div>

      <div className={cn("absolute inset-x-0 bottom-0 overflow-hidden bg-(--b-paper)", holding(demo, view) ? "top-[130px]" : "top-[94px]")}>
        {placed ? (
          <div className="flex flex-col items-center px-4 pt-8 text-center motion-safe:animate-[jd-in_400ms_ease-out]">
            <span className="grid size-14 place-items-center rounded-full bg-[color-mix(in_srgb,var(--b-accent2)_40%,white)]">
              <Tick className="size-7" />
            </span>
            <p className="mt-4 text-[24px] leading-[30px] font-semibold" style={{ fontFamily: brand.wordmark.font }}>
              Order placed
            </p>
            <p className="mt-1 text-[13.5px] text-(--b-ink)/60">Order {checkout.placed.order}</p>
            <div className="mt-5 w-full rounded-[14px] bg-white px-4 pb-4 text-left shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">
              <BagLine product={product} price={price} unit={unit} qty={qty} details={details} />
              {extras.map((p) => (
                <BagLine key={p.id} product={p} details={[p.variant ?? "Qty 1"]} price={addedPrice(demo, p)} tag={demo.bagTags?.[p.id]} />
              ))}
              <div className="pt-3.5">
                <ConfirmationLines lines={checkout.placed.lines} />
              </div>
            </div>
          </div>
        ) : (
          // Once a note on the payment step opens, the page scrolls a little, so the options, the note and the Pay button all show.
          <div className={cn("transition-transform duration-700 ease-in-out", fit !== "hidden" && inlineSpot(demo) === "pay" && "-translate-y-[60px]")}>
            <div className="flex h-[52px] items-center gap-3 border-b border-black/[0.06] bg-white px-4">
              <span className="grid h-9 w-11 shrink-0 place-items-center rounded-[8px] bg-(--b-soft) p-1">
                <ProductArt product={product} fit className="size-full" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[13px] leading-4 font-semibold">Order summary</span>
                <span className="truncate text-[11.5px] leading-4 text-(--b-ink)/55">
                  {extras.length
                    ? [`${extras.length + 1} items`, points ? `${formatPrice(points)} off with points` : ""].filter(Boolean).join(" · ")
                    : [product.name, size, qty > 1 ? `Qty ${qty}` : "", off ? `${formatPrice(off)} off` : ""].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span className="text-[15px] font-semibold">{formatPrice(total)}</span>
              <Icon d={icons.down} className="size-4 text-(--b-ink)/60" />
            </div>
            <div className="flex flex-col gap-2.5 px-4 pt-3">
              <Delivery address={checkout.address} pickup={checkout.pickup} device="phone" />
              {shipping ? (
                <div>
                  <InlineFit demo={demo} view={view} device="phone" at="ship" />
                  <Methods demo={demo} checkout={checkout} view={view} device="phone" />
                </div>
              ) : (
                <>
                  {method && <Delivery lead="Ship by " address={`${method.label} · ${method.note}`} device="phone" />}
                  <div className="rounded-[14px] bg-white px-3.5 pt-3 pb-3.5 shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">
                    <p className="text-[14.5px] leading-5 font-semibold">Payment</p>
                    {checkout.offer && <StorePill text={checkout.offer} icon={payIcons.later} device="phone" className="mt-2.5" />}
                    <Options demo={demo} checkout={checkout} view={view} device="phone" />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* The Pay button stays at the foot of the screen; once the order is placed, the way back to the shop. */}
      <div className="absolute inset-x-0 bottom-0 z-[5] border-t border-black/[0.07] bg-white px-4 pt-3 pb-7">
        {placed ? (
          <span className="flex h-12 items-center justify-center rounded-[12px] text-[15px] font-semibold shadow-[inset_0_0_0_1.5px_var(--b-ink)]">Continue shopping</span>
        ) : shipping ? (
          <ContinueButton view={view} device="phone" />
        ) : (
          <PayButton view={view} label={label} device="phone" />
        )}
      </div>

      {/* The checkout's message rises as a sheet over the page, its handle at the top. */}
      {view.page.payment !== "none" && (
        <>
          <div className={dim} />
          <div className="absolute inset-x-0 bottom-0 z-[26] rounded-t-[22px] bg-white px-5 pt-2.5 pb-9 shadow-[0_-10px_40px_rgba(0,0,0,0.25)] motion-safe:animate-[jd-up_450ms_ease-out]">
            <span className="mx-auto mb-5 block h-1 w-9 rounded-full bg-[rgb(0_0_0/0.15)]" />
            <PaymentStatus demo={demo} checkout={checkout} view={view} brand={brand} device="phone" />
          </div>
        </>
      )}

      <ChatPanel demo={demo} view={view} brand={brand} device="phone" raised />
      <span className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />
    </div>
  );
}
