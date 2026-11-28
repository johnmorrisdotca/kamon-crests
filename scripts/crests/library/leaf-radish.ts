import { arcTo, bowedArc, carve, mirrored, reversedRun, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

export interface RadishLeafOptions extends PartOptions {
  /** Round lobes on each side, below the round end. Defaults to 3. */
  lobes?: number;
  /** Full width divided by the length from foot to tip. Defaults to .6. */
  width?: number;
}

/** The height of the last notch, where the round end begins. */
const NECK = .28;

/** The leaf's outline and its veins, from the foot at (0, -.5) to the tip at (0, .5). */
export function radishLeafInk(lobes: number, width: number, paper: number): Region[] {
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
  const outline: Region = [...side, end, ...reversedRun(side.map(mirrored))];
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
    en: "Round lobes stand on both sides of a midrib and close in a round end. A side vein runs into each lobe.",
    ja: "主脈の両側に丸い裂片を並べ、先を丸く閉じます。裂片ごとに葉脈を一本入れます。",
  },
  families: ["daikon"],
  sources: [{ frame: 20, page: "L", row: 2, col: 4, label: "ちがひ大根" }],
  sampleSize: 150,
  sampleOptions: { motif: "radish" },
  build(c, centre, turn, size, { motif, keyline, lobes = 3, width = .6, paper = PAPER }) {
    fillPart(c, motif, radishLeafInk(lobes, width, paper / size), { k: size, at: centre, turn }, keyline);
  },
});

export default leafRadish;
