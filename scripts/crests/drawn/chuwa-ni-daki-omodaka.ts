// 中輪に抱き沢瀉, frame 14 R r4c3. Two arrowhead leaves close a round about a flowering stem inside a medium ring; their stalks cross behind its foot.
// The frame: x to the right, y up, in the cell's own units, the round of the leaves at 80. The right half is struck and the left one is its mirror.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { DEG, arcTo, bowedArc, carve, circleCircle, disc, mirrored, nearest, onCircle, seg, thickArc, thickSeg, toPath, touch } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";

const GAP = 2.1;
const RIM: Circle = { c: [0, 0], r: 80 };
const TOP: V = [0, 80];
/** The dent in the round, and the two shoulders that touch the rim from inside and meet in it. */
const DENT: V = [74.5, 5];
const SHOULDER = 18;
const [upper, lower] = [30, -20].map((y): Circle => ({ c: nearest(circleCircle(RIM.c, RIM.r - SHOULDER, DENT, SHOULDER), [60, y]), r: SHOULDER }));
const [upperMeets, lowerMeets] = [upper, lower].map((circle) => touch(RIM, circle));

const WAIST: V = [28.5, 45];
const CORNER: V = [38, 10.5];
const BARB: V = [10, -46];
const NOTCH: V = [40, -35];
const FOOT = onCircle(RIM.c, RIM.r, -70 * DEG);
const JOINT: V = [58, 0];
const JOINT_R = 4;

const bent = (from: V, to: V, bow: number, width: number): Region => {
  const arc = bowedArc(from, to, bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1) : thickSeg(from, to, width);
};
const mirror = (region: Region): Region => region.map(mirrored);

const leaf: Region = [
  arcTo(RIM, TOP, upperMeets, false), arcTo(upper, upperMeets, DENT, false), arcTo(lower, DENT, lowerMeets, false), arcTo(RIM, lowerMeets, FOOT, false),
  bowedArc(FOOT, NOTCH, 1.5), bowedArc(NOTCH, BARB, 3), bowedArc(BARB, CORNER, 7.5), seg(CORNER, WAIST), bowedArc(WAIST, TOP, -5),
];
/** The long rib stops short of the top, where the two leaves meet. */
const LONG = bowedArc([3, 80], JOINT, 15);
if (LONG.t !== "A") throw new Error("the long rib is an arc");
const ribs: Region[] = [thickArc(LONG.c, LONG.r, GAP, LONG.a0 - 5 * DEG, LONG.a1), bent(JOINT, [13.5, -42.5], -2, GAP), bent(JOINT, [33, -69], 7, GAP), disc(JOINT, JOINT_R)];

const STEM = 7;
const STALK = 4;
/** The flowers right of the stem: two small ones of three lobes on short branches, and a large one of six lying against the stem. */
const SMALL: [from: V, centre: V, direction: number][] = [[[0, 43], [13.5, 49.5], 30], [[0, 29], [15.5, 35.5], 20]];
const LARGE: V = [15, 13];
const LOBES: V[] = [[-7, 1], [0, 5], [7, 1], [4, -4.5], [-4, -4.5], [0, 0]];
const right: Region[] = [
  ...SMALL.flatMap(([from, centre, direction]) => [thickSeg(from, centre, 3.4), ...[0, 120, 240].map((turn) => disc(onCircle(centre, 3, (direction + turn) * DEG), 3.9))]),
  ...LOBES.map(([x, y]) => disc([LARGE[0] + x, LARGE[1] + y], 5.6)),
];
/** The short curved stroke in the large flower. */
const smile = bent([10.5, 13.5], [20.5, 13.5], -1.6, GAP);
const spray = [thickSeg([0, -80], [0, 62], STEM), ...right, ...right.map(mirror), disc([-4.6, 62], 4.8), disc([4.6, 62], 4.8), disc([0, 68], 5.2)];

const stalk = thickSeg([41.5, -40], [-26, -80.5], STALK);
const beyond = carve([disc(RIM.c, 100)], [disc(RIM.c, RIM.r)]).flat();
const stemGap = thickSeg([0, -90], [0, 0], STEM + GAP * 2);

export function chuwaNiDakiOmodakaBuild(c: Builder): void {
  const k = (c.ring("ring-medium") - RING_GAP) / RIM.r;
  const ink = (loops: Region[]): void => c.fill("sword-leaf", toPath(loops, { k }), "evenodd");
  const grown = carve([leaf], ribs);
  ink(grown);
  ink(grown.map(mirror));
  ink(carve(spray, [beyond, smile, mirror(smile)]));
  ink(carve([stalk, mirror(stalk)], [stemGap, beyond]));
}
