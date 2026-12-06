// 丸に橘, set out with the compass and the ruler from its own cell of the 1892 crest book (frame 20, left page, third row, second
// column from the right). Every number is read from that cell on the package's 200-unit page, the outer line of the cell's ring on
// the layout circle, and is the mean of the print's two halves.
import type { Builder } from "../../construct/builder.ts";
import { disc, lineCircle, mirrored, nearest, seg, thickArc, thickSeg, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, V } from "../../construct/compass.ts";
import { W, above, all, any, cross, drop, ink, less, line, pair, round, within } from "./area.ts";
import type { Area } from "./area.ts";

/** A midrib or a fold stops this far short of its leaf's tip, so the tip stays whole. */
const SHORT = 5;
/** The point of a circle on the level line at `y`, nearest `near`. */
const level = (circle: Circle, y: number, near: V): V => nearest(lineCircle([0, y], [1, y], circle.c, circle.r), near);

// The fruit: a circle of 49.5 about a point 9.5 above the centre, and two shoulders of 28 on the level line through that point,
// 24 either side of the axis. The fruit is struck 1 inside its printed outline, 50.5 and 29, and the leaves round it are cut back
// to the same circles opened by the white line's width. Three more circles are struck about the same point: 15 for the middle segment, 36 for the outer two.
const BODY: V = [0, 9.5];
const SHOULDER: V = [24, 9.5];
const fruitOf = (open: number): Area => ({
  edges: [...disc(BODY, 49.5 + open), ...disc(SHOULDER, 28 + open), ...disc([-SHOULDER[0], SHOULDER[1]], 28 + open)],
  has: (p) => vdist(p, BODY) < 49.5 + open && (p[1] < BODY[1] || vdist([Math.abs(p[0]), p[1]], SHOULDER) < 28 + open),
});
/** The fruit lies over the leaves: each is cut back to the fruit's circles opened by the white line's width. */
const fruitGap = fruitOf(W);

// The stem: 10.5 either side of the axis, set square against the fruit on the chord 40.5 below the centre, its foot rounded on two
// circles of 3, and an arm to each lower leaf.
const STEM = 10.5;
const CHORD = -40.5;
const FOOT = -78.5;
const ARM_TOP = -54.5;
const ARM_END = 21.7;
const ARM_UNDER: [V, V] = [[STEM, -65.2], [ARM_END, -61.7]];
const CORNER: V = [STEM - 3, FOOT + 3];
const underArm = (x: number): number => ARM_UNDER[0][1] + ((x - ARM_UNDER[0][0]) * (ARM_UNDER[1][1] - ARM_UNDER[0][1])) / (ARM_UNDER[1][0] - ARM_UNDER[0][0]);
const stemHalf = (x: number, y: number): boolean => {
  if (x < STEM) return y < CHORD - W / 2 && y > FOOT && !(x > CORNER[0] && y < CORNER[1] && vdist([x, y], CORNER) > 3);

  return x < ARM_END - W / 2 && y < ARM_TOP && y > underArm(x);
};
const stemEdges: Piece[] = [seg([STEM, CHORD - W / 2], [STEM, FOOT]), seg([STEM, ARM_TOP], [ARM_END, ARM_TOP]), seg([ARM_END - W / 2, ARM_TOP + 4], [ARM_END - W / 2, -66]), seg(ARM_UNDER[0], [ARM_END, ARM_UNDER[1][1]]), ...disc(CORNER, 3)];
const stem: Area = {
  edges: [seg([-STEM, CHORD - W / 2], [STEM, CHORD - W / 2]), seg([-STEM, FOOT], [STEM, FOOT]), ...stemEdges, ...stemEdges.map(mirrored)],
  has: (p) => stemHalf(Math.abs(p[0]), p[1]),
};

// The segments: the middle one an arch, a half circle of 15 about the fruit's centre on two sides struck at 116 from the same level line; the outer two
// hooks, each a circle of 13.5 that touches the circle of 36 from inside and runs on down it.
const arch: Circle = { c: BODY, r: 15 };
const archTurn: V = [BODY[0] + arch.r, BODY[1]];
const ARCH_SIDE = 116;
const archSide: Circle = { c: [archTurn[0] - ARCH_SIDE, BODY[1]], r: ARCH_SIDE };
const hookSide: Circle = { c: BODY, r: 36 };
const HOOK = 13.5;
/** The hook's centre: 2.5 above the fruit's level, on the circle of 22.5 about the fruit's centre, so that its circle touches the 36. */
const HOOK_AT = level({ c: BODY, r: hookSide.r - HOOK }, BODY[1] + 2.5, [22, 12]);
const hookTop: Circle = { c: HOOK_AT, r: HOOK };
const hookTouch = vadd(BODY, vmul(vunit(vsub(HOOK_AT, BODY)), hookSide.r));
const segments = any(
  { edges: thickArc(BODY, arch.r, W, 0, Math.PI), has: (p) => p[1] > BODY[1] && Math.abs(vdist(p, BODY) - arch.r) < W / 2 },
  pair(any(
    line(archSide, archTurn, level(archSide, -14, [12, -14])),
    line(hookTop, cross(hookTop, arch, [11, 20]), hookTouch),
    line(hookSide, hookTouch, level(hookSide, -15, [26, -15])),
  )),
);

