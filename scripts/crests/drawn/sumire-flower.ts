// 菫: one violet seen from the front, over a tall leaf and two broad ones. Measured from frame 44 of the 1891 crest book; each side is the
// mean of the two printed ones.
import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Part } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";

const motif = "violet";
const k = 0.893;
const W = 2.4;

const flower = both([[0, 76.2], [7.4, 74.6], [12.2, 70.8], [14.4, 66.6, 1], [20.6, 66.2], [26.8, 63], [30.4, 57.4], [30.4, 51.4], [27.4, 46.6], [22, 43.8, 1], [20.2, 37.8], [15.6, 33.8], [9, 32.4], [3.4, 33.2], [0, 35.2, 1]]);
const smile = line([[-14.6, 55.6, 1], [-7.6, 51.8], [0, 50.6], [7.6, 51.8], [14.6, 55.6, 1]], W);
const middle = both([[0, 40, 1], [2, 37, 1], [6.6, 28], [11.4, 17], [15, 3], [16.6, -10], [16.4, -22], [14.4, -36], [9, -51], [4.2, -58.6, 1], [0, -58.6, 1]]);
const foot = both([[0, -58, 1], [4.2, -58.6, 1], [6.4, -62.2], [9.6, -64.2], [14, -63], [18.6, -60.6], [22, -60.6, 1], [22.6, -64.6, 1], [16, -68.2], [10.2, -72.6], [8.3, -79, 1], [7.9, -87, 1], [0, -87, 1]]);

/** The stalk from the flower down behind the leaf, with the small three-toothed leaf that forks from it. */
const stalk: Region = smoothRun([
  [24, 54, 1], [32, 49.8], [38.6, 43.4], [43.4, 36.8, 1], [50, 39.4], [57, 45.6], [62.8, 54], [65, 62.6], [66.6, 71.4, 1], [70, 66.4], [73.2, 62.6, 1], [78.2, 67.6], [82, 76, 1],
  [83, 67.4], [82.6, 60, 1], [92, 59.6, 1], [85, 53], [72, 48.6], [58.6, 39.6], [44.6, 30.6, 1], [46.6, 18], [47.4, 4], [46.6, -26, 1],
  [39.4, -30, 1], [40.8, -6], [40.6, 9], [38.6, 24], [34.4, 37], [27, 47, 1],
]);
const leaf: Region = smoothRun([
  [90.2, 14.8, 1], [83.6, 3.4], [62.6, -9.4], [40.6, -22.7], [27.4, -36.6], [20.8, -55], [22.2, -64.2, 1],
  [44, -63.4], [63.6, -55.2], [77.4, -41.6], [84.6, -23], [88.2, -3],
]);
const rib = line([[20.6, -64, 1], [41, -46.6], [58.4, -32.6], [73.4, -17.6], [82.8, -2.4, 1]], W);
const side = (parts: Part[]): Part[] => parts.map(({ ink, edge }) => ({ ink: ink.map((loop) => loop.map(mirrored)), edge: edge?.map(mirrored) }));

export const sumireBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    const right: Part[] = [{ ink: [stalk], edge: stalk }, { ink: carve([leaf], rib), edge: leaf }];
    const parts: Part[] = [
      { ink: carve([middle], line([[0, 60, 1], [0, -80, 1]], W)), edge: middle }, ...right, ...side(right),
      { ink: [foot], edge: foot }, { ink: carve([flower], smile), edge: flower },
    ];
    for (const loops of stacked(parts, W)) c.fill(motif, toPath(loops, { k, at: [0, -6 * k] }), "evenodd");
  });
};
