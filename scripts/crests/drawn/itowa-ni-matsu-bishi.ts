// 糸わ松ひし, frame 34 of the 1891 book. Each pine has half of each opening at its foot.
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line, pair } from "./heart-tachibana.ts";

const white = 1.8;
const half = (marks: Mark[]): Region => {
  const side = smoothRun(marks, false);
  return [...side, ...reversedRun(side.map(mirrored))];
};
function curve(a: V, b: V, bow: number) {
  const arc = bowedArc(a, b, bow);
  if (arc.t !== "A") throw new Error("A needle needs a bow");
  return [thickArc(arc.c, arc.r, white, arc.a0, arc.a1), disc(a, white / 2), disc(b, white / 2)];
}
const needles: [V, V, number][] = [
  [[0, 61], [10, 69], -1.8],
  [[0, 53], [16, 65], -2.5],
  [[0, 45], [22, 58], -3.3],
  [[9, 41.4], [32, 56], -2.4],
  [[18, 39.8], [42, 54], -2.1],
  [[27, 37.4], [50, 50], -2],
  [[36, 34.2], [55, 45], -2],
  [[43, 31.1], [61, 39], -2],
  [[50, 27.4], [67, 34], -2],
  [[58, 21], [72, 29], -2.5],
];

function crown(): Region[] {
  const body = half([
    [0, 74], [14, 71], [22, 62, 1], [39, 62], [53, 55], [63, 42, 1],
    [74, 37], [80, 28], [80, 19], [74, 13], [65, 14], [49, 24], [25, 35], [0, 39],
  ]);
  // The arch turns up into the eleventh needle at each end.
  const arch = line([
    [-76, 23], [-71, 17], [-64, 18], [-49, 28], [-25, 38],
    [0, 42], [25, 38], [49, 28], [64, 18], [71, 17], [76, 23],
  ], white);
  const cuts = [...arch, ...line([[0, 69], [0, 42]], white), ...pair(needles.flatMap(([a, b, bow]) => curve(a, b, bow)))];
  return carve([body], cuts);
}

function foot(): Region[] {
  const body = half([
    [0, 33], [24, 29], [47, 19], [52, 15, 1], [48, 10, 1], [51, 5], [50, 0.9, 1], [0, 0.9, 1],
  ]);
  const cuts = pair([
    disc([19, 0], 6.5),
    ...curve([7, 6], [31, 6], 6.5),
    ...curve([10, 29], [35, 21], -7),
    ...curve([15, 29], [29, 24], -3),
  ]);
  return carve([body], cuts);
}

export function itowaNiMatsuBishiBuild(c: Builder): void {
  c.precision(3);
  const reach = c.ring("ring-thread") - RING_GAP;
  // The outermost point lies on the curve of the end lobe, beyond its two marked ends.
  const k = reach / 84.806;
  const pine = [...crown(), ...foot()].map(clockwiseOutline);
  for (const turn of [0, 180]) c.fill("pine", toPath(pine, { k, turn }), "evenodd");
}
