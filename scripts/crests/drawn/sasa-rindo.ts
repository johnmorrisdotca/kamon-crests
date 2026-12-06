// 笹竜胆, set out with the compass and the ruler from its own cell of the 1892 crest book (frame 13, right page, third row, first
// column from the right). Every number is read from that cell on the package's 200-unit page, the top of the middle flower on the
// layout circle. The print's two halves differ widely, and each number is the mean of the two.
import type { Builder } from "../../construct/builder.ts";
import { angleOf, arcTo, circleThrough, disc, lineCircle, mirrored, nearest, reversedRun, seg, thickArc, thickSeg, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, V } from "../../construct/compass.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { W, all, any, cross, ink, less, line, pair, round, within } from "./area.ts";
import type { Area } from "./area.ts";

/** A midrib stops this far short of its leaf's tip, so the tip stays whole. */
const SHORT = 5;
/** The weight of a flower's veins. */
const FINE = WEIGHT.hair;
const flip = (p: V): V => [-p[0], p[1]];
/** The point `back` short of `to` on the ruled line from `from`. */
const shortOf = (from: V, to: V, back: number): V => vadd(to, vmul(vunit(vsub(from, to)), back));
/** A closed outline through its corners, each side ruled. */
const ruled = (corners: V[]): Piece[] => corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));

// The middle leaf: two circles of 87, 62.5 either side of the axis and 14 below the centre, and a round top struck through the
// points where they stand 19 above the centre and the point 26.5 above it on the axis.
const SIDE: Circle = { c: [-62.5, -14], r: 87 };
const TOP = 26.5;
const SHOULDER = 19;
const shoulderX = SIDE.c[0] + Math.sqrt(SIDE.r ** 2 - (SHOULDER - SIDE.c[1]) ** 2);
const capY = (shoulderX ** 2 + SHOULDER ** 2 - TOP ** 2) / (2 * (SHOULDER - TOP));
const CAP: Circle = { c: [0, capY], r: TOP - capY };
/** The leaf, or the leaf opened by a white line's width: the same circles opened, joined where they cross. */
const middleOf = (open: number): Area => {
  const join = cross({ c: CAP.c, r: CAP.r + open }, { c: SIDE.c, r: SIDE.r + open }, [shoulderX, SHOULDER])[1];

  return {
    edges: [...disc(SIDE.c, SIDE.r + open), ...disc(flip(SIDE.c), SIDE.r + open), ...disc(CAP.c, CAP.r + open)],
    has: (p) => (p[1] > join ? vdist(p, CAP.c) < CAP.r + open : vdist(p, SIDE.c) < SIDE.r + open && vdist(p, flip(SIDE.c)) < SIDE.r + open),
  };
};
const middleTip = SIDE.c[1] - Math.sqrt(SIDE.r ** 2 - SIDE.c[0] ** 2);
const middle = less(middleOf(0), within(thickSeg([0, TOP + 4], [0, middleTip + SHORT], W)));
const middleGap = middleOf(W);

// A leaf beside it: a circle of 99.5 on its outer side and one of 89 on its inner, and a midrib ruled to its tip.
const besideOuter: Circle = { c: [-32, -57], r: 99.5 };
const besideInner: Circle = { c: [94.5, 25], r: 89 };
const besideTip = cross(besideOuter, besideInner, [68, -59]);
const besideOf = (open: number): Area => all(round(besideOuter.c, besideOuter.r + open), round(besideInner.c, besideInner.r + open));
const RIB_FROM: V = [25, 7.5];
const beside = less(besideOf(0), middleGap, within(thickSeg(RIB_FROM, shortOf(RIB_FROM, besideTip, SHORT), W)));
const besideGap = besideOf(W);

// An outer leaf: a circle of 58 above, a ruled line below, and a midrib struck at 61.5.
const outerAbove: Circle = { c: [38, -32.5], r: 58 };
const UNDER: [V, V] = [[49.5, -11.5], [89, -14.5]];
const outerTip = nearest(lineCircle(UNDER[0], UNDER[1], outerAbove.c, outerAbove.r), [93, -15]);
const outerRib: Circle = { c: [43, -52], r: 61.5 };
const underAt = (x: number): number => UNDER[0][1] + ((x - UNDER[0][0]) * (UNDER[1][1] - UNDER[0][1])) / (UNDER[1][0] - UNDER[0][0]);
const outerBody: Area = {
  edges: [...disc(outerAbove.c, outerAbove.r), seg([20, underAt(20)], [outerTip[0] + 4, underAt(outerTip[0] + 4)])],
  has: (p) => vdist(p, outerAbove.c) < outerAbove.r && p[1] > underAt(p[0]),
};
const outer = less(outerBody, middleGap, besideGap, line(outerRib, cross(outerRib, besideOuter, [44, 10]), cross(outerRib, { c: outerTip, r: SHORT }, [88, -10])));

