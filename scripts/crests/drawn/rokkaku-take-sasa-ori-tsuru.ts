// 六角竹笹折り蔓, 1892 crest book, frame 37, left page, first row, third column.
import type { Builder } from "../../construct/builder.ts";
import { carveWhere, circleThrough, disc, inside, mirrored, moved, seg, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { bambooJointGeometry } from "../library/bamboo-joint.ts";
import { PAPER } from "../library/part.ts";

const edgeWeight = 2.2;
const scoringWeight = 1.55;

function field(points: V[]): Region {
  return points.map((point, index) => seg(point, points[(index + 1) % points.length]));
}

function ruled(points: V[], width: number): Region[] {
  const bands = points.slice(1).map((point, index) => thickSeg(points[index], point, width));
  return [...bands, ...points.map((point) => disc(point, width / 2))];
}

function edges(points: V[]): Region[] {
  return ruled([...points, points[0]], edgeWeight);
}

const post: V[] = [[-91, 38], [-55, 31], [-55, -45], [-91, -54]];
const plate: V[] = [[-89, 40], [-10, 88], [3, 90], [-1, 64], [-54, 31], [-71, 35]];
const otherPlate: V[] = [[8, 88], [86, 46], [62, 39], [54, 31], [5, 57], [4, 71]];
const leftFoot: V[] = [[-81, -57], [-53, -44], [8, -73], [5, -92], [-24, -81]];
const rightHeel: V = [11, -92];
const rightToe: V = [12, -73];
const rightFoot: V[] = [rightHeel, [86, -53], [68, -41], [51, -43], rightToe];
const returnArc = shortArc(circleThrough(rightToe, rightHeel, 15, [25, -83]), rightToe, rightHeel);
if (returnArc.t !== "A") throw new Error("the returning fold must use a compass arc");
const turnUnder = thickArc(returnArc.c, returnArc.r, edgeWeight, returnArc.a0, returnArc.a1);

const structure = [
  ...edges(post),
  ...edges(post).map((stroke) => stroke.map((edge) => moved(mirrored(edge), [0, 4]))),
  ...edges(plate),
  ...edges(otherPlate),
  ...edges(leftFoot),
  ...ruled(rightFoot, edgeWeight),
  turnUnder,
];

const ruledFaces: V[][] = [
  [[-80, 32], [-75, 20], [-76, -18]], [[-65, 32], [-65, 22], [-66, -24]], [[-75, 20], [-65, 22]],
  [[74, -45], [74, -13]], [[83, -43], [83, -10]],
  [[-55, 39], [-35, 49], [-22, 59]], [[-27, 60], [-16, 70], [-7, 73]], [[-19, 67], [-9, 78], [1, 79]],
  [[24, 61], [43, 49], [65, 41]], [[30, 51], [43, 44], [55, 39]], [[55, 32], [53, 41], [83, 46]],
  [[-72, -54], [-58, -61], [-44, -65]], [[-52, -53], [-58, -61], [-60, -67]],
  [[17, -82], [36, -68], [58, -57]], [[15, -74], [31, -61], [45, -52]], [[-66, -59], [-50, -67], [-37, -71]],
];

const footCut: V[] = [[-57, -44], [-44, -30], [-20, -31], [-4, -52]];
const farCut: V[] = [[23, -48], [34, -26], [59, -28], [74, -38]];
const foldedRibbon: V[] = [[-33, -18], [-10, 2], [21, -8], [22, -58], [11, -52], [-4, -57], [-6, -13]];
const innerCoil = [footCut, farCut, foldedRibbon];
const opening = innerCoil.flatMap((points) => [
  field(points),
  ...points.flatMap((point, index) => [thickSeg(point, points[(index + 1) % points.length], PAPER), disc(point, PAPER / 2)]),
]);
const foldedScores: V[][] = [
  [[-31, -17], [-6, -13], [21, -8]], [[10, -12], [11, -52]], [[-31, -17], [-2, -2]],
  [[-48, -40], [-27, -33]], [[-41, -43], [-17, -49]],
  [[29, -34], [61, -33], [73, -38]], [[27, -42], [37, -38], [64, -36]],
];

/** Broad canes make a six-sided outer fold around a raised inner coil. */
export function rokkakuTakeSasaOriTsuruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const frame = [...structure, ...ruledFaces.flatMap((points) => ruled(points, scoringWeight))];
  const rim = carveWhere([...frame.flat(), ...opening.flat()], (point) =>
    frame.some((stroke) => inside(stroke, point)) && !opening.some((paper) => inside(paper, point)));
  const coil = [...innerCoil.flatMap(edges), ...foldedScores.flatMap((points) => ruled(points, scoringWeight))];
  const collar = bambooJointGeometry(6.1, .72).ink;
  const joint = collar.map((edge) => moved(edge, [-70, 22]));
  const front = carveWhere([...coil.flat(), ...joint], (point) =>
    coil.some((stroke) => inside(stroke, point)) || inside(joint, point));

  c.fill("bamboo-grass", toPath(rim, { k: .89 }), "evenodd");
  c.fill("bamboo-grass", toPath(front, { k: .89 }), "evenodd");
}
