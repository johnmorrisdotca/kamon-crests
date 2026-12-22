import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, inside, pieceEnd, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";

const motif = "chrysanthemum";
/** The cell's lozenge is 97.4 from its centre to a side corner and 79.5 to its top corner in the units it was measured in; its side corners are set on the layout circle. */
const SIDE = 97.4;
const TIP = 79.5;
const PLACING: Placing = { k: R / SIDE };
const WHITE = 1.6 / PLACING.k;
const LINE = 2 / PLACING.k;

const lozenge = (side: number, tip: number): Region => [seg([side, 0], [0, tip]), seg([0, tip], [-side, 0]), seg([-side, 0], [0, -tip]), seg([0, -tip], [side, 0])];
const SLOPE = Math.hypot(SIDE, TIP);
const outer = lozenge(SIDE, TIP);
const inner = lozenge(SIDE - (LINE * SLOPE) / TIP, TIP - (LINE * SLOPE) / SIDE);

const thick = (piece: Piece, width: number): Region =>
  piece.t === "L" ? thickSeg(piece.a, piece.b, width) : thickArc(piece.c, piece.r, width, Math.min(piece.a0, piece.a1), Math.max(piece.a0, piece.a1));
/** A printed line as a white band through three points read from the cell. */
const vein = (from: V, through: V, to: V): Region => thick(measuredBoundary(from, [[through, to]])[0], WHITE);
const ruled = (from: V, to: V): Region => thickSeg(from, to, WHITE);
const straight = (to: V, from: V): readonly [V, V] => [[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], to];
/** The paper kept clear along an edge that lies over another leaf. */
const clearance = (edge: Piece[]): Region[] => edge.flatMap((piece) => [thick(piece, 2 * WHITE), disc(pieceEnd(piece), WHITE)]);

const leftEdge = measuredBoundary([-100, -0.8], [
  [[-88, 1.3], [-72, 4.2]], [[-65, 5.7], [-60, 9.2]], [[-52, 15], [-45, 18.5]], [[-37, 23.5], [-30, 26.5]],
  [[-23, 37], [-17, 47]], [[-10, 56], [0, 66.5]], [[5, 69.8], [11, 72.5]],
]);
const leftLoop: Region = [...leftEdge, seg([11, 72.5], [0, 95]), seg([0, 95], [-115, 0]), seg([-115, 0], [-100, -0.8])];
const leftVeins = [
  vein([-82.5, 12.5], [-86, 6], [-88.3, 1]),
  vein([-66.5, 25.5], [-69.5, 13], [-72.3, 3.8]),
  vein([-49.5, 39.5], [-54, 24], [-60.3, 8.6]),
  vein([-32.5, 53], [-38.5, 36], [-43.5, 21]),
  vein([-18.5, 65], [-21, 56], [-24, 45]),
];

const rightEdge = measuredBoundary([48.5, 40.5], [[[40, 33], [35, 25]], [[32.3, 17], [32, 8]], [[34, 4.7], [40, 2.7]]]);
const rightLoop: Region = [
  ...rightEdge,
  ...measuredBoundary([40, 2.7], [[[57, 3], [70, 5.3]], [[77, 5.3], [84, 2.8]], [[90, 1.2], [99, 0]]]),
  seg([99, 0], [104, 5]), seg([104, 5], [55, 48]), seg([55, 48], [48.5, 40.5]),
];
const rightVeins = [
  vein([33.5, 10.3], [40, 13.2], [48, 17.3]),
  vein([48, 17.3], [60, 20.2], [74, 19]),
  ruled([39.8, 17.8], [47, 17]),
  ruled([45, 15.5], [44.6, 8.2]),
  vein([45, 25], [48.5, 21.8], [54, 19.6]),
  vein([51, 28.5], [57.5, 26], [66.5, 20.3]),
  vein([60, 19.8], [56.8, 13], [53.2, 3.5]),
  vein([71.5, 19.5], [67.5, 13], [64.2, 4.5]),
  vein([77.5, 14.5], [76, 10.5], [74.8, 8]),
];

