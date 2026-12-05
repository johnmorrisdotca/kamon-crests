// The split plum bowl, 割り梅鉢, struck from its cell in the 1892 crest book (frame 24, left page, row 4, third column from the
// right): a round parted into five petals by five large circles, with a small disc in the middle, a stalk from it to each petal
// and a short pointed bar toward each parting.
//
// The frame: the round's centre at (0, 0), x to the right, y up, in the page's own units. One petal with its stalk is struck
// pointing up and one pointed bar pointing up, each is stepped round the centre five times, and the petals come to rest with a parting
// straight up. Every compass width is a whole number. A white line is 2 wide.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, lineCircle, nearest, onCircle, rotated, seg, disc, toPath, vadd } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const GAP = 2;
const PLACING: Placing = { k: 1 };
/** A petal points down in the print, so the petal struck pointing up is turned by half a turn and its fifths. */
const PETAL_TURNS = [36, 108, 180, 252, 324];
const BAR_TURNS = [0, 72, 144, 216, 288];

/** The round every petal's outer edge lies on. */
const RIM: Circle = { c: [0, 0], r: 94 };
/** The large circle a petal's inner edge lies on, for the petal that points up. */
const PETAL: Circle = { c: [0, 146], r: 102 };
/** The middle disc, and the circle a white line outside it where the stalks and the pointed bars begin. */
const MIDDLE: Circle = { c: [0, 0], r: 18 };
const CLEAR: Circle = { c: [0, 0], r: MIDDLE.r + GAP };
/** A stalk is this wide, and stops a white line short of its petal. */
const STALK = 10;
/** A pointed bar is this wide where it begins, this wide at its shoulders, which stand this far up, and its point this far. */
const BLADE = 10;
const SHOULDERS = 14;
const SHOULDER_HEIGHT = 39;
const POINT: V = [0, 45];

/** The two points of a circle that lie a given distance either side of the upright axis, on the side toward a hint. */
const astride = (circle: Circle, half: number, hint: V): [V, V] => {
  const rise = Math.sqrt(circle.r * circle.r - half * half) * Math.sign(hint[1] - circle.c[1]);

  return [[circle.c[0] - half, circle.c[1] + rise], [circle.c[0] + half, circle.c[1] + rise]];
};

/** The petal that points up: between two lines ruled half a white line inside the partings a tenth of a turn either side, from its own circle out to the round. */
const petal = ((): Region => {
  const side = (toward: 1 | -1): [V, V] => {
    const along = onCircle([0, 0], 1, (90 - toward * 36) * DEG);
    const from: V = [(-toward * along[1] * GAP) / 2, (toward * along[0] * GAP) / 2];
    const to = vadd(from, along);

    return [nearest(lineCircle(from, to, PETAL.c, PETAL.r), [toward * 37, 51]), nearest(lineCircle(from, to, RIM.c, RIM.r), [toward * 55, 76])];
  };
  const [innerRight, outerRight] = side(1);
  const [innerLeft, outerLeft] = side(-1);

  return [seg(innerRight, outerRight), arcTo(RIM, outerRight, outerLeft, true), seg(outerLeft, innerLeft), arcTo(PETAL, innerLeft, innerRight, true)];
})();

/** The stalk that runs up from the middle to that petal. */
const stalk = ((): Region => {
  const under: Circle = { c: PETAL.c, r: PETAL.r + GAP };
  const [footLeft, footRight] = astride(CLEAR, STALK / 2, PETAL.c);
  const [headLeft, headRight] = astride(under, STALK / 2, MIDDLE.c);

  return [seg(footRight, headRight), arcTo(under, headRight, headLeft, false), seg(headLeft, footLeft), arcTo(CLEAR, footLeft, footRight, false)];
})();

/** The pointed bar that points up: ruled from the circle round the middle disc out to its two shoulders, and from them to its point. */
const bar = ((): Region => {
  const [footLeft, footRight] = astride(CLEAR, BLADE / 2, POINT);
  const shoulderRight: V = [SHOULDERS / 2, SHOULDER_HEIGHT];
  const shoulderLeft: V = [-SHOULDERS / 2, SHOULDER_HEIGHT];

  return [seg(footRight, shoulderRight), seg(shoulderRight, POINT), seg(POINT, shoulderLeft), seg(shoulderLeft, footLeft), arcTo(CLEAR, footLeft, footRight, false)];
})();

const stepped = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

/** Strikes the middle disc, then a petal with its stalk and a pointed bar, each stepped round five times. */
export const wariUmebachiBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideSpokes(10, 90, 96);
  c.fill("plum", toPath([disc(MIDDLE.c, MIDDLE.r)], PLACING));
  for (const turn of PETAL_TURNS) c.fill("plum", toPath([stepped(petal, turn)], PLACING));
  for (const turn of PETAL_TURNS) c.fill("plum", toPath([stepped(stalk, turn)], PLACING));
  for (const turn of BAR_TURNS) c.fill("plum", toPath([stepped(bar, turn)], PLACING));
};
