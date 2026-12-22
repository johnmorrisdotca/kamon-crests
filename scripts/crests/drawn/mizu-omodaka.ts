// 水沢瀉, frame 14 R r1c4. A standing water plantain in a winding stream of three strands.
// The frame: x to the right, y up, in the page's own units.
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcA, arcTo, carve, circleThrough, mirrored, moved, pieceEnd, pieceStart, reversed, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { standingOmodakaBuild } from "./standing-omodaka.ts";
import type { OmodakaPlate } from "./standing-omodaka.ts";

const GAP = 1.6;
const HUB: V = [3.5, 37];
const PLANT: OmodakaPlate = {
  hub: HUB,
  top: 58.5,
  shoulder: [15.5, 5],
  sideTip: [49.5, -37.5],
  cleft: -14,
  outlineRadii: [50, 53, 55],
  sideVein: [[43, -32], 140],
  veinWidth: 1.8,
  sprigRoot: [31, -5],
  sprigScale: 1.1,
  flowers: [
    { centre: [25, 10.5], direction: 112 },
    { centre: [36, 23], direction: 102 },
    { centre: [51, 32], direction: 45 },
    { centre: [52, 14], direction: 22 },
    { centre: [44, -1.5], direction: -20 },
  ],
  stemTop: [15.5, -27],
  stemFoot: [9.5, -63.5],
  stemRadius: 130,
  stemWidths: [5.4, 4.8],
};

/** The round ends of the stream: the outer and inner edge of its left bend, then of its right one. */
const LEFT: Circle = { c: [-38.5, -23], r: 15.5 };
const LEFT_IN: Circle = { c: [-17, -24.75], r: 3.25 };
const RIGHT: Circle = { c: [55, -45], r: 17 };
const RIGHT_IN: Circle = { c: [22, -42.5], r: 4 };

const ruled = (...points: V[]): Region => points.slice(1).map((to, i) => seg(points[i], to));
/** The whole stream, from the upper right to the lower left: its three strands end one short of another. */
const stream: Region = [
  ...ruled([87, -7.5], [-38.5, -7.5]), arcTo(LEFT, [-38.5, -7.5], [-38.5, -38.5], true),
  ...ruled([-38.5, -38.5], [22, -38.5]), arcTo(RIGHT_IN, [22, -38.5], [22, -46.5], false),
  ...ruled([22, -46.5], [-57, -46.5], [-57, -50.7], [-57, -52.3], [-64, -52.3], [-64, -58], [-73, -58], [-73, -62], [55, -62]), arcTo(RIGHT, [55, -62], [55, -28], true),
  ...ruled([55, -28], [-17, -28]), arcTo(LEFT_IN, [-17, -28], [-17, -21.5], false),
  ...ruled([-17, -21.5], [93, -21.5], [93, -17.8], [79, -17.8], [79, -11.2], [87, -11.2], [87, -7.5]),
];
const line = (y: number, from: number, to: number): Region => thickSeg([from, y], [to, y], GAP);
const bend = (circle: Circle, from: number, to: number): Region => thickArc(circle.c, circle.r, GAP, from * DEG, to * DEG);
/** The white lines between the strands, and the ripples in the two bends. */
const LONG: Circle = { c: [-37.5, -22.5], r: 10.5 };
const LONG_RIGHT: Circle = { c: [34, -42.25], r: 9.25 };
const SHORT: Circle = { c: [-28, -25], r: 8 };
const WIDE: Circle = { c: [39, -42], r: 15.2 };
const lines: Region[] = [
  line(-12, 88, -37.5), bend(LONG, 90, 270), line(-33, -37.5, 34), bend(LONG_RIGHT, 90, -90), line(-51.5, 34, -58),
  line(-17, 94, -28), bend(SHORT, 90, 270),
  bend(WIDE, 90, -90), line(-57.2, 39, -65),
  bend({ c: [-33, -22.5], r: 10.5 }, 90, 270),
  bend({ c: [-20, -25], r: 8 }, 90, 270),
  bend({ c: [26, -42.25], r: 9.25 }, 90, -90),
  bend({ c: [55.5, -45], r: 10.5 }, 90, -90), line(-34.5, 55.5, 51), line(-55.5, 55.5, 45.5),
];

/** Where the plant stands before the stream: the outer edges of its outside stems, a white line further out, and all between them. */
const BANK: Circle = circleThrough(PLANT.stemTop, PLANT.stemFoot, PLANT.stemRadius, [140, -45]);
const [bankTop, bankFoot] = [PLANT.stemTop, PLANT.stemFoot].map((point) => angleOf(BANK.c, point));
const edge = arcA(BANK.c, BANK.r - PLANT.stemWidths[1] / 2 - GAP, bankTop, bankFoot);
const [high, low] = [pieceStart(edge), pieceEnd(edge)];
const plantGap = [edge, seg(low, [-low[0], low[1]]), reversed(mirrored(edge)), seg([-high[0], high[1]], high)].map((piece) => moved(piece, HUB));

export function mizuOmodakaBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.fill("sword-leaf", toPath(carve([stream], [...lines, plantGap]), { k: 1 }), "evenodd");
  standingOmodakaBuild(c, "sword-leaf", PLANT);
}
