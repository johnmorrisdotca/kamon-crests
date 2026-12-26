import type { Builder } from "../../construct/builder.ts";
import { disc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const vein = (...marks: Mark[]) => {
  if (marks.length !== 2) return line(marks, 1.8);
  const [[x, y], [a, b]] = marks;
  return [thickSeg([x, y], [a, b], 1.8), disc([a, b], 0.9)];
};

export const mitsuOiKajiNoHaBuild = (c: Builder): void => {
  const blade = smoothRun([
    [71, 51, 1], [68, 62], [60, 68], [53, 70, 1], [48, 80], [41, 85], [34, 85], [29, 81], [30, 74, 1],
    [25, 75], [19, 82], [12, 87], [5, 88, 1], [-5, 93], [-16, 89], [-20, 83], [-15, 78, 1],
    [-22, 79], [-32, 80], [-40, 76, 1], [-50, 74], [-58, 69, 1], [-68, 64], [-75, 56], [-76, 48],
    [-73, 42], [-69, 38], [-61, 37, 1], [-55, 34], [-48, 35, 1], [-38, 33], [-30, 36, 1], [-25, 35], [-22, 36], [-21, 33], [-24, 31],
    [-29, 30], [-31, 27], [-30, 23], [-23, 20], [-17, 20, 1], [-10, 15], [-1, 16], [5, 20, 1], [13, 20], [22, 25], [29, 35, 1],
    [34, 37], [38, 31], [45, 31], [51, 35, 1], [59, 37], [67, 43, 1],
  ]);
  const ribs = [
    ...vein([72, 50, 1], [43, 60], [13, 66], [-25, 65], [-52, 60], [-73, 54, 1]),
    ...vein([53, 57, 1], [47, 71], [37, 80, 1]), ...vein([48, 69, 1], [39, 72, 1]), ...vein([50, 65, 1], [41, 66, 1]),
    ...vein([61, 54.3, 1], [62, 63, 1]),
    ...vein([24, 64.5, 1], [9, 76], [-12, 86, 1]), ...vein([14, 72.5, 1], [15, 82, 1]), ...vein([5, 78, 1], [3, 86, 1]),
    ...vein([-5, 83, 1], [-7, 88, 1]), ...vein([14, 72.5, 1], [-12, 72, 1]),

    ...vein([-22, 65, 1], [-33, 74, 1]), ...vein([-36, 63, 1], [-47, 71, 1]),
    ...vein([-49, 60.7, 1], [-60, 65, 1]), ...vein([-61, 57.7, 1], [-70, 59, 1]),
    ...vein([-9, 66.4, 1], [-15, 54], [-26, 43, 1]), ...vein([-24, 65, 1], [-31, 52], [-44, 40, 1]),
    ...vein([-37, 63, 1], [-46, 49], [-58, 39, 1]), ...vein([-50, 60, 1], [-58, 49], [-69, 44, 1]),
    ...vein([-62, 57.4, 1], [-71, 49, 1]),
    ...vein([28, 63.6, 1], [17, 47], [2, 32], [-11, 21, 1]),
    ...vein([19, 49.5, 1], [-3, 54, 1]), ...vein([11, 40.4, 1], [-15, 45, 1]),
    ...vein([2, 32, 1], [-16, 35, 1]), ...vein([-6, 25, 1], [-18, 28, 1]),
    ...vein([21, 52.1, 1], [17, 37, 1]), ...vein([11, 40.4, 1], [7, 30], [1, 24, 1]),
    ...vein([54, 56.7, 1], [48, 47], [40, 36, 1]), ...vein([48, 47, 1], [38, 52, 1]),
    ...vein([48, 47, 1], [52, 42, 1]),
  ];
  const stalk = smoothRun([[68, 55, 1], [75, 53], [78, 48], [76, 42], [71, 40], [65, 43], [63, 48]]);
  const ink = stacked([solid(blade, ribs), solid(stalk)], 1.8).flat();
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("paper-mulberry", toPath(ink.map(clockwiseOutline), { k: 1, turn }), "evenodd");
};
