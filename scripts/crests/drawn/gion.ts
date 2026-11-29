import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, circleThrough, disc, mirrored, onCircle, rotated, seg, shortArc, thickArc, thickSeg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

// The labelled ぎおんまもり in the 1892 book, frame 31, left page, third row, third column from the right.
// The guide is centred on the scroll crossing. The book's ring, wrapping bands and fan are measured separately.
const origin: V = [0, 0];
const paper = 1.6;

const bend = (from: V, to: V, radius: number, side: 1 | -1): Extract<Piece, { t: "A" }> => {
  const [dx, dy] = vsub(to, from);
  const midpoint = vmul(vadd(from, to), .5);
  const near = vadd(midpoint, vmul([dy, -dx], side));

  return shortArc(circleThrough(from, to, radius, near), from, to) as Extract<Piece, { t: "A" }>;
};

const curvedGap = (from: V, to: V, radius: number, side: 1 | -1): Region => {
  const arc = bend(from, to, radius, side);

  return thickArc(arc.c, arc.r, paper, arc.a0, arc.a1);
};

const scroll = (margin: number): Region[] => [
  thickSeg([0, -59], [0, 59], 2 * (7 + margin)),
  disc([0, -59], 7 + margin),
  disc([0, 59], 7 + margin),
  disc([-1, -68], 3 + margin),
  disc([1, 68], 3 + margin),
];

const caps = [
  thickArc([0, 58], 5.5, paper, 194 * DEG, 346 * DEG),
  thickArc([0, -58], 5.5, paper, 14 * DEG, 166 * DEG),
];
const folds = [
  thickSeg([3, 44], [3, 13], paper),
  thickSeg([3, 13], [-2, 13], paper),
  thickSeg([-2, -12], [-2, -43], paper),
  thickSeg([-2, -43], [3, -46], paper),
];
const ties = [-4, 0, 4].map((station) =>
  thickArc([0, station + 11], 11, paper, 222 * DEG, 318 * DEG));

const turnedScroll = (regions: Region[], degrees: number): Region[] =>
  regions.map((region) => region.map((edge) => rotated(edge, degrees * DEG)));

const bandHead: V = [-75, 48];
const bandInsideTop: V = [-56, 31];
const bandInsideFoot: V = [-58, -49];
const bandFoot: V = [-37, -55];
const bandHeel: V = [-57, -66];
const bandWest: V = [-95, -1];
const leftBand = [
  bend(bandHead, bandInsideTop, 16, 1), bend(bandInsideTop, bandInsideFoot, 56, -1), bend(bandInsideFoot, bandFoot, 18, -1),
  bend(bandFoot, bandHeel, 21, 1), bend(bandHeel, bandWest, 56, 1), bend(bandWest, bandHead, 78, 1),
];

const topStart: V = [-76, 51];
const topTurn: V = [65, 65];
const topShoulder: V = [66, 42];
const topTip: V = [51, 34];
const topNotch: V = [40, 50];
const innerShoulder: V = [29, 65];
const swallowtail: V = [-44, 57];
const tailTip: V = [-34, 73];
const tailShoulder: V = [-58, 63];
const topBand = [
  bend(topStart, topTurn, 103, 1), bend(topTurn, topShoulder, 23, 1),
  bend(topShoulder, topTip, 17, 1), seg(topTip, topNotch),
  bend(topNotch, innerShoulder, 16, -1), bend(innerShoulder, swallowtail, 74, -1),
  seg(swallowtail, tailTip), bend(tailTip, tailShoulder, 34, 1), bend(tailShoulder, topStart, 28, -1),
];

const cloudTop: V = [72, 57];
const cloudTopShoulder: V = [80, 28];
const cloudHigh: V = [91, 13];
const cloudWaist: V = [86, 1];
const cloudLow: V = [91, -13];
const cloudLowShoulder: V = [80, -29];
const cloudFoot: V = [72, -56];
const cloudBank = 65;
const cloudBankAngle = 27 * DEG;
const cloudInnerFoot = onCircle(origin, cloudBank, -cloudBankAngle);
const cloudInnerTop = onCircle(origin, cloudBank, cloudBankAngle);
const cloud = [
  bend(cloudTop, cloudTopShoulder, 27, 1), bend(cloudTopShoulder, cloudHigh, 27, 1),
  bend(cloudHigh, cloudWaist, 14, 1), bend(cloudWaist, cloudLow, 13, 1),
  bend(cloudLow, cloudLowShoulder, 18, 1), bend(cloudLowShoulder, cloudFoot, 30, 1),
  bend(cloudFoot, cloudInnerFoot, 30, -1), arcA(origin, cloudBank, -cloudBankAngle, cloudBankAngle),
  bend(cloudInnerTop, cloudTop, 30, -1),
];
const cloudCurls = [
  thickArc([81, 7], 6, paper, 38 * DEG, 284 * DEG),
  thickArc([81, -7], 6, paper, 76 * DEG, 322 * DEG),
  thickSeg([82.5, .6], cloudWaist, paper),
  thickSeg([82.5, -.6], cloudWaist, paper),
];

const fanApex: V = [0, -24];
const fanShoulder: V = [-31, -55];
const fanTip: V = [-64, -68];
const fanLobe: V = [-47, -77];
const fanFoot: V = [-34, -87];
const fanFirstNotch: V = [-22, -87];
const fanSecondNotch: V = [-11, -91];
const fanBottom: V = [0, -91];
const fanWing = [
  bend(fanApex, fanShoulder, 60, 1), bend(fanShoulder, fanTip, 67, 1),
  bend(fanTip, fanLobe, 20, -1), bend(fanLobe, fanFoot, 13, -1),
  bend(fanFoot, fanFirstNotch, 11, -1), bend(fanFirstNotch, fanSecondNotch, 7, 1),
  bend(fanSecondNotch, fanBottom, 8, -1), seg(fanBottom, fanApex),
];
const fanVeins = [
  curvedGap([-6, -31], [-45, -68], 58, 1),
  curvedGap([-6, -36], [-31, -72], 53, 1),
  curvedGap([-5, -41], [-19, -74], 48, 1),
  curvedGap([-4, -47], [-9, -76], 61, 1),
];
const fanSeat: Region = [
  seg([0, -15], [-87, -102]),
  seg([-87, -102], [87, -102]),
  seg([87, -102], [0, -15]),
];

export const gionMamoriBuild = (builder: Builder, part: string, reach: number): void => {
  const draw = (regions: Region[]): void => builder.fill(part, toPath(regions, { k: reach / R }), "evenodd");
  const front = -45;
  const back = 45;
  const frontMargin = turnedScroll(scroll(paper), front);
  const backMargin = turnedScroll(scroll(paper), back);
  const clearance = [...frontMargin, ...backMargin];

  builder.precision(3);
  builder.guideCircle(C0, reach);

  draw(carve([disc(origin, 63)], [disc(origin, 43), ...clearance, fanSeat]));
  draw(carve(turnedScroll(scroll(0), back), [...frontMargin, ...turnedScroll([...caps, ...folds], back)]));
  draw(carve(turnedScroll(scroll(0), front), turnedScroll([...caps, ...folds, ...ties], front)));

  const spine = thickSeg([0, -23], [0, -93], 2);
  draw(carve([fanWing], [spine, ...fanVeins, ...clearance]));
  draw(carve([fanWing.map(mirrored)], [spine, ...fanVeins.map((vein) => vein.map(mirrored)), ...clearance]));
  draw(carve([leftBand], clearance));
  draw(carve([topBand], clearance));
  draw(carve([cloud], cloudCurls));
};
