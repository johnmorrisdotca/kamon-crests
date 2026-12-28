// 橘, set out with the compass and the ruler from its own cell of the 1892 crest book (frame 20, left page, third row, third column).
// Every number is read from that cell on the package's 200-unit page, with the cell turned 3 degrees to stand upright.
import type { Builder } from "../../construct/builder.ts";
import { angleOf, bowedArc, carveWhere, circleCircle, circleThrough, disc, inside, lineCircle, mirrored, nearest, seg, thickArc, thickSeg, toPath, vdist, vlen, vmul } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { WEIGHT } from "../../construct/builder.ts";

/** A piece of the drawing: the circles and lines its outline is taken from, and whether a point is in it. */
interface Area {
  edges: Piece[];
  has: (p: V) => boolean;
}

const W = WEIGHT.thread;
const round = (c: V, r: number): Area => ({ edges: disc(c, r), has: (p) => vdist(p, c) < r });
const within = (region: Region): Area => ({ edges: region, has: (p) => inside(region, p) });
const all = (...areas: Area[]): Area => ({ edges: areas.flatMap((a) => a.edges), has: (p) => areas.every((a) => a.has(p)) });
const any = (...areas: Area[]): Area => ({ edges: areas.flatMap((a) => a.edges), has: (p) => areas.some((a) => a.has(p)) });
const less = (area: Area, ...cuts: Area[]): Area => ({ edges: [area, ...cuts].flatMap((a) => a.edges), has: (p) => area.has(p) && !cuts.some((a) => a.has(p)) });
const flipped = (area: Area): Area => ({ edges: area.edges.map(mirrored), has: (p) => area.has([-p[0], p[1]]) });
const pair = (area: Area): Area => any(area, flipped(area));
/** A white line along the middle circle of its band, from one point to another. */
const line = (circle: Circle, from: V, to: V): Area => {
  const a0 = angleOf(circle.c, from);
  let turn = angleOf(circle.c, to) - a0;
  while (turn > Math.PI) turn -= 2 * Math.PI;
  while (turn < -Math.PI) turn += 2 * Math.PI;

  return within(thickArc(circle.c, circle.r, W, a0, a0 + turn));
};
/** The middle of a white line struck at `r` and `r` opened by the line's width. */
const mid = (c: V, r: number): Circle => ({ c, r: r + W / 2 });
const cross = (a: Circle, b: Circle, near: V): V => nearest(circleCircle(a.c, a.r, b.c, b.r), near);
/** A drop: a round head and the two ruled lines that touch it from a point. */
const drop = (head: V, r: number, point: V): Area => {
  const [a, b] = circleCircle(point, Math.sqrt(vdist(point, head) ** 2 - r * r), head, r);

  return { edges: [...disc(head, r), seg(point, a), seg(b, point)], has: (p) => vdist(p, head) < r || inside([seg(point, a), seg(a, b), seg(b, point)], p) };
};

// The fruit: a circle of 55 about a point 14 above the centre, and two shoulders of 32 on the level line through that point,
// each touching the circle from inside. The shoulders cross on the axis, under the calyx. The printed outline, 56 and 33, is the
// middle of the white line that parts the fruit from the leaves.
const BODY: V = [0, 14];
const SHOULDER: V = [23, 14];
const fruitOf = (open: number): Area => ({
  edges: [...disc(BODY, 55 + open), ...disc(SHOULDER, 32 + open), ...disc([-SHOULDER[0], SHOULDER[1]], 32 + open)],
  has: (p) => vdist([Math.abs(p[0]), p[1]], SHOULDER) < 32 + open || (p[1] < BODY[1] && vdist(p, BODY) < 55 + open),
});
const fruit = fruitOf(0);
/** The fruit lies over the leaves: each leaf is cut back to the fruit's circles opened by the white line's width. */
const fruitGap = fruitOf(W);

