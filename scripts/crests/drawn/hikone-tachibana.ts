// 彦根橘, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 20, left page, first row, fourth column
// from the right: 彦根橘). Units are the cell's pixels about the ring's centre, x right and y up.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP, WEIGHT } from "../../construct/builder.ts";
import { angleOf, carve, carveWhere, circleCircle, disc, nearest, seg, thickArc, thickSeg, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const motif = "tachibana";
const within = (circ: Circle, p: V): boolean => vdist(circ.c, p) < circ.r;
const left = (circ: Circle): Circle => ({ c: [-circ.c[0], circ.c[1]], r: circ.r });
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 300, a[1] - (b[1] - a[1]) * 300], [a[0] + (b[0] - a[0]) * 300, a[1] + (b[1] - a[1]) * 300]);
const level = (y: number): Piece => ruled([0, y], [1, y]);
const upright = (x: number): Piece => ruled([x, 0], [x, 1]);
const discs = (...circles: Circle[]): Piece[] => circles.flatMap((circ) => disc(circ.c, circ.r));
const mirror = (p: V): V => [-p[0], p[1]];

/** The upright leaf: the space two circles share, the right edge's circle centred to the left of the middle line. */
const TOP: Circle = { c: [-15, 65], r: 66 };
/** The fruit: a shoulder each side, the two crossing on the middle line in the notch the upright leaf's midrib runs to, and below them two circles that each hold a shoulder inside, touching it at the fruit's widest point, and meet in a point under the calyx. */
const SHOULDER: Circle = { c: [36, 23], r: 45 };
const BOTTOM: Circle = { c: [23, 23], r: 58 };
/** The marks inside the fruit: a ring line round a small round, and each side an arc above it and an arc below it. */
const EYE: Circle = { c: [0, 35], r: 9 };
const BROW: Circle = { c: [27, 14], r: 29 };
const BROW_END: V = [55, 13];
const SMILE: Circle = { c: [6.5, 6.5], r: 20.5 };
const SMILE_END: V = [27, 5.5];
/** A side leaf: the space two circles share, and its midrib ruled from its tip towards the fruit. */
const SIDE_UPPER: Circle = { c: [81, 40], r: 37.5 };
const SIDE_LOWER: Circle = { c: [75, 48], r: 41 };
const SIDE_RIB_TO: V = [76, 45.5];
/** The calyx: three round lobes on a level line, the middle one in front, the side ones filling the space under the fruit in to it. */
const LOBE: Circle = { c: [0, -29], r: 10.5 };
const SIDE_LOBE: Circle = { c: [25.5, -32.5], r: 12 };
const CALYX_FOOT = -39;
/** The stem, and its foot. */
const STEM = 8.5;
const FOOT = -125;
/** A lower leaf: the space two circles share, its midrib ruled from tip to base, and a stalk from its base to the stem. */
const LOW_OUTER: Circle = { c: [48, -45], r: 57 };
const LOW_INNER: Circle = { c: [79, -77.5], r: 50.5 };
const STALK = 11;
const STALK_FROM: V = [37, -87];
const STALK_TO: V = [5, -119];

const tipOf = (a: Circle, b: Circle, hint: V): V => nearest(circleCircle(a.c, a.r, b.c, b.r), hint);
/** A white line on a circle, from one point to another the short way round. */
const whiteArc = (circ: Circle, from: V, to: V, w: number): Region => {
  const a0 = angleOf(circ.c, from);
  let turn = angleOf(circ.c, to) - a0;
  while (turn > Math.PI) turn -= 2 * Math.PI;
  while (turn < -Math.PI) turn += 2 * Math.PI;

  return thickArc(circ.c, circ.r, w, Math.min(a0, a0 + turn), Math.max(a0, a0 + turn));
};

/** The crest's farthest point: the upright leaf's tip. */
const REACH = TOP.c[1] + Math.sqrt(TOP.r ** 2 - TOP.c[0] ** 2);

