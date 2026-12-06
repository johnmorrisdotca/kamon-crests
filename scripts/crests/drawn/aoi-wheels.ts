import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcA, arcTo, carve, circleCircle, circleThrough, disc, lineCircle, nearest, onCircle, seg, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { AOI_LEAF } from "./aoi.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const arc = (from: V, to: V, radius: number, near: V): Piece => shortArc(circleThrough(from, to, radius, near), from, to);

function curvedBand(from: V, to: V, radius: number, centre: V, width: number): Region {
  const curve = arc(from, to, radius, centre) as Extract<Piece, { t: "A" }>;

  return thickArc(curve.c, curve.r, width, Math.min(curve.a0, curve.a1), Math.max(curve.a0, curve.a1));
}

const aoiLocation = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

function aoiLeafAt(c: Builder, placing: Placing): void {
  const right = toPath([AOI_LEAF.axis, ...AOI_LEAF.cells], placing);
  const left = toPath(AOI_LEAF.cells, { ...placing, mirror: true });

  c.fill("hollyhock", right.join(left));
}

/**
 * 葵くるま (frame 36, right page, second row, fourth column from the right), in the cell's units, the round middle 13 in radius. The
 * leaf's tip points at the middle, 38 from it, and stands 47 from the point between its curls, which is 85 out. Each lobe is a
 * circle of radius 16 about a point 15 to the side, with five veins a side.
 */
const WHEEL_LEAF: BookLeaf = { tip: 47, lobe: { c: [15, 1], r: 16 }, curl: { c: [7.5, 0], r: 4 }, bud: { low: 9, high: 40, half: 4.5 }, veins: [20, 45, 70, 95, 125], blade: { share: 0.22, from: 6 } };
const WHEEL_OUT = 85;
const WHEEL_HUB = 13;
/** A stem's band is 7 wide. It rounds its leaf's lobe 22 from a point 22 to the side and 79 out, as far as `WHEEL_END` round. */
const WHEEL_STEM = 7;
const WHEEL_ROUND: Circle = { c: [22, 79], r: 22 };
const WHEEL_END = 165 * DEG;
/**
 * Before that it bends twice. Each arc's centre stands on the line through the last arc's centre and the point where the two meet, so
 * the band bends without a corner: the second arc, 60 in radius, meets the round at `WHEEL_MEET`, and the first, 74 in radius and
 * bending the other way, meets the second at `WHEEL_TURN` and starts inside the round middle at `WHEEL_START`.
 */
const WHEEL_MEET = -20 * DEG;
const WHEEL_BEND: Circle = { c: onCircle(WHEEL_ROUND.c, 60 - WHEEL_ROUND.r, WHEEL_MEET + Math.PI), r: 60 };
const WHEEL_TURN = -45 * DEG;
const WHEEL_RISE: Circle = { c: onCircle(WHEEL_BEND.c, WHEEL_BEND.r + 74, WHEEL_TURN), r: 74 };
const WHEEL_START = 171 * DEG;
/** A stem runs this far into its leaf's ink. */
const WHEEL_LAP = 0.5;
/** The farthest ink is the outside of a stem where it rounds its leaf. */
const WHEEL_K = R / (Math.hypot(WHEEL_ROUND.c[0], WHEEL_ROUND.c[1]) + WHEEL_ROUND.r + WHEEL_STEM / 2);

