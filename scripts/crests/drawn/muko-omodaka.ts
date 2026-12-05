// The front-facing water plantain, 向こう沢瀉, struck from its cell in the 1892 crest book (frame 14, left page, row 3, second
// column from the right): a leaf of three pointed lobes seen from the front, a rib from a small round in the middle to the tip of
// each lobe, and the tip of a leaf behind showing in each of the three notches, with its own rib.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. The lobe that points up is struck from two
// circles, mirrored left and right, and stepped round the centre three times; the leaf behind that points down likewise.
// A white line is 2.5 wide.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carve, circleCircle, disc, nearest, onCircle, rotated, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const GAP = 2.5;
const THIRDS = [0, 120, 240];
const CENTRE: V = [0, 0];

/** The tips of the lobes and of the leaves behind stand on this circle. */
const REACH = 94;
/** The notches between the lobes stand on this circle, a sixth of a turn from each tip. */
const NOTCH = 41;
/** The compass width of a lobe's edge. */
const EDGE = 115;
/** The centre of the circle that the right edge of the upright lobe lies on: it passes through the tip and the notch to its right. */
const EDGE_CENTRE = nearest(circleCircle([0, REACH], EDGE, onCircle(CENTRE, NOTCH, 30 * DEG), EDGE), [-112, -5]);
/** A leaf behind is the lens two circles of this width share, their centres this far either side of its own line and this far out. */
const BEHIND = 57.5;
const BEHIND_ASIDE = 24.5;
const BEHIND_OUT = 42;
/** The white round in the middle, and the dot left in it. */
const ROUND = 5;
const DOT = 2.5;
/** A rib stops this far short of its tip. */
const RIB_SHORT = 7;

const turned = (point: V, turn: number): V => onCircle(CENTRE, Math.hypot(point[0], point[1]), Math.atan2(point[1], point[0]) - turn * DEG);
const stepped = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

/** The leaf of three lobes, each of its six edges moved outward by a distance: three tips, three notches, six arcs. */
const leaf = (grow: number): Region => {
  const right = (turn: number): Circle => ({ c: turned(EDGE_CENTRE, turn), r: EDGE + grow });
  const left = (turn: number): Circle => ({ c: turned([-EDGE_CENTRE[0], EDGE_CENTRE[1]], turn), r: EDGE + grow });
  const tip = (turn: number): V => nearest(circleCircle(right(turn).c, EDGE + grow, left(turn).c, EDGE + grow), turned([0, REACH], turn));
  const notch = (turn: number): V => nearest(circleCircle(right(turn).c, EDGE + grow, left(turn + 120).c, EDGE + grow), turned(onCircle(CENTRE, NOTCH, 30 * DEG), turn));

  return THIRDS.flatMap((turn) => [arcTo(right(turn), tip(turn), notch(turn), false), arcTo(left(turn + 120), notch(turn), tip(turn + 120), false)]);
};

/** The leaf behind that points down: a lens, its tip on the outer circle. */
const behind = ((): Region => {
  const east: Circle = { c: [-BEHIND_ASIDE, -BEHIND_OUT], r: BEHIND };
  const west: Circle = { c: [BEHIND_ASIDE, -BEHIND_OUT], r: BEHIND };
  const [low, high] = circleCircle(east.c, BEHIND, west.c, BEHIND).sort((a, b) => a[1] - b[1]) as [V, V];

  return [arcTo(east, low, high, true), arcTo(west, high, low, true)];
})();

/** The white rib of the upright lobe, and of the leaf behind that points down. */
const rib = thickSeg(CENTRE, [0, REACH - RIB_SHORT], GAP);
const behindRib = thickSeg(CENTRE, [0, -(REACH - RIB_SHORT)], GAP);

/** Strikes the three lobes with their ribs and the round in the middle, then the three leaves behind, a white line clear of the lobes. */
export const mukoOmodakaBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideCircle(C0, REACH);
  c.guideCircle(C0, NOTCH);
  c.guideSpokes(6, 90, 96);
  c.fill("sword-leaf", toPath(carve([leaf(0)], [disc(CENTRE, ROUND), ...THIRDS.map((turn) => stepped(rib, turn))]), PLACING));
  c.fill("sword-leaf", toPath([disc(CENTRE, DOT)], PLACING));
  c.fill("sword-leaf", toPath(carve(THIRDS.map((turn) => stepped(behind, turn)), [leaf(GAP), ...THIRDS.map((turn) => stepped(behindRib, turn))]), PLACING));
};
