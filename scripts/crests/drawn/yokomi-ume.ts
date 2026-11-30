// 横見むめ, 1892 crest book, frame 25, left page, first row, first column.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, carveWhere, circleThrough, disc, inside, mirrored, reversedRun, seg, shortArc, thickSeg, touch } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const paper = 1.65;
const bow = (from: V, to: V, radius: number, centre: V) => shortArc(circleThrough(from, to, radius, centre), from, to);

/** Four circles share normals at their joins, giving the lobe a round shoulder and a low crown. */
function petalOval(centre: V, halfWidth: number, halfHeight: number, shoulder: number): Region {
  const sideX = halfWidth - shoulder;
  const radius = (sideX ** 2 + halfHeight ** 2 - shoulder ** 2) / (2 * (halfHeight - shoulder));
  const [x, y] = centre;
  const top: Circle = { c: [x, y + halfHeight - radius], r: radius };
  const bottom: Circle = { c: [x, y - halfHeight + radius], r: radius };
  const left: Circle = { c: [x - sideX, y], r: shoulder };
  const right: Circle = { c: [x + sideX, y], r: shoulder };
  const upperLeft = touch(top, left);
  const upperRight = touch(top, right);
  const lowerLeft = touch(bottom, left);
  const lowerRight = touch(bottom, right);
  return [
    shortArc(top, upperLeft, upperRight), shortArc(right, upperRight, lowerRight),
    shortArc(bottom, lowerRight, lowerLeft), shortArc(left, lowerLeft, upperLeft),
  ];
}

const side = petalOval([-60, 5], 30, 29, 25);
const front = petalOval([0, 3], 39, 29, 26);
const sideMargin = petalOval([-60, 5], 30 + paper, 29 + paper, 25 + paper);
const frontMargin = petalOval([0, 3], 39 + paper, 29 + paper, 26 + paper);
const point: V = [0, -10];
const notch: V = [8, -20];
const calyxShoulder: V = [31, -26];
const calyxFoot: V = [0, -39];
const calyxHalf = [
  bow(point, notch, 20, [18, -9]),
  bow(notch, calyxShoulder, 25, [17, -43]),
  bow(calyxShoulder, calyxFoot, 46, [0, 1]),
];
const calyx = [...calyxHalf, ...reversedRun(calyxHalf.map(mirrored))];
const stalkUpper: V = [8, -33];
const stalkInner: V = [-5, -34];
const stalkToe: V = [31, -59];
const stalkHeel: V = [16, -63];
const stalk = [
  bow(stalkUpper, stalkToe, 38, [42, -24]),
  bow(stalkToe, stalkHeel, 35, [15, -27]),
  bow(stalkHeel, stalkInner, 57, [45, -21]),
  bow(stalkInner, stalkUpper, 16, [0, -46]),
];

/** Two rear and three forward petals sit on the open calyx of the side-view blossom. */
export function yokomiUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const rear = [disc([-21, 16.5], 46.7), disc([21, 16.5], 46.7)];
  const ray = (reach: number, turn: number): V => [reach * Math.sin(turn), reach * Math.cos(turn) - 4];
  const stamens = Array.from({ length: 9 }, (_, i) => {
    const turn = (i - 4) * 11.25 * DEG;
    const tip = ray(56, turn);
    return [thickSeg(ray(27, turn), tip, paper), disc(tip, paper * 0.85)];
  }).flat();
  const cuts = [...stamens, sideMargin, reversedRun(sideMargin.map(mirrored)), frontMargin];
  // The lower arcs of the two rear lobes pass behind the three foreground petals.
  const hideBelow = 13;
  const rearInk = carveWhere(
    [...rear.flat(), ...cuts.flat(), seg([-95, hideBelow], [95, hideBelow])],
    (p) => p[1] > hideBelow && rear.some((loop) => inside(loop, p)) && !cuts.some((loop) => inside(loop, p)),
  );
  const across = { k: 1 };
  c.group(() => {
    fillPart(c, "plum", rearInk, across);
    layerParts(c, () => {
      fillPart(c, "plum", [side], across);
      fillPart(c, "plum", [reversedRun(side.map(mirrored))], across);
      fillPart(c, "plum", [front], across, paper);
      fillPart(c, "plum", carve([calyx, stalk], []), across, paper);
    });
  });
}
