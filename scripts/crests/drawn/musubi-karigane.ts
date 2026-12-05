// The knotted wild goose, 結び雁金, struck and ruled from its cell in the 1892 crest book (frame 17, left page, row 2, the
// leftmost cell). The goose flies with its head in profile; its right wing runs on over the left one, down the left side and
// round underneath as one band, and the band's end is tucked back under the right wing: a single turn of a knot. The book
// prints the crest in outline, so every printed line that parts two pieces of the goose is a white line here.
//
// The frame: the crest's centre at (0, 0), x to the right, y up, in the page's own units with the wing tips on the layout circle.
// Every compass width is a whole number and every centre a grid point, but for the loop's, which is placed by touching the
// band's circle. A white line is 2 wide, as the book's printed line is: the gap between a circle of r and one of r + 2, or
// between two ruled lines 2 apart.
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcA, carve, carveWhere, circleCircle, disc, nearest, onCircle, onPage, seg, thickArc, thickSeg, toPath, touch, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

/** The width of a white line. */
const GAP = 2;

/** The band's outer edge: the right wing's upper edge, which runs on over the neck and down the left side into the loop. */
const BAND: Circle = { c: [32, -36], r: 72 };
/** The right wing's lower edge. */
const UNDER: Circle = { c: [62, -48], r: 59 };
/**
 * The loop of the knot touches the band's circle from inside, so that the band's edge runs into the loop without a corner. Its
 * width is 45 and its centre is on the level 31 below the crest's: the compass, set to the difference of the two widths and
 * stood on the band's centre, marks it there.
 */
const LOOP_R = 45;
const LOOP_LEVEL = -31;
const LOOP: Circle = { c: [BAND.c[0] - Math.sqrt((BAND.r - LOOP_R) ** 2 - (LOOP_LEVEL - BAND.c[1]) ** 2), LOOP_LEVEL], r: LOOP_R };
/** Where the loop touches the band's circle. */
const joins = touch(LOOP, BAND);
/** The eye of the knot. */
const KNOT: Circle = { c: [8, -22], r: 9 };
/** The left wing's upper edge, and the hollow under it. */
const TOP: Circle = { c: [-24, -51], r: 86 };
const LOW: Circle = { c: [-54, -71], r: 81 };
const HEAD: Circle = { c: [10, 45], r: 32 };
const EYE: V = [-2, 59];
const CHEEK: Circle = { c: [5, 59], r: 14 };
/** The beak: its point, where its two edges leave the head, and the corner of the mouth. */
const BEAK: V = [-43, 51];
const beakTop = onCircle(HEAD.c, HEAD.r, 159 * DEG);
const beakFoot = onCircle(HEAD.c, HEAD.r, 188 * DEG);
const MOUTH: V = [-10, 48];

const within = (circle: Circle, point: V, grow = 0): boolean => vdist(point, circle.c) < circle.r + grow;
const round = (circle: Circle, grow = 0): Region => disc(circle.c, circle.r + grow);

/** Where the right wing's lower edge enters the loop: the seam starts there. */
const enters = nearest(circleCircle(UNDER.c, UNDER.r, LOOP.c, LOOP.r), [34, 4]);
/** The seam is ruled from there to touch the eye of the knot on its upper side, so that the eye hangs from the seam's end. */
const touches = ((): V => {
  const d = vdist(enters, KNOT.c);
  const u = vmul(vsub(enters, KNOT.c), 1 / d);
  const along = (KNOT.r * KNOT.r) / d;
  const across = (KNOT.r * Math.sqrt(d * d - KNOT.r * KNOT.r)) / d;

  return vadd(KNOT.c, [u[0] * along - u[1] * across, u[1] * along + u[0] * across]);
})();
const seamLength = vdist(enters, touches);
const seamAlong = vmul(vsub(touches, enters), 1 / seamLength);
/** Across the seam, toward the eye of the knot. */
const seamAcross: V = [-seamAlong[1], seamAlong[0]];
const inSeam = (point: V): boolean => {
  const p = vsub(point, enters);
  const across = p[0] * seamAcross[0] + p[1] * seamAcross[1];

  return across > 0 && across < GAP && p[0] * seamAlong[0] + p[1] * seamAlong[1] < seamLength;
};
const seamEdge = (across: number, from: number, to: number): Piece => seg(vadd(enters, vadd(vmul(seamAlong, from), vmul(seamAcross, across))), vadd(enters, vadd(vmul(seamAlong, to), vmul(seamAcross, across))));

/**
 * The band is only what lies above the point where its circle touches the loop's. Below that level the band's circle, and the
 * left wing's two, enclose slivers that are no part of the goose.
 */
const above = (point: V): boolean => point[1] > joins[1];
/** A whole circle as an outline that starts and ends at one of its points. */
const roundFrom = (circle: Circle, point: V): Piece => arcA(circle.c, circle.r, angleOf(circle.c, point), angleOf(circle.c, point) + Math.PI * 2);

// The band and the loop: what is inside the band's circle and outside the right wing's lower one, with the loop. The seam and
// the eye of the knot are white.
const knotted: Region[] = carveWhere(
  [roundFrom(BAND, joins), ...round(UNDER), roundFrom(LOOP, joins), ...round(KNOT), seamEdge(0, -6, seamLength), seamEdge(GAP, -6, seamLength)],
  (point) => (within(LOOP, point) ? !inSeam(point) && !within(KNOT, point) : within(BAND, point) && !within(UNDER, point) && above(point)),
);

// The left wing: between its two circles, and cut short of the band by the white line.
const wing: Region[] = carveWhere(
  [...round(TOP), ...round(LOW), ...round(BAND, GAP)],
  (point) => within(TOP, point) && !within(LOW, point) && !within(BAND, point, GAP) && above(point),
);

// The head, behind both wings: its circle and the ruled beak, less the white line along each wing's upper edge.
const head: Region[] = carve(
  [round(HEAD), [seg(BEAK, beakTop), seg(beakTop, MOUTH), seg(MOUTH, beakFoot), seg(beakFoot, BEAK)]],
  [
    round(TOP, GAP),
    round(BAND, GAP),
    // The eye: a white ring about its dot, and the cheek's arc behind it.
    carve([disc(EYE, 5)], [disc(EYE, 2)]).flat(),
    thickArc(CHEEK.c, CHEEK.r, GAP, -70 * DEG, 95 * DEG),
    // The beak's root, two lines ruled to the corner of the mouth, and the mouth.
    thickSeg(beakTop, MOUTH, GAP),
    thickSeg(MOUTH, beakFoot, GAP),
    thickSeg(MOUTH, [-33, 50], GAP),
  ],
);

/** Draws the knotted goose to fill the layout circle: the band and its loop, the left wing, then the head. */
export const musubiKariganeBuild = (c: Builder): void => {
  const placing: Placing = { k: 1 };
  // How the loop's centre is found: the compass set to the difference of the two widths, and the level it is cut by.
  const reach = Math.sqrt(96 * 96 - LOOP_LEVEL * LOOP_LEVEL);
  c.guideCircle(onPage(BAND.c, placing), BAND.r - LOOP_R);
  c.guideLine(onPage([-reach, LOOP_LEVEL], placing), onPage([reach, LOOP_LEVEL], placing));
  // Where a piece passes under another: the left wing under the band, and the head under both wings.
  for (const over of [BAND, TOP]) c.gapCircle(onPage(over.c, placing), (over.r + GAP) * placing.k);
  c.fill("goose", toPath(knotted, placing));
  c.fill("goose", toPath(wing, placing));
  c.fill("goose", toPath(head, placing));
};