// The calyx at the top of the fruit, and the lines of the seven segments that fan from it.
const CALYX: V = [0, 38];
const calyxMid: Circle = { c: CALYX, r: 3 + W / 2 };
const outer = mid([15, 16], 24);
const middle = mid([-2, 9], 26);
const inner = mid([-52, 10], 60);
const foot = mid([0, 10], 8);
const innerFoot = mid([11, 21], 17);
const outerEnd = nearest(lineCircle([0, 14], [1, 14], outer.c, outer.r), [40, 14]);
const middleEnd = cross(middle, innerFoot, [25, 10]);
/** The foot of the middle segment is struck at 16 through the two points where its sides end, so the three lines meet in one point at each. */
const middleFoot = circleThrough(middleEnd, outerEnd, 16 + W / 2, [28, 26]);
const segments = any(
  within(thickArc(foot.c, foot.r, W, Math.PI, 2 * Math.PI)),
  pair(any(
    line(outer, cross(outer, calyxMid, [4, 38]), outerEnd),
    line(middle, cross(middle, calyxMid, [3, 35]), middleEnd),
    line(inner, cross(inner, calyxMid, [3, 35]), [foot.c[0] + foot.r, foot.c[1]]),
    line(innerFoot, cross(innerFoot, foot, [6, 4]), middleEnd),
    line(middleFoot, middleEnd, outerEnd),
    within(thickSeg(outerEnd, [BODY[0] + 60, BODY[1]], W)),
  )),
);

// Three white drops at the foot of the fruit, and the stem's end set into it.
const STEM = 10;
const STEM_TOP = -40;
const marks = any(drop([0, -29], 4, [0, -36]), pair(drop([16, -32], 2.5, [8, -36])));
const stemGap = within([seg([-STEM - W, STEM_TOP + W], [STEM + W, STEM_TOP + W]), seg([STEM + W, STEM_TOP + W], [STEM + W, -60]), seg([STEM + W, -60], [-STEM - W, -60]), seg([-STEM - W, -60], [-STEM - W, STEM_TOP + W])]);

// The leaf that stands above: two circles of 82 on the fruit's level line, 46 either side of the axis.
/** A midrib stops this far short of its leaf's tip, so the tip stays whole. */
const SHORT = 5;
const crown = less(
  all(round([-46, 14], 82), round([46, 14], 82), { edges: [], has: (p) => p[1] > BODY[1] }),
  fruitGap,
  round(CALYX, 3 + W),
  within(thickSeg(BODY, [0, 82 - SHORT], W)),
);

// A side leaf: a circle of 57 above and one of 52 below, its midrib on the line from the centre to its tip.
const sideAbove: Circle = { c: [54, -12], r: 57 };
const sideBelow: Circle = { c: [38, 38], r: 52 };
const sideTip = cross(sideAbove, sideBelow, [90, 33]);
const side = less(all(round(sideAbove.c, sideAbove.r), round(sideBelow.c, sideBelow.r)), fruitGap, within(thickSeg([0, 0], vmul(sideTip, 1 - SHORT / vlen(sideTip)), W)));

// A lower leaf: a circle of 54 above, one of 53 below and one of 44 at its base, and a white midrib between circles of 121 and 121
// opened by the line's width, which goes on from the twig's upper edge.
const lowAbove: Circle = { c: [66, -79], r: 54 };
const lowBelow: Circle = { c: [41, -15], r: 53 };
const BASE: V = [69, -60];
const lowTip = cross(lowAbove, lowBelow, [91, -31]);
const rib = mid([99, -153], 121);
const low = less(
  all(round(lowAbove.c, lowAbove.r), round(lowBelow.c, lowBelow.r), round(BASE, 44)),
  fruitGap,
  line(rib, cross(rib, { c: BASE, r: 44 + W / 2 }, [24, -57]), cross(rib, { c: lowTip, r: SHORT }, [86, -32])),
);

// The stem: 10 either side of the axis, a twig to each lower leaf, and a foot that widens on a circle of 25.
const TWIG: [V, V] = [[STEM, -61], [24, -57]];
const FILLET: Circle = { c: [24, -80], r: 14 };
const FLARE: Circle = { c: [35, -82], r: 25 };
const stemHalf = (x: number, y: number): boolean => {
  if (y >= STEM_TOP || y <= -93) return false;
  if (x < STEM) return y >= FLARE.c[1] || vdist([x, y], FLARE.c) > FLARE.r;
  if (y < FLARE.c[1]) return x < FLARE.c[0] && vdist([x, y], FLARE.c) > FLARE.r;
  const top = TWIG[0][1] + ((x - TWIG[0][0]) * (TWIG[1][1] - TWIG[0][1])) / (TWIG[1][0] - TWIG[0][0]);

  return y < top && y > FILLET.c[1] && x < FILLET.c[0] && vdist([x, y], FILLET.c) > FILLET.r && vdist([x, y], BASE) > 44 + W;
};
const stemEdges: Piece[] = [seg([STEM, STEM_TOP], [STEM, -93]), seg(TWIG[0], [30, TWIG[0][1] + ((30 - TWIG[0][0]) * (TWIG[1][1] - TWIG[0][1])) / (TWIG[1][0] - TWIG[0][0])]), ...disc(FILLET.c, FILLET.r), ...disc(FLARE.c, FLARE.r), ...disc(BASE, 44 + W)];
const stem: Area = {
  edges: [seg([-40, STEM_TOP], [40, STEM_TOP]), seg([-40, -93], [40, -93]), ...stemEdges, ...stemEdges.map(mirrored)],
  has: (p) => stemHalf(Math.abs(p[0]), p[1]),
};

