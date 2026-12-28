import type { Builder } from "../../construct/builder.ts";
import { carveWhere, disc, inside, mirrored, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";

const W = 2;
const vein = (...marks: Mark[]) => line(marks, W);

export const wariKajiNoHaBuild = (c: Builder): void => {
  const half = smoothRun([
    [0, 98, 1], [2, 88], [7, 77, 1], [6, 69], [8, 62], [14, 56, 1], [15, 49], [19, 43], [26, 40, 1],
    [29, 34], [34, 30], [43, 26], [49, 21, 1], [38, 22], [29, 23], [21, 20], [13, 17], [8, 12], [3, 7], [1, 0, 1],
    [6, -5], [10, -13, 1], [17, -17], [22, -23, 1], [28, -25], [34, -27], [33, -31, 1], [24, -30], [17, -29],
    [10, -31], [4, -35], [1, -40, 1], [6, -47], [8, -54], [15, -59, 1], [19, -66], [26, -70], [34, -73, 1], [16, -75], [1, -72, 1], [1, -99, 1], [101, -94, 1], [101, 98, 1],
  ]);
  const cuts = [
    ...vein([25, 84, 1], [39, 79], [62, 78, 1]), ...vein([33, 72, 1], [49, 67], [77, 66, 1]),
    ...vein([40, 58, 1], [59, 53], [87, 51, 1]), ...vein([47, 45, 1], [62, 40], [92, 37, 1]),
    ...vein([98, -11, 1], [83, 5], [67, 13], [55, 16, 1]), ...vein([81, 7, 1], [76, 23, 1]),
    ...vein([84, -57, 1], [70, -28], [50, -9], [30, 1], [10, 6, 1]),
    ...vein([65, -23, 1], [66, -10], [64, 2, 1]), ...vein([52, -11, 1], [50, 7, 1]),
    ...vein([40, -4, 1], [36, 12, 1]), ...vein([28, 1, 1], [20, 13, 1]),
    ...vein([66, -23, 1], [45, -23, 1]), ...vein([51, -10, 1], [32, -16, 1]),
    ...vein([39, -5, 1], [23, -9, 1]), ...vein([28, 1, 1], [13, -2, 1]),
    ...vein([61, -77, 1], [51, -59], [38, -47], [12, -39, 1]),
    ...vein([54, -64, 1], [55, -48, 1]), ...vein([42, -50, 1], [38, -38, 1]),
    ...vein([54, -63, 1], [34, -65, 1]), ...vein([41, -50, 1], [22, -56, 1]), ...vein([30, -43, 1], [12, -46, 1]),
    ...vein([34, -74, 1], [34, -92, 1]), ...vein([0, -72, 1], [16, -75], [34, -73, 1]),
  ];
  const rim = disc([0, 0], R);
  const leaf = carveWhere([...rim, ...half, ...cuts.flat()], (p) => inside(rim, p) && inside(half, p) && !cuts.some((cut) => inside(cut, p)));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("paper-mulberry", toPath(leaf.map(clockwiseOutline), { k: 1 }), "evenodd");
  c.fill("paper-mulberry", toPath(leaf.map((loop) => loop.map(mirrored)).map(clockwiseOutline), { k: 1 }), "evenodd");
};
