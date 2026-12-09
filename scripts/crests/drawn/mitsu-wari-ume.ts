// 三つ割り梅 from frame 25, right page, second row, first column. Three edge-clipped blossoms enclose a central opening.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, bowedArc, carve, carveWhere, disc, reversedRun, mirrored, seg, thickSeg, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = (degrees: number, radius = R): V => [radius * Math.sin(degrees * DEG), radius * Math.cos(degrees * DEG)];
const OUTER = { c: [0, 0] as V, r: R };
const HEART: V = [0, 96];
const ROOT = at(8.5);
const OUT = at(57);
const CORNER = at(59.2, 88);
const bottom = { c: [0, 42] as V, r: 27 };
const frontRight: Region = [
  bowedArc(ROOT, [27, 42], 1.6),
  arcTo(bottom, [27, 42], [0, 15], false),
];
const front = [arcTo(OUTER, at(-8.5), ROOT, false), ...frontRight, ...reversedRun(frontRight.map(mirrored))];
const side = [
  arcTo(OUTER, ROOT, OUT, false),
  seg(OUT, CORNER),
  bowedArc(CORNER, [35, 48], 6),
  bowedArc([35, 48], ROOT, 3),
];
const gap = disc(HEART, 17);
const mid = carve([front], [gap, thickSeg([0, 81], [0, 65], 3.1), disc([0, 65], 2.1)]);
const slits = [thickSeg([11, 84], [33, 77], 2.8), disc([33, 77], 1.9)];
const wing = carve([side], [gap, ...slits]);
const heart = carveWhere([...disc(HEART, 15), ...disc([0, 0], R)],
  (p) => vdist(HEART, p) < 15 && vdist([0, 0], p) < R);

export function mitsuWariUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) {
    c.group(() => layerParts(c, () => {
      fillPart(c, "plum", wing, { k: 1, turn });
      fillPart(c, "plum", wing, { k: 1, turn, mirror: true });
      fillPart(c, "plum", mid, { k: 1, turn }, 1.7);
      fillPart(c, "plum", heart, { k: 1, turn });
    }, true));
  }
}