export function aoiGurumaBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(6, 0, R);
  const parts = bookLeaf(WHEEL_LEAF, WEIGHT.hair / WHEEL_K);
  // The leaf points inward, so its lobes stand beyond the point between its curls.
  const lobes = parts.lobes.map((lobe) => disc([lobe.c[0], WHEEL_OUT - lobe.c[1]], lobe.r - WHEEL_LAP));
  // A stem leaves the middle between two leaves, bends out past its own leaf's lobe, rounds it and ends between the lobes, a little
  // inside their ink. Its outline is one run: up its left edge, across its end, and back down its right edge.
  const h = WHEEL_STEM / 2;
  const back = WHEEL_TURN + Math.PI;
  const band: Region = [
    arcA(WHEEL_RISE.c, WHEEL_RISE.r + h, WHEEL_START, back),
    arcA(WHEEL_BEND.c, WHEEL_BEND.r - h, WHEEL_TURN, WHEEL_MEET),
    arcA(WHEEL_ROUND.c, WHEEL_ROUND.r - h, WHEEL_MEET, WHEEL_END),
    seg(onCircle(WHEEL_ROUND.c, WHEEL_ROUND.r - h, WHEEL_END), onCircle(WHEEL_ROUND.c, WHEEL_ROUND.r + h, WHEEL_END)),
    arcA(WHEEL_ROUND.c, WHEEL_ROUND.r + h, WHEEL_END, WHEEL_MEET),
    arcA(WHEEL_BEND.c, WHEEL_BEND.r + h, WHEEL_MEET, WHEEL_TURN),
    arcA(WHEEL_RISE.c, WHEEL_RISE.r - h, back, WHEEL_START),
    seg(onCircle(WHEEL_RISE.c, WHEEL_RISE.r - h, WHEEL_START), onCircle(WHEEL_RISE.c, WHEEL_RISE.r + h, WHEEL_START)),
  ];
  const stem = carve([band], lobes);
  for (const turn of [0, 60, 120, 180, 240, 300]) {
    c.fill("hollyhock", toPath(stem, { k: WHEEL_K, turn }), "evenodd");
    fillBookLeaf(c, parts, { k: WHEEL_K, at: aoiLocation(turn, WHEEL_OUT * WHEEL_K), turn: turn + 180 });
  }
  c.fill("hollyhock", toPath([disc([0, 0], WHEEL_HUB * WHEEL_K)], { k: 1 }));
}