// Three white drops at the foot of the fruit, each running into the white line along the stem's end.
const marks = any(drop([0, -29], 6.3, [0, -45]), pair(drop([13.2, -32.5], 4.3, [5.5, -40.5])));

const orange = less(all(fruitOf(0), above(CHORD + W / 2, 30)), segments, marks);

// The calyx: the space between the shoulders under a circle of 26.5 struck 15 above the centre.
const CALYX: V = [0, 15];
const calyx = less(round(CALYX, 26.5 - W / 2), fruitGap);

// The leaf that stands above: two circles of 60, 31 either side of the axis and 32 above the centre.
const CROWN: V = [31, 32];
const crownTip = Math.sqrt(60 * 60 - CROWN[0] * CROWN[0]) + CROWN[1];
const crown = less(all(round(CROWN, 60), round([-CROWN[0], CROWN[1]], 60)), fruitGap, round(CALYX, 26.5 + W / 2), within(thickSeg(CALYX, [0, crownTip - SHORT], W)));

// A side leaf: a circle of 42 above and one of 51.5 below, and a fold struck at 28 from the fruit towards the tip.
const earAbove: Circle = { c: [50, 0], r: 42 };
const earBelow: Circle = { c: [26, 44], r: 51.5 };
const earTip = cross(earAbove, earBelow, [78, 31]);
const fold: Circle = { c: [68.5, 6], r: 28 };
const ear = less(all(round(earAbove.c, earAbove.r), round(earBelow.c, earBelow.r)), fruitGap, line(fold, cross(fold, { c: BODY, r: 49.5 }, [46, 25]), cross(fold, { c: earTip, r: SHORT }, [74, 33])));

// A lower leaf: a circle of 48 above and one of 43 below, its upper edge turned down to the arm on a circle of 28 that touches
// the upper circle from inside, and a midrib struck at 107 from the arm's end towards the tip.
const lowAbove: Circle = { c: [59, -71.5], r: 48 };
const lowBelow: Circle = { c: [32, -19], r: 43 };
const TURN: V = [47, -55.5];
const lowTurn: Circle = { c: TURN, r: lowAbove.r - vdist(TURN, lowAbove.c) };
const lowTip = cross(lowAbove, lowBelow, [82, -27]);
const rib: Circle = { c: [97, -132], r: 107 };
/** Past the point where the two upper circles touch, towards the tip, the leaf follows the larger one. */
const pastTouch = (p: V): boolean => (TURN[0] - lowAbove.c[0]) * (p[1] - lowAbove.c[1]) - (TURN[1] - lowAbove.c[1]) * (p[0] - lowAbove.c[0]) < 0;
const leafBody: Area = {
  edges: [...disc(lowAbove.c, lowAbove.r), ...disc(lowBelow.c, lowBelow.r), ...disc(lowTurn.c, lowTurn.r), seg([ARM_END + W / 2, ARM_TOP + W], [ARM_END + W / 2, -66]), seg([STEM, ARM_TOP + W], [ARM_END + W / 2, ARM_TOP + W])],
  has: (p) => vdist(p, lowAbove.c) < lowAbove.r && vdist(p, lowBelow.c) < lowBelow.r && (pastTouch(p) || vdist(p, lowTurn.c) < lowTurn.r) && (p[0] > ARM_END + W / 2 || p[1] > ARM_TOP + W),
};
const low = less(leafBody, line(rib, nearest(lineCircle([ARM_END, 0], [ARM_END, 1], rib.c, rib.r), [ARM_END, -56]), cross(rib, { c: lowTip, r: SHORT }, [78, -29])));

export function maruNiTachibanaBuild(c: Builder): void {
  ink(c, "tachibana", crown);
  for (const leaf of [ear, low]) {
    ink(c, "tachibana", leaf);
    ink(c, "tachibana", leaf, true);
  }
  ink(c, "tachibana", stem);
  ink(c, "tachibana", orange);
  ink(c, "tachibana", calyx);
}
