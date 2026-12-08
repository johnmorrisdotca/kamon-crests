// 中陰蔦, frame 22, left page, first row, second column. The white panels are cut in one scalloped leaf.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const SCALE = .59;
const point = ([x, y]: V): V => [(x - 161) * SCALE, (160 - y) * SCALE];
const outline = (marks: [V, number][], close = true): Region =>
  marks.slice(0, close ? marks.length : -1).map(([from, bow], i) =>
    bowedArc(point(from), point(marks[(i + 1) % marks.length][0]), bow * SCALE));
const pair = (half: Region): Region => [...half, ...reversedRun(half.map(mirrored))];

const outer = pair(outline([
  [[161, 49], 2], [[182, 41], 2], [[202, 29], 8], [[244, 35], 3], [[268, 56], 5],
  [[282, 91], 4], [[303, 123], 6], [[315, 164], 3], [[306, 198], 5], [[266, 223], 2],
  [[231, 232], 5], [[220, 266], 6], [[184, 279], 5], [[161, 294], 0],
], false));
const upper = outline([
  [[175, 112], 5], [[179, 78], 8], [[196, 62], -2], [[215, 55], 7],
  [[237, 61], 6], [[248, 87], -2.5],
]);
const side = outline([
  [[181, 133], 3], [[231, 114], 5], [[264, 115], 5], [[281, 135], -2],
  [[275, 148], 5], [[284, 161], 3], [[274, 177], 2], [[268, 196], 4],
  [[244, 199], 4], [[229, 176], 1], [[211, 152], 1],
]);
const foot = pair(outline([
  [[161, 146], .8], [[181, 165], 1.5], [[196, 186], 2], [[205, 212], 4], [[196, 229], 3],
  [[192, 244], 4], [[175, 251], 3], [[161, 262], 0],
], false));

export function chukageTsutaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const panels = [upper, upper.map(mirrored), side, side.map(mirrored), foot];
  const hub = point([161, 126]);
  const ivy = carve([outer], [...panels, disc(hub, 13)]);
  layerParts(c, () => {
    fillPart(c, "ivy", ivy, { k: 1 });
    fillPart(c, "ivy", [disc(hub, 10.7)], { k: 1 });
  }, true);
}
