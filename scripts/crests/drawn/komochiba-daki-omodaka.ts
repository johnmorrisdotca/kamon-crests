// 子持ち葉抱き沢瀉, frame 14 L r2c2. Two arrowhead leaves close a round about a flowering stem, and a young leaf lies over their feet.
// The frame: x to the right, y up, in the page's own units. The right half is struck and the left one is its mirror.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, bowedArc, carve, circleCircle, disc, mirrored, nearest, reversedRun, thickArc, thickSeg, toPath, touch } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { blossom } from "./daki-omodaka.ts";

const GAP = 2;
const RIM: Circle = { c: [0, 0], r: 96 };
const TOP: V = [0, 96];
/** The dent in the round, and the two shoulders that touch the rim from inside and meet in it. */
const DENT: V = [89, 3];
const SHOULDER = 22;
const [upper, lower] = [30, -30].map((y): Circle => ({ c: nearest(circleCircle(RIM.c, RIM.r - SHOULDER, DENT, SHOULDER), [70, y]), r: SHOULDER }));
const [upperMeets, lowerMeets] = [upper, lower].map((circle) => touch(RIM, circle));

const WAIST: V = [42, 36];
const CORNER: V = [50.5, 12];
/** The barb that turns in ends behind the young leaf; only its two edges are seen. */
const BARB: V = [8, -28];
const NOTCH: V = [60, -22];
const FOOT = nearest(circleCircle(RIM.c, RIM.r, [14, -95], 1), [14, -96]);
const JOINT: V = [69, 3];
const JOINT_R = 3.6;

const bent = (from: V, to: V, bow: number, width: number): Region => {
  const arc = bowedArc(from, to, bow);
  if (arc.t !== "A") throw new Error("a bent band is an arc");
  return thickArc(arc.c, arc.r, width, arc.a0, arc.a1);
};
const mirror = (region: Region): Region => region.map(mirrored);

const leaf: Region = [
  arcTo(RIM, TOP, upperMeets, false), arcTo(upper, upperMeets, DENT, false), arcTo(lower, DENT, lowerMeets, false), arcTo(RIM, lowerMeets, FOOT, false),
  bowedArc(FOOT, NOTCH, -6), bowedArc(NOTCH, BARB, 4), bowedArc(BARB, CORNER, 6), bowedArc(CORNER, WAIST, 2.3), bowedArc(WAIST, TOP, -12),
];
/** The long rib stops short of the top, where the two leaves meet. */
const LONG = bowedArc(TOP, JOINT, 19);
if (LONG.t !== "A") throw new Error("the long rib is an arc");
const ribs: Region[] = [
  thickArc(LONG.c, LONG.r, GAP, LONG.a0 - 12 * DEG, LONG.a1),
  bent(JOINT, BARB, -2, GAP),
  bent(JOINT, FOOT, 23, GAP),
  disc(JOINT, JOINT_R),
];

/** The young leaf in front: its right half, its ribs, and the white line round it. */
const TIP: V = [0, 7];
const WING_ROOT: V = [18, -34];
const WING: V = [53, -76];
const CLEFT: V = [0, -51];
const YOUNG_JOINT: V = [0, -40];
const youngHalf = [bowedArc(TIP, WING_ROOT, 5), bowedArc(WING_ROOT, WING, 6), bowedArc(WING, CLEFT, 6)];
const young: Region = [...youngHalf, ...reversedRun(youngHalf.map(mirrored))];
const youngRibs: Region[] = [thickSeg(YOUNG_JOINT, [0, 1], GAP), bent(YOUNG_JOINT, [49, -73], 4, GAP), mirror(bent(YOUNG_JOINT, [49, -73], 4, GAP)), disc(YOUNG_JOINT, JOINT_R)];
const keyline: Region[] = youngHalf.flatMap((edge) => {
  if (edge.t !== "A") return [];
  const line = thickArc(edge.c, edge.r, GAP * 2, edge.a0, edge.a1);
  return [line, mirror(line)];
});
const cover: Region[] = [young, ...keyline, ...[WING, [-WING[0], WING[1]] as V, TIP].map((point) => disc(point, GAP))];

const STEM = 5;
const LOWER_STEM = 7;
/** The flowers of the embracing arrowheads: a bud of three circles, two pairs of small blossoms and a large pair. */
const right: Region[] = [
  thickSeg([0, 50], [19, 61], 2), ...blossom([19, 61], 4, 4, 4, 45),
  thickSeg([0, 31], [22, 43], 2), ...blossom([22, 43], 4, 4, 4, 45),
  thickSeg([4, -8], [23, 18], 3), ...blossom([23, 18], 5, 7, 8, 90),
];
const spray: Region[] = [thickSeg([0, -20], [0, 76], STEM), ...right, ...right.map(mirror), disc([-5, 78], 6), disc([5, 78], 6), disc([0, 84], 6)];
const stalk = bent([62, -20], [7.6, -99], -4, 4);

export function komochibaDakiOmodakaBuild(c: Builder): void {
  const ink = (loops: Region[]): void => c.fill("sword-leaf", toPath(loops, { k: 1 }), "evenodd");
  c.guideCircle(C0, R);
  const grown = carve([leaf], [...ribs, ...cover]);
  ink(grown);
  ink(grown.map(mirror));
  ink(carve(spray, cover));
  const beyond = carve([disc(RIM.c, 106)], [disc(RIM.c, RIM.r)]);
  ink(carve([thickSeg([0, -30], [0, -100], LOWER_STEM)], [...cover, beyond.flat()]));
  const foot = carve([stalk], [...cover, beyond.flat()]);
  ink(foot);
  ink(foot.map(mirror));
  ink(carve([young], youngRibs));
}
