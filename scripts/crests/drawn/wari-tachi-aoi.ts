import type { Builder } from "../../construct/builder.ts";
import { circleThrough, disc, mirrored, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const W = 2;
const leaf = both([
  [0, 95, 1], [27, 82], [51, 61], [65, 33], [69, 3], [65, -20], [35, -41], [0, -37, 1],
]);
const vein = (a: V, b: V, radius: number, near: V): Region => {
  const arc = shortArc(circleThrough(a, b, radius, near), a, b);
  if (arc.t !== "A") throw new Error("Expected a curved vein");
  return thickArc(arc.c, arc.r, W, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
};
// The shorter veins run into the blades and the rolls so each junction has one cut.
const veins = [
  vein([4, 74], [63, 54], 80, [15, -6]),
  vein([6, 61], [73, -2], 75, [3, -10]),
  vein([10, 43], [73, -11], 74, [5, -23]),
  vein([11, 38], [40, 5], 54, [-15, -11]),
  vein([7, 20], [20, 7], 34, [1, -22]),
  vein([4, 4], [18, -7], 45, [-14, -32]),
  vein([2, -11], [33, -23], 60, [-7, -75]),
  vein([3, -25], [42, -34], 80, [6, -105]),
  vein([3, -30], [16, -39], 48, [42, 10]),
];
const blade = smoothRun([[10, 59, 1], [29, 42], [45, 17], [61, -21, 1], [35, 2], [16, 29]]);
const lower = smoothRun([[7, 16, 1], [28, 6], [48, -10], [62, -25, 1], [40, -25], [18, -7]]);
// The rolls and the foot of the bud share one lower edge above the flower.
const bud = both([
  [0, 95, 1], [10, 77], [15, 48], [12, 24], [5, 4], [4, -18], [6, -32], [11, -39, 1],
  [27, -30], [48, -22], [61, -18, 1], [67, -10], [80, -8], [90, -16], [91, -27],
  [83, -42], [63, -51], [38, -53], [22, -50], [9, -43], [0, -38, 1],
]);
const curl = line([[65, -10, 1], [60, -22], [62, -31], [70, -36], [78, -33], [80, -26], [76, -22], [70, -22, 1]], W);
const stem = smoothRun([[42, -47, 1], [42, -65], [25, -89, 1], [36, -86, 1], [49, -65], [50, -47, 1]]);
const tendril = smoothRun([[3, -71, 1], [11, -80], [16, -81], [19, -75, 1], [17, -70], [21, -67], [26, -70], [26, -77], [18, -87], [3, -91, 1]]);
const flower = both([[0, -41, 1], [9, -51, 1], [14, -52], [20, -58, 1], [10, -65, 1], [0, -76, 1]]);

export const wariTachiAoiBuild = (c: Builder): void => {
  c.precision(3);
  const rim = disc([0, 0], R);
  const field = disc([0, 0], 92);
  const parts = stacked([
    solid(leaf, pair(veins)), solid(stem), solid(stem.map(mirrored)),
    solid(tendril), solid(tendril.map(mirrored)),
    solid(blade), solid(blade.map(mirrored)), solid(lower), solid(lower.map(mirrored)),
    solid(bud, pair(curl)), solid(flower, [disc([0, -58], 5)]),
  ], W);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 92);
  for (const part of [[rim, field], ...parts]) {
    c.fill("hollyhock", toPath(part.map(clockwiseOutline), { k: 1 }), "evenodd");
  }
};
