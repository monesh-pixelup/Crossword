import { cn } from "@/lib/cn";
import type { IngredientList, MaterialList, SupplementFacts } from "../../lib/types";

/**
 * The FDA's Supplement Facts panel, as printed on the pack: black on white in a hairline box, its title in heavy type,
 * the serving, a heavy bar, the column heads, a row per nutrient (main ones flush left, the rest set in under them) and
 * a bar, a row per ingredient with the part it comes from, a heavy bar, and the footnotes (the one on % Daily Values
 * only where a nutrient has one); the other ingredients follow under the box. The row Crossword's answer points to
 * (`proof`, by its name) is ringed in the brand's colour. Beside the label it is 310px wide; on the phone, and in a
 * card in the chat (`card`), it fills the width it has, and in the card the other ingredients take the chat's grey.
 */
export function Facts({ facts, proof, phone, card }: { facts: SupplementFacts; proof?: string; phone?: boolean; card?: boolean }) {
  const size = phone ? "text-[10.5px] leading-[13px]" : "text-[11px] leading-[14px]";
  const fine = "text-[9.5px] leading-3";
  return (
    <div className={cn("flex flex-col", phone || card ? "w-full" : "w-[310px] shrink-0")}>
      <div className="border border-[#111] bg-white px-2 pt-1 pb-1.5 font-sans text-[#111]">
        <p className={cn("font-black tracking-[-0.02em]", phone ? "text-[22px] leading-6" : "text-[24px] leading-[26px]")}>Supplement Facts</p>
        <p className={size}>Serving Size {facts.serving}</p>
        <p className={size}>Servings Per Container {facts.servings}</p>
        <span className="mt-1 block h-[6px] bg-[#111]" />
        <p className={cn(fine, "flex justify-between border-b border-[#111] py-[3px] font-bold")}>
          <span>Amount Per Serving</span>
          <span>% Daily Value</span>
        </p>
        {facts.nutrients.map((n, i) => (
          <p
            key={n.name}
            className={cn(
              size,
              "flex items-baseline gap-1.5 py-[2px]",
              i < facts.nutrients.length - 1 && "border-b border-[#111]/40",
              n.indent === 1 && "pl-3",
              n.indent === 2 && "pl-6",
            )}
          >
            <span>{n.name}</span>
            <span>{n.amount}</span>
            <span className="ml-auto">{n.dv}</span>
          </p>
        ))}
        {facts.nutrients.length > 0 && <span className="block h-[3px] bg-[#111]" />}
        {facts.ingredients.map((g, i) => (
          <p
            key={g.name}
            className={cn(
              size,
              "-mx-1 flex items-baseline gap-2 rounded-[4px] px-1 py-[3px] transition-[background-color,box-shadow] duration-300",
              i < facts.ingredients.length - 1 && "border-b border-[#111]/40",
              proof === g.name && "bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] shadow-[inset_0_0_0_1.5px_var(--b-ink)]",
            )}
          >
            <span className="min-w-0 flex-1">
              <span className="font-bold">{g.name}</span> {g.part}
            </span>
            <span className="shrink-0">{g.amount}</span>
            <span className="w-2 shrink-0 text-right">†</span>
          </p>
        ))}
        <span className="block h-[6px] bg-[#111]" />
        {facts.nutrients.some((n) => n.dv) && <p className={cn(fine, "pt-1")}>* Percent Daily Values are based on a 2,000 calorie diet.</p>}
        <p className={cn(fine, !facts.nutrients.some((n) => n.dv) && "pt-1")}>† Daily Value not established.</p>
      </div>
      <p className={cn("mt-2", card ? "text-[#737373]" : "text-(--b-ink)/70", phone ? "text-[10.5px] leading-[14px]" : "text-[11px] leading-[15px]")}>
        <span className={cn("font-semibold", card ? "text-[#262626]" : "text-(--b-ink)")}>Other ingredients:</span> {facts.other}
      </p>
    </div>
  );
}

