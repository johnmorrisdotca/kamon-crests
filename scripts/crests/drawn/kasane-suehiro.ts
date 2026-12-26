// 重ね末広: five open fans turned about the middle, each laid over the one before it. Measured from frame 37 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcTo, carve, circleCircle, circleThrough, nearest, onCircle, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

// The fan that points straight up, 1.6 print pixels to the unit: its two outer corners and the circles of its rim and its two sides.
const TIP: V = [0, 103.6];
const HEEL: V = [-39, 22];
const RIM = circleThrough(TIP, HEEL, 54.7, [40, 40]);
const SIDE = circleThrough(TIP, [27, 52], 104, [150, 120]);
const FOOT = circleThrough(HEEL, [20, 23.5], 65, [-9, -100]);
const W = 2.6;

const wider = (circle: Circle, by: number): Circle => ({ c: circle.c, r: circle.r + by });

/** One fan with its edge pushed `by` outwards; its far corner lies under the next fan. */
const fan = (by = 0): Region => {
  const [rim, side, foot] = [wider(RIM, by), wider(SIDE, -by), wider(FOOT, -by)];
  const tip = nearest(circleCircle(rim.c, rim.r, side.c, side.r), TIP);
  const heel = nearest(circleCircle(rim.c, rim.r, foot.c, foot.r), HEEL);
  const sideEnd = onCircle(side.c, side.r, angleOf(side.c, [36, 43]));
  const footEnd = onCircle(foot.c, foot.r, angleOf(foot.c, [30, 18]));

  return [arcTo(rim, tip, heel, true), arcTo(foot, heel, footEnd, false), seg(footEnd, sideEnd), arcTo(side, sideEnd, tip, false)];
};

export const kasaneSuehiroBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(5, 0, R);
  const over = fan(W).map((edge) => rotated(edge, -72 * DEG));
  const seen = carve([fan()], [over]);
  for (let turn = 0; turn < 360; turn += 72) c.fill("fan-paper", toPath(seen, { k: R / TIP[1], turn }));
};
