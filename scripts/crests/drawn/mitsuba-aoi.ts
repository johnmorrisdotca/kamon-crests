// 三つ葉葵 as the 1892 crest book draws it (伊呂波分新撰紋帳, frame 37, right page, first row, first column from the right: 三ッあふひ):
// three hollyhock leaves a third of a turn apart, their tips outward and their notches toward a round middle, a short stalk from the
// middle to each notch. Units are hundredths of the tips' reach from the middle.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, disc, thickSeg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

/** The leaf: its tip 63 above the point between its curls, a lobe of 27, a curl of 5, a bud and seven pointed blades a side. */
const LEAF: BookLeaf = { tip: 63, lobe: { c: [21, 7], r: 27 }, curl: { c: [12, 0], r: 5 }, bud: { low: 7, high: 51, half: 6 }, veins: [2, 16, 36, 52, 68, 86, 104], blade: { share: 0.22, from: 4 } };
/** How far the point between a leaf's curls stands from the middle. */
const OUT = 37;
/** The round middle, and the stalk's width. */
const MIDDLE = 15;
const STALK = 3;
/** A stalk runs this far past the foot of the notch, into the leaf's ink. */
const STALK_LAP = 1;

const at = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

/** Draws the three leaves so that their tips reach `reach` on the page. */
export function mitsubaAoiBuild(c: Builder, reach: number): void {
  const k = reach / (OUT + LEAF.tip);
  const parts = bookLeaf(LEAF, WEIGHT.hair / k);
  c.precision(3);
  c.guideCircle(C0, reach);
  c.guideSpokes(6, 0, reach);
  const stalk = thickSeg([0, (MIDDLE - STALK_LAP) * k], [0, (OUT + parts.notch) * k + STALK_LAP], STALK * k);
  c.fill("hollyhock", toPath([disc([0, 0], MIDDLE * k)], { k: 1 }));
  for (const turn of [0, 120, 240]) c.fill("hollyhock", toPath([stalk], { k: 1, turn }));
  for (const turn of [0, 120, 240]) fillBookLeaf(c, parts, { k, at: at(turn, OUT * k), turn });
}