/**
 * A cosmetic's ingredient list as its pack prints it (see IngredientList): black on white in a hairline box, the word
 * Ingredients in capitals, then the names run on with commas, each kept whole on its line; under a rule, how much the
 * pack holds and, beside the open jar, how long it keeps once opened. The name Crossword's answer points to (`proof`)
 * is ringed in the brand's colour. Beside the notes it is 310px wide; on the phone it fills the width it has.
 */
export function Inci({ list, proof, phone }: { list: IngredientList; proof?: string; phone?: boolean }) {
  return (
    <div className={cn("flex flex-col border border-[#111] bg-white px-2.5 pt-2 pb-1.5 font-sans text-[#111]", phone ? "w-full" : "w-[310px] shrink-0")}>
      <p className={phone ? "text-[11px] leading-[18px]" : "text-[11.5px] leading-[19px]"}>
        <span className="font-bold tracking-[0.04em]">INGREDIENTS: </span>
        {list.inci.map((name, i) => (
          <span key={name}>
            <span
              className={cn(
                "-mx-[3px] rounded-[3px] px-[3px] py-px whitespace-nowrap transition-[background-color,box-shadow] duration-300",
                proof === name && "bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] shadow-[inset_0_0_0_1.5px_var(--b-ink)]",
              )}
            >
              {name}
            </span>
            {i < list.inci.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
      <p className="mt-2 flex items-center justify-between border-t border-[#111]/30 pt-1.5 text-[10px] leading-[14px]">
        <span>{list.size}</span>
        <span className="flex items-center gap-1">
          <OpenJar className="size-3.5" />
          {list.opened}
        </span>
      </p>
    </div>
  );
}

/**
 * What a piece of jewelry is made of, as its product page lists it (see MaterialList): on white, a row per part, its
 * name to the left and, to its right, what it is over a line on it, with a hairline between rows. The part Crossword's
 * answer points to (`proof`) is ringed in the brand's colour. Beside the notes it is 310px wide; on the phone it fills
 * the width it has.
 */
export function Materials({ list, proof, phone }: { list: MaterialList; proof?: string; phone?: boolean }) {
  return (
    <div className={cn("flex flex-col rounded-[14px] bg-white px-1.5 py-1", phone ? "w-full" : "w-[310px] shrink-0")}>
      {list.materials.map((m, i) => (
        <p
          key={m.name}
          className={cn(
            "grid grid-cols-[62px_1fr] items-baseline gap-2 rounded-[9px] px-2 transition-[background-color,box-shadow] duration-300",
            phone ? "py-[7px]" : "py-2",
            i < list.materials.length - 1 && "border-b border-(--b-ink)/10",
            proof === m.name && "bg-[color-mix(in_srgb,var(--b-ink)_8%,white)] shadow-[inset_0_0_0_1.5px_var(--b-ink)]",
          )}
        >
          <span className={cn("font-semibold tracking-[0.08em] text-(--b-ink)/55 uppercase", phone ? "text-[10px]" : "text-[10.5px]")}>{m.name}</span>
          <span className="flex min-w-0 flex-col">
            <span className={cn("font-semibold", phone ? "text-[13px] leading-[17px]" : "text-[13.5px] leading-[18px]")}>{m.value}</span>
            <span className={cn("text-(--b-ink)/60", phone ? "text-[11.5px] leading-[15px]" : "text-[12px] leading-4")}>{m.line}</span>
          </span>
        </p>
      ))}
    </div>
  );
}

/** The open jar that cosmetics print beside how many months they keep once opened. */
function OpenJar({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round">
      <path d="M3.4 7.6h9.2l-.95 5.9a1.1 1.1 0 0 1-1.1.95H5.45a1.1 1.1 0 0 1-1.1-.95Z" />
      <path d="m3.9 5.5 7.6-3.3.6 1.4-7.6 3.3Z" />
    </svg>
  );
}
