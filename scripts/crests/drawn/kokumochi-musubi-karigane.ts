// The knotted wild goose on a black disc, 石持ち結び雁金, struck from its own cell in the 1892 crest book (frame 18, right page,
// row 2, third column from the right). The disc is black and the goose is white on it, in three pieces that black ground parts:
// the head, the left wing, and the right wing with the band and the loop of the knot. The seam, the eye of the knot, the eye
// and the lines of the beak are black.
//
// The frame: the disc's centre at (0, 0), x to the right, y up, in the page's own units with the disc on the layout circle. Every
// compass width is a whole number and every centre a grid point, but for the loop's, which is placed by touching the band's
// circle. A black line is 2 wide: the gap between a circle of r and one of r + 2, or between two ruled lines 2 apart.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, angleOf, arcA, carve, carveWhere, circleCircle, disc, nearest, onCircle, onPage, seg, thickSeg, toPath, touch, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

/** The width of a black line inside the goose. */
const GAP = 2;
const PLACING: Placing = { k: 1 };

/** The band's outer edge: the right wing's upper edge, which runs on over the left side into the loop. */
const BAND: Circle = { c: [31, -47], r: 82 };
/** The right wing's lower edge. */
const UNDER: Circle = { c: [63, -33], r: 49 };
/**
 * The loop of the knot touches the band's circle from inside, so that the band's edge runs into the loop without a corner. Its
 * width is 52 and its centre is on the level 34 below the disc's: the compass, set to the difference of the two widths and
 * stood on the band's centre, marks it there.
 */
const LOOP_R = 52;
const LOOP_LEVEL = -34;
const LOOP: Circle = { c: [BAND.c[0] - Math.sqrt((BAND.r - LOOP_R) ** 2 - (LOOP_LEVEL - BAND.c[1]) ** 2), LOOP_LEVEL], r: LOOP_R };
/** Where the loop touches the band's circle. */
const joins = touch(BAND, LOOP);
/** The eye of the knot. */
const KNOT: Circle = { c: [2, -29], r: 9 };
/** The left wing: its upper edge, and the two ruled lines under it that meet in a corner. */
const TOP: Circle = { c: [-29, -47], r: 77 };
const WING_LOW: [V, V] = [[-92, -5], [-46, 5]];
const WING_END: [V, V] = [[-42, 5], [-17, 27]];
/** The head: its circle, the circle that hollows it above the band, and the line ruled under the throat. */
const HEAD: Circle = { c: [-1, 38], r: 43 };
const NAPE: Circle = { c: [26, -13], r: 54 };
const THROAT: [V, V] = [[-31, 36], [-9, 31]];
const EYE: V = [-11, 62];
/** The beak: its point, where its two edges leave the head, and the corner of the mouth. */
const BEAK: V = [-62, 40];
const beakTop = onCircle(HEAD.c, HEAD.r, 156 * DEG);
const beakFoot: V = [-34, 37];
const MOUTH: V = [-26, 46];

const within = (circle: Circle, point: V, grow = 0): boolean => vdist(point, circle.c) < circle.r + grow;
const round = (circle: Circle, grow = 0): Region => disc(circle.c, circle.r + grow);
/** A whole circle as an outline that starts and ends at one of its points. */
const roundFrom = (circle: Circle, point: V): Piece => arcA(circle.c, circle.r, angleOf(circle.c, point), angleOf(circle.c, point) + Math.PI * 2);
/** Whether a point is to the left of the ruled line from `a` to `b`. */
const leftOf = ([a, b]: [V, V], point: V): boolean => (b[0] - a[0]) * (point[1] - a[1]) - (b[1] - a[1]) * (point[0] - a[0]) > 0;
/** A ruled line, long enough to cross everything it cuts. */
const ruled = ([a, b]: [V, V]): Piece => {
  const along = vmul(vsub(b, a), 1 / vdist(a, b));

  return seg(vsub(a, vmul(along, 40)), vadd(b, vmul(along, 40)));
};

/** Where the right wing's lower edge enters the loop: the seam starts there. */
const enters = nearest(circleCircle(UNDER.c, UNDER.r, LOOP.c, LOOP.r), [36, 7]);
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

// The right wing, the band and the loop: what is inside the band's circle and outside the right wing's lower one, above the
// point where the loop takes over, with the loop. The seam and the eye of the knot are left black.
const knotted: Region[] = carveWhere(
  [roundFrom(BAND, joins), ...round(UNDER), roundFrom(LOOP, joins), ...round(KNOT), seamEdge(0, -6, seamLength), seamEdge(GAP, -6, seamLength)],
  (point) => (within(LOOP, point) ? !inSeam(point) && !within(KNOT, point) : within(BAND, point) && !within(UNDER, point) && point[1] > joins[1]),
);

// The left wing: under its circle and above its two ruled lines.
const wing: Region[] = carveWhere([...round(TOP), ruled(WING_LOW), ruled(WING_END)], (point) => within(TOP, point) && leftOf(WING_LOW, point) && leftOf(WING_END, point) && point[1] > -20);

// The head: its circle above the hollow and the throat line, and the ruled beak; less the eye and the lines of the beak.
const skull: Region[] = carveWhere([...round(HEAD), ...round(NAPE), ruled(THROAT)], (point) => within(HEAD, point) && !within(NAPE, point) && leftOf(THROAT, point));
const head: Region[] = carve(
  [...skull, [seg(BEAK, beakTop), seg(beakTop, MOUTH), seg(MOUTH, beakFoot), seg(beakFoot, BEAK)]],
  [
    // The eye: a black ring about its dot.
    carve([disc(EYE, 8)], [disc(EYE, 6)]).flat(),
    disc(EYE, 3),
    // The beak's root, two lines ruled to the corner of the mouth, and the mouth.
    thickSeg(beakTop, MOUTH, GAP),
    thickSeg(MOUTH, beakFoot, GAP),
    thickSeg(MOUTH, [-52, 42], GAP),
  ],
);

/** Strikes the black disc and opens the goose in it: the band and its loop, the left wing, then the head. */
export const kokumochiMusubiKariganeBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  // How the loop's centre is found: the compass set to the difference of the two widths, and the level it is cut by.
  const reach = Math.sqrt(R * R - LOOP_LEVEL * LOOP_LEVEL);
  c.guideCircle(onPage(BAND.c, PLACING), BAND.r - LOOP_R);
  c.guideLine(onPage([-reach, LOOP_LEVEL], PLACING), onPage([reach, LOOP_LEVEL], PLACING));
  c.fill("goose", toPath(carve([disc([0, 0], R)], [knotted.flat(), wing.flat(), head.flat()]), PLACING));
};
