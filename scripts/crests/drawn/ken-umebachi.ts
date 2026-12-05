// The sword plum bowl, 剣梅鉢, struck from its cell in the 1892 crest book (frame 24, left page, row 1, second column from the
// right): five discs round a small middle disc, a stalk from the middle to each disc, and a sword blade between each pair of discs.
//
// The frame: the middle disc's centre at (0, 0), x to the right, y up, in the page's own units. One disc with its stalk is struck
// pointing up and one sword pointing down, and each is stepped round the centre five times. Every compass width is a whole number.
// A white line is 2 wide, except the 4 kept between a sword and the discs beside it.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, circleCircle, disc, nearest, onCircle, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const GAP = 2;
const PLACING: Placing = { k: 1 };
const TURNS = [0, 72, 144, 216, 288];

/** The middle disc, and the circle a white line outside it where the stalks and the swords begin. */
const MIDDLE: Circle = { c: [0, 0], r: 12 };
const CLEAR: Circle = { c: [0, 0], r: MIDDLE.r + GAP };
/** The five discs stand on this circle, the first straight up. */
const RING = 64;
const DISC = 27;
const UP: Circle = { c: [0, RING], r: DISC };
/** A stalk is this wide, and stops a white line short of its disc. */
const STALK = 8;
/** A sword keeps this far from the disc on each side of it. */
const BESIDE = 4;
/** A sword is this wide where it begins, beside the middle disc. */
const BLADE = 5;
/** A sword's two shoulders lie on a circle of this radius about the centre. */
const SHOULDERS = 80;
/** The point of the sword that points down. */
const POINT: V = [0, -95];

/** The two points of a circle that lie a given distance either side of the upright axis, on the side toward a hint. */
const astride = (circle: Circle, half: number, hint: V): [V, V] => {
  const rise = Math.sqrt(circle.r * circle.r - half * half) * Math.sign(hint[1] - circle.c[1]);

  return [[circle.c[0] - half, circle.c[1] + rise], [circle.c[0] + half, circle.c[1] + rise]];
};

const stalk = ((): Region => {
  const under: Circle = { c: UP.c, r: UP.r + GAP };
  const [footLeft, footRight] = astride(CLEAR, STALK / 2, UP.c);
  const [headLeft, headRight] = astride(under, STALK / 2, MIDDLE.c);

  return [seg(footRight, headRight), arcTo(under, headRight, headLeft, false), seg(headLeft, footLeft), arcTo(CLEAR, footLeft, footRight, false)];
})();

/** The sword that points down, between the two lower discs: ruled from the middle out to where it comes nearest each disc, then round each disc to its shoulder, then ruled to its point. */
const sword = ((): Region => {
  const right: Circle = { c: onCircle([0, 0], RING, -54 * DEG), r: DISC + BESIDE };
  const left: Circle = { c: onCircle([0, 0], RING, -126 * DEG), r: DISC + BESIDE };
  const [footLeft, footRight] = astride(CLEAR, BLADE / 2, POINT);
  const waistRight: V = [right.c[0] - right.r, right.c[1]];
  const waistLeft: V = [left.c[0] + left.r, left.c[1]];
  const shoulderRight = nearest(circleCircle(right.c, right.r, [0, 0], SHOULDERS), POINT);
  const shoulderLeft = nearest(circleCircle(left.c, left.r, [0, 0], SHOULDERS), POINT);

  return [
    seg(footRight, waistRight),
    arcTo(right, waistRight, shoulderRight, true),
    seg(shoulderRight, POINT),
    seg(POINT, shoulderLeft),
    arcTo(left, shoulderLeft, waistLeft, true),
    seg(waistLeft, footLeft),
    arcTo(CLEAR, footLeft, footRight, true),
  ];
})();

const stepped = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

/** Strikes the middle disc, then a disc with its stalk and a sword, each stepped round five times. */
export const kenUmebachiBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideSpokes(10, 0, 96);
  c.guideCircle(C0, RING);
  c.guideCircle(C0, SHOULDERS);
  c.fill("plum", toPath([disc(MIDDLE.c, MIDDLE.r)], PLACING));
  for (const turn of TURNS) c.fill("plum", toPath([stepped(disc(UP.c, UP.r), turn)], PLACING));
  for (const turn of TURNS) c.fill("plum", toPath([stepped(stalk, turn)], PLACING));
  for (const turn of TURNS) c.fill("sword", toPath([stepped(sword, turn)], PLACING));
};
