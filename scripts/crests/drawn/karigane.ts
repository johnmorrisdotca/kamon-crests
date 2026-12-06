// The wild goose, 雁金, struck and ruled, measured from its cell in the 1892 crest book (伊呂波分新撰紋帳, frame 17, left page, fourth
// row, fourth column from the right: 雁金). The wings are the black left between four circles: two struck from below for their upper
// edges, which cross on the axis, and two for the hollows under them, which meet in the point of the tail. The head is a circle on
// the axis, partly behind the wings, with a ringed eye, a cheek arc and a ruled beak whose root is a small circle.
//
// The frame: the crest's centre at (0, 0), x to the right, y up, in the page's own units: every centre is a grid point and every
// compass width a whole number. A white line is 1 wide, the gap between a circle of r and one of r + 1.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, circleCircle, disc, lineCircle, mirrored, nearest, onCircle, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

/** A circle far outside the page, for what lies outside some outlines: it crosses nothing, so no edge is ever taken from it. */
const FAR = disc([0, 0], 4000);
const outside = (regions: Region[]): Region => [...carve(regions, []).flat(), ...FAR];
const round = (circle: Circle, grow = 0): Region => disc(circle.c, circle.r + grow);
/** The white between a circle of r and one of r + 1, all the way round. */
const ringOf = (c: V, r: number): Region => carve([disc(c, r + 1)], [disc(c, r)]).flat();
const flipped = (regions: Region[]): Region[] => regions.map((region) => region.map(mirrored));
const both = (regions: Region[]): Region[] => [...regions, ...flipped(regions)];
/** The shape's last piece is its longest arc, so that the compass arm rests on a centre that arc gives exactly. */
const settled = (loops: Region[]): Region[] => {
  const last = loops[loops.length - 1];
  const span = (i: number): number => {
    const p = last[i];

    return p.t === "A" ? p.r * Math.min(Math.abs(p.a1 - p.a0), 2.6) : 0;
  };
  const at = last.reduce((best, _, i) => (span(i) > span(best) ? i : best), 0);

  return [...loops.slice(0, -1), [...last.slice(at + 1), ...last.slice(0, at + 1)]];
};

// The goose flying, seen from above with its head in profile: 雁金.
/** The right wing's upper edge, and the hollow under it; the left wing's are their mirror images. */
const TOP: Circle = { c: [43, -82], r: 106 };
const LOW: Circle = { c: [94, -88], r: 98 };
const HEAD: Circle = { c: [0, 21], r: 39 };
const EYE: V = [-13, 45];
/** The cheek arc's circle. */
const CHEEK: Circle = { c: [-6, 41], r: 15 };
/** The beak: its point, and the small circle its root lies on; its edges are ruled from the point to where that circle crosses the head. */
const BEAK: V = [-52, 36];
const ROOT: Circle = { c: [-32, 36], r: 7 };
const beakTop = nearest(circleCircle(HEAD.c, HEAD.r, ROOT.c, ROOT.r), [-32, 43]);
const beakFoot = nearest(circleCircle(HEAD.c, HEAD.r, ROOT.c, ROOT.r), [-38, 32]);
/** Where the wings' upper edges cross on the axis, and where the right one leaves the head. */
const leftTop: Circle = { c: [-TOP.c[0], TOP.c[1]], r: TOP.r };
const crossing = nearest(circleCircle(TOP.c, TOP.r, leftTop.c, leftTop.r), [0, 15]);
const shoulder = nearest(circleCircle(TOP.c, TOP.r, HEAD.c, HEAD.r), [39, 24]);
const angleAt = (circle: Circle, p: V): number => Math.atan2(p[1] - circle.c[1], p[0] - circle.c[0]);

