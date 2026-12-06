import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, circleThrough, disc, mirrored, reversedRun, rotated, seg, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf, lobeDiscs } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const arc = (from: V, to: V, radius: number, near: V) => shortArc(circleThrough(from, to, radius, near), from, to);

const aoiPosition = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

/**
 * けん三ッあふひ (frame 36, left page, first row, second column from the right), in hundredths of the leaf tips' reach: the leaf's tip
 * 57 above the point between its curls, a lobe of radius 27, six veins a side, and that point 43 from the middle.
 */
const LEAF: BookLeaf = { tip: 57, lobe: { c: [22, 10], r: 27 }, curl: { c: [9.5, 0], r: 6 }, bud: { low: 5, high: 51, half: 5 }, veins: [15, 35, 55, 75, 95, 120], blade: { share: 0.22, from: 6 } };
const OUT = 43;
const K = R / (OUT + LEAF.tip);
/** A stalk runs this far past the foot of the notch, into the leaf's ink. */
const STALK_LAP = 1;
/** The leaves either side of a blade, in degrees from it. */
const BESIDE = [-60, 60];

export function kenMitsuAoiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(6, 0, R);
  const half = [
    arc([3.25, 12], [23, 76], 86, [87, 25]),
    arc([23, 76], [0, 94], 54, [32, 120]),
  ];
  const blade = [...half, ...reversedRun(half.map(mirrored)), seg([-3.25, 12], [3.25, 12])];
  const parts = bookLeaf(LEAF, WEIGHT.hair / K);
  // The stalk ends at the foot of the notch between the lobes; a blade stops a white line short of the leaves either side of it.
  const stalk = thickSeg([0, 11.8], [0, (OUT + parts.notch) * K + STALK_LAP], 4.25);
  const lobes = BESIDE.flatMap((turn) => lobeDiscs(parts, OUT, K, WEIGHT.hair).map((region) => region.map((piece) => rotated(piece, -turn * DEG))));
  const cutBlade = carve([blade], lobes);
  for (const turn of [0, 120, 240]) {
    c.fill("hollyhock", toPath([stalk], { k: 1, turn }));
    fillBookLeaf(c, parts, { k: K, at: aoiPosition(turn, OUT * K), turn });
    c.fill("sword", toPath(cutBlade, { k: 1, turn: turn + 60 }));
  }
  c.fill("hollyhock", toPath([disc([0, 0], 12.6)], { k: 1 }));
}
