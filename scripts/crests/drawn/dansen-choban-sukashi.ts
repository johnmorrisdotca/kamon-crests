// 団扇打板, frame 12 of the 1891 crest book. The two curls are joined around the foot.
import type { Builder } from "../../construct/builder.ts";
import { carve, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both } from "./heart-tachibana.ts";

const plate = both([
  [0, 92], [19, 86], [30, 73, 1], [54, 73], [72, 61], [79, 42, 1],
  [90, 27], [95, 4], [91, -24], [77, -50], [55, -72], [29, -84], [0, -87],
]);
const eye = both([[0, 76, 1], [10, 67], [13, 60], [10, 54], [5, 53], [0, 55, 1]]);
const curl: Mark[] = [
  [80, 42, 1], [64, 51], [44, 51], [25, 44], [15, 31], [14, 15], [21, 1], [34, -2],
  [47, 4], [48, 13], [42, 18], [34, 17], [30, 12, 1], [26, 20], [30, 31], [43, 37],
  [60, 36], [74, 25], [81, 4], [77, -19], [66, -41], [48, -60], [27, -71], [0, -74],
];

export function dansenChobanSukashiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const seam = [...curl, ...curl.slice(0, -1).reverse().map(([x, y, corner]): Mark => [-x, y, corner])];
  const ink = carve([plate], [eye, ...stripRun(seam, 2.2)]);
  c.fill("gong-plate", toPath(ink.map(clockwiseOutline), { k: 1.01 }), "evenodd");
}