const flying: Region[] = settled(
  carve(
    [...both([round(TOP)]), round(HEAD), [seg(BEAK, beakTop), seg(beakTop, beakFoot), seg(beakFoot, BEAK)]],
    [
      outside([disc([0, 0], 100)]),
      ...both([round(LOW)]),
      // The eye: a dot and a ring about one centre, and the cheek's arc.
      disc(EYE, 2),
      ringOf(EYE, 6),
      thickArc(CHEEK.c, CHEEK.r + 0.5, 1, -74 * DEG, 62 * DEG),
      // The beak's root on its small circle, and its mouth, level from near its point to the root circle's centre.
      thickArc(ROOT.c, ROOT.r + 0.5, 1, angleAt(ROOT, beakFoot), angleAt(ROOT, beakTop)),
      thickSeg([-48, 36], ROOT.c, 1),
      // The collar: the wings' upper edges carried on across the head, from the nape out.
      ...both([thickArc(TOP.c, TOP.r + 0.5, 1, angleAt(TOP, shoulder) - 2 * DEG, angleAt(TOP, crossing))]),
    ],
  ),
);

/** Draws the flying goose to fill the layout circle of radius `reach`. */
export const kariganeBuild = (c: Builder, reach: number): void => {
  const placing: Placing = { k: reach / 96 };
  c.fill("goose", toPath(flying, placing));
};

// Two geese facing, their beaks joined: 向かい嘴合い雁金. The left goose; the right is its mirror image.
/** The wing's edge toward the other goose, and the hollow behind the wing; the lower wing's are their mirror images in the level axis. */
const INNER: Circle = { c: [-119, 50], r: 107 };
const OUTER: Circle = { c: [-154, 123], r: 136 };
const FACE: Circle = { c: [-45, 0], r: 44 };
const FACE_EYE: V = [-13, 15];
const level = (regions: Region[]): Region[] => [...regions, ...regions.map((region) => region.map((p) => (p.t === "L" ? seg([p.a[0], -p.a[1]], [p.b[0], -p.b[1]]) : { t: "A" as const, c: [p.c[0], -p.c[1]] as V, r: p.r, a0: -p.a0, a1: -p.a1 })))];
/** A box to the right of the upright line at `x`. */
const rightOf = (x: number): Region => [seg([x, -300], [300, -300]), seg([300, -300], [300, 300]), seg([300, 300], [x, 300]), seg([x, 300], [x, -300])];
const wingTip = nearest(circleCircle(INNER.c, INNER.r, OUTER.c, OUTER.r), [-21, 94]);
/** Where the head leaves the wing: the collar's lines end there. */
const nape = nearest(circleCircle(INNER.c, INNER.r, FACE.c, FACE.r), [-15, 33]);
/** How far the pair reaches from the centre: its wing tips. */
const PAIR_REACH = Math.hypot(wingTip[0], wingTip[1]);

const facing: Region[] = settled(
  carve(
    [...level([round(INNER)]), ...carve([round(FACE)], [outside([rightOf(-40)])]), [seg([-12, 0], [0, 0]), seg([0, 0], [0, -9]), seg([0, -9], [-12, 0])]],
    [
      outside([disc([0, 0], 100)]),
      ...level([round(OUTER)]),
      disc(FACE_EYE, 1.5),
      ringOf(FACE_EYE, 3),
      thickArc(FACE_EYE, 7.5, 1, 180 * DEG, 300 * DEG),
      // The beak: its mouth on the level axis, and its lower edge.
      thickSeg([-12, 0.5], [3, 0.5], 1),
      thickSeg([-12.6, 0.45], [0.6, -9.45], 1),
      // The collar.
      ...level([thickSeg([-33, 0], [nape[0] + 0.2, nape[1] + 0.4], 1)]),
    ],
  ),
);

/** Draws the two geese to fill the layout circle of radius `reach`: the left one, then the right one in its place. */
export const mukaiKariganeBuild = (c: Builder, reach: number): void => {
  const k = reach / PAIR_REACH;
  c.fill("goose", toPath(facing, { k }));
  c.fill("goose", toPath(facing, { k, mirror: true }));
};
