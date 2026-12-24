// 向かい橘菱: two tachibana tip to tip in a lozenge of long leaves, measured from frame 24 of the 1891 crest book. One quarter is the
// mean of the four printed ones and is drawn four times.
import type { Builder } from "../../construct/builder.ts";
import { carve, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { both, heartFruit, line, pair } from "./heart-tachibana.ts";

const motif = "tachibana";
const W = 2;
const half = (loop: Region): Region => loop.map((piece) => rotated(piece, Math.PI));
const twice = ({ ink, edge }: Part): Part[] => [{ ink, edge }, { ink: ink.map(half), edge: edge && half(edge) }];
const white = (...marks: Mark[]): Region[] => { const right = pair(line(marks, W)); return [...right, ...right.map(half)]; };
const lozenge = smoothRun([[0, 78, 1], [96, 0, 1], [0, -78, 1], [-96, 0, 1]]);
const leaves = [
  white([92.4, 0, 1], [80, -6.6], [66, -16], [50, -29.6], [34, -43], [20, -54.8], [11.6, -61.9, 1]),
  white([86, 0, 1], [72, -4], [60, -10], [50, -17.4], [40, -27], [28, -38, 1]),
  white([47.6, 0, 1], [38, -3], [30, -7.4], [22, -14, 1]),
  white([47.6, 0, 1], [40.4, -9], [28, -23, 1]),
  white([4.4, -50, 1], [4.4, -66, 1]),
  white([4.4, -66, 1], [11.6, -61.9], [23, -60.6, 1]),
  white([0, 0, 1], [7.4, -4.6], [13.4, -14, 1]),
  white([0, 0, 1], [0, -14, 1]),
].flat();
const sides = pair(line([[45, 22, 1], [49.2, 11], [50.6, 0], [49.2, -11], [45, -22, 1]], W));
const bud = both([[0, -7.4], [3, -8.6], [4.4, -13, 1], [0, -16, 1]]);

export const mukaiTachibanaBishiBuild = (c: Builder): void => {
  c.precision(4);
  c.guideCircle(C0, R);
  c.group(() => {
    for (const loops of stacked([
      { ink: carve([lozenge], [...leaves, ...sides]) },
      ...twice({ ink: [bud], edge: bud }),
      ...twice(heartFruit(32, -9.4, -54, W)),
    ], W)) c.fill(motif, toPath(loops, { k: 1 }), "evenodd");
  });
};
