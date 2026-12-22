// 梅形沢瀉, frame 14 L r3c1. Five arrowhead leaves joined tip to tip close a plum outline; the kites between them are open.
// The frame: x to the right, y up, in the page's own units. The upright kite and the leaf to its right are struck, then stepped round by fifths.
import type { Builder } from "../../construct/builder.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { carve, circleCircle, circleThrough, DEG, disc, mirrored, nearest, onCircle, reversed, rotated, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const GAP = 2.2;
const TURNS = [0, 72, 144, 216, 288];
const CENTRE: V = [0, 0];
const TIP: V = [0, 96];
/** One bay of the plum outline, about the upright tip, and the joint of the leaf to the right of it. */
const BAY: Circle = { c: [0, 50], r: 46 };
const JOINT = onCircle(CENTRE, 63, 54 * DEG);
const JOINT_R = 3.8;
/** The right half of the upright kite: its top, its corner and its foot. */
const KITE_TOP: V = [0, 90];
const KITE_CORNER: V = [16, 50];
const KITE_FOOT: V = [0, 9];

const turned = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

const next = rotated(shortArc(BAY, [1, 96], [2, 96]), -72 * DEG);
if (next.t !== "A") throw new Error("a bay is an arc");
const notch = nearest(circleCircle(BAY.c, BAY.r, next.c, next.r), [45, 61]);
const half = shortArc(BAY, TIP, notch);
const outline = TURNS.flatMap((turn) => turned([reversed(mirrored(half)), half], turn));

const kiteHalf = [
  shortArc(circleThrough(KITE_TOP, KITE_CORNER, 62, [60, 90]), KITE_TOP, KITE_CORNER),
  shortArc(circleThrough(KITE_CORNER, KITE_FOOT, 62, [70, 10]), KITE_CORNER, KITE_FOOT),
];
const kite: Region = [...kiteHalf, ...kiteHalf.map(mirrored).reverse().map(reversed)];
const ribs: Region[] = [thickSeg(CENTRE, JOINT, GAP), thickSeg(JOINT, TIP, GAP), turned(thickSeg([-JOINT[0], JOINT[1]], TIP, GAP), 72), disc(JOINT, JOINT_R)];

export function umeNariOmodakaBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.fill("sword-leaf", toPath(carve([outline], TURNS.flatMap((turn) => [kite, ...ribs].map((region) => turned(region, turn)))), { k: 1 }), "evenodd");
}