// The middle flower: five petals, their tips and the corners between them read from the cell, its sides ruled except the two of
// the upright petal, which are struck at 35. Its veins are finer white lines: one up the axis, a short level bar across its
// foot, a stroke struck at 17 from each end of the bar up into a side petal, and one struck at 17 from the middle down into a lower.
const TIP: V = [0, 96];
const NOTCH: V = [16, 75.5];
const flowerHalf: Piece[] = [
  arcTo(circleThrough(TIP, NOTCH, 35, [-20, 75]), TIP, NOTCH, false),
  ...[[NOTCH, [35, 72.5]], [[35, 72.5], [23, 54]], [[23, 54], [27, 39.5]], [[27, 39.5], [0, 49]]].map(([a, b]) => seg(a as V, b as V)),
];
const flowerOutline = [...flowerHalf, ...reversedRun(flowerHalf.map(mirrored))];
const HEART: V = [0, 58.5];
const BAR: V = [8.5, 58.5];
/** A vein: a white line of the finer weight, along the middle circle of its band. */
const vein = (circle: Circle, from: V, to: V): Area => {
  const a0 = angleOf(circle.c, from);
  let turn = angleOf(circle.c, to) - a0;
  while (turn > Math.PI) turn -= 2 * Math.PI;
  while (turn < -Math.PI) turn += 2 * Math.PI;

  return within(thickArc(circle.c, circle.r, FINE, a0, a0 + turn));
};
// Of the two circles through a vein's ends, the one whose centre lies below it: the vein bows upward.
const upVein = circleThrough(BAR, [22.5, 65.5], 17, [21.5, 48.5]);
const lowVein = circleThrough(HEART, [14, 49], 17, [-1, 41]);
const flower = less(
  within(flowerOutline),
  within(thickSeg(HEART, [0, 79], FINE)),
  within(thickSeg(flip(BAR), BAR, FINE)),
  pair(any(vein(upVein, BAR, [22.5, 65.5]), vein(lowVein, HEART, [14, 49]))),
);

// The flower's neck: the space between two circles of 51.7, from the flower down to the middle leaf.
const NECK: Circle = { c: [54.5, 22.5], r: 51.7 };
const FOOT: [V, V] = [[0, 49], [27, 39.5]];
const footDrop = (W * vdist(FOOT[0], FOOT[1])) / (FOOT[1][0] - FOOT[0][0]);
const footAt = (x: number): number => FOOT[0][1] - footDrop + (Math.abs(x) * (FOOT[1][1] - FOOT[0][1])) / (FOOT[1][0] - FOOT[0][0]);
const neckEdge = seg([0, footAt(0)], [12, footAt(12)]);
const neck = less(
  { edges: [...disc(NECK.c, NECK.r), ...disc(flip(NECK.c), NECK.r), neckEdge, mirrored(neckEdge)], has: (p) => vdist([Math.abs(p[0]), p[1]], NECK.c) > NECK.r && Math.abs(p[0]) < 12 && p[1] > 0 && p[1] < footAt(p[0]) },
  middleGap,
);

// A side flower, half hidden by the outer leaf: its three tips that show and the corners between them, all ruled, and its veins.
const SMALL: V[] = [[41, 21], [46, 34], [41.5, 43.5], [54.5, 44], [71, 50.5], [74.5, 38.5], [82.5, 29.5], [70.5, 26], [70.5, 9]];
const SMALL_HEART: V = [60, 32.5];
const small = less(
  within(ruled(SMALL)),
  round(outerAbove.c, outerAbove.r + W),
  ...[[65.5, 39], [52, 39], [72.5, 31.5], [50, 31.5], [65.5, 26]].map((end) => within(thickSeg(SMALL_HEART, end as V, FINE))),
);

export function sasaRindoBuild(c: Builder): void {
  ink(c, "bamboo-grass", middle);
  for (const leaf of [beside, outer]) {
    ink(c, "bamboo-grass", leaf);
    ink(c, "bamboo-grass", leaf, true);
  }
  ink(c, "gentian", neck);
  ink(c, "gentian", flower);
  ink(c, "gentian", small);
  ink(c, "gentian", small, true);
}
