import type { Builder } from "../../construct/builder.ts";
import { circleThrough, disc, mirrored, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const W = 2;
const leaf = both([
  [0, 95, 1], [27, 82], [51, 61], [66, 33], [69, 3], [65, -20], [35, -45], [0, -49, 1],
]);
const vein = (a: V, b: V, radius: number, near: V): Region => {
  const arc = shortArc(circleThrough(a, b, radius, near), a, b);
  if (arc.t !== "A") throw new Error("Expected a curved vein");
  return thickArc(arc.c, arc.r, W, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
};
const veins = [
  vein([4, 74], [63, 54], 80, [15, -6]),
  vein([6, 61], [68, 9], 75, [3, -10]),
  vein([10, 43], [73, -2], 74, [5, -23]),
  vein([11, 38], [40, 5], 54, [-15, -11]),
  vein([7, 16], [59, -17], 67, [1, -52]),
  vein([5, 8], [47, -30], 64, [-14, -58]),
  vein([2, -7], [41, -26], 67, [-7, -75]),
  vein([3, -26], [42, -34], 80, [6, -105]),
  vein([5, -33], [32, -45], 48, [42, 10]),
];
const blade = smoothRun([[10, 59, 1], [29, 42], [45, 17], [54, -15, 1], [35, 2], [16, 29]]);
const lower = smoothRun([[9, 14, 1], [28, 6], [48, -10], [62, -25, 1], [39, -25], [17, -9]]);
const foot = smoothRun([[11, -46, 1], [27, -33], [48, -23], [61, -19, 1], [67, -10], [80, -8], [90, -16], [92, -27], [84, -42], [63, -51], [38, -53], [22, -51]]);
const curl = line([[65, -10, 1], [60, -22], [62, -31], [70, -36], [78, -33], [80, -26], [76, -22], [70, -22, 1]], W);
const stem = smoothRun([[42, -47, 1], [42, -65], [25, -89, 1], [36, -86, 1], [49, -65], [50, -47, 1]]);
const tendril = smoothRun([[3, -71, 1], [11, -80], [16, -81], [19, -75, 1], [17, -70], [21, -67], [26, -70], [26, -77], [18, -87], [3, -91, 1]]);
const bud = both([[0, 95, 1], [10, 77], [15, 48], [12, 24], [5, 4], [4, -18], [6, -32], [12, -41, 1], [0, -48, 1]]);
const flower = both([[0, -41, 1], [9, -51, 1], [14, -52], [20, -58, 1], [10, -65, 1], [0, -76, 1]]);

export const wariTachiAoiBuild = (c: Builder): void => {
  c.precision(3);
  const rim = disc([0, 0], R);
  const field = disc([0, 0], 92);
  const pair = (loops: Region[]) => [...loops, ...loops.map((loop) => loop.map(mirrored))];
  const parts = stacked([
    solid(leaf, pair(veins)), solid(stem), solid(stem.map(mirrored)),
    solid(tendril), solid(tendril.map(mirrored)),
    solid(blade), solid(blade.map(mirrored)), solid(lower), solid(lower.map(mirrored)),
    solid(foot, curl), solid(foot.map(mirrored), curl.map((loop) => loop.map(mirrored))),
    solid(bud), solid(flower, [disc([0, -58], 5)]),
  ], W);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 92);
  c.fill("hollyhock", toPath([rim, field], { k: 1 }), "evenodd");
  for (const part of parts) c.fill("hollyhock", toPath(part, { k: 1 }), "evenodd");
};
