// A single gohei wand, 一本幣, struck from its cell in the 1892 crest book (frame 10, left page, row 2, fourth column from the right):
// a staff standing up the middle in front of a tall five-sided head, two stepped bands of paper spread from the head like wings,
// and three paper streamers hanging under each wing, each folded into four blocks, every printed line a white line.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. The head's tip stands on the top of the layout
// circle, and the wings' three arcs are struck from it. One side is drawn, the right, then mirrored for the left; the head is inked
// first and the staff last. Every corner below is a point read from the cell, the mean of its two sides.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { carveWhere, disc, lineCircle, mirrored, nearest, seg, toPath, vadd, vdist, vmul } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
/** A white line is this wide, the printed line's middle down its middle. */
const GAP = 2.5;
const H = GAP / 2;

/** The head: its tip on the layout circle, its shoulders and its foot, the right side's corners. */
const APEX: V = [0, 96];
const SHOULDER: V = [18.5, 82.5];
const FOOT: V = [12.5, 17.5];
const HEAD: V[] = [APEX, SHOULDER, FOOT, [-FOOT[0], FOOT[1]], [-SHOULDER[0], SHOULDER[1]]];
/** The staff: its half width, its top inside the head and its foot. */
const STAFF = 4;
const STAFF_TOP = 55;
const STAFF_FOOT = -87;
/** The wings' arcs, struck from the head's tip: the upper band's inner arc, the arc between the bands, the outer band's arc. */
const INNER = 34.5;
const MIDDLE = 56.5;
const OUTER = 76.5;
/** The outer band's straight top edge, the upper band's, and the upper band's end, ruled down from where the two meet. */
const OUTER_EDGE: [V, V] = [[66.5, 61.5], [49, 66]];
const UPPER_EDGE: [V, V] = [[47, 74], [34, 78.5]];

/** A point on the outer arc, `x` out from the upright. */
const onOuter = (x: number): V => [x, APEX[1] - Math.sqrt(OUTER * OUTER - x * x)];
/**
 * The three streamers, from the outside in: each a run of five pairs of corners, the outer corner first. The first pair stands on
 * the outer arc (the innermost streamer's inner corner on the head's foot); each fold between blocks runs from one corner of a pair
 * to the other.
 */
const STREAMERS: [V, V][][] = [
  [[onOuter(53), onOuter(42)], [[70, 32.5], [58.5, 18.5]], [[88.5, 12], [72, 4]], [[89, -11.5], [73.5, -15]], [[91, -29.5], [75, -31]]],
  [[onOuter(40), onOuter(24.5)], [[52.5, 10], [37, 3.5]], [[63, -8], [45.5, -14]], [[65, -29], [46.5, -34]], [[68.5, -47.5], [49, -52.5]]],
  [[onOuter(23), [6.5, FOOT[1]]], [[30, 0.5], [13.5, -3]], [[36.5, -21], [17.5, -22]], [[32.5, -41], [13, -41.5]], [[29, -60.5], [10, -61.5]]],
];

/** How far `p` stands to the left of the line from `a` to `b`. */
const leftOf = (p: V, a: V, b: V): number => {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];

  return (dx * (p[1] - a[1]) - dy * (p[0] - a[0])) / Math.hypot(dx, dy);
};
const lineThrough = (a: V, b: V): Piece => {
  const d = vmul([b[0] - a[0], b[1] - a[1]], 1 / vdist(a, b));

  return seg(vadd(a, vmul(d, -400)), vadd(a, vmul(d, 400)));
};
/** The line through `a` and `b` moved `by` to its left. */
const offsetLine = (a: V, b: V, by: number): Piece => {
  const d = vmul([b[0] - a[0], b[1] - a[1]], 1 / vdist(a, b));
  const n: V = [-d[1], d[0]];

  return lineThrough(vadd(a, vmul(n, by)), vadd(b, vmul(n, by)));
};
const fromApex = (p: V): number => vdist(p, APEX);

/** The foot of the upper band's end: where the outer band's top edge meets the middle arc. */
const END_FOOT = nearest(lineCircle(OUTER_EDGE[0], OUTER_EDGE[1], APEX, MIDDLE), [45, 67]);
const END_TOP = UPPER_EDGE[0];

