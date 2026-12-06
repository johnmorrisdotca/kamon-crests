// 六つ葵車, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, first row, first column from
// the right: 六ッ葵車). The unit is the cell's: the leaf tips stand 97 from the middle.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, thickSeg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf, lobeDiscs } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

/**
 * The leaf: its tip 33.5 above the point between its curls, a bud that stops short of the tip, five veins a side, evenly spread. The
 * book's lobes, about 19 in radius, touch their neighbours'; they are struck 18, so that a white line parts one leaf from the next.
 */
const LEAF: BookLeaf = { tip: 33.5, lobe: { c: [17.5, 4.5], r: 18 }, curl: { c: [8.5, -1], r: 5 }, bud: { low: 4, high: 29, half: 4.5 }, veins: [22, 45, 68, 92, 120], blade: { share: 0.22, from: 6 } };
/** The point between a leaf's curls stands this far from the middle. */
const OUT = 63.5;
const K = R / (OUT + LEAF.tip);

const aoiLocation = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

export function mutsuAoiGurumaBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(6, 0, R);
  const parts = bookLeaf(LEAF, WEIGHT.hair / K);
  // Two thin spokes run from the round middle to each leaf's curls, and end on its lobes' own circles: no second circle is struck for them.
  const spokes = carve([thickSeg([-6.7, 13.9], [-11.5, 51], 2.45), thickSeg([6.7, 13.9], [11.5, 51], 2.45)], lobeDiscs(parts, OUT, K, 0));
  for (const turn of [0, 60, 120, 180, 240, 300]) {
    c.fill("hollyhock", toPath(spokes, { k: 1, turn }));
    fillBookLeaf(c, parts, { k: K, at: aoiLocation(turn, OUT * K), turn });
  }
  c.fill("hollyhock", toPath([disc([0, 0], 16)], { k: 1 }));
}
