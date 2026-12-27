// ちやうはんきり, frame 12 of the 1891 book. The three openings all lie in the crown.
import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, reversedRun, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";

function symmetric(marks: Mark[]): Region {
  const side = smoothRun(marks, false);
  return [...side, ...reversedRun(side.map(mirrored))];
}

const body = symmetric([
  [0, 91, 1], [26, 69, 1], [41, 71], [53, 63, 1], [36, 45], [25, 22, 1],
  [11, 12], [6, 1], [10, -14], [23, -22], [34, -20], [38, -9], [34, 1], [30, 4, 1],
  [42, 11], [55, 9], [62, 1], [66, -9, 1], [75, -15], [75, -23], [67, -29], [54, -30, 1],
  [48, -38], [38, -40, 1], [35, -53], [23, -57], [19, -56, 1], [11, -67], [0, -71],
]);

const skirt = symmetric([
  [0, -92], [15, -89], [26, -79, 1], [38, -77], [48, -68], [49, -57, 1],
  [61, -54], [68, -46, 1], [82, -42], [93, -31], [94, -19], [88, -10, 1],
  [86, 4], [75, 15], [59, 22], [42, 24], [13, 19, 1],
  [13, 14, 1], [27, 15], [46, 18], [63, 13], [71, 4], [73, -7, 1], [81, -16], [80, -26],
  [70, -34], [58, -35, 1], [52, -43], [43, -45, 1], [38, -58], [28, -62], [22, -62, 1],
  [12, -74], [0, -78],
]);

const top = symmetric([[0, 69], [3.5, 66], [3, 60], [0, 51, 1]]);
const side = smoothRun([[7, 48, 1], [14, 51], [22, 52], [25, 49], [22, 46], [15, 46]]);

export function chobanGiriBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = carve([body, skirt], [top, side, side.map(mirrored)]);
  c.fill("paulownia", toPath(ink.map(clockwiseOutline), { k: 1 }), "evenodd");
}