const MIDDLE_START: V = [-15, 49.5];
const middleRuns: [V, V][] = [
  [[5, 54], [25, 52.2]], [[30.5, 48.8], [33, 43]], [[33.3, 37], [31, 29]], [[31.15, 26], [31.3, 23]],
  [[25, 20], [16, 16.5]], [[8, 11.7], [0, 8]], [[-5, 5.3], [-10, 2.2]], [[-13.5, 1.9], [-17, 3]], [[-23, 4.6], [-30, 4.7]],
  [[-37, 6.5], [-38, 10]], [[-36, 15], [-34.5, 23.5]],
];
const middleLoop: Region = [
  ...measuredBoundary(MIDDLE_START, middleRuns),
  seg([-34.5, 23.5], [-45, 30]), seg([-45, 30], [-25, 55]), seg([-25, 55], MIDDLE_START),
];
const middleVeins = [
  vein([-19, 36.5], [0, 44], [17, 45.5]),
  vein([17, 45.5], [23, 47.3], [28.5, 50.3]),
  vein([-24, 26], [-10, 31.5], [0, 34]),
  vein([0, 34], [7, 39.3], [16, 44.5]),
  vein([0, 34], [-2.3, 22], [-7, 9.5]),
  vein([-36, 15.8], [-20, 20.3], [-9, 23.5]),
  vein([-9, 23.5], [-5.5, 26], [-1.2, 29.5]),
  vein([12.3, 41.5], [9.5, 26], [4.2, 9]),
  vein([21.5, 46.5], [21.3, 32], [16.8, 16.3]),
  vein([-30, 9], [-24, 12], [-18, 15]),
  vein([-13.5, 15.5], [-15.5, 11.5], [-20, 4]),
];
const over = [...clearance(leftEdge), ...clearance(rightEdge)];

const leafInk = (loop: Region, veins: Region[], covered: Region[] = [], paper: Region[] = []): Region[] =>
  carveWhere([...loop, ...outer, ...veins.flat(), ...covered.flat(), ...paper.flat()], (p) =>
    inside(outer, p) && inside(loop, p) && !veins.some((one) => inside(one, p)) && !covered.some((one) => inside(one, p)) && !paper.some((one) => inside(one, p)));

/** The flower: its heart sits in the lower corner, and its ruled lines start from that corner. */
const CORNER: V = [0, -TIP];
const HEART: V = [0, -71];
const HEART_RADIUS = 12;
const FORK: V = [0, -52];
const spoke = (angle: number, length: number): V => [CORNER[0] + length * Math.sin(angle * DEG), CORNER[1] + length * Math.cos(angle * DEG)];
const crown: Region = measuredBoundary([-99, 0.3], [
  straight([-68.3, -5], [-99, 0.3]), [[-53, -3], [-38, -8]], [[-26, -3.5], [-13.5, -7.8]], [[0, -2.5], [13.5, -7.8]], [[26, -3.5], [38, -8]], [[53, -3], [68.3, -5]],
  straight([99, 0.3], [68.3, -5]), straight([0, -110], [99, 0.3]), straight([-99, 0.3], [0, -110]),
]);
const ribs = [
  ...[-42.5, -28, 28, 42.5].map((angle) => ruled(CORNER, spoke(angle, 100))),
  ruled(FORK, [14.1, -5.8]), ruled(FORK, [-14.1, -5.8]), ruled(FORK, [0, -62]),
];
const heartLine = [disc(HEART, HEART_RADIUS + WHITE / 2), disc(HEART, HEART_RADIUS - WHITE / 2)];
const flower = carveWhere([...crown, ...outer, ...ribs.flat(), ...heartLine.flat()], (p) => {
  const fromHeart = Math.hypot(p[0] - HEART[0], p[1] - HEART[1]);
  if (!inside(outer, p) || !inside(crown, p)) return false;

  return fromHeart < HEART_RADIUS - WHITE / 2 || (fromHeart > HEART_RADIUS + WHITE / 2 && !ribs.some((rib) => inside(rib, p)));
});

export const hatsukiKikuBishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, TIP * PLACING.k);
  c.guideLine([100, 4], [100, 196]);
  c.guideLine([4, 100], [196, 100]);
  c.fill(motif, toPath([outer, inner], PLACING), "evenodd");
  c.fill(motif, toPath(flower, PLACING), "evenodd");
  c.fill(motif, toPath(leafInk(middleLoop, middleVeins, [leftLoop], over), PLACING), "evenodd");
  c.fill(motif, toPath(leafInk(leftLoop, leftVeins), PLACING), "evenodd");
  c.fill(motif, toPath(leafInk(rightLoop, rightVeins), PLACING), "evenodd");
};
