import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

const breast: V = [0, 25];
const tip: V = [95, 15];
const bend: V = [12, -40];
const tail: V = [0, -66];
const wing = bowedArc(breast, tip, 22);
const side: Region = [wing, bowedArc(tip, bend, -23), seg(bend, [20, -49]), seg([20, -49], tail)];
const spread = [...side, ...reversedRun(side.map(mirrored))];
const head: Region = [
  bowedArc([-23, 39], [-24, 55], -5), bowedArc([-24, 55], [32, 41], 14),
  seg([32, 41], breast), seg(breast, [-23, 39]),
];

export const kenjiriKariganeBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const inner = bowedArc([0, 23], [95, 13], 22);
  const half = [wing, seg(tip, [95, 13]), ...reversedRun([inner])];
  const collar = [...half, ...reversedRun(half.map(mirrored))];
  const bird = carve([spread, head], [disc([-2, 51], 5.5), collar]).map(clockwiseOutline);
  c.fill("goose", toPath(bird, { k: 1 }), "evenodd");
};
