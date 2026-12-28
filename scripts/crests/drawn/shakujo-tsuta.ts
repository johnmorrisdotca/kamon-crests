import type { Builder } from "../../construct/builder.ts";
import { mirrored, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both } from "./heart-tachibana.ts";

const outside = both([
  [0, 69, 1], [14, 74], [19, 73, 1], [33, 81], [43, 81], [48, 77, 1],
  [61, 77], [71, 66, 1], [81, 57], [85, 45, 1], [91, 36], [92, 24, 1],
  [97, 16], [97, 3, 1], [94, -9], [88, -15, 1], [85, -25], [77, -30, 1],
  [70, -39], [55, -39, 1], [49, -51], [43, -54, 1], [37, -65], [23, -72],
  [15, -72, 1], [10, -79], [0, -82],
]);
const upper = smoothRun([
  [6, 48], [10, 57], [17, 59, 1], [25, 65], [34, 65], [39, 63, 1],
  [45, 64], [50, 59, 1], [58, 54], [58, 42, 1], [46, 41], [39, 36, 1],
  [32, 40], [19, 38, 1], [11, 42],
]);
const side = smoothRun([
  [36, 28, 1], [45, 29], [50, 27, 1], [60, 28], [68, 24, 1],
  [75, 21], [76, 14, 1], [80, 9], [79, 1, 1], [75, -2], [75, -8, 1],
  [68, -14], [62, -15, 1], [57, -23], [50, -24, 1], [49, -15], [45, -8, 1],
  [43, 2], [37, 7, 1], [38, 19],
]);
const curl = smoothRun([
  [16, 17], [20, 15], [23, 9], [23, 5, 1], [30, -1], [32, -10, 1],
  [37, -15], [38, -23], [33, -28], [26, -25], [20, -18], [20, -12, 1],
  [15, -8], [14, -2], [16, 4, 1], [13, 11],
]);
const staff = both([
  [0, 35, 1], [7, 26, 1], [4, 19], [5, 9], [8, 1], [5, -6, 1],
  [8, -12], [7, -18, 1], [11, -29], [23, -44, 1], [20, -51], [15, -52, 1],
  [10, -58], [4, -58, 1], [0, -61],
]);

export const shakujoTsutaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const right = [upper, side, curl];
  const openings = [...right, ...right.map((loop) => loop.map(mirrored)), staff];
  c.fill("ivy", toPath([outside, ...openings].map(clockwiseOutline), { k: 1 }), "evenodd");
};