const orange = less(fruit, segments, round(CALYX, 3 + W), marks, stemGap);

const ink = (c: Builder, area: Area, mirror = false): void => c.fill("tachibana", toPath(carveWhere(area.edges, area.has), { k: 1, mirror }), "evenodd");

export function tachibanaBuild(c: Builder): void {
  ink(c, crown);
  for (const leaf of [side, low]) {
    ink(c, leaf);
    ink(c, leaf, true);
  }
  ink(c, stem);
  ink(c, orange);
  ink(c, round(CALYX, 3));
}

// The 橘 of the 1891 book (frame 24, left page, first row, fifth column): the same fruit, leaves and stem, but the fruit holds
// three long arches in place of the seven segments, and a small pointed bud sits in the dip of its shoulders.
const bent = (from: V, to: V, bow: number): Area => {
  const arc = bowedArc(from, to, bow);
  if (arc.t !== "A") throw new Error("An arch needs a compass arc.");

  return within(thickArc(arc.c, arc.r, W, arc.a0, arc.a1));
};
const arches = any(
  bent([-12.5, 18], [12.5, 18], 10),
  pair(any(
    bent([-12.5, 18], [-10.5, -12], -3),
    bent([-34, 15], [-12.5, 20], 9),
    bent([-34, 15], [-30, -12], -3.5),
  )),
);

const BUD_SIDE: V = [8, 42];
const budArc = bowedArc([-BUD_SIDE[0], BUD_SIDE[1]], BUD_SIDE, 4.5);
const bud = within([budArc, seg(BUD_SIDE, [0, 36]), seg([0, 36], [-BUD_SIDE[0], BUD_SIDE[1]])]);
const budGap = any(
  bent([-BUD_SIDE[0] - W / 2, BUD_SIDE[1]], [BUD_SIDE[0] + W / 2, BUD_SIDE[1]], 4.5 + W / 2),
  pair(within(thickSeg([-BUD_SIDE[0] - W / 2, BUD_SIDE[1]], [0, 36 - W * 0.7], W))),
);

// The side and lower leaves are narrower here than in the plain crest, so each is the space of two circles read from this cell.
const longSideAbove: Circle = { c: [62, 12], r: 35 };
const longSideBelow: Circle = { c: [9, 60], r: 77.5 };
const longSideTip = cross(longSideAbove, longSideBelow, [84, 39]);
const longSide = less(all(round(longSideAbove.c, longSideAbove.r), round(longSideBelow.c, longSideBelow.r)), fruitGap, within(thickSeg([0, 0], vmul(longSideTip, 1 - SHORT / vlen(longSideTip)), W)));
const longLowAbove: Circle = { c: [67, -84], r: 59.5 };
const longLowBelow: Circle = { c: [30.5, -10], r: 62.5 };
const longLow = less(all(round(longLowAbove.c, longLowAbove.r), round(longLowBelow.c, longLowBelow.r), round(BASE, 44)), fruitGap, bent([22, -59], [85, -31], 3));

export function kawariTachibanaBuild(c: Builder): void {
  ink(c, less(crown, budGap, bud));
  for (const leaf of [longSide, longLow]) {
    ink(c, leaf);
    ink(c, leaf, true);
  }
  ink(c, stem);
  ink(c, less(fruit, arches, budGap, bud, marks, stemGap));
  ink(c, less(bud, pair(within(thickSeg([-BUD_SIDE[0] - W / 2, BUD_SIDE[1]], [0, 36 - W * 0.7], W)))));
}
