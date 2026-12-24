// 浮線橘: one tachibana inside its own long leaves, which close in a circle, with two curling tendrils over it. Measured from frame 24 of
// the 1891 crest book; each side is the mean of the two printed ones.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { both, heartFruit, line, pair } from "./heart-tachibana.ts";

const motif = "tachibana";
const W = 2;
const white = (...marks: Mark[]): Region[] => pair(line(marks, W));
const sides = (ink: Region[], edge: Region): Part[] => [{ ink, edge }, { ink: ink.map((loop) => loop.map(mirrored)), edge: edge.map(mirrored) }];
const ground = both([[0, 91.6], [11.4, 89.6], [22.6, 81], [30.4, 70.4], [36.4, 58], [41, 44], [43.6, 30], [44.4, 16], [44, 0, 1], [0, 0, 1]]);
const lines = [
  white([20, 99, 1], [32, 89.6], [43.4, 79.6], [54.6, 66.6], [65, 49], [71.8, 30], [74.6, 12], [74.4, -10], [71, -30], [64, -47], [55, -60], [46, -71.6], [36, -81.6, 1]),
  white([8, 98.6, 1], [20.8, 89.8], [33.4, 79], [45, 66.6], [57, 49.4], [65, 30], [68, 12], [67, -14], [61.6, -34], [54, -48], [44.6, -60.6], [29.6, -79.4, 1]),
  white([9, -56, 1], [9, -85, 1]),
  white([9, -85, 1], [19.6, -82.4], [29.6, -79.4], [35.8, -82], [38.4, -92, 1]),
].flat();
const tendril: Region = smoothRun([
  [33.6, 0, 1], [36.4, 20], [35.6, 38], [30.4, 54.6], [21.6, 66.4], [10, 70.8], [3.4, 69], [1.1, 63.4], [2, 58], [5.4, 57], [8.4, 61.4], [16.4, 61.4], [24, 51],
  [28, 36], [28.6, 20], [26, 0, 1],
]);
const upright = both([[0, 47, 1], [9, 37.6], [17.6, 26], [23, 14], [25, 2, 1], [0, 0, 1]]);
const bud = both([[0, 12.6], [5.6, 10.4], [7.6, 4, 1], [0, 0, 1]]);
const side: Region = smoothRun([[80, 8.6, 1], [69, 12.4], [56, 11.6], [42, 6, 1], [44, -28, 1], [58, -26.6], [70, -17.6], [77.6, -5.6]]);
const outer: Region = smoothRun([[8, -52.4, 1], [14, -51.4], [20.6, -53.6], [23.6, -59], [20.4, -64.4], [12, -66.4], [6, -64, 1]]);
const middle = both([[0, -48.6], [5.8, -51.4], [7.8, -57], [5, -62.6], [0, -64]]);
const seed = both([[0, -53, 1], [2, -57.4], [0, -60.6]]);
const outerSeed: Region = smoothRun([[10.6, -62, 1], [12.6, -57.6], [17.6, -56.4], [16.4, -60.4]]);

export const fusenTachibanaBuild = (c: Builder): void => {
  c.precision(4);
  c.guideCircle(C0, R);
  c.group(() => {
    for (const loops of stacked([
      { ink: carve([disc([0, 0], R)], [ground, ...lines]) },
      ...sides([tendril], tendril),
      { ink: carve([upright], line([[0, 52, 1], [0, 2, 1]], W)), edge: upright },
      { ink: [bud], edge: bud },
      ...sides(carve([side], line([[76, 6.8, 1], [66, 0.4], [48, -9.6, 1]], W)), side),
      heartFruit(52, 9.6, -61, W, false),
      ...sides(carve([outer], [outerSeed]), outer),
      { ink: carve([middle], [seed]), edge: middle },
    ], W)) c.fill(motif, toPath(loops, { k: 1 }), "evenodd");
  });
};
