import { arcTo, bowedArc, carve, mirrored, reversedRun, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

export interface RadishLeafOptions extends PartOptions {
  /** Lobes on each side, below the round end. Defaults to 3. */
  lobes?: number;
  /** Pointed teeth along each lobe's edge. Defaults to 4. */
  teeth?: number;
  /** Close the leaf in a point instead of a round end. */
  pointed?: boolean;
  /** Full width divided by the length from foot to tip. Defaults to .6. */
  width?: number;
}

/** The height of the last notch, where the round end begins. */
const NECK = .28;
/** How far a tooth's edge sags, as a part of the tooth's width. */
const SAG = .16;

/** The frill of one lobe: its arc is stepped into equal parts, and each part is a shallow arc that sags inwards, so that the parts meet in points on the lobe's own arc. */
export function toothed(lobe: Piece, teeth: number): Piece[] {
  if (lobe.t !== "A") throw new Error("leaf-radish: a lobe must be an arc");
  const at = (i: number): V => [lobe.c[0] + lobe.r * Math.cos(lobe.a0 + ((lobe.a1 - lobe.a0) * i) / teeth), lobe.c[1] + lobe.r * Math.sin(lobe.a0 + ((lobe.a1 - lobe.a0) * i) / teeth)];
  const inward = lobe.a1 > lobe.a0 ? 1 : -1;

  return Array.from({ length: teeth }, (_, i) => {
    const from = at(i);
    const to = at(i + 1);

    return bowedArc(from, to, inward * SAG * Math.hypot(to[0] - from[0], to[1] - from[1]));
  });
}

/** The leaf's outline and its veins, from the foot at (0, -.5) to the tip at (0, .5). */
export function radishLeafInk(lobes: number, width: number, paper: number, teeth = 4, pointed = false): Region[] {
  if (!Number.isInteger(teeth) || teeth < 2 || teeth > 8) throw new Error("leaf-radish: two to eight teeth on a lobe");
  if (!Number.isInteger(lobes) || lobes < 1 || lobes > 6) throw new Error("leaf-radish: one to six lobes on a side");
  if (!Number.isFinite(width) || width <= 0 || width > .8) throw new Error("leaf-radish: width must be between zero and .8");
  const notch = .3 * width;
  const bow = .2 * width;
  const step = (NECK + .5) / lobes;
  const notches: V[] = Array.from({ length: lobes + 1 }, (_, i): V => [i === 0 ? 0 : notch, -.5 + step * i]);
  const side: Piece[] = notches.slice(1).map((to, i) => bowedArc(notches[i], to, -bow));
  // The round end is one arc through the last two notches and the tip, about a centre on the midrib.
  const centre = (.25 - notch * notch - NECK * NECK) / (1 - 2 * NECK);
  const end = arcTo({ c: [0, centre], r: .5 - centre }, [notch, NECK], [-notch, NECK], true);
  const frill = side.flatMap((lobe) => toothed(lobe, teeth));
  // A pointed leaf closes in two arcs that meet at the tip, in place of the round end.
  const point = toothed(bowedArc([notch, NECK], [0, .5], -bow / 2), teeth);
  const outline: Region = pointed
    ? [...frill, ...point, ...reversedRun([...frill, ...point].map(mirrored))]
    : [...frill, ...toothed(end, teeth), ...reversedRun(frill.map(mirrored))];
  const reach = .62 * (notch + bow);
  // The midrib starts below the foot, so that it opens the outline there.
  const veins: Region[] = [thickSeg([0, -.5 - 2 * paper], [0, .5 - .1], paper)];
  for (let i = 0; i < lobes; i += 1) {
    const from: V = [0, -.5 + step * (i + .25)];
    const to: V = [reach, -.5 + step * (i + .25) + reach * .8];
    veins.push(thickSeg(from, to, paper), thickSeg([-from[0], from[1]], [-to[0], to[1]], paper));
  }

  return carve([outline], veins);
}

/** Size is the length from the foot to the tip. */
export const leafRadish = definePart<RadishLeafOptions>({
  id: "leaf-radish",
  name: { en: "Lobed radish leaf", ja: "切れ込みのある大根の葉" },
  description: {
    en: "Lobes with a frill of small pointed teeth stand on both sides of a midrib and close in a round toothed end. A side vein runs into each lobe.",
    ja: "主脈の両側に、縁に小さなとがった刻みのある裂片を並べ、先も刻みのある丸い形で閉じます。裂片ごとに葉脈を一本入れます。",
  },
  families: ["daikon"],
  sources: [{ frame: 20, page: "L", row: 2, col: 4, label: "ちがひ大根" }, { frame: 20, page: "L", row: 3, col: 4, label: "ワリだいこん" }],
  sampleSize: 150,
  sampleOptions: { motif: "radish" },
  build(c, centre, turn, size, { motif, keyline, lobes = 3, teeth = 4, pointed = false, width = .6, paper = PAPER }) {
    fillPart(c, motif, radishLeafInk(lobes, width, paper / size, teeth, pointed), { k: size, at: centre, turn }, keyline);
  },
});

export default leafRadish;