/** Inside the head, `by` in from its edges (the head's corners go clockwise, so the inside is on each edge's right). */
const inHead = (p: V, by: number): boolean => HEAD.every((a, i) => -leftOf(p, a, HEAD[(i + 1) % HEAD.length]) > by);
const inStaff = (p: V, by: number): boolean => Math.abs(p[0]) < STAFF - by && p[1] < STAFF_TOP - by && p[1] > STAFF_FOOT + by;

const headInk = (p: V): boolean => inHead(p, H) && !(Math.abs(p[0]) < STAFF + H && p[1] < STAFF_TOP + H);
const staffInk = (p: V): boolean => inStaff(p, H);

/** A quadrilateral's corners in order; inside, `by` in from the edges that are given (`skip` names an edge left open). */
const inQuad = (p: V, q: V[], by: number, skip = -1): boolean => {
  const turn = Math.sign(leftOf(q[2], q[0], q[1]));

  return q.every((a, i) => i === skip || turn * leftOf(p, a, q[(i + 1) % 4]) > by);
};

/** The right side: the two bands of the wing, then the streamers, each block `H` in from its printed lines. */
const sideInk = (p: V): boolean => {
  if (p[0] <= 0 || inHead(p, -H)) return false;
  const d = fromApex(p);
  const belowOuterEdge = leftOf(p, OUTER_EDGE[0], OUTER_EDGE[1]) > H;
  const belowUpperEdge = leftOf(p, UPPER_EDGE[0], UPPER_EDGE[1]) > H;
  const insideEnd = leftOf(p, END_FOOT, END_TOP) > H;
  if (d > INNER + H && d < MIDDLE - H && belowUpperEdge && insideEnd) return true;
  if (d > MIDDLE + H && d < OUTER - H && belowOuterEdge) return true;
  if (d < OUTER + H) return false;

  return STREAMERS.some((run) =>
    run.slice(0, 4).some((pair, k) => {
      const [o, i] = pair;
      const [o2, i2] = run[k + 1];

      // The first block's top is the outer arc (and the head's foot): its chord is left open.
      return inQuad(p, [o, i, i2, o2], H, k === 0 ? 0 : -1);
    }),
  );
};

const headLines: Piece[] = HEAD.flatMap((a, i) => [offsetLine(a, HEAD[(i + 1) % HEAD.length], H), offsetLine(a, HEAD[(i + 1) % HEAD.length], -H)]);
const staffLines = (by: number): Piece[] => [
  ...[STAFF - by, -(STAFF - by)].map((x) => seg([x, 400], [x, -400])),
  seg([-400, STAFF_TOP - by], [400, STAFF_TOP - by]),
  seg([-400, STAFF_FOOT + by], [400, STAFF_FOOT + by]),
];
const sideLines: Piece[] = [
  ...headLines,
  ...[INNER, MIDDLE, OUTER].flatMap((r) => [...disc(APEX, r - H), ...disc(APEX, r + H)]),
  offsetLine(OUTER_EDGE[0], OUTER_EDGE[1], H),
  offsetLine(UPPER_EDGE[0], UPPER_EDGE[1], H),
  offsetLine(END_FOOT, END_TOP, H),
  ...STREAMERS.flatMap((run) =>
    run.flatMap(([o, i], k) => {
      const lines: Piece[] = [];
      if (k > 0) lines.push(offsetLine(o, i, H), offsetLine(o, i, -H));
      if (k < 4) {
        const [o2, i2] = run[k + 1];
        lines.push(offsetLine(o, o2, H), offsetLine(o, o2, -H), offsetLine(i, i2, H), offsetLine(i, i2, -H));
      }

      return lines;
    }),
  ),
];

const head = carveWhere([...headLines, ...staffLines(-H)], headInk);
const side = carveWhere(sideLines, sideInk);
const staff = carveWhere(staffLines(H), staffInk);

/** Strikes the wings' arcs from the head's tip, inks the head, the right side, the left side mirrored, then the staff. */
export const ipponHeiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, 96);
  for (const r of [OUTER + H, OUTER - H, MIDDLE + H, MIDDLE - H, INNER + H, INNER - H]) c.guideCircle([C0[0] + APEX[0], C0[1] - APEX[1]], r);
  c.fill("hei", toPath(head, PLACING));
  c.fill("hei", toPath(side, PLACING));
  c.fill("hei", toPath(side.map((loop: Region) => loop.map(mirrored)), PLACING));
  c.fill("hei", toPath(staff, PLACING));
};

