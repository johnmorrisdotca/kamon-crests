// The knotted wild goose in a ring, 丸に結び雁金, struck from its own cell in the 1892 crest book (frame 17, left page, row 3, the
// leftmost cell). This goose is flatter than the plain crest's: its wings lie almost level and run on into the ring, its head
// is small, and the loop of its knot is an upright oval. The book prints the crest in outline, so every printed line that parts
// two pieces of the goose is a white line here.
//
// The frame: the ring's centre at (0, 0), x to the right, y up, in the page's own units with the ring's outer edge on the layout
// circle. Every compass width is a whole number and every centre a grid point, but for two circles of the loop, which are placed
// by touching circles already struck. A white line is 2 wide: the gap between a circle of r and one of r + 2, or between two
// ruled lines 2 apart.
import type { Builder } from "../../construct/builder.ts";
import { R } from "../../construct/geo.ts";
import { DEG, angleOf, arcA, carve, carveWhere, circleCircle, disc, nearest, onCircle, onPage, seg, thickArc, thickSeg, toPath, touch, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

/** The width of a white line, and of the ring as the cell shows it. */
const GAP = 2;
const PLACING: Placing = { k: 1 };
const RING = 14;

/** The right wing's upper edge, which runs on over the neck. */
const BAND: Circle = { c: [25, -39], r: 70 };
/** The lower edges of the two wings, one the other's mirror. */
const UNDER: Circle = { c: [40, -100], r: 112 };
const LOW: Circle = { c: [-40, -100], r: 112 };
/** The left wing's upper edge. */
const TOP: Circle = { c: [-24, -48], r: 79 };
/**
 * The loop of the knot is an oval of three circles. Its left side touches the band's circle from inside, so that the band's edge
 * runs down into the loop without a corner: its width is 48 and its centre is on the level 20 below the ring's, where the compass
 * set to the difference of the two widths and stood on the band's centre marks it.
 */
const SIDE_R = 48;
const SIDE_LEVEL = -20;
const SIDE: Circle = { c: [BAND.c[0] - Math.sqrt((BAND.r - SIDE_R) ** 2 - (SIDE_LEVEL - BAND.c[1]) ** 2), SIDE_LEVEL], r: SIDE_R };
/** Its right side. */
const FAR: Circle = { c: [-5, -18], r: 44 };
/** Its foot, a circle of 36 that touches both sides from inside. */
const FOOT_R = 36;
const FOOT: Circle = { c: nearest(circleCircle(SIDE.c, SIDE.r - FOOT_R, FAR.c, FAR.r - FOOT_R), [2, -24]), r: FOOT_R };
/** Where the loop's left side touches the band's circle, and where the foot touches each side. */
const joins = touch(BAND, SIDE);
const footLeft = touch(SIDE, FOOT);
const footRight = touch(FAR, FOOT);
/** The eye of the knot. */
const KNOT: Circle = { c: [2, -14], r: 8 };
const HEAD: Circle = { c: [4, 31], r: 28 };
const EYE: V = [-3, 48];
const CHEEK: Circle = { c: [7, 48], r: 9 };
/** The beak: its point, where its two edges leave the head, and the corner of the mouth. */
const BEAK: V = [-39, 38];
const beakTop = onCircle(HEAD.c, HEAD.r, 147 * DEG);
const beakFoot = onCircle(HEAD.c, HEAD.r, 176 * DEG);
const MOUTH: V = [-15, 40];

const within = (circle: Circle, point: V, grow = 0): boolean => vdist(point, circle.c) < circle.r + grow;
const grown = (circle: Circle): Circle => ({ c: circle.c, r: circle.r + GAP });
const round = (circle: Circle, grow = 0): Region => disc(circle.c, circle.r + grow);
/** The arc of a circle that runs anticlockwise from one of its points to another. */
const arcBetween = (circle: Circle, from: V, to: V): Piece => {
  const a0 = angleOf(circle.c, from);
  let a1 = angleOf(circle.c, to);
  if (a1 <= a0) a1 += Math.PI * 2;

  return arcA(circle.c, circle.r, a0, a1);
};
/** A whole circle as outlines that start and end at the points named on it. */
const roundThrough = (circle: Circle, ...points: V[]): Piece[] => points.map((point, i) => arcBetween(circle, point, points[(i + 1) % points.length] ?? point));

/** Above the line through the two points where the foot touches the sides, the sides bound the loop; below it, the foot does. */
const aboveFoot = (point: V): boolean => (footRight[0] - footLeft[0]) * (point[1] - footLeft[1]) - (footRight[1] - footLeft[1]) * (point[0] - footLeft[0]) > 0;
const inLoop = (point: V): boolean => within(SIDE, point) && within(FAR, point) && (within(FOOT, point) || aboveFoot(point));
/** The band and the body it runs into: the band's circle to the right of the point where the loop takes over, and the loop's left side from there. */
const inBody = (point: V, grow = 0): boolean => within(SIDE, point, grow) || (within(BAND, point, grow) && point[0] > joins[0]);

/** Where the right wing's lower edge enters the loop: the seam starts there. */
const enters = nearest(circleCircle(UNDER.c, UNDER.r, FAR.c, FAR.r), [30, 10]);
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

// The right wing, the band and the loop. The seam and the eye of the knot are white.
const knotted: Region[] = carveWhere(
  [
    ...roundThrough(BAND, joins),
    ...round(UNDER),
    ...roundThrough(SIDE, joins, footLeft),
    ...roundThrough(FAR, footRight),
    ...roundThrough(FOOT, footLeft, footRight),
    ...round(KNOT),
    seamEdge(0, -6, seamLength),
    seamEdge(GAP, -6, seamLength),
  ],
  (point) => (inLoop(point) ? !inSeam(point) && !within(KNOT, point) : within(BAND, point) && !within(UNDER, point) && point[0] > joins[0]),
);

// The left wing: between its two circles, and cut short of the band by the white line.
const wing: Region[] = carveWhere(
  [...round(TOP), ...round(LOW), ...roundThrough(grown(SIDE), touch(grown(BAND), SIDE)), ...roundThrough(grown(BAND), touch(grown(BAND), SIDE))],
  (point) => within(TOP, point) && !within(LOW, point) && !inBody(point, GAP) && point[1] > 0,
);

// The head, behind both wings: its circle and the ruled beak, less the white line along each wing's upper edge.
const head: Region[] = carve(
  [round(HEAD), [seg(BEAK, beakTop), seg(beakTop, MOUTH), seg(MOUTH, beakFoot), seg(beakFoot, BEAK)]],
  [
    round(TOP, GAP),
    round(BAND, GAP),
    // The eye: a white ring about its dot, and the cheek's arc behind it.
    carve([disc(EYE, 5)], [disc(EYE, 2)]).flat(),
    thickArc(CHEEK.c, CHEEK.r, GAP, -105 * DEG, 40 * DEG),
    // The beak's root, two lines ruled to the corner of the mouth, and the mouth.
    thickSeg(beakTop, MOUTH, GAP),
    thickSeg(MOUTH, beakFoot, GAP),
    thickSeg(MOUTH, [-31, 39], GAP),
  ],
);

/** Draws the ring at the width its cell shows, then the goose inside it: the band and its loop, the left wing, then the head. The wing tips run on under the ring. */
export const maruNiMusubiKariganeBuild = (c: Builder): void => {
  c.ring("ring-medium", R, RING);
  // How the loop's left side is placed: the compass set to the difference of the two widths, and the level it is cut by.
  const reach = Math.sqrt(R * R - SIDE_LEVEL * SIDE_LEVEL);
  c.guideCircle(onPage(BAND.c, PLACING), BAND.r - SIDE_R);
  c.guideLine(onPage([-reach, SIDE_LEVEL], PLACING), onPage([reach, SIDE_LEVEL], PLACING));
  // Where a piece passes under another: the left wing under the band, and the head under both wings.
  for (const over of [BAND, TOP]) c.gapCircle(onPage(over.c, PLACING), over.r + GAP);
  c.fill("goose", toPath(knotted, PLACING));
  c.fill("goose", toPath(wing, PLACING));
  c.fill("goose", toPath(head, PLACING));
};
