import type { Builder } from "../../construct/builder.ts";
import { arcA, circleThrough, disc, lineCircle, nearest, seg, shortArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const reach = 55.7;
const eye = 40.3;
const hub = 12;
const shaft = 3.5;
const shoulder: V = [24, 77.6];
const tip: V = [0, 90.3];
const opposite = ([x, y]: V): V => [-x, y];

const flare = { c: [83.5, 24] as V, r: 80 };
const foot = nearest(lineCircle([shaft, 0], [shaft, 24], [0, 0], hub + 2), [shaft, hub]);
const bend: V = [shaft, 24];
const right = circleThrough(bend, shoulder, flare.r, flare.c);
const left = { c: opposite(right.c), r: right.r };
const footAngle = Math.atan2(foot[1], foot[0]);
const sword: Region = [
  seg(foot, bend),
  shortArc(right, bend, shoulder),
  seg(shoulder, tip),
  seg(tip, opposite(shoulder)),
  shortArc(left, opposite(shoulder), opposite(bend)),
  seg(opposite(bend), opposite(foot)),
  arcA([0, 0], hub + 2, Math.PI - footAngle, footAngle),
];
const ring: Region[] = [disc([0, reach], eye), disc([0, reach], 14.7)];

export const kenJanomeBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("sword", toPath([sword], { k: 1, turn }));
  for (const turn of [60, 180, 300]) c.fill("snake-eye", toPath(ring, { k: 1, turn }), "evenodd");
  c.fill("snake-eye", toPath([disc([0, 0], hub)], { k: 1 }));
};
