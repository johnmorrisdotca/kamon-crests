import type { Builder } from "../../construct/builder.ts";
import {
  DEG, arcA, arcTo, bowedArc, carve, carveWhere, disc, inside, mirrored, onCircle, seg, thickArc, thickSeg, vadd, vdist, vmul, vsub,
} from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const dot = (a: V, b: V): number => a[0] * b[0] + a[1] * b[1];
const both = (regions: Region[]): Region[] => [...regions, ...regions.map((region) => region.map(mirrored))];

const side = -30 * DEG;
const opening: Circle = { c: onCircle([0, 0], -3.95, side), r: 46.65 };
const crown: V = [0, opening.c[1] - Math.sqrt(opening.r ** 2 - opening.c[0] ** 2)];
const meet = onCircle([0, 0], 42.7, side);
const neck = onCircle([0, 0], 45.5, side);
const fillet: Circle = { c: onCircle([0, 0], 53.5, side), r: 8 };
const third: V = [53, -52.3];
const second: V = [45, -75];
const first: V = [26, -92];
const tail: V = [0, -93.5];

/** The circle through `from` that touches `inner` from outside it, at the angle `at` round `inner`. */
const touching = (inner: Circle, at: number, from: V): Circle => {
  const out: V = [Math.cos(at), Math.sin(at)];
  const reach = vsub(from, inner.c);
  const r = (2 * inner.r * dot(reach, out) - inner.r ** 2 - dot(reach, reach)) / (2 * dot(reach, out) - 2 * inner.r);
  return { c: vsub(inner.c, vmul(out, r - inner.r)), r };
};

const flank = touching(fillet, 190 * DEG, third);
const wing: Region = [
  arcTo(opening, crown, meet, true),
  seg(meet, neck),
  arcA(fillet.c, fillet.r, 150 * DEG, 190 * DEG),
  arcTo(flank, onCircle(fillet.c, fillet.r, 190 * DEG), third, true),
  bowedArc(third, second, -4),
  bowedArc(second, first, -4.5),
  bowedArc(first, tail, -4.5),
  seg(tail, crown),
];

const bar = (from: V, to: V): Region[] => [thickSeg(from, to, 2.6), disc(from, 1.3), disc(to, 1.3)];
const eye: V = [8.6, -46.8];
const cuts = both([
  thickSeg([6, -66.5], second, PAPER),
  ...bar([11.5, -47], [33, -41.5]),
  ...bar([13, -54], [34, -52.5]),
  ...bar([15, -59], [33, -59.5]),
  ...bar([12, -63], [32.5, -66]),
  ...bar([11, -75.3], [22, -82.8]),
  disc(eye, 2.9),
  thickSeg(onCircle([0, 0], 40, side), onCircle([0, 0], 50, side), PAPER),
]);
const pupils = both([disc(eye, 1.75)]);
const wings = both([wing]);
const wingInk = carveWhere([...wings, ...cuts, ...pupils].flat(), (point) =>
  pupils.some((part) => inside(part, point)) || (wings.some((part) => inside(part, point)) && !cuts.some((part) => inside(part, point))));

const head: Circle = { c: [0, -42.5], r: 6.5 };
const curl: Circle = { c: [17.5, -22.5], r: 7.6 };
const root: V = [6.3, -41];
const enter = -38 * DEG;
const sweep = touching(curl, enter, root);
const line = 2.2;
const stem = arcTo(sweep, root, onCircle(curl.c, curl.r, enter), true);
if (stem.t !== "A") throw new Error("The feeler's stem must be an arc");
const inner: Circle = { c: vadd(curl.c, [3.6 - curl.r, 0]), r: 3.6 };
const tipAt = onCircle(inner.c, inner.r, 285 * DEG);
const feeler = [
  thickArc(stem.c, stem.r, line, stem.a0, stem.a1),
  thickArc(curl.c, curl.r, line, enter, 180 * DEG),
  thickArc(inner.c, inner.r, line, 180 * DEG, 285 * DEG),
  disc(tipAt, line / 2),
];
if (vdist(root, head.c) > head.r) throw new Error("The feeler must start on the head");
const face = carve([disc(head.c, head.r), ...both(feeler)], []);

const turned = ([x, y]: V, turn: number): V => {
  const a = -turn * DEG;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

export function mitsuKuruiChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [240, 0, 120]) {
    const placing = { k: 1, turn };
    c.group(() => layerParts(c, () => {
      fillPart(c, motif, wingInk, placing);
      leafLens.build(c, turned([0, -71.5], turn), turn, 44, { motif, width: .27, paper: PAPER, keyline: PAPER });
      fillPart(c, motif, face, placing, PAPER);
    }));
  }
}
