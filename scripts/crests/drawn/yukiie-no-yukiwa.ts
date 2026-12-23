import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, DEG, disc, shortArc, thickSeg, toPath, touch, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const hub = 12.3;
const stem = 2.6;
const side = 7.2;
const level = 88.2;
const cheek = 7.5;
const under = { c: [0, level + Math.sqrt((22 - cheek) ** 2 - side ** 2)] as V, r: 22 };
const dent = { c: [0, level + Math.sqrt((8 + cheek) ** 2 - side ** 2)] as V, r: 8 };

/** A leaf from the stem, two equal arcs from its foot to its point; `belly` is half its width. */
const leaf = (foot: number, length: number, belly: number, way: 1 | -1): Region => {
  const p: V = [0, foot];
  const q: V = [way * length * Math.sin(60 * DEG), foot + length * Math.cos(60 * DEG)];
  const r = (length * length / 4 + belly * belly) / (2 * belly);
  const middle = vmul(vadd(p, q), 0.5);
  const across = vmul([-(q[1] - p[1]), q[0] - p[0]], (r - belly) / length);
  const [one, two] = [vadd(middle, across), vsub(middle, across)];

  return [shortArc({ c: one, r }, p, q), shortArc({ c: two, r }, q, p)];
};
const leaves = [{ foot: 58, length: 28.5, belly: 3.3 }, { foot: 43.5, length: 24.5, belly: 3 }, { foot: 29.5, length: 21, belly: 2.8 }];

/** The round head of an arm: two equal circles side by side, a wide one below that holds both, and a small one above that dents them. */
const cheeks: [Circle, Circle] = [{ c: [side, level], r: cheek }, { c: [-side, level], r: cheek }];
const below = cheeks.map(({ c }) => vadd(under.c, vmul(vunit(vsub(c, under.c)), under.r)));
const above = cheeks.map((circle) => touch(circle, dent));
const head: Region = [
  arcTo(cheeks[0], below[0], above[0], true),
  shortArc(dent, above[0], above[1]),
  arcTo(cheeks[1], above[1], below[1], true),
  shortArc(under, below[1], below[0]),
];
const arm = carve([thickSeg([0, hub - 1], [0, level], stem), head, ...leaves.flatMap(({ foot, length, belly }) => [leaf(foot, length, belly, 1), leaf(foot, length, belly, -1)])], []);

export const yukiieNoYukiwaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("snow-ring", toPath([disc([0, 0], hub)], { k: 1 }));
  for (const turn of [0, 60, 120, 180, 240, 300]) c.fill("snow-ring", toPath(arm, { k: 1, turn }));
};
