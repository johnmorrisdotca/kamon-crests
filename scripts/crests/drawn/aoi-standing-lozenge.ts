// 立ち葵菱, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, third row, fourth column
// from the right: 立あふひびし) and drawn with compass and ruler. Units are the cell's: the side leaves' tips stand 90 either side
// of the upright line, and the top leaf's tip and the foot's point 160 apart.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, seg, toPath, vdist, vlen } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, V } from "../../construct/compass.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const PART = "hollyhock";

// One leaf, tip up, about the point between its two curls: its tip 50.8 above them, a round lobe of 22.5 about a point 12.3 to the
// side and 10 up, a curl of 5.5 about a point 8 to the side, a bud from 5 to 45 up and 3.75 either side, and six pointed blades a side.
const LOBE: Circle = { c: [12.3, 10], r: 22.5 };
const LEAF: BookLeaf = { tip: 50.8, lobe: LOBE, curl: { c: [8, 0], r: 5.5 }, bud: { low: 5, high: 45, half: 3.75 }, veins: [15, 36.5, 58, 79.5, 101, 122.5], blade: { share: 0.22, from: 5 } };

// Where the three leaves stand: the point between the curls, and how far the leaf is turned clockwise from upright.
const LEAVES: { at: V; turn: number }[] = [{ at: [0, 32], turn: 0 }, { at: [39.25, -1.5], turn: 91.5 }, { at: [-39.25, -1.5], turn: -91.5 }];
const turned = (p: V, leaf: { at: V; turn: number }): V => {
  const a = -leaf.turn * DEG;

  return [leaf.at[0] + p[0] * Math.cos(a) - p[1] * Math.sin(a), leaf.at[1] + p[0] * Math.sin(a) + p[1] * Math.cos(a)];
};

// The stems: an upright stem from the top leaf to the foot's point, and a branch each side between two circles. Below the branches
// the foot is one piece, ruled from its point to each side leaf.
const STEM = 5;
const POINT = -77;
const SLOPE = 0.764;
const INNER: Circle = { c: [32, -24], r: 27 };
const OUTER: Circle = { c: [31, -21.5], r: 17.5 };
/** The white line down the stem's left side ends here; the one down its right side runs to the foot's edge. */
const STUB = -31;
/** The middle of the crest's height stands this far above the cell's centre: the crest is set down by it. */
const RISE = (LEAVES[0].at[1] + LEAF.tip + POINT) / 2;
const REACH = vlen([LEAVES[1].at[0] + LEAF.tip * Math.sin(LEAVES[1].turn * DEG), LEAVES[1].at[1] + LEAF.tip * Math.cos(LEAVES[1].turn * DEG) - RISE]);
const K = R / REACH;

const left = (circ: Circle): Circle => ({ c: [-circ.c[0], circ.c[1]], r: circ.r });
const within = (circ: Circle, p: V): boolean => vdist(circ.c, p) < circ.r;
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 300, a[1] - (b[1] - a[1]) * 300], [a[0] + (b[0] - a[0]) * 300, a[1] + (b[1] - a[1]) * 300]);
const upright = (x: number): Piece => ruled([x, 0], [x, 1]);

export function tachiAoiBishiBuild(c: Builder): void {
  const hair = WEIGHT.hair / K;
  const parts = bookLeaf(LEAF, hair);
  // The lobes of the three leaves, a white line larger: the stems stop against them.
  const lobes: Circle[] = LEAVES.flatMap((leaf) => [LOBE.c, [-LOBE.c[0], LOBE.c[1]] as V].map((at) => ({ c: turned(at, leaf), r: LOBE.r + hair })));
  const inStems = (p: V): boolean => {
    const [x, y] = p;
    if (!(y > POINT + SLOPE * Math.abs(x) && y < LEAVES[0].at[1] && Math.abs(x) < 62) || within(OUTER, p) || within(left(OUTER), p) || lobes.some((lobe) => within(lobe, p))) return false;
    // A white line parts each branch from the upright stem: to the foot's edge on the right, and a short way down on the left.
    if (x > STEM && x < STEM + hair) return false;
    if (x < -STEM && x > -STEM - hair && y > STUB) return false;
    if (Math.abs(x) < STEM || y < INNER.c[1]) return true;

    return within(INNER, p) || within(left(INNER), p);
  };
  const stemLines: Piece[] = [
    ruled([0, POINT], [1, POINT + SLOPE]), ruled([0, POINT], [-1, POINT + SLOPE]), upright(STEM), upright(-STEM), upright(STEM + hair), upright(-STEM - hair),
    ruled([0, STUB], [1, STUB]), ruled([0, INNER.c[1]], [1, INNER.c[1]]),
    ...[OUTER, left(OUTER), INNER, left(INNER), ...lobes].flatMap((circ) => disc(circ.c, circ.r)),
  ];
  c.precision(2);
  c.guideCircle(C0, R);
  const down: V = [0, -RISE * K];
  for (const leaf of LEAVES) {
    const placing: Placing = { k: K, turn: leaf.turn, at: [leaf.at[0] * K, (leaf.at[1] - RISE) * K] };
    fillBookLeaf(c, parts, placing);
  }
  c.fill(PART, toPath(carveWhere(stemLines, inStems), { k: K, at: down }), "evenodd");
}
