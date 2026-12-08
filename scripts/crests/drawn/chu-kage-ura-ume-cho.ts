// 中陰裏梅蝶 from frame 25 R r3c4. Mirrored wing pairs meet under the five-point plum calyx.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, carve, mirrored, onCircle, seg, shortArc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

type Mark = [number, number, number?];
const point = (x: number, y: number): V => [(x - 164) * .59, (136 - y) * .59];

function contour(marks: Mark[]): Region {
  return marks.map(([x, y, bow = 0], i) => {
    const [nx, ny] = marks[(i + 1) % marks.length];
    return bowedArc(point(x, y), point(nx, ny), bow * .59);
  });
}

function wing(root: V, centre: V, radius: number, top: number, bottom: number): Region {
  const crown = point(...centre);
  const r = radius * .59;
  const tip = point(...root);
  const flank = (angle: number) => {
    const joint = onCircle(crown, r, angle);
    const [dx, dy] = [tip[0] - joint[0], tip[1] - joint[1]];
    const reach = -(dx * dx + dy * dy) / (2 * (dx * Math.cos(angle) + dy * Math.sin(angle)));
    return { joint, circle: { c: onCircle(joint, -reach, angle), r: Math.abs(reach) } };
  };
  const a = top * DEG;
  const b = bottom * DEG;
  const upper = flank(a);
  const lower = flank(b);
  return [
    shortArc(upper.circle, tip, upper.joint),
    arcA(crown, r, a, b),
    shortArc(lower.circle, lower.joint, tip),
  ];
}

const upper = [
  wing([176, 165], [278, 151], 34, 106, -68),
  wing([179, 165], [278, 151], 29.5, 106, -68),
  wing([183, 165], [278, 151], 26, 106, -68),
  wing([188, 165], [278, 151], 21, 106, -68),
];
const lower = [
  wing([166, 185], [232, 225], 26, 63, -117),
  wing([170, 186], [232, 225], 22, 63, -117),
  wing([174, 187], [232, 225], 18.5, 63, -117),
  wing([179, 189], [232, 225], 13, 63, -117),
];
const capCentre = point(164, 134);
const arch = (r: number): Region => {
  const left = onCircle(capCentre, r, 203 * DEG);
  const right = onCircle(capCentre, r, -23 * DEG);
  return [arcA(capCentre, r, 203 * DEG, -23 * DEG), seg(right, left)];
};
const capInk = [23, 18.8, 16.6, 13].map(arch);
const feeler = contour([[201, 116, -25], [279, 27], [282, 27, 29], [199, 122]]);
const calyx = contour([
  [164, 123, 1], [183, 149, 3], [218, 158, 1], [188, 178, -2], [197, 203, 3], [164, 193, 3],
  [131, 203, -2], [140, 178, 1], [110, 158, 3], [145, 149, 1],
]);
const leftMark = bowedArc(point(146, 162), point(148, 182), 4);
const mark = leftMark.t === "A" ? thickArc(leftMark.c, leftMark.r, 2.2, leftMark.a0, leftMark.a1) : thickSeg(leftMark.a, leftMark.b, 2.2);
const rightMark = mark.map(mirrored);
const heart = carve([calyx], [mark, rightMark]);

export function chuKageUraUmeChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  layerParts(c, () => {
    for (const mirror of [false, true]) fillPart(c, "butterfly", [feeler], { k: 1, mirror });
    fillPart(c, "butterfly", capInk, { k: 1 });
    for (const mirror of [false, true]) fillPart(c, "butterfly", lower, { k: 1, mirror }, 1.5);
    for (const mirror of [false, true]) fillPart(c, "butterfly", upper, { k: 1, mirror }, 1.5);
    fillPart(c, "plum", heart, { k: 1 }, 1.7);
  }, true);
}
