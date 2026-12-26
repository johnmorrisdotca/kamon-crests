import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const centre: V = [0, 0];
const tip: V = [77, 77 / Math.sqrt(3)];
const shoulder: V = [0, 60];
const wing = bowedArc(shoulder, tip, 16);
const inner = bowedArc(tip, centre, -13.5);
const right = [wing, inner];
const body = [...right, ...reversedRun(right.map(mirrored))];
const lens: Region = [inner, ...reversedRun([rotated(mirrored(inner), -2 * Math.PI / 3)])];
const seam = (arc: Region[number]): Region => arc.t === "A" ? thickArc(arc.c, arc.r, 1.7, arc.a0, arc.a1) : [];
const head: Region = [
  seg([-28, 68], [-25, 85]), bowedArc([-25, 85], [0, 96], 3.5),
  bowedArc([0, 96], [31, 69], 7), seg([31, 69], shoulder), seg(shoulder, [-28, 68]),
];
const beak: Region = [seg([-23, 85], [-42, 81]), seg([-42, 81], [-26, 73]), seg([-26, 73], [-23, 85])];
const collar = bowedArc([0, 58], [77, 77 / Math.sqrt(3) - 2], 16);
const seamHalf: Region = [wing, seg(tip, [77, 77 / Math.sqrt(3) - 2]), ...reversedRun([collar])];
const collarGap = [...seamHalf, ...reversedRun(seamHalf.map(mirrored))];
const eye = carve([disc([0, 82], 7.5)], [disc([0, 82], 2.8)]).flat();

export const mitsuKariganeBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const bird = carve([body, head, beak], [eye, collarGap, seam(inner), seam(mirrored(inner)), thickSeg([-38, 80], [-26, 78], 1.7), thickSeg([-26, 87], [-29, 70], 1.7)]);
  for (const turn of [0, 120, 240]) c.fill("goose", toPath(bird, { k: 1, turn }), "evenodd");
  for (const turn of [0, 120, 240]) c.fill("goose", toPath(carve([lens], lens.map(seam)), { k: 1, turn }), "evenodd");
};
