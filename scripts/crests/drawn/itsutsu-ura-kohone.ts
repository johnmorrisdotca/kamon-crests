// Five spatterdock leaves from behind, 五つ裏河骨, struck from its cell in the 1892 crest book (frame 33, right page, row 4,
// third column from the right): five heart-shaped leaves, points outward, round a small disc, each with a stalk from the disc
// to the middle of its leaf, the stalk widening outward and ending in a point that lies over the leaf.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. A leaf's side is an arc of SIDE struck from the
// leaf's tip, its centre where that compass cuts the circle of SIDE_HUB about the centre; each lower corner is a circle of CORNER
// that touches the side, its centre where the circle of SIDE - CORNER about the side's centre cuts the circle of CORNER_HUB. A
// stalk lies between two lines ruled through the centre, STALK degrees either side of the leaf's axis, and its point between two
// lines from the apex on the axis to where those lines cross the circle of SHOULDER. The stalk lies over its leaf, a white line
// clear of it. One leaf and its stalk are drawn, then stepped round five times, clockwise.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carveWhere, circleCircle, disc, inside, nearest, rotated, seg, toPath, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const GAP = 2.5;
const FIFTHS = [0, 72, 144, 216, 288];

/** The leaf's tip stands on the layout circle. */
const TIP: V = [0, 96];
const SIDE = { r: 85, hub: 42 };
const CORNER = { r: 18, hub: 60.5 };
/** The disc, and the white line round it. */
const DISC = 10;
/** The stalk: the half-angle of its wedge, the circle its shoulders stand on, and its apex on the axis. */
const STALK = 10.5;
const SHOULDER = 51.5;
const APEX: V = [0, 55];

const meet = (a: Circle, b: Circle, hint: V): V => nearest(circleCircle(a.c, a.r, b.c, b.r), hint);
const flipX = (c: Circle): Circle => ({ c: [-c.c[0], c.c[1]], r: c.r });
const grown = (c: Circle, d: number): Circle => ({ c: c.c, r: c.r + d });

/** The right side's circle, its centre on the left of the axis, and the right corner, touching it from inside. */
const rightSide: Circle = { c: nearest(circleCircle(TIP, SIDE.r, [0, 0], SIDE.hub), [-35, 18]), r: SIDE.r };
const rightCorner: Circle = { c: nearest(circleCircle(rightSide.c, SIDE.r - CORNER.r, [0, 0], CORNER.hub), [19, 57]), r: CORNER.r };

/** The upright leaf with its circles grown by `d`: from the tip down the left side, round the left corner to the notch, round the right corner and up the right side. */
const leaf = (d: number): Region => {
  const [rs, ls, rc, lc] = [grown(rightSide, d), grown(flipX(rightSide), d), grown(rightCorner, d), grown(flipX(rightCorner), d)];
  const touch = (side: Circle, corner: Circle): V => vadd(corner.c, vmul(vsub(corner.c, side.c), corner.r / vdist(corner.c, side.c)));
  const [tl, tr] = [touch(ls, lc), touch(rs, rc)];
  const tip = meet(rs, ls, [0, 100]);
  const notch = meet(rc, lc, [0, 50]);

  return [arcTo(ls, tip, tl, true), arcTo(lc, tl, notch, true), arcTo(rc, notch, tr, true), arcTo(rs, tr, tip, true)];
};

/** The stalk's edges, ruled through the centre, and its point's edges, from the apex to the shoulders. */
const along = (deg: number, r: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const shoulders: V[] = [along(-STALK, SHOULDER), along(STALK, SHOULDER)];
/** Which side of the line from `a` to `b` a point is, and how far: positive on the left. */
const side = (a: V, b: V, p: V): number => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / vdist(a, b);
/** The stalk with its edges moved out by `d`: inside the wedge and under the point. */
const inStalk = (p: V, d: number): boolean =>
  side([0, 0], shoulders[0], p) <= d && side([0, 0], shoulders[1], p) >= -d && side(APEX, shoulders[1], p) <= d && side(shoulders[0], APEX, p) <= d && p[1] > 0;
/** A line parallel to the one from `a` to `b`, moved `d` to its right, ruled full length. */
const moved = (a: V, b: V, d: number): Piece => {
  const n = vmul([b[1] - a[1], a[0] - b[0]], d / vdist(a, b));
  const [p, q] = [vadd(a, n), vadd(b, n)];
  const u = vmul(vsub(q, p), 1 / vdist(p, q));

  return seg(vadd(p, vmul(u, -240)), vadd(p, vmul(u, 240)));
};
const stalkLines = (d: number): Piece[] => [
  moved([0, 0], shoulders[0], -d),
  moved([0, 0], shoulders[1], d),
  moved(APEX, shoulders[1], -d),
  moved(shoulders[0], APEX, -d),
];

/** The upright leaf, less the white line round its stalk, and the stalk itself, less the white line round the disc. */
const unit = ((): Region[] => {
  const body = leaf(0);
  const outlines: Piece[] = [...body, ...stalkLines(0), ...stalkLines(GAP), ...disc([0, 0], DISC + GAP)];

  return carveWhere(outlines, (p) => {
    const inLeaf = inside(body, p) && !inStalk(p, GAP);
    const stalk = inStalk(p, 0) && Math.hypot(p[0], p[1]) > DISC + GAP;

    return inLeaf || stalk;
  });
})();

/** Strikes the layout, inks the disc, then the upright leaf and its stalk, and steps them round, clockwise. */
export const itsutsuUraKohoneBuild = (c: Builder): void => {
  c.guideCircle(C0, TIP[1]);
  c.guideCircle(C0, CORNER.hub);
  c.guideCircle(C0, APEX[1]);
  c.guideCircle(C0, SHOULDER);
  c.guideCircle(C0, SIDE.hub);
  c.guideCircle(C0, DISC + GAP);
  c.guideCircle(C0, DISC);
  c.fill("spatterdock", toPath([disc([0, 0], DISC)], PLACING));
  for (const turn of FIFTHS) c.fill("spatterdock", toPath(unit.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))), PLACING));
};
