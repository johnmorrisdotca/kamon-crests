import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, carveWhere, inside, disc, thickSeg, onCircle, DEG, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line, pair } from "./heart-tachibana.ts";

export function mitsuwariTsuruGashiwaBuild(c: Builder): void {
  const w = 2;
  const rim = disc([0, 0], R);
  const leaf = smoothRun([
    [6, 83, 1], [8, 66], [19, 57, 1], [27, 44], [39, 39], [46, 40, 1],
    [55, 36], [65, 39, 1], [72, 39], [79, 46, 1], [80, 50, 1], [65, 96, 1], [5, 105, 1],
  ]);
  const ribs = [
    ...line([[21, 91], [23, 70], [33, 49]], w),
    ...line([[34, 88], [36, 67], [44, 50]], w),
    ...line([[47, 81], [49, 65], [56, 51]], w),
    ...line([[59, 73], [61, 61], [67, 53]], w),
  ];
  const base = disc([0, 101], 22);
  const margin = disc([0, 101], 24);
  const seam = thickSeg([0, 0], onCircle([0, 0], R + w, 30 * DEG), w);
  const blades = carveWhere([...leaf, ...rim, ...margin, ...seam, ...ribs.flat()], (p) =>
    inside(leaf, p) && inside(rim, p) && !inside(seam, p) && !inside(margin, p) && !ribs.some((r) => inside(r, p)));
  const foot = carveWhere([...rim, ...base], (p) => inside(rim, p) && inside(base, p));
  const fork = smoothRun([
    [0, 20, 1], [9, 14], [20, 14], [27, 22], [28, 30], [24, 35], [18, 36],
    [13, 33], [13, 29], [18, 28, 1], [20, 25], [13, 22], [6, 26], [3.5, 34, 1],
    [3.5, 82, 1], [0, 82, 1],
  ]);
  const vine = carve(pair([fork]), [disc([0, 100], 24)]);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.group(() => {
    for (const part of [foot, blades, pair(blades).slice(blades.length), vine]) c.fill("oak", toPath(part.map(clockwiseOutline), { k: 1, turn }), "evenodd");
  });
}
