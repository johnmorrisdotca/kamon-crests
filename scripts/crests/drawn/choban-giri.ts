// ちやうはんきり, frame 12 of the 1891 book. The three openings all lie in the crown.
import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, reversedRun, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";

function symmetric(marks: Mark[]): Region {
  const side = smoothRun(marks, false);
  return [...side, ...reversedRun(side.map(mirrored))];
}

const crown = symmetric([
  [0, 91, 1], [26, 69, 1], [41, 71], [53, 63, 1], [36, 45], [25, 22, 1],
  [11, 12], [6, 1], [10, -14], [23, -22], [34, -20], [38, -9], [34, 1], [30, 4, 1],
  [42, 12], [54, 9, 1], [55, -24, 1], [0, -65, 1],
]);

const skirt = symmetric([
  [0, -92], [15, -89], [26, -79, 1], [38, -77], [48, -68], [49, -57, 1],
  [61, -54], [68, -46, 1], [82, -42], [93, -31], [94, -19], [88, -10, 1],
  [86, 4], [75, 15], [59, 22], [42, 24], [13, 19, 1],
  [13, 14.5, 1], [46, 14.5, 1], [50, -22, 1], [0, -60, 1],
]);

const scallops: Mark[] = [
  [0, -74.5], [12, -70.5], [20.5, -59, 1], [26, -59.5], [36, -55], [40.5, -42.5, 1],
  [50, -40.5], [56, -32.5, 1], [68, -31.5], [77.5, -24], [78, -15.5], [69.5, -8, 1],
  [66.5, 3], [57, 11], [44, 14.5], [30, 13.5], [15, 11.5],
];
const seam = stripRun([
  ...scallops.slice(1).reverse().map(([x, y, corner]): Mark => [-x, y, corner]),
  ...scallops,
], 5.5);

const top = symmetric([[0, 69], [3.5, 66], [3, 60], [0, 51, 1]]);
const side = smoothRun([[7, 48, 1], [14, 51], [22, 52], [25, 49], [21, 46], [15, 46]]);

export function chobanGiriBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = carve([crown, skirt], [...seam, top, side, side.map(mirrored)]);
  c.fill("paulownia", toPath(ink.map(clockwiseOutline), { k: 1 }), "evenodd");
}