export function mitsuWariAoiBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(3, 0, R);
  const tip: V = [-90.9, -25.9];
  const body = [
    arc(tip, [-49, 47], 139, [32, -54]),
    arc([-49, 47], [-10, 71.8], 93, [-7, -17]),
    arc([-10, 71.8], [-8.5, 90], 17, [0, 81]),
    arc([-8.5, 90], [13, 89.6], 46, [2, 47]),
    arc([13, 89.6], [30.8, 49.2], 42, [-9, 58]),
    arc([30.8, 49.2], [11.8, 20.7], 44, [-11, 56]),
    arc([11.8, 20.7], [-42.7, 8.3], 77, [-34, 84]),
    arc([-42.7, 8.3], tip, 68, [-51, -58]),
  ];
  const cuts = [
    thickArc([-1, 77], 7.8, 2.0, -100 * DEG, 203 * DEG),
    curvedBand([-6.1, 72], [-76.8, -10.1], 107, [22, -36], 2.25),
    curvedBand([-17, 57.1], [-19, 15.5], 62, [-76, 39], 1.7),
    curvedBand([-35, 41.3], [-40, 9.6], 53, [-81, 32], 1.65),
    curvedBand([-50.6, 24], [-58, 0.5], 50, [-95, 25], 1.65),
    curvedBand([-5.3, 65.9], [5.7, 25.5], 69, [-57, 40], 1.75),
    curvedBand([3.2, 69.1], [20.6, 36.7], 57, [-21, 30], 1.7),
  ];
  const ink = carve([body], cuts);
  c.fill("hollyhock", toPath([disc([0, 0], 96), disc([0, 0], 93.1)], { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) c.fill("hollyhock", toPath(ink, { k: 1, turn }), "evenodd");
}

export function mitsuWariTachiAoiBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(3, 0, R);
  const stem = carve([
    curvedBand([23, 31], [54, 40], 33, [46, 10], 5.9),
    curvedBand([54, 40], [90, 20.7], 46, [56, -10], 6.0),
    curvedBand([23, 31], [44.4, 72.6], 44, [5, 66], 5.35),
    disc([54, 40], 3),
  ], []);
  const rim = [disc([0, 0], 96), disc([0, 0], 92.2)];
  c.fill("hollyhock", toPath(rim, { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) {
    const sin = Math.sin(turn * DEG);
    const cos = Math.cos(turn * DEG);
    const leaf = { k: 0.65, turn: turn + 60 };
    const at: V = [-15 * cos + 90 * sin, 15 * sin + 90 * cos];
    c.group(() => {
      aoiLeafAt(c, leaf);
      c.fill("hollyhock", toPath(stem, { k: 1, turn }), "evenodd");
    });
    c.fill("hollyhock", toPath(AOI_LEAF.cells, { k: 0.72, at, turn: turn + 105 }));
  }
}

/**
 * 三ッつるあふひ丸 (frame 36, left page, fourth row, fourth column from the right), in hundredths of the ring's outer radius. The cell
 * is drawn freehand and its three leaves differ; the numbers are the mean of the three. The leaf's tip stands 64 above the point
 * between its curls, with a lobe of radius 27.5 and five blades a side. That point stands 54 from the middle, and the leaf lies
 * 104.5 degrees round from the line out to it, so the three chase one another round the ring.
 */
const MARU_LEAF: BookLeaf = { tip: 64, lobe: { c: [21.5, 2], r: 27.5 }, curl: { c: [8.2, 0], r: 6 }, bud: { low: 8, high: 57, half: 6 }, veins: [16, 48, 70, 92, 114], blade: { share: 0.22, from: 6 } };
const MARU_OUT = 54;
/**
 * The first leaf's place, clockwise from upright: the book's three stand 13, 1.5 and 7 degrees short of even thirds of a turn, 7 in the
 * mean. Then how far the leaf is turned from the line out to it.
 */
const MARU_AT = -7;
const MARU_LIE = -104.5;
/** The leaves are the book's size, and as in the book their outer lobes run under the ring: a leaf ends a white line short of the ring's inside. */
const MARU_K = R / 100;
/** The ring, read from the cell: its two printed circles stand 95.7 and 88.8 from their centre, so its inside is 89.1 when its outside is 96. */
const MARU_RING = 89.1;
/** A leaf is drawn a fiftieth smaller than the mean of the book's three, in its place, so that a white line stands between it and the next. */
const MARU_LEAF_K = 0.98 * MARU_K;
/** A stem ends this far inside its leaf's lobes. */
const MARU_VINE_LAP = 0.5;
/**
 * The first leaf's stem and tendril, read from the cell on the page's scale. The stem is the space between two circles, radius 70
 * about (35, 0) above and 68 about (41, -6) below, from inside the leaf into the ring: 10.6 wide at the leaf and 6.1 by the ring. Under
 * it the tendril leaves the ring as a band 6 wide on a circle about that same lower point, its top on the stem's lower circle; where
 * a circle of radius 10 touches it inside, 55 from that point, the band turns down, and a circle of radius 6 touching that one at its
 * left carries it round into the hook, to 30 degrees above its own level line. The white line between the stem and the tendril runs
 * just inside the lower circle from 46.6 to 58.1 across, where the book's line ends, short of the ring.
 */
const MARU_ABOVE = { c: [35, 0] as V, r: 70 };
const MARU_BELOW = { c: [41, -6] as V, r: 68 };
const MARU_BAND = 6;
const MARU_TURN = { r: 10, out: 55, x: 52.75 };
const MARU_HOOK = { r: 6, end: 30 * DEG };
const MARU_PARTING = [46.6, 58.1];
/** The stem starts on the upright line through the middle, deep inside its leaf. */
const MARU_IN = 0;

export function mitsuTsuruAoiMaruBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(3, 0, R);
  const outer = [disc([0, 0], 96), disc([0, 0], MARU_RING)];
  // The ring lies over the leaves. In a leaf's own units the crest's middle stands at `middle`, and everything from a white line
  // inside the ring outward is cut from the leaf; the left half is drawn mirrored, so its ring is mirrored too.
  const lies = (MARU_AT + MARU_LIE) * DEG;
  const from = aoiLocation(MARU_AT, MARU_OUT * MARU_K);
  const middle: V = [(-from[0] * Math.cos(lies) + from[1] * Math.sin(lies)) / MARU_LEAF_K, (-from[0] * Math.sin(lies) - from[1] * Math.cos(lies)) / MARU_LEAF_K];
  const ringOver = (centre: V): Region[] => {
    const inside = (MARU_RING - WEIGHT.hair) / MARU_LEAF_K;
    // Only the part of the ring's round that faces the leaf is needed: 100 degrees either side of the line to it.
    const toLeaf = Math.atan2(-centre[1], -centre[0]);

    return [thickArc(centre, (inside + 200) / 2, 200 - inside, toLeaf - 100 * DEG, toLeaf + 100 * DEG)];
  };
  const parts = bookLeaf(MARU_LEAF, WEIGHT.hair / MARU_LEAF_K, ringOver(middle));
  const left = bookLeaf(MARU_LEAF, WEIGHT.hair / MARU_LEAF_K, ringOver([-middle[0], middle[1]]));
  // The stem ends a little inside its leaf's lobes, so that none of it shows through the leaf's white lines.
  const under = parts.lobes.map((lobe) => {
    const [x, y] = [lobe.c[0] * MARU_LEAF_K, lobe.c[1] * MARU_LEAF_K];

    return disc([from[0] + x * Math.cos(lies) + y * Math.sin(lies), from[1] - x * Math.sin(lies) + y * Math.cos(lies)], lobe.r * MARU_LEAF_K - MARU_VINE_LAP);
  });
  // The stem and the tendril run into the ring's black, to its outer circle.
  const rim = { c: [0, 0] as V, r: 96 };
  const atRim = (circle: { c: V; r: number }): V => nearest(circleCircle(circle.c, circle.r, rim.c, rim.r), [60, 75]);
  const across = (circle: { c: V; r: number }, x: number): V => nearest(lineCircle([x, 0], [x, 1], circle.c, circle.r), [x, 70]);
  const aboveIn = across(MARU_ABOVE, MARU_IN);
  const belowIn = across(MARU_BELOW, MARU_IN);
  const stem: Region = [arcTo(MARU_ABOVE, aboveIn, atRim(MARU_ABOVE), false), arcTo(rim, atRim(MARU_ABOVE), atRim(MARU_BELOW), false), arcTo(MARU_BELOW, atRim(MARU_BELOW), belowIn, true), seg(belowIn, aboveIn)];
  const band = { c: MARU_BELOW.c, r: MARU_BELOW.r - MARU_BAND / 2 };
  const low = { c: MARU_BELOW.c, r: MARU_BELOW.r - MARU_BAND };
  const bend = Math.acos((MARU_TURN.x - band.c[0]) / MARU_TURN.out);
  const turnC = onCircle(band.c, MARU_TURN.out, bend);
  const hookC = onCircle(turnC, MARU_TURN.r - MARU_HOOK.r, Math.PI);
  const root: Region = [arcA(MARU_BELOW.c, MARU_BELOW.r, bend, angleOf(MARU_BELOW.c, atRim(MARU_BELOW))), arcTo(rim, atRim(MARU_BELOW), atRim(low), false), arcA(low.c, low.r, angleOf(low.c, atRim(low)), bend), seg(onCircle(low.c, low.r, bend), onCircle(MARU_BELOW.c, MARU_BELOW.r, bend))];
  const parting = thickArc(MARU_BELOW.c, MARU_BELOW.r - WEIGHT.hair / 2, WEIGHT.hair, Math.acos((MARU_PARTING[1] - MARU_BELOW.c[0]) / (MARU_BELOW.r - WEIGHT.hair / 2)), Math.acos((MARU_PARTING[0] - MARU_BELOW.c[0]) / (MARU_BELOW.r - WEIGHT.hair / 2)));
  const vine = carve([
    stem,
    root,
    thickArc(turnC, MARU_TURN.r, MARU_BAND, bend, Math.PI),
    thickArc(hookC, MARU_HOOK.r, MARU_BAND, Math.PI, 2 * Math.PI + MARU_HOOK.end),
  ], [...under, parting]);
  c.fill("hollyhock", toPath(outer, { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) {
    c.fill("hollyhock", toPath(vine, { k: 1, turn }), "evenodd");
    fillBookLeaf(c, parts, { k: MARU_LEAF_K, at: aoiLocation(turn + MARU_AT, MARU_OUT * MARU_K), turn: turn + MARU_AT + MARU_LIE }, left);
  }
}
