// 松竹梅竜胆, set out with the compass and the ruler from its own cell of the 1892 crest book (frame 13, right page, third row, third
// column from the right). Every number is read from that cell on the package's 200-unit page, the middle leaf's midrib on the axis.
// The print's two halves differ, and each number is the mean of the two.
import type { Builder } from "../../construct/builder.ts";
import { circleThrough, disc, lineCircle, nearest, seg, thickSeg, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { W, above, all, any, cross, ink, less, line, round, within } from "./area.ts";
import type { Area } from "./area.ts";

/** A midrib stops this far short of its leaf's tip, so the tip stays whole. */
const SHORT = 5;
const flip = (p: V): V => [-p[0], p[1]];
const shortOf = (from: V, to: V, back: number): V => vadd(to, vmul(vunit(vsub(from, to)), back));
const ruled = (corners: V[]): Piece[] => corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));
const outside = (circle: Circle): Area => ({ edges: disc(circle.c, circle.r), has: (p) => vdist(p, circle.c) > circle.r });
/** A white line ruled from one point to another, its ends round. */
const stroke = (from: V, to: V): Area => any(within(thickSeg(from, to, W)), round(from, W / 2), round(to, W / 2));

// The leaves' tops are ruled level at the neck.
const NECK = 15;
const top = above(NECK, 60);

// The middle leaf: two circles of 77, 51.75 either side of the axis and 25 below the centre.
const SIDE: Circle = { c: [-51.75, -25], r: 77 };
const middleOf = (open: number): Area => all(round(SIDE.c, SIDE.r + open), round(flip(SIDE.c), SIDE.r + open));
const middleTip = SIDE.c[1] - Math.sqrt(SIDE.r ** 2 - SIDE.c[0] ** 2);
const middle = less(middleOf(0), top, within(thickSeg([0, NECK + 4], [0, middleTip + SHORT], W)));
const middleGap = middleOf(W);

// A leaf beside it: a circle of 80 on its outer side and one of 200 on its inner, and a midrib ruled to its tip.
const besideOuter: Circle = { c: [-12.5, -57], r: 80 };
const besideInner: Circle = { c: [159.1, 112.9], r: 200 };
const besideTip = cross(besideOuter, besideInner, [66.5, -64.5]);
const besideOf = (open: number): Area => all(round(besideOuter.c, besideOuter.r + open), round(besideInner.c, besideInner.r + open));
const RIB_FROM: V = [21.6, -3];
const beside = less(besideOf(0), top, middleGap, within(thickSeg(RIB_FROM, shortOf(RIB_FROM, besideTip, SHORT), W)));
const besideGap = besideOf(W);

// An outer leaf: a circle of 46.1 above, a ruled line below, and a midrib struck at 120.
const outerAbove: Circle = { c: [46.7, -29.4], r: 46.1 };
const UNDER: [V, V] = [[59, -19.5], [93, -22.5]];
const outerTip = nearest(lineCircle(UNDER[0], UNDER[1], outerAbove.c, outerAbove.r), [93, -22]);
const outerRib = circleThrough(outerTip, [45, 2], 120, [15, -114]);
const underAt = (x: number): number => UNDER[0][1] + ((x - UNDER[0][0]) * (UNDER[1][1] - UNDER[0][1])) / (UNDER[1][0] - UNDER[0][0]);
const outerBody: Area = {
  edges: [...disc(outerAbove.c, outerAbove.r), seg([20, underAt(20)], [outerTip[0] + 4, underAt(outerTip[0] + 4)])],
  has: (p) => vdist(p, outerAbove.c) < outerAbove.r && p[1] > underAt(p[0]),
};
const outer = less(outerBody, middleGap, besideGap, line(outerRib, cross(outerRib, besideOuter, [44, 3]), cross(outerRib, { c: outerTip, r: SHORT }, [88, -19])));
const outerGap = round(outerAbove.c, outerAbove.r + W);

// The plum blossom: five petals of 8.3 standing 17.8 from its heart, 55 above the centre, about a heart of 5.75.
const HEART: V = [0, 55];
const PETAL = 8.3;
const petals: V[] = [0, 72, 144, 216, 288].map((turn) => [HEART[0] + 17.8 * Math.sin((turn * Math.PI) / 180), HEART[1] + 17.8 * Math.cos((turn * Math.PI) / 180)]);
const blossom = any(round(HEART, 5.75), ...petals.map((centre) => round(centre, PETAL)));

// Its stalk: a cup 15 wide at the foot and 34 at the lip, and a stem 9.5 wide that runs up between the two lower petals.
const LIP = 29;
const stalk = less(
  any(within(ruled([[-7.5, NECK + W], [7.5, NECK + W], [17, LIP], [-17, LIP]])), within(ruled([[-4.75, LIP - 1], [4.75, LIP - 1], [4.75, HEART[1] - 12], [-4.75, HEART[1] - 12]]))),
  ...petals.map((centre) => round(centre, PETAL + W)),
);

// A pine: three circles for its crown above a floor struck at 73, a white bough with two twigs and a fork, a short trunk on the
// outer leaf, a spur at its inner end and three needles below it.
const FLOOR: Circle = { c: [55, -45], r: 73 };
const LOBES: Circle[] = [{ c: [41, 35], r: 10 }, { c: [61, 38.5], r: 13 }, { c: [79, 30], r: 10.5 }];
const BOUGH = 32.5;
const FORK: V = [68, BOUGH];
const crown = less(
  any(all(any(...LOBES.map((lobe) => round(lobe.c, lobe.r))), outside(FLOOR)), stroke([38, 27], [25, 23.5])),
  stroke([40, BOUGH], FORK),
  stroke([50, BOUGH], [46, 40]),
  stroke([59, BOUGH], [59.5, 42.5]),
  stroke(FORK, [75.5, 36]),
  stroke(FORK, [79, 27.5]),
);
const trunk = less(all(within(ruled([[53, 32], [66.5, 30], [58.5, 14], [53, 14]])), round(FLOOR.c, FLOOR.r - W)), outerGap);
const needles = any(stroke([44, 22.5], [35, 20.5]), stroke([70, 22], [85.5, 15.5]), stroke([67, 18.5], [79.5, 11]));

export function shochikubaiRindoBuild(c: Builder): void {
  c.guideCircle(C0, R);
  ink(c, "bamboo-grass", middle);
  for (const leaf of [beside, outer]) {
    ink(c, "bamboo-grass", leaf);
    ink(c, "bamboo-grass", leaf, true);
  }
  ink(c, "plum", stalk);
  ink(c, "plum", blossom);
  for (const mirror of [false, true]) {
    ink(c, "pine", trunk, mirror);
    ink(c, "pine", crown, mirror);
    ink(c, "pine", needles, mirror);
  }
}
