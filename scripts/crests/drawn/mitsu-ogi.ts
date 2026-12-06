// Three folding fans, 三つ扇, struck from its cell in the 1892 crest book (frame 35, left page, row 4, first column from the
// right): three open fans turned about the centre inside a fine ring, each with its pivot near the centre, its paper reaching
// one circle, and its two outer sticks running on to the ring.
//
// The frame: the ring's centre at (0, 0), x to the right, y up, in the page's own units. One fan is struck and stepped round the
// centre three times. Every compass width is a whole number. A white line is 2 wide. The ribs are evenly spread here where the
// print's are ruled by hand.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, angleOf, arcTo, carve, disc, lineCircle, nearest, onCircle, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const GAP = 2;
const PLACING: Placing = { k: 1 };
const TURNS = [0, 120, 240];
/** The sticks run on this far past the ring's inner edge, to the middle of its ink. */
const INTO_RING = 1;

/** The pivot of the fan that opens to the right, and the round hub drawn over it. */
const PIVOT: V = [21, 16];
const HUB = 6;
/** The edge of every fan's paper lies on this circle about the centre. */
const PAPER: Circle = { c: [0, 0], r: 58 };
/** The paper is parted into this many folds by white ribs. */
const FOLDS = 8;
/** The broad outer stick, the fine one, and the ends of the sticks that show behind the pivot: how many, how long, how wide and how many degrees apart. */
const BROAD = 5;
const FINE = 2;
const ENDS = 4;
const END_LENGTH = 15;
const END_WIDTH = 6;
const END_SPREAD = 26;

/** One fan, its sticks running to two points of a circle of the given radius: the fine one to the top, and the broad one to the point a third of a turn clockwise from there. */
const fan = (reach: number): Region[] => {
  const fineEnd = onCircle([0, 0], reach, 90 * DEG);
  const broadEnd = onCircle([0, 0], reach, -30 * DEG);
  const first = angleOf(PIVOT, fineEnd);
  const last = angleOf(PIVOT, broadEnd);
  const onPaper = (toward: V): V => nearest(lineCircle(PIVOT, toward, PAPER.c, PAPER.r), toward);
  const paper: Region = [seg(PIVOT, onPaper(fineEnd)), arcTo(PAPER, onPaper(fineEnd), onPaper(broadEnd), false), seg(onPaper(broadEnd), PIVOT)];
  const ribs = Array.from({ length: FOLDS - 1 }, (_, i) => thickSeg(PIVOT, onCircle(PIVOT, 2 * PAPER.r, first + ((last - first) * (i + 1)) / FOLDS), GAP));
  const back = (first + last) / 2 + Math.PI;
  const ends = Array.from({ length: ENDS }, (_, i) => {
    const toward = back + (i - (ENDS - 1) / 2) * END_SPREAD * DEG;
    const end = onCircle(PIVOT, END_LENGTH - END_WIDTH / 2, toward);

    return [thickSeg(PIVOT, end, END_WIDTH), disc(end, END_WIDTH / 2)];
  }).flat();

  return carve([...carve([paper], ribs), disc(PIVOT, HUB), thickSeg(PIVOT, fineEnd, FINE), thickSeg(PIVOT, broadEnd, BROAD), ...ends], []);
};

/** Strikes the fine ring, then one fan, and steps the fan round the centre three times. */
export const mitsuOgiBuild = (c: Builder): void => {
  const inner = c.ring("ring-thread");
  c.guideCircle(C0, PAPER.r);
  c.guideSpokes(3, 90, inner);
  const one = fan(inner + INTO_RING);
  for (const turn of TURNS) c.fill("fan", toPath(one.map((region) => region.map((piece) => rotated(piece, -turn * DEG))), PLACING));
};
