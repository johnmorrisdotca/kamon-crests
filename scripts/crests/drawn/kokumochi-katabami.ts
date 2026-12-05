// The wood sorrel on a black disc, 石持ち片喰, struck from its cell in the 1892 crest book (frame 16, right page, row 4, first
// column from the right): a black disc with a sword wood sorrel left white in it, three heart-shaped leaves and three blades about
// a small round, and a small lozenge drawn in line at the foot of each leaf.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. One leaf and one blade are struck pointing up
// and stepped round the centre three times, the leaves a sixth of a turn from the blades. A black line is 2.5 wide.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carve, circleCircle, disc, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const LINE = 2.5;
const CENTRE: V = [0, 0];
const BLADE_TURNS = [0, 120, 240];
const LEAF_TURNS = [60, 180, 300];

/** The black disc. */
const DISC = 94;
/** The white round in the middle, and the circle a black line outside it where the leaves and blades begin. */
const ROUND = 14.5;
const CLEAR = ROUND + LINE;

/** A leaf's two lobes are discs of this radius, their centres this far either side of the leaf's own line and this far out. */
const LOBE = 21;
const LOBE_ASIDE = 18;
const LOBE_OUT = 61;
/** A leaf's two sides are arcs of this radius, from the lobes to a point this far out, which the middle round hides. */
const SIDE = 80;
const LEAF_FOOT: V = [0, 10];

/** A blade: this wide at its foot, this wide at its shoulders, which stand this far out, its point this far out, its sides arcs of this radius. */
const BLADE_FOOT = 6;
const SHOULDERS = 52;
const SHOULDERS_OUT = 75;
const BLADE_POINT: V = [0, 88];
const BLADE_SIDE = 66;

/** The lozenge at the foot of a leaf: from the circle round the middle out to here, and this wide half way. */
const LOZENGE_TO = 35;
const LOZENGE_WIDE = 16;

const mirror = (point: V): V => [-point[0], point[1]];
const pick = (points: V[], better: (a: V, b: V) => boolean): V => points.reduce((best, one) => (better(one, best) ? one : best));

/** The leaf that points up: two lobes, a notch between them, and a side from each lobe down to the foot. */
const leaf = ((): Region => {
  const lobe: Circle = { c: [LOBE_ASIDE, LOBE_OUT], r: LOBE };
  const side: Circle = { c: pick(circleCircle(LEAF_FOOT, SIDE, lobe.c, SIDE - LOBE), (a, b) => a[0] < b[0]), r: SIDE };
  const reach = Math.hypot(lobe.c[0] - side.c[0], lobe.c[1] - side.c[1]);
  const touch: V = [lobe.c[0] + ((lobe.c[0] - side.c[0]) / reach) * LOBE, lobe.c[1] + ((lobe.c[1] - side.c[1]) / reach) * LOBE];
  const notch: V = [0, LOBE_OUT + Math.sqrt(LOBE * LOBE - LOBE_ASIDE * LOBE_ASIDE)];
  const lobeLeft: Circle = { c: mirror(lobe.c), r: LOBE };
  const sideLeft: Circle = { c: mirror(side.c), r: SIDE };

  return [arcTo(side, LEAF_FOOT, touch, true), arcTo(lobe, touch, notch, true), arcTo(lobeLeft, notch, mirror(touch), true), arcTo(sideLeft, mirror(touch), LEAF_FOOT, true)];
})();

/** The blade that points up: hollow sides from a narrow foot to the shoulders, and a ruled point. */
const blade = ((): Region => {
  const foot: V = [BLADE_FOOT / 2, 10];
  const shoulder: V = [SHOULDERS / 2, SHOULDERS_OUT];
  const side: Circle = { c: pick(circleCircle(foot, BLADE_SIDE, shoulder, BLADE_SIDE), (a, b) => a[0] > b[0]), r: BLADE_SIDE };
  const sideLeft: Circle = { c: mirror(side.c), r: BLADE_SIDE };

  return [arcTo(side, foot, shoulder, false), seg(shoulder, BLADE_POINT), seg(BLADE_POINT, mirror(shoulder)), arcTo(sideLeft, mirror(shoulder), mirror(foot), false), seg(mirror(foot), foot)];
})();

/** A lozenge standing on the upright line, by its nearest and furthest corners and its width. */
const lozenge = (from: number, to: number, wide: number): Region => {
  const corners: V[] = [[0, from], [wide / 2, (from + to) / 2], [0, to], [-wide / 2, (from + to) / 2]];

  return corners.map((corner, i) => seg(corner, corners[(i + 1) % 4] as V));
};
/** The lozenge's black line: the lozenge, less a smaller one inside it. */
const lozengeLine = ((): Region[] => {
  const slope = Math.hypot(LOZENGE_WIDE / 2, (LOZENGE_TO - CLEAR) / 2);
  const inY = (LINE * slope) / (LOZENGE_WIDE / 2);
  const inX = (LINE * slope) / ((LOZENGE_TO - CLEAR) / 2);

  return [lozenge(CLEAR, LOZENGE_TO, LOZENGE_WIDE), lozenge(CLEAR + inY, LOZENGE_TO - inY, LOZENGE_WIDE - 2 * inX)];
})();

const stepped = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

/** Strikes the disc, cuts the three leaves, the three blades and the middle round out of it, and rules a lozenge at the foot of each leaf. */
export const kokumochiKatabamiBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideCircle(C0, DISC);
  c.guideCircle(C0, CLEAR);
  c.guideCircle(C0, LOZENGE_TO);
  c.guideSpokes(6, 0, 96);
  const white = carve([...LEAF_TURNS.map((turn) => stepped(leaf, turn)), ...BLADE_TURNS.map((turn) => stepped(blade, turn))], [disc(CENTRE, CLEAR)]);
  c.fill("black-disc", toPath(carve([disc(CENTRE, DISC)], [...white, disc(CENTRE, ROUND)]), PLACING));
  for (const turn of LEAF_TURNS) c.fill("wood-sorrel", toPath(lozengeLine.map((region) => stepped(region, turn)), PLACING), "evenodd");
};
