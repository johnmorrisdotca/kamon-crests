import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, circleThrough, disc, onCircle, seg, shortArc, thickArc, toPath } from "../../construct/compass.ts";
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
const WHEEL_LEAF: BookLeaf = { tip: 47, lobe: { c: [15, 1], r: 16 }, curl: { c: [7.5, 0], r: 4 }, bud: { low: 9, high: 40, half: 4.5 }, veins: [20, 45, 70, 95, 125] };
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
 * between its curls, with a lobe of radius 27.5 and six veins a side. That point stands 54 from the middle, and the leaf lies
 * 104.5 degrees round from the line out to it, so the three chase one another round the ring.
 */
const MARU_LEAF: BookLeaf = { tip: 64, lobe: { c: [21.5, 2], r: 27.5 }, curl: { c: [8.2, 0], r: 6 }, bud: { low: 8, high: 57, half: 6 }, veins: [15, 35, 55, 75, 95, 118] };
const MARU_OUT = 54;
/**
 * The first leaf's place, clockwise from upright: the book's three stand 13, 1.5 and 7 degrees short of even thirds of a turn, 7 in the
 * mean. Then how far the leaf is turned from the line out to it.
 */
const MARU_AT = -7;
const MARU_LIE = -104.5;
/** In the book the leaves' lobes run under the ring. Here the leaves and their places are drawn nine tenths of that size, so that a white line stands between them and the ring. */
const MARU_K = (0.9 * R) / 100;
/** The stems and tendrils are drawn this size, and a stem runs this far into its leaf's ink. */
const MARU_VINE = 0.93;
const MARU_VINE_LAP = 0.5;

export function mitsuTsuruAoiMaruBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(3, 0, R);
  const outer = [disc([0, 0], 96), disc([0, 0], 91.1)];
  const parts = bookLeaf(MARU_LEAF, WEIGHT.hair / MARU_K);
  // The stem ends a little inside its leaf's lobes, so that none of it shows through the leaf's white lines.
  const at = aoiLocation(MARU_AT, MARU_OUT * MARU_K);
  const lie = (MARU_AT + MARU_LIE) * DEG;
  const under = parts.lobes.map((lobe) => {
    const [x, y] = [lobe.c[0] * MARU_K, lobe.c[1] * MARU_K];

    return disc([(at[0] + x * Math.cos(lie) + y * Math.sin(lie)) / MARU_VINE, (at[1] - x * Math.sin(lie) + y * Math.cos(lie)) / MARU_VINE], (lobe.r * MARU_K - MARU_VINE_LAP) / MARU_VINE);
  });
  const vine = carve([
    curvedBand([-7, 52], [52, 65.5], 89, [22, -28], 3.9),
    curvedBand([52, 65.5], [62, 62.2], 15, [54, 52], 3.9),
    thickArc([58.7, 57], 6.4, 3.55, -151 * DEG, 58 * DEG),
  ], under);
  c.fill("hollyhock", toPath(outer, { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) {
    c.fill("hollyhock", toPath(vine, { k: MARU_VINE, turn }), "evenodd");
    fillBookLeaf(c, parts, { k: MARU_K, at: aoiLocation(turn + MARU_AT, MARU_OUT * MARU_K), turn: turn + MARU_AT + MARU_LIE });
  }
}
