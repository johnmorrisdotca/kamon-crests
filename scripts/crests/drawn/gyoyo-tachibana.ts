// 杏葉橘: one tachibana at the foot of a circle of large pointed leaves, two buds facing each other at the top. Measured from frame 25 of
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
const sky = both([
  [0, 120, 1], [70, 120, 1], [43.4, 85.8, 1], [37.6, 69], [33.6, 55], [32.2, 44], [32.4, 34, 1], [30.4, 35.6, 1], [30.2, 44], [29.8, 55], [30.4, 66], [32.6, 76, 1], [6, 76, 1], [5, 69, 1], [0, 69, 1],
]);
const arch = (half: Mark[]): Region[] => line([...half.slice(1).map(([x, y, corner]): Mark => [-x, y, corner]).reverse(), ...half], W);
const leaves = [
  arch([[0, 68.8], [8, 66.8], [15, 60], [20.4, 50.4], [25.6, 40.6, 1]]),
  arch([[0, 58.4], [9, 54.8], [19, 46], [28, 38], [35.6, 30], [40.6, 20], [42.2, 8], [40, -12, 1]]),
  white([45.4, 90, 1], [46.6, 74], [49, 59], [52.2, 42.6], [55.6, 26, 1]),
  white([88, 49, 1], [78, 43.4], [67, 35.6], [55.6, 26], [47, 15.6], [42.2, 6, 1]),
  white([82, 45.4, 1], [80.8, 36], [77.6, 22], [73, 7], [67.6, -8, 1]),
  white([98, -18.6, 1], [88, -14.4], [78, -10.4], [67.6, -8], [55, -8.4], [40, -13, 1]),
  white([98, -18.6, 1], [88, -20.6], [78, -24], [68, -28.8], [48, -42, 1]),
  white([3.4, 57, 1], [5.4, 40], [5.6, 24], [5.4, 10, 1]),
].flat();
const bud: Region = smoothRun([
  [7, 94, 1], [17, 91], [27, 88], [33.8, 83.6], [35.2, 79], [31, 74.6], [24, 71.4], [15, 70], [6.4, 70.2], [2.6, 73.6], [3.4, 80], [10.4, 85, 1], [9.6, 89.6],
]);
const petals = [line([[2, 80.6, 1], [6, 84.4], [12.4, 86], [19.6, 85.2], [25.4, 82], [27.6, 77.6, 1]], W), line([[12.6, 86, 1], [13, 77.6, 1]], W)].flat();
const upright = both([[0, 21.6, 1], [8.6, 13.4], [14.6, 4], [18, -8, 1], [18, -20, 1], [0, -20, 1]]);
const calyx = [
  arch([[0, -74], [5.6, -76.6], [8, -83.6], [8, -99, 1]]),
  white([7.4, -80.6, 1], [13, -78.4], [18.6, -80.8], [20.8, -87], [20.4, -99, 1]),
].flat();

export const gyoyoTachibanaBuild = (c: Builder): void => {
  c.precision(4);
  c.guideCircle(C0, R);
  c.group(() => {
    for (const loops of stacked([
      { ink: carve([disc([0, 0], R)], [sky, ...leaves]) },
      ...sides(carve([bud], petals), bud),
      { ink: carve([upright], line([[0, 26, 1], [0, -18, 1]], W)), edge: upright },
      heartFruit(52.4, -8, -96, W, calyx),
    ], W)) c.fill(motif, toPath(loops, { k: 1 }), "evenodd");
  });
};
