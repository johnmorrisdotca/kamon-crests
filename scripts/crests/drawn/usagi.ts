// 真向うさぎ: the 1892 crest book, frame 25, left page, second row, first column from the right.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import {
  DEG, carve, circleThrough, disc, mirrored, onCircle, reversedRun, shortArc, thickArc, thickSeg, toPath, vadd, vmul, vsub,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const seam = 1.6;
const fine = 1.2;

const arc = (from: V, to: V, radius: number, side: 1 | -1): Extract<Piece, { t: "A" }> => {
  const [dx, dy] = vsub(to, from);
  const middle = vmul(vadd(from, to), .5);
  const near = vadd(middle, vmul([dy, -dx], side));

  return shortArc(circleThrough(from, to, radius, near), from, to) as Extract<Piece, { t: "A" }>;
};

const gap = ({ c, r, a0, a1 }: Extract<Piece, { t: "A" }>, width = seam, trimStart = 0, trimEnd = 0): Region =>
  thickArc(c, r, width, a0 + (a1 - a0) * trimStart, a1 - (a1 - a0) * trimEnd);

const mirror = (region: Region): Region => region.map(mirrored);

const peak: V = [0, 75];
const shoulder: V = [66, 25];
const flank: V = [93, -18];
const hip: V = [78, -55];
const foot: V = [39, -67];
const wrist: V = [27, -66];
const chin: V = [0, -75];
const rightBody = [
  arc(peak, shoulder, 150, 1), arc(shoulder, flank, 67, 1), arc(flank, hip, 37, 1),
  arc(hip, foot, 66, 1), arc(foot, wrist, 13, 1), arc(wrist, chin, 42, 1),
];
const body = [...rightBody, ...reversedRun(mirror(rightBody))];

const tip: V = [93, 33];
const earBrow: V = [25, 6];
const earCheek: V = [31, -17];
const upperEar = arc(earBrow, tip, 145, 1);
const lowerEar = arc(tip, earCheek, 99, 1);
const ear = [upperEar, lowerEar, arc(earCheek, earBrow, 25, -1)];

const eye: V = [20, -34];
const whiskers = [
  thickSeg([16, -47], [31, -45], fine),
  thickSeg([19, -51], [35, -49], fine),
];
const toes = [
  gap(arc([27, -63], [43, -54], 31, 1), fine),
  thickSeg([33, -66], [43, -60], fine),
  thickSeg([38, -67], [47, -63], fine),
];
const bridge: V = [0, -34];
const rightBridge = onCircle(bridge, 39, 345 * DEG);
const sideDetails = [
  gap(upperEar, seam, .025, .36),
  gap(lowerEar, seam, .21, .025),
  gap(arc([42, -19], [42, -40], 17, 1)),
  thickArc(rightBridge, 30, seam, 165 * DEG, 142 * DEG),
  thickArc(eye, 4.7, seam, 0, Math.PI),
  thickArc(eye, 4.7, seam, Math.PI, Math.PI * 2),
  ...whiskers, ...toes,
];

const noseLeft: V = [-9, -55];
const noseRight: V = [9, -55];
const muzzle = [
  arc(noseLeft, noseRight, 13, 1),
  arc(noseRight, noseLeft, 12, 1),
];
const betweenEyes = [
  gap(arc([-25, 6], [25, 6], 40, 1)),
  thickArc(bridge, 9, seam, 195 * DEG, 345 * DEG),
  thickSeg([0, 72], [0, 43], fine),
  muzzle,
];

export const usagiBuild = (builder: Builder, reach: number): void => {
  const ink = carve([body, ear, mirror(ear)], [...sideDetails, ...sideDetails.map(mirror), ...betweenEyes]);
  const pupil = disc(eye, 1.15);
  const scale = reach / Math.hypot(...tip);

  builder.precision(3);
  builder.guideCircle(C0, reach);
  builder.fill("rabbit", toPath([...ink, pupil, mirror(pupil)], { k: scale }), "evenodd");
};
