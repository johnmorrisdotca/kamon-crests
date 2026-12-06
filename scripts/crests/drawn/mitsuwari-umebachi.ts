// Three split plum bowls, 三つ割り梅鉢, struck from its cell in the 1892 crest book (frame 24, left page, row 1, third column from
// the right): three plum bowls stand with their middles on the enclosing circle, which cuts each in half, so that the three
// petals that point inward meet round the centre.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. One bowl is struck with its middle at the top
// of the circle and stepped round the centre three times. A white line between tiles and round a middle disc is 2.5 wide.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carve, disc, onCircle, rotated, seg, thickSeg, toPath, vadd } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const GAP = 2.5;
const THIRDS = [0, 120, 240];

/** The enclosing circle: nothing is inked outside it, and the middle of each bowl stands on it. */
const RIM = 94;
/** The middle of the bowl at the top. */
const BOWL: V = [0, RIM];
/** A petal is a disc this far across its radius, its centre this far from the middle of its bowl. */
const PETAL = 31.5;
const PETAL_AT = 55.5;
/** The petals that show: the one that points to the centre, and the one a fifth of a turn to each side of it. */
const PETAL_ANGLES = [270, 270 - 72, 270 + 72];
/** The disc in the middle of a bowl. */
const MIDDLE = 11;
/** The ring of tiles round it begins here, its level edges lie on this circle, and its points on this one. */
const TILES_FROM = MIDDLE + GAP;
const TILES_TO = 21.5;
const POINTS_TO = 26;
/** A white line parts the tiles this many degrees to each side of every petal's own line. */
const PARTING = 15;

/** A point of the bowl at the top, by its distance from the bowl's middle and its angle. */
const at = (radius: number, angle: number): V => vadd(BOWL, onCircle([0, 0], radius, angle * DEG));
const outline = (corners: V[]): Region => corners.map((from, i) => seg(from, corners[(i + 1) % corners.length] as V));

/** The outer edge of the ring of tiles: level across each petal's line, and drawn out to a point between each two petals. */
const tiles = outline(
  [0, 72, 144, 216, 288].flatMap((fifth) => [at(TILES_TO, 270 + fifth - PARTING), at(TILES_TO, 270 + fifth + PARTING), at(POINTS_TO, 270 + fifth + 36)]),
);
/** The white lines that part the tiles, and the white round the middle disc. */
const partings = [0, 72, 144, 216, 288].flatMap((fifth) => [-PARTING, PARTING].map((side) => thickSeg(at(MIDDLE, 270 + fifth + side), at(POINTS_TO + GAP, 270 + fifth + side), GAP)));
/** What is left of some shapes inside the enclosing circle: the shapes, less what the circle leaves of them outside it. */
const within = (shapes: Region[]): Region[] => carve(shapes, carve(shapes, [disc([0, 0], RIM)]));

/** The half of one bowl that shows: its three petals, its middle disc and its tiles, cut by the enclosing circle. */
const bowl: Region[] = [
  ...within(PETAL_ANGLES.map((angle) => disc(at(PETAL_AT, angle), PETAL))),
  ...within([disc(BOWL, MIDDLE)]),
  ...within(carve([tiles], [disc(BOWL, TILES_FROM), ...partings])),
];

const stepped = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

/** Strikes the bowl at the top, cuts it by the enclosing circle, and steps it round three times. */
export const mitsuwariUmebachiBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideCircle(C0, RIM);
  c.guideSpokes(3, 90, 96);
  for (const turn of THIRDS) c.fill("plum", toPath(bowl.map((region) => stepped(region, turn)), PLACING));
};
