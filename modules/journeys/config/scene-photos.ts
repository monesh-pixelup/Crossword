/**
 * Photos of the demos' other pictures, shown in place of their drawings: a buyer's photo of a shade on their skin
 * (WearPhoto), a face on a store's team (the chat's Face), a charm on its own in a builder's tile (CharmArt), the scale
 * card's wrist and neck (on-body.tsx) and a shop's front (the stores page). An image model made each one as its drawing
 * had it, with no real brand's marks, and each is cut to its drawing's box: public/journeys/<folder>/<file>.webp, the
 * file named by its key (see `scenePhoto`).
 *
 * - wear: the skin's colour and the shade's ("#734629 #6e3b22"). Each photo is brought to its skin's colour.
 * - people: the person's name.
 * - charms: the metal's colour and the charm, then a Shaker Heart's crystals ("#d9ad3c shaker #86c5d8 #e0789b").
 * - on-body: a wrist by its size and its bangles ("wrist 7.5 keepside-story-bangle keepside-clover-bangle"), a neck by
 *   the chain's length and its drop (see `neckChains`), each piece true to size against the form.
 * - stores: the brand's name and the store's.
 */
const photos = {
  wear: [
    "#efd0b8 #f3d7c0",
    "#d4a17a #dda77e",
    "#b27a4c #a8693c",
    "#6c4029 #6e3b22",
    "#6e4229 #6e3b22",
    "#5f3822 #6e3b22",
    "#7a4b2e #6e3b22",
    "#674027 #6e3b22",
    "#734629 #6e3b22",
  ],
  people: ["Ines Ruiz", "Mei Takeda"],
  charms: ["#d9ad3c letter-M", "#d9ad3c letter-J", "#d9ad3c shaker", "#d9ad3c shaker #86c5d8 #e0789b"],
  "on-body": [
    "wrist 6 keepside-story-bangle keepside-clover-bangle",
    "wrist 7.5 keepside-story-bangle keepside-clover-bangle",
    "neck 16 keepside-birth-month-drop-may",
  ],
  stores: ["Stillblock RiNo", "Stillblock South Broadway", "Stillblock LoHi", "Stillblock Cherry Creek"],
} satisfies Record<string, string[]>;

/**
 * The address of the photo for `key` in `folder`, if there is one: the key in lower case, its "#"s dropped and each run
 * of other characters a hyphen ("#d9ad3c letter-M" is charms/d9ad3c-letter-m.webp).
 */
export function scenePhoto(folder: keyof typeof photos, key: string) {
  if (!(photos[folder] as string[]).includes(key)) return undefined;
  const file = key.toLowerCase().replaceAll("#", "").replace(/[^a-z0-9]+/g, "-");
  return `/journeys/${folder}/${file}.webp`;
}

/**
 * The chain in each neck photo, in its 200 × 220 box, so the card can draw it let out further: two curves fitted to it,
 * from where it leaves the neck's left side down to its lowest point (the top of the drop's bail) and back up to the
 * right side, as seven points (each curve's ends and its two control points; the ends level).
 */
export const neckChains: Readonly<Record<string, [number, number][]>> = {
  "neck 16 keepside-birth-month-drop-may": [
    [14.5, 50.7],
    [18.8, 75.2],
    [60.5, 112.8],
    [100, 125.2],
    [113.5, 123.1],
    [176.6, 88.7],
    [185, 50.7],
  ],
};