/** The Hikone tachibana inside a ring, its farthest point meeting the ring's white at `inner`. */
export function hikoneTachibanaBuild(c: Builder, inner: number): void {
  c.precision(3);
  const k = (inner - RING_GAP) / REACH;
  const w = WEIGHT.hair / k;
  const place = { k };
  const fill = (edges: Piece[], has: (p: V) => boolean, white: Region[] = []): void => {
    const ink = carveWhere(edges, has);
    fillPart(c, motif, white.length === 0 ? ink : carve(ink, white), place, WEIGHT.hair);
  };

  layerParts(c, () => {
  // The upright leaf, its midrib on the middle line from 4 below its tip down into the fruit.
  fill(discs(TOP, left(TOP)), (p) => within(TOP, p) && within(left(TOP), p) && p[1] > 0, [thickSeg([0, REACH - 4], [0, 20], w)]);

  // The side leaves, the right first.
  for (const side of [1, -1]) {
    const upper = side > 0 ? SIDE_UPPER : left(SIDE_UPPER);
    const lower = side > 0 ? SIDE_LOWER : left(SIDE_LOWER);
    const tip = tipOf(upper, lower, [side * 116, 55]);
    const to: V = [side * SIDE_RIB_TO[0], SIDE_RIB_TO[1]];
    const along = [(to[0] - tip[0]) / vdist(tip, to), (to[1] - tip[1]) / vdist(tip, to)];
    fill(discs(upper, lower), (p) => within(upper, p) && within(lower, p), [thickSeg([tip[0] + along[0] * 4, tip[1] + along[1] * 4], to, w)]);
  }

  // The lower leaves and their stalks, the right first.
  for (const side of [1, -1]) {
    const outer = side > 0 ? LOW_OUTER : left(LOW_OUTER);
    const inn = side > 0 ? LOW_INNER : left(LOW_INNER);
    const tip = tipOf(outer, inn, [side * 104, -33]);
    const base = tipOf(outer, inn, [side * 34, -100]);
    fillPart(c, motif, [thickSeg([side * STALK_FROM[0], STALK_FROM[1]], [side * STALK_TO[0], STALK_TO[1]], STALK)], place, WEIGHT.hair);
    const along = [(base[0] - tip[0]) / vdist(tip, base), (base[1] - tip[1]) / vdist(tip, base)];
    fill(discs(outer, inn), (p) => within(outer, p) && within(inn, p), [thickSeg([tip[0] + along[0] * 4, tip[1] + along[1] * 4], [base[0] - along[0] * 8, base[1] - along[1] * 8], w)]);
  }

  // The stem, from the calyx's foot down to its own.
  fill([upright(STEM), upright(-STEM), level(CALYX_FOOT), level(FOOT)], (p) => Math.abs(p[0]) < STEM && p[1] < CALYX_FOOT && p[1] > FOOT);

  // The fruit, with its marks.
  const inFruit = (p: V): boolean => within(SHOULDER, p) || within(left(SHOULDER), p) || (p[1] < SHOULDER.c[1] && within(BOTTOM, p) && within(left(BOTTOM), p));
  const browStart = (s: number): V => nearest(circleCircle(s > 0 ? BROW.c : left(BROW).c, BROW.r, EYE.c, EYE.r), [s * 9, 40]);
  const smileStart = (s: number): V => nearest(circleCircle(s > 0 ? SMILE.c : left(SMILE).c, SMILE.r, EYE.c, EYE.r), [s * 4, 27]);
  const marks: Region[] = [
    thickArc(EYE.c, EYE.r, w, 0, 2 * Math.PI),
    ...[1, -1].flatMap((s) => [
      whiteArc(s > 0 ? BROW : left(BROW), browStart(s), s > 0 ? BROW_END : mirror(BROW_END), w),
      whiteArc(s > 0 ? SMILE : left(SMILE), smileStart(s), s > 0 ? SMILE_END : mirror(SMILE_END), w),
    ]),
  ];
  fill([...discs(SHOULDER, left(SHOULDER), BOTTOM, left(BOTTOM)), level(SHOULDER.c[1])], inFruit, marks);

  // The calyx: the side lobes, joined below the fruit's lower edge to the middle, then the middle lobe in front of them.
  const sideLobe = (p: V): boolean => within(SIDE_LOBE, p) || within(left(SIDE_LOBE), p);
  const between = (p: V): boolean => Math.abs(p[0]) < SIDE_LOBE.c[0] && p[1] < SHOULDER.c[1] && !inFruit(p);
  fill(
    [...discs(SIDE_LOBE, left(SIDE_LOBE), SHOULDER, left(SHOULDER), BOTTOM, left(BOTTOM)), level(SHOULDER.c[1]), level(CALYX_FOOT), upright(SIDE_LOBE.c[0]), upright(-SIDE_LOBE.c[0])],
    (p) => (sideLobe(p) || between(p)) && p[1] > CALYX_FOOT,
  );
  fill([...discs(LOBE), level(CALYX_FOOT)], (p) => within(LOBE, p) && p[1] > CALYX_FOOT);
  });
}
