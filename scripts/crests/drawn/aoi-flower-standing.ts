// 細輪に花立ち葵, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, third row, second column
// from the right: 細わに花立葵) and drawn with compass and ruler. Units are the cell's: the top bud's point, the farthest point of the
// hollyhock, stands 80.5 above the centre, where the cell's ring has its inner line.
import { RING_GAP, WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { R } from "../../construct/geo.ts";
import { DEG, carve, carveWhere, disc, onCircle, seg, thickArc, toPath, vdist, vmul } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const PART = "hollyhock";
/** The ring as the cell draws it: this wide where the layout circle's radius is 96. */
const RING = 14;
const REACH = 80.5;

// One leaf, tip up, about the point between its two curls: its tip 40.5 above them, a round lobe of 24.5 about a point 11 to the
// side and 14 up, a curl of 5.5 about a point 10 to the side, a bud from 7 to 36 up and 3.5 either side, and six pointed blades a side.
const LOBE: Circle = { c: [11, 14], r: 24.5 };
const LEAF: BookLeaf = { tip: 40.5, lobe: LOBE, curl: { c: [10, 0], r: 5.5 }, bud: { low: 7, high: 36, half: 3.5 }, veins: [15, 36.5, 58, 79.5, 101, 122.5], blade: { share: 0.22, from: 4 } };
// Where the right leaf stands: the point between its curls, and how far it is turned clockwise from upright. The left leaf mirrors it.
const AT: V = [39.25, 2];
const TURN = 86;

// The stems: an upright stem from a level foot to the flower, and a branch each side between two circles, from its own foot to the leaf's notch.
const STEM = 4.25;
const BASE = -70;
const FOOT = -67;
const INNER: Circle = { c: [70, -31], r: 62 };
const OUTER: Circle = { c: [60.75, -32], r: 43.75 };

// The flower: a five-pointed star about a point on the upright line, one point up and broad across its two side points, with a dot and a curved line in it.
const FLOWER: V = [0, 19];
const POINTS = 24;
const NOTCHES = 13.5;
/** The two side points stand this far from the upright line, at the height an even star's would. */
const SHOULDERS = 26;
const DOT: Circle = { c: [0, 20.5], r: 1.5 };
const SMILE: Circle = { c: [0, 26.5], r: 13 };
const SMILE_HALF = 53;

// Above the flower: a thin stalk to a pointed bud, and two lobes each side of the stalk, one above the other.
const STALK = 2;
const BUD: [V, V, V] = [[0, 65.5], [8, 74], [0, 80.5]];
const LOW_A: Circle = { c: [13, 41.5], r: 13.5 };
const LOW_B: Circle = { c: [11, 52.5], r: 12 };
const HIGH: Circle = { c: [10, 66.5], r: 14.5 };
const PARTING = 57.5;

const within = (circ: Circle, p: V): boolean => vdist(circ.c, p) < circ.r;
/** How far `p` stands to the left of the line from `a` to `b`. */
const leftOf = (a: V, b: V, p: V): number => ((p[1] - a[1]) * (b[0] - a[0]) - (p[0] - a[0]) * (b[1] - a[1])) / vdist(a, b);
/** The line through `a` and `b`, ruled long, moved `d` to its right. */
const ruled = (a: V, b: V, d = 0): Piece => {
  const along: V = [(b[0] - a[0]) / vdist(a, b), (b[1] - a[1]) / vdist(a, b)];
  const from: V = [a[0] + along[1] * d, a[1] - along[0] * d];

  return seg([from[0] - along[0] * 300, from[1] - along[1] * 300], [from[0] + along[0] * 300, from[1] + along[1] * 300]);
};
const star = (i: number): V => {
  const corner = onCircle(FLOWER, i % 2 === 0 ? POINTS : NOTCHES, (90 - 36 * i) * DEG);

  return i === 2 || i === 8 ? [Math.sign(corner[0]) * SHOULDERS, corner[1]] : corner;
};

/** Draws the ring at the cell's width and the flowering hollyhock inside it, its farthest point at the ring's white. */
export function hosowaNiHanaTachiAoiBuild(c: Builder): void {
  c.precision(2);
  const k = (c.ring("ring-thin", R, RING) - RING_GAP) / REACH;
  const hair = WEIGHT.hair / k;
  const parts = bookLeaf(LEAF, hair);
  const a = -TURN * DEG;
  const lobes: Circle[] = parts.lobes.map((lobe) => ({ c: [AT[0] + lobe.c[0] * Math.cos(a) - lobe.c[1] * Math.sin(a), AT[1] + lobe.c[0] * Math.sin(a) + lobe.c[1] * Math.cos(a)], r: lobe.r + hair }));

  // The star's ten corners, from the top point clockwise; the stalk and the bud stand on its top point.
  const corners = Array.from({ length: 10 }, (_, i) => star(i));
  const flower: Region = corners.map((corner, i) => seg(corner, corners[(i + 1) % 10]));
  const stalk: Region = [seg([STALK, FLOWER[1]], [STALK, BUD[1][1]]), seg([STALK, BUD[1][1]], [-STALK, BUD[1][1]]), seg([-STALK, BUD[1][1]], [-STALK, FLOWER[1]]), seg([-STALK, FLOWER[1]], [STALK, FLOWER[1]])];
  const left = (p: V): V => [-p[0], p[1]];
  const bud: Region = [seg(BUD[0], BUD[1]), seg(BUD[1], BUD[2]), seg(BUD[2], left(BUD[1])), seg(left(BUD[1]), BUD[0])];
  const smile = thickArc(SMILE.c, SMILE.r, hair, (270 - SMILE_HALF) * DEG, (270 + SMILE_HALF) * DEG);
  const spike = carve([flower, stalk, bud], [smile, disc(DOT.c, DOT.r)]);

  // The lobes of the right side: each stops a white line short of the stalk, the star, the bud and the other lobe.
  const inLobes = (p: V): boolean => {
    if (p[0] < STALK + hair) return false;
    if (p[1] < PARTING - hair / 2) return (within(LOW_A, p) || within(LOW_B, p)) && leftOf(corners[0], corners[1], p) > hair && leftOf(corners[1], corners[2], p) > hair;

    return p[1] > PARTING + hair / 2 && p[1] < BUD[1][1] && within(HIGH, p) && leftOf(BUD[0], BUD[1], p) < -hair;
  };
  const lobeLines: Piece[] = [
    ruled([STALK + hair, 0], [STALK + hair, 1]), ruled([0, PARTING - hair / 2], [1, PARTING - hair / 2]), ruled([0, PARTING + hair / 2], [1, PARTING + hair / 2]), ruled([0, BUD[1][1]], [1, BUD[1][1]]),
    ruled(corners[0], corners[1], -hair), ruled(corners[1], corners[2], -hair), ruled(BUD[0], BUD[1], hair),
    ...[LOW_A, LOW_B, HIGH].flatMap((circ) => disc(circ.c, circ.r)),
  ];
  const lobesRight = carveWhere(lobeLines, inLobes);

  // The upright stem ends a white line short of the star's lower notch.
  const inStem = (p: V): boolean => Math.abs(p[0]) < STEM && p[1] > BASE && leftOf(corners[5], corners[4], [Math.abs(p[0]), p[1]]) < -hair;
  const stemLines: Piece[] = [ruled([STEM, 0], [STEM, 1]), ruled([-STEM, 0], [-STEM, 1]), ruled([0, BASE], [1, BASE]), ruled(corners[5], corners[4], hair), ruled(corners[5], corners[6], -hair)];
  // The right branch: the band between two circles, from its level foot to the leaf's notch, where it stops against the two lobes.
  const inBranch = (p: V): boolean => p[0] < AT[0] && p[1] > FOOT && within(INNER, p) && !within(OUTER, p) && !lobes.some((lobe) => within(lobe, p));
  const branchLines: Piece[] = [ruled([0, FOOT], [1, FOOT]), ...[INNER, OUTER, ...lobes].flatMap((circ) => disc(circ.c, circ.r))];
  const branch = carveWhere(branchLines, inBranch);

  c.fill(PART, toPath(carveWhere(stemLines, inStem), { k }), "evenodd");
  c.fill(PART, toPath(branch, { k }), "evenodd");
  c.fill(PART, toPath(branch, { k, mirror: true }), "evenodd");
  fillBookLeaf(c, parts, { k, at: vmul(AT, k), turn: TURN });
  fillBookLeaf(c, parts, { k, at: vmul(left(AT), k), turn: -TURN });
  c.fill(PART, toPath(spike, { k }), "evenodd");
  c.fill(PART, toPath(lobesRight, { k }), "evenodd");
  c.fill(PART, toPath(lobesRight, { k, mirror: true }), "evenodd");
}
