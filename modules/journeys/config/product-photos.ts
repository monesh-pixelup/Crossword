/**
 * Photos of the demo brands' products, shown in place of their drawings (components/art/product-art.tsx). An image
 * model made one per product and colourway, in its colours and its brand's style, on a clear ground and with no real
 * brand's marks. Each is cut out with a soft shadow under it, at 3 px to a unit of the drawings' frame, in
 * public/journeys/products/<id>.webp.
 *
 * `box` is where the photo sits in the drawings' 400 × 260 frame (x, y, width, height), its shadow included. A shoe or
 * a pack stands on y 222, as the drawings do, and every shoe is 330 units long, so shoes share one scale; a flat lay
 * fills its drawing's box. `words` marks a photo with words or the brand's mark on it, which a mirrored picture would
 * print backwards.
 */
export const productPhotos: Readonly<Record<string, { box: [number, number, number, number]; words?: true }>> = {
  "courtside-low-07": { box: [23, 61.8, 354, 178.2] },
  "courtside-low-07-sail": { box: [23, 61.3, 354, 178.7] },
  "halcyon-handball-79": { box: [23, 86, 354, 154] },
  "halcyon-matchday": { box: [23, 82.1, 354, 157.9] },
  "halcyon-set-point": { box: [23, 71, 354, 169] },
  "halcyon-terrace-78": { box: [23, 80, 354, 160] },
  "halcyon-terrace-78-black": { box: [23, 80.7, 354, 159.3] },
  "halcyon-trainer-82": { box: [23, 68.1, 354, 171.9] },
  "loma-baseline": { box: [23, 75.9, 354, 164.1] },
  "loma-breeze-5": { box: [23, 59.1, 354, 180.9] },
  "northpaw-ridge-lite": { box: [23, 49.9, 354, 190.1] },
  "northpaw-ridge-storm": { box: [23, 50.6, 354, 189.4] },
  "northpaw-ridge-xt": { box: [23, 51.4, 354, 188.6] },
  "rimside-aero-1-high": { box: [23, 14.5, 354, 225.5] },
  "rimside-aero-1-high-clay": { box: [23, 9.6, 354, 230.4] },
  "rimside-aero-1-low": { box: [23, 54.2, 354, 185.8] },
  "rimside-aero-1-low-saffron": { box: [23, 54.1, 354, 185.9] },
  "stillblock-boxy-tee": { box: [52.2, 16, 295.6, 236], words: true },
  "stillblock-court-01": { box: [23, 59.4, 354, 180.6], words: true },
  "stillblock-crew-socks": { box: [96.1, 22, 209.7, 200] },
  "stillblock-everyday-cap": { box: [68.3, 54, 253.5, 186], words: true },
  "stillblock-everyday-tee": { box: [78, 16, 243.9, 236], words: true },
  "stillblock-heavyweight-hoodie": { box: [92.9, 0, 214.1, 246], words: true },
  "stillblock-poplin-trouser": { box: [116, 7, 168, 254.1] },
  "stillblock-quick-wipes": { box: [69.5, 52, 261, 188], words: true },
  "stillblock-stain-spray": { box: [159.4, 14, 81.2, 226], words: true },
  "stillblock-straight-chino": { box: [135.1, 6, 129.8, 256] },
  "stillblock-studio-cargo": { box: [127.1, 6, 145.7, 256], words: true },
  "stillblock-suede-care-kit": { box: [140.4, 18, 163.2, 222], words: true },
  "tarn-scree": { box: [23, 41.7, 354, 198.3] },
  "velo-nine-7k": { box: [23, 46.7, 354, 193.3] },
  "velo-nine-9k": { box: [23, 55.9, 354, 184.1] },
  "velo-nine-9k-nightfall": { box: [23, 55.2, 354, 184.8] },
  "velo-nine-day-runner": { box: [23, 56.8, 354, 183.2] },
};
