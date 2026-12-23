import type { Builder } from "../../construct/builder.ts";
import { arcA, bowedArc, carve, disc, mirrored, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "mamezo-doll";
const paper = 2;
const QUARTER = Math.PI / 2;
const outline = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));
const reflect = (part: Region): Region => reversedRun(part.map(mirrored));

const hat = outline([[0, 89], [28.5, 63], [-28.5, 63]]);
const neck = outline([[-9, 61], [9, 61], [9, 55.5], [-9, 55.5]]);

const robeRight: Region = [
  seg([0, 53.5], [37, 53.5]),
  arcA([37, 51.5], 2, QUARTER, 0),
  seg([39, 51.5], [39, 28.5]),
  arcA([32, 28.5], 7, 0, -QUARTER),
  seg([32, 21.5], [23.5, 21.5]),
  bowedArc([23.5, 21.5], [26, 8], -0.5),
  seg([26, 8], [0, 8]),
];
const robe = [...robeRight, ...reflect(robeRight)];
const fold = bowedArc([24.5, 20.2], [14.5, 31], -0.7);
if (fold.t !== "A") throw new Error("The sleeve fold is an arc");
const folds = [thickArc(fold.c, fold.r, paper, fold.a0, fold.a1), disc([14.5, 31], paper / 2)];
const weight = disc([90.4, 5.8], 4.8);
const rod = thickSeg([37, 51.5], [90.4, 5.8], 3.6);
const body = carve([robe, rod, weight, reflect(rod), reflect(weight)], [...folds, ...folds.map(reflect)]);

export function mamezoBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(4);
  for (const turn of [0, 180]) {
    c.fill(motif, toPath([hat], { k: 1, turn }));
    c.fill(motif, toPath([neck], { k: 1, turn }));
    c.fill(motif, toPath(body, { k: 1, turn }), "evenodd");
  }
}
