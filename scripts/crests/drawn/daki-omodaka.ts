// The embracing arrowheads, 抱き沢瀉, struck from its cell in the 1892 crest book (frame 14, right page, row 4, second column from
// the right): two arrowhead leaves closing a round about an upright flowering stem.
//
// The frame: the stem is the upright through (0, 0), x to the right, y up, in the page's own units. The left leaf is struck and
// the right leaf is its mirror. Every compass width is a whole number. A white line is 2 wide.
// The blossoms stand in for the print's, which are drawn by hand: each small one is a ring of equal circles about a middle one, the
// broad one across the stem is a union of circles, and the bud on top of the stem is three equal circles.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, angleOf, arcTo, carve, circleCircle, disc, lineCircle, mirrored, nearest, onCircle, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const GAP = 2;
const PLACING: Placing = { k: 1 };

/** The round the two leaves close: each leaf's outer edge lies on it. */
const RIM: Circle = { c: [0, 0], r: 94 };
/** The inner edge of a leaf's long upper lobe. */
const INNER: Circle = { c: [46, 3], r: 102 };
/** The upper edge of the barb that turns in toward the stem. */
const BARB: Circle = { c: [-93, -68], r: 86 };
/** That barb's point lies this far from the centre. */
const BARB_REACH = 58;
/** The notch between the two barbs, and a point the lower barb's inner edge is ruled through. */
const NOTCH: V = [-48, -45];
const LOWER_THROUGH: V = [-41, -85];
/** The white round where the three ribs meet, and the circle the long rib lies on. */
const KNOB: Circle = { c: [-68, -5], r: 3 };
const RIB: Circle = { c: [25, 7], r: 93 };
/** The stem, and where the leaf stalks join it. */
const STEM = 5;
const STEM_TOP = 72;
const STALK = 4;
const STALK_FOOT: V = [0, -80];

const tip = nearest(circleCircle(RIM.c, RIM.r, INNER.c, INNER.r), [0, 94]);
const corner = nearest(circleCircle(INNER.c, INNER.r, BARB.c, BARB.r), [-56, 10]);
const barbPoint = nearest(circleCircle(BARB.c, BARB.r, [0, 0], BARB_REACH), [-8, -58]);
const lowerPoint = nearest(lineCircle(NOTCH, LOWER_THROUGH, RIM.c, RIM.r), LOWER_THROUGH);

/** The left leaf: down the rim from its tip to the lower barb's point, in to the notch, out to the other barb's point, and back up its two inner edges. */
const leaf: Region = [arcTo(RIM, tip, lowerPoint, true), seg(lowerPoint, NOTCH), seg(NOTCH, barbPoint), arcTo(BARB, barbPoint, corner, true), arcTo(INNER, corner, tip, false)];
/** Its ribs, in white: the long one from the round to the tip, one ruled to each barb's point, and the round itself. */
const ribs: Region[] = [
  thickArc(RIB.c, RIB.r, GAP, angleOf(RIB.c, tip), angleOf(RIB.c, KNOB.c) + Math.PI * 2),
  thickSeg(KNOB.c, barbPoint, GAP),
  thickSeg(KNOB.c, lowerPoint, GAP),
  disc(KNOB.c, KNOB.r),
];

/** A blossom: equal circles in a ring about a middle circle, the first at a given angle. */
export const blossom = (middle: V, count: number, radius: number, out: number, first: number): Region[] => [
  disc(middle, radius),
  ...Array.from({ length: count }, (_, i) => disc(onCircle(middle, out, (first + (i * 360) / count) * DEG), radius)),
];
/** The small blossoms on the right of the stem: the height each one's branch leaves the stem, and the blossom's middle. */
const SMALL: [number, V][] = [
  [50, [18, 60]],
  [28, [21, 40]],
];
/** The right half of the one broad flower lying across the stem: its lobes, each a middle and a radius. */
const BROAD: [V, number][] = [
  [[13, 9], 10],
  [[24, 4], 9],
  [[15, -1], 9],
  [[0, 3], 10],
];
/** The curved stroke inside each half of the flower: its middle and radius, between these two bearings. */
const STROKE: Circle = { c: [13, 19], r: 16 };
const STROKE_SPAN = [247, 293];
/** The small half round that hangs below the flower on each side of the stem. */
const BRACT: Circle = { c: [9, -12.5], r: 7 };
/** The bud on top of the stem: three equal circles, two side by side and one above, not a ring. */
const BUD_R = 6;
const BUD: V[] = [
  [-5, 77],
  [5, 77],
  [0, 83],
];
const above: Region = thickSeg([BRACT.c[0] - BRACT.r - 1, BRACT.c[1] + BRACT.r], [BRACT.c[0] + BRACT.r + 1, BRACT.c[1] + BRACT.r], 2 * BRACT.r);
const broad = BROAD.map(([middle, radius]) => disc(middle, radius));
/** The bract: the lower half of its round, a white line and more clear of the flower above it. */
const bract = carve([disc(BRACT.c, BRACT.r)], [above]);
const flowers = (): Region[] => {
  const right: Region[] = [...SMALL.flatMap(([from, middle]): Region[] => [thickSeg([0, from], middle, GAP), ...blossom(middle, 4, 4, 4, 45)]), ...broad, ...bract];

  return [...right, ...right.map((region) => region.map(mirrored)), ...BUD.map((middle) => disc(middle, BUD_R))];
};
/** The strokes are struck white in the flower, the right one and its mirror. */
const strokes = (): Region[] => {
  const right = thickArc(STROKE.c, STROKE.r, GAP, STROKE_SPAN[0] * DEG, STROKE_SPAN[1] * DEG);

  return [right, right.map(mirrored)];
};

/** Strikes the left leaf and opens its ribs, mirrors it, then strikes the stem with its leaf stalks and flowers. */
export const dakiOmodakaBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  const left = carve([leaf], ribs);
  c.fill("sword-leaf", toPath(left, PLACING));
  c.fill("sword-leaf", toPath(left.map((region) => region.map(mirrored)), PLACING));
  const stalk = thickSeg(NOTCH, STALK_FOOT, STALK);
  c.fill("sword-leaf", toPath(carve([thickSeg([0, -RIM.r], [0, STEM_TOP], STEM), stalk, stalk.map(mirrored), ...flowers()], strokes()), PLACING));
};
