// The standing hollyhock, 立ち葵, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, third
// row, third column from the right: 立あふひ) and drawn with compass and ruler. Units are the cell's: the side leaves' tips
// stand 101 either side of the upright line, and the foot's corners, the farthest points, 108 from the centre.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, seg, toPath, vdist, vmul } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, V } from "../../construct/compass.ts";
import { bookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const PART = "hollyhock";
/** How far the farthest points, the foot's corners, stand from the centre in the cell's units. */
export const TACHI_AOI_REACH = 107.5;
const K = R / 108;

// One leaf, tip up, about the point between its two curls: its tip 53 above them, a round lobe of 27 about a point 17 to the side and
// 15 up, a curl of 5 about a point 8 to the side, a bud from 4 to 49 up and 7 either side, and six pointed blades a side, as the
// book draws its veins: each 0.22 as wide as it is long, from 6 past the curl to a white line short of the edge.
const LOBE: Circle = { c: [17, 15], r: 27 };
const LEAF: BookLeaf = { tip: 53, lobe: LOBE, curl: { c: [8, 0], r: 5 }, bud: { low: 4, high: 49, half: 7 }, veins: [15, 36.5, 58, 79.5, 101, 122.5], blade: { share: 0.22, from: 6 } };

// Where the three leaves stand: the point between the curls, and how far the leaf is turned clockwise from upright.
const LEAVES: { at: V; turn: number }[] = [{ at: [0, 40], turn: 0 }, { at: [50, -2], turn: 75 }, { at: [-50, -2], turn: -75 }];
const turned = (p: V, leaf: { at: V; turn: number }): V => {
  const a = -leaf.turn * DEG;

  return [leaf.at[0] + p[0] * Math.cos(a) - p[1] * Math.sin(a), leaf.at[1] + p[0] * Math.sin(a) + p[1] * Math.cos(a)];
};

// The stems: an upright stem to the top leaf, a branch each side between two circles, and a foot that flares to a level base.
const STEM = 8;
/** The left branch laps this far over the stem's side, so that no hairline shows where it joins. */
const LAP = 0.3;
const BASE = -91;
const OUTER: Circle = { c: [76.5, -40], r: 54.5 };
const INNER: Circle = { c: [67, -41], r: 59 };
const left = (circ: Circle): Circle => ({ c: [-circ.c[0], circ.c[1]], r: circ.r });
const within = (circ: Circle, p: V): boolean => vdist(circ.c, p) < circ.r;
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 300, a[1] - (b[1] - a[1]) * 300], [a[0] + (b[0] - a[0]) * 300, a[1] + (b[1] - a[1]) * 300]);
const upright = (x: number): Piece => ruled([x, 0], [x, 1]);
const level = (y: number): Piece => ruled([0, y], [1, y]);

/**
 * Draws the standing hollyhock `k` page units to the cell's unit: on its own the layout circle is the cell's 108; in a ring the
 * caller scales it so that the foot's corners meet the ring's white. A white line is the package's hair weight on the page at either size.
 */
export function tachiAoiStandingBuild(c: Builder, k: number = K): void {
  const hair = WEIGHT.hair / k;
  const parts = bookLeaf(LEAF, hair);
  // The lobes of the three leaves, a white line larger: the stems stop against them.
  const lobes: Circle[] = LEAVES.flatMap((leaf) => [LOBE.c, [-LOBE.c[0], LOBE.c[1]] as V].map((at) => ({ c: turned(at, leaf), r: LOBE.r + hair })));
  const inStems = (p: V): boolean => {
    const [x, y] = p;
    if (!(y > BASE && y < LEAVES[0].at[1] && Math.abs(x) < 70) || within(OUTER, p) || within(left(OUTER), p) || lobes.some((lobe) => within(lobe, p))) return false;
    // The right branch passes behind the upright stem: a white line parts the two all the way down.
    if (x > STEM && x < STEM + hair) return false;
    if (Math.abs(x) < STEM || y < INNER.c[1]) return true;

    return within(INNER, p) || within(left(INNER), p);
  };
  // The upright stem alone, and the rest: the left branch laps a little over the stem's side, so that no hairline shows where it joins.
  const inUpright = (p: V): boolean => inStems(p) && Math.abs(p[0]) < STEM;
  const inBranches = (p: V): boolean => inStems(p) && (p[0] > STEM || p[0] < -STEM + LAP);
  const stemLines: Piece[] = [
    level(BASE), upright(STEM), upright(-STEM), upright(-STEM + LAP), upright(STEM + hair), level(INNER.c[1]),
    ...[OUTER, left(OUTER), INNER, left(INNER), ...lobes].flatMap((circ) => disc(circ.c, circ.r)),
  ];
  c.precision(2);
  c.guideCircle(C0, k * 108);
  for (const leaf of LEAVES) {
    const placing: Placing = { k, turn: leaf.turn, at: vmul(leaf.at, k) };
    // Each half's blades are filled with it, in its white lens, so that the leaf is still three fills as 丸に立ち葵's is.
    c.group(() => {
      c.fill(PART, toPath([parts.bud], placing));
      c.fill(PART, toPath([...parts.cells, ...parts.blades], placing), "evenodd");
    });
    c.group(() => c.fill(PART, toPath([...parts.cells, ...parts.blades], { ...placing, mirror: true }), "evenodd"));
  }
  c.fill(PART, toPath(carveWhere(stemLines, inUpright), { k }), "evenodd");
  c.fill(PART, toPath(carveWhere(stemLines, inBranches), { k }), "evenodd");
}
