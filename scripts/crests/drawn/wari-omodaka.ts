// 割り沢瀉, frame 14 L r4c1. One arrowhead leaf split down the middle: two halves meet at the top and part below, a sprig in the split and two stalks under them.
// The frame: x to the right, y up, in the page's own units. The right half is struck and the left one is its mirror.
import type { Builder } from "../../construct/builder.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { arcTo, bowedArc, carve, DEG, disc, mirrored, onCircle, reversed, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const GAP = 2.2;
const RIM: Circle = { c: [0, 0], r: 96 };
const TOP: V = [0, 96];
/** Where the inner edge turns from the round of the top to the flare of the inner corner. */
const WAIST: V = [35, 52];
const CORNER: V = [53, 9];
const FOOT: V = [10, -55];
/** Where the lower edge leaves the rim. */
const HEEL = onCircle(RIM.c, RIM.r, -14 * DEG);
const JOINT: V = [84, 8];
const JOINT_R = 5;
/** The two stalks under the leaf: the inner edge of the outer one, and both edges of the inner one. */
const OUTER_IN: Circle = { c: [0, -3], r: 88 };
const INNER_OUT: Circle = { c: [0, -1], r: 84 };
const INNER_IN: Circle = { c: [0, -2], r: 77 };

const bent = (from: V, to: V, bow: number, width: number): Region => {
  const arc = bowedArc(from, to, bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1) : thickSeg(from, to, width);
};

const under = bowedArc(HEEL, FOOT, 7);
const leaf: Region = [arcTo(RIM, TOP, HEEL, false), under, bowedArc(FOOT, CORNER, 10), bowedArc(CORNER, WAIST, 1.5), bowedArc(WAIST, TOP, -5.8)];
/** The upper rib stops short of the top, where the halves join. */
const RIB = bowedArc(TOP, JOINT, 17);
if (RIB.t !== "A") throw new Error("the upper rib is an arc");
const ribs: Region[] = [thickArc(RIB.c, RIB.r, GAP, RIB.a0 - 8 * DEG, RIB.a1), bent(JOINT, FOOT, -4, GAP), disc(JOINT, JOINT_R)];
const half = carve([leaf], ribs);

/** The sprig, as on the standing arrowhead: a stem with two forks and five blossoms, each three equal circles. */
const ROOT: V = [38, -4];
const TIP: V = [10.5, 30];
const [lowFork, highFork] = [.36, .6].map((t) => vadd(ROOT, vmul(vsub(TIP, ROOT), t)));
const BLOSSOMS: [V, number][] = [[TIP, 129], [[29, 27.5], 100], [[38, 14.5], 80], [[9.5, 13], 180], [[15, -3.5], 190]];
const sprig: Region[] = [
  thickSeg(ROOT, TIP, 3.5),
  thickSeg(lowFork, BLOSSOMS[2][0], 2.4),
  thickSeg(lowFork, BLOSSOMS[4][0], 2.4),
  thickSeg(highFork, BLOSSOMS[1][0], 2.4),
  thickSeg(highFork, BLOSSOMS[3][0], 2.4),
  ...BLOSSOMS.flatMap(([centre, direction]) => [0, 120, 240].map((turn) => disc(onCircle(centre, 3.4, (direction + turn) * DEG), 4))),
];

const mirror = (region: Region): Region => region.map(mirrored);
/** All that lies over the stalks: the two halves and the split between them. */
const above: Region = [arcTo(RIM, [-HEEL[0], HEEL[1]], HEEL, false), under, seg(FOOT, [-FOOT[0], FOOT[1]]), reversed(mirrored(under))];
const underGap = bent(HEEL, FOOT, 7, GAP * 2);

export function wariOmodakaBuild(c: Builder): void {
  const ink = (loops: Region[]): void => c.fill("sword-leaf", toPath(loops, { k: 1 }), "evenodd");
  c.guideCircle(C0, R);
  ink(half);
  ink(half.map(mirror));
  const spray = carve(sprig, [leaf]);
  ink(spray);
  ink(spray.map(mirror));
  const cover = [above, underGap, mirror(underGap)];
  ink(carve([disc(RIM.c, RIM.r)], [disc(OUTER_IN.c, OUTER_IN.r), ...cover]));
  ink(carve([disc(INNER_OUT.c, INNER_OUT.r)], [disc(INNER_IN.c, INNER_IN.r), ...cover]));
}
