// 鬼蔦, frame 22, left page, second row, first column. The unframed cell has five pointed lobes.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const SCALE = .55;
const point = ([x, y]: V): V => [(x - 175) * SCALE, (160 - y) * SCALE];
const edge = (a: V, b: V, bow: number) => bowedArc(point(a), point(b), bow * SCALE);
const outline = (marks: [V, number][]): Region => marks.map(([from, bow], i) => edge(from, marks[(i + 1) % marks.length][0], bow));

function vein(from: V, to: V, bow: number, width = 2): Region {
  const arc = edge(from, to, bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1) : thickSeg(arc.a, arc.b, width);
}

const top = outline([
  [[175, 53], 8], [[240, 24], 1], [[226, 46], 12], [[293, 42], 0],
  [[274, 58], 5], [[314, 70], 1], [[279, 106], 11], [[175, 125], 0],
]);
const topVeins = [
  vein([183, 120], [218, 51], 13),
  vein([198, 120], [242, 59], 8),
  vein([216, 119], [258, 73], 7),
  vein([235, 116], [273, 86], 4),
];

const side = outline([
  [[183, 117], 17], [[334, 119], 0], [[327, 130], 3], [[337, 177], 0], [[315, 166], 6],
  [[322, 214], 0], [[286, 207], 0], [[290, 224], 5], [[244, 220], 7], [[205, 157], 0], [[178, 134], 3],
]);
const sideVeins = [
  vein([186, 129], [304, 197], 11, 2.3),
  vein([197, 130], [308, 125], 17),
  vein([223, 139], [307, 148], 12),
  vein([251, 156], [308, 168], 8),
  vein([208, 135], [231, 182], 6),
  vein([231, 145], [253, 200], 5),
  vein([253, 157], [274, 207], 4),
];

const lowerEdge: [V, number][] = [
  [[175, 133], 8], [[218, 166], 10], [[254, 239], 0], [[234, 230], 4],
  [[217, 278], 0], [[201, 262], 0], [[175, 302], 0],
];
const lowerHalf = lowerEdge.slice(0, -1).map(([from, bow], index) => edge(from, lowerEdge[index + 1][0], bow));
const lower = [...lowerHalf, ...reversedRun(lowerHalf.map(mirrored))];
const lowerVeins = [
  vein([175, 148], [232, 229], 14),
  vein([175, 168], [221, 239], 10),
  vein([175, 191], [211, 251], 8),
  vein([175, 214], [201, 260], 6),
  vein([175, 236], [189, 268], 4),
];

export function oniTsutaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const hub = point([175, 124]);
  const cut = disc(hub, 9);
  const crown = carve([top], [cut, thickSeg([0, 13], [0, 65], 2), ...topVeins]);
  const wing = carve([side], [cut, ...sideVeins]);
  const foot = carve([lower], [cut, vein([175, 124], [175, 280], 0), ...lowerVeins, ...lowerVeins.map((run) => run.map(mirrored))]);
  layerParts(c, () => {
    for (const mirror of [false, true]) fillPart(c, "ivy", crown, { k: 1, mirror });
    for (const mirror of [false, true]) fillPart(c, "ivy", wing, { k: 1, mirror }, 2);
    fillPart(c, "ivy", foot, { k: 1 }, 2);
    fillPart(c, "ivy", [disc(hub, 7)], { k: 1 });
  }, true);
}
