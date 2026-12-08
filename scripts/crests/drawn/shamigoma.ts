// Shamisen bridges measured from frame 33 left of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { carve, circleCircle, circleThrough, disc, mirrored, nearest, reversedRun, seg, shortArc, thickSeg, toPath, vadd, vdist, vmul, type Region, type V } from "../../construct/compass.ts";

const bridge = (hole: number): Region[] => {
  const top: V = [51, 28];
  const waist: V = [34, 5];
  const foot: V = [96, -29];
  const rightSide = [
    shortArc(circleThrough(top, waist, 24.5, [56, 4]), top, waist),
    shortArc(circleThrough(waist, foot, 91, [88, 42]), waist, foot),
  ];
  const leftTop: V = [-top[0], top[1]];
  const leftFoot: V = [-foot[0], foot[1]];
  const shell = [
    seg(leftTop, top),
    ...rightSide,
    seg(foot, leftFoot),
    ...reversedRun(rightSide.map(mirrored)),
  ];
  const slots = [-23, 0, 23].map((x) => thickSeg([x, 21], [x, 32], 1.3));
  return carve([shell], [disc([0, -5], hole), ...slots]);
};

/** Round the waist, then rule its tangent to the tip of the foot. */
const flare = (waist: V, foot: V, radius: number): Region => {
  const c: V = [waist[0] + radius, waist[1]];
  const diameter = vdist(c, foot);
  const middle = vmul(vadd(c, foot), 0.5);
  const tangent = nearest(circleCircle(c, radius, middle, diameter / 2), waist);
  return [shortArc({ c, r: radius }, waist, tangent), seg(tangent, foot)];
};

/** Three bridges in frame 33, left r4c3. The lower bridges meet at the point between their feet. */
export const mitsuShamigomaBuild = (c: Builder): void => {
  const foot: V = [96, -41];
  const placing = { k: R / Math.hypot(...foot) };
  const top: V = [31, 41];
  const upperWaist: V = [25, 28];
  const shelf: V = [74, 3];
  const upperRight = [
    shortArc(circleThrough(top, upperWaist, 17, [42, 28]), top, upperWaist),
    ...flare(upperWaist, shelf, 10),
  ];
  const upperLeft: V = [-top[0], top[1]];
  const shelfLeft: V = [-shelf[0], shelf[1]];
  const upper = [seg(upperLeft, top), ...upperRight, seg(shelf, shelfLeft), ...reversedRun(upperRight.map(mirrored))];

  const toe: V = [0, foot[1]];
  const topOuter: V = [74, 1.5];
  const topInner: V = [23, 1.5];
  const waist: V = [66, -11];
  const opening: V = [28, -12];
  const lower = [
    seg(topInner, topOuter),
    shortArc(circleThrough(topOuter, waist, 14, [80, -11]), topOuter, waist),
    ...flare(waist, foot, 20),
    seg(foot, toe),
    shortArc(circleThrough(toe, opening, 55, [-24, 8]), toe, opening),
    shortArc(circleThrough(opening, topInner, 16, [12, -12]), opening, topInner),
  ];
  const upperSlots = [-15, 0, 15].map((x) => thickSeg([x, 36], [x, 43], 2));
  const lowerSlots = [34, 46, 58].map((x) => thickSeg([x, -4], [x, 3], 2));
  const upperInk = carve([upper], [disc([0, 20], 8.5), ...upperSlots]);
  const lowerInk = carve([lower], [disc([47, -23], 9.5), ...lowerSlots]);
  const clockwise = ([outside, ...holes]: Region[]): Region[] => [reversedRun(outside), ...holes];

  c.precision(3);
  c.guideCircle(C0, R);
  c.guideLine([100, 4], [100, 196]);
  c.fill("shamisen-bridge", toPath(clockwise(upperInk), placing), "evenodd");
  const lowerLoops = clockwise(lowerInk);
  c.fill("shamisen-bridge", toPath(lowerLoops, placing), "evenodd");
  c.fill("shamisen-bridge", toPath(lowerLoops.map((loop) => reversedRun(loop.map(mirrored))), placing), "evenodd");
};

/**
 * One bridge alone (frame 33, left r1c4). The book's is 300 across the foot, 163 across the top,
 * 108 at the waist and 89 high, the hole 54 across, its middle 36 above the foot. It stands on the page's middle, its foot's corners
 * on the layout circle.
 */
export const hitotsuShamigomaBuild = (c: Builder): void => {
  const k = 96 / Math.hypot(96, 28.5);
  c.guideLine([100, 4], [100, 196]);
  c.guideCircle([100, 100], 96);
  c.fill("shamisen-bridge", toPath(bridge(17.3), { k, at: [0, 0.5 * k] }));
};
