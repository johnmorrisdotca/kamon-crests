// 茶の実菱, from frame 14 of the 1891 book. Two facing tea fruits inside four long leaves.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, disc, mirrored, seg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const fruit = both([[0, 45], [17, 42], [27, 33], [30, 22], [26, 11], [17, 5], [7, 5], [0, 9, 1]]);
const cap = disc([0, 9], 8);
const stem = both([[0, 70, 1], [21, 70 * (1 - 21 / R), 1], [17, 50, 1], [5, 59, 1], [5, 43, 1], [0, 43, 1]]);
const folds = pair([
  ...line([[0, 9, 1], [6, 17], [8, 28]], 1.8),
  ...line([[6, 17, 1], [13, 14], [19, 17], [21, 24], [20, 31]], 1.8),
]);
const heel: [number, number] = [17, 70 * (1 - 17 / R)];
const leaf = [seg(heel, [R, 0]), bowedArc([R, 0], heel, 17)];
const vein = line([[21, 51, 1], [50, 26], [86, 3]], 1.8);

export function chaNoMiBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 70);
  const parts = stacked([solid(leaf, vein), solid(leaf.map(mirrored), pair(vein)), solid(stem), solid(cap), solid(fruit, folds)], 1.8);
  for (const turn of [0, 180]) {
    c.group(() => {
      for (const loops of parts) c.fill("tea-fruit", toPath(loops.map(clockwiseOutline), { k: 1, turn }), "evenodd");
    });
  }
}
