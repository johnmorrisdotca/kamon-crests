import type { Builder } from "../../construct/builder.ts";
import { carve, circleThrough, disc, mirrored, reversedRun, seg, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

const crown: V = [0, 84];
const tip: V = [96, 0];
const breast: V = [0, 39];
const edge = shortArc(circleThrough(breast, tip, 150, [96, 150]), breast, tip);
const innerTip: V = [96, -1.6];
const lower = shortArc(circleThrough([0, 37.4], innerTip, 150, [96, 150]), [0, 37.4], innerTip);
const left = reversedRun([mirrored(edge)]);
const wing: Region = [edge, seg(tip, crown), seg(crown, [-96, 0]), ...left];
const seam: Region = [edge, seg(tip, innerTip), ...reversedRun([lower]), mirrored(lower), seg([-96, -1.6], [-96, 0]), ...left];
const crownCentre: V = [0, 23];
const head = disc(crownCentre, 22);
const bill: Region = [seg([15, 18], [34, 7]), seg([34, 7], [11, 5]), seg([11, 5], [15, 18])];
const eye: V = [2, 16];
const ring = carve([disc(eye, 7.5)], [disc(eye, 2.8)]).flat();

export const kariganeBishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, crown[1]);
  c.guideSpokes(4);
  const beak = carve([bill], [disc(crownCentre, 23.6), thickSeg([17, 11.1], [30, 7.8], 1.6)]);
  const bird = carve([wing, head, ...beak], [ring, seam]).map(clockwiseOutline);
  for (const turn of [0, 180]) c.fill("goose", toPath(bird, { k: 1, turn }), "evenodd");
};
