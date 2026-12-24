// 変わり橘菱: one tachibana upright in a lozenge of its own leaves, measured from frame 24 of the 1891 crest book, each side the mean of the two.
import type { Builder } from "../../construct/builder.ts";
import { carve, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stacked } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { both, heartFruit, line, pair } from "./heart-tachibana.ts";

const motif = "tachibana";
const W = 2;
const lozenge = both([[0, 78, 1], [25, 60], [50, 40.4], [74, 20], [96, 0, 1], [74, -19.6], [50, -39.6], [25, -59.4], [0, -78, 1]]);
const white = (...marks: Mark[]) => pair(line(marks, W));
const leaves = [
  white([-1, 81, 1], [8, 70.6], [21, 55.6], [35, 39.6], [47, 25], [57, 15], [66, 7], [74, -0.8, 1]),
  white([0, 72, 1], [4.8, 63.6], [13, 48.6], [20, 37.4], [28, 27], [38, 15.4], [48, 4.2], [59, -4.8, 1]),
  white([95, 8, 1], [86, 2], [74, -0.8], [59, -4.8], [46, -12], [33, -22.6], [20, -37], [12, -49.6], [6, -62, 1]),
  white([92, -5.6, 1], [77, -13.4], [60, -24], [43, -35.6], [25, -48.6], [6, -62, 1]),
  white([5.5, -27, 1], [6, -62, 1]),
  white([6, -62, 1], [20, -67.8, 1]),
].flat();
const upright = both([[0, 53.4, 1], [5.6, 49.4], [10.4, 42], [14.4, 32], [17.2, 22], [18, 14, 1], [0, 14, 1]]);
const bud = both([[0, 28.6], [6.4, 26.8], [9, 23, 1], [5, 18], [0, 15.4, 1]]);

export const kawariTachibanaBishiBuild = (c: Builder): void => {
  c.precision(4);
  c.guideCircle(C0, R);
  c.group(() => {
    for (const loops of stacked([
      { ink: carve([lozenge], leaves) },
      { ink: carve([upright], line([[0, 56, 1], [0, 20, 1]], W)), edge: upright },
      { ink: [bud], edge: bud },
      heartFruit(38, 23, -32, W),
    ], W)) c.fill(motif, toPath(loops, { k: 1 }), "evenodd");
  });
};
