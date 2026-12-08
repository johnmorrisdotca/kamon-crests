// 裏捻じ梅 from frame 25, right page, second row, second column. Five looped petals turn around the curling calyx.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, thickArc } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = (radius: number, turn: number): V => [radius * Math.sin(turn * DEG), radius * Math.cos(turn * DEG)];
const turns = [0, 72, 144, 216, 288];
const PETAL_RADIUS = 45;
const PETAL_CENTRE: V = [0, 49];
const top = carve([disc(PETAL_CENTRE, PETAL_RADIUS)], [
  disc(PETAL_CENTRE, 35),
  disc(at(49, 72), PETAL_RADIUS + 1.8),
]);

// The calyx has a long hook on one side in the print. Read its single outline separately from the repeated petals.
const point = ([x, y]: V): V => [(x - 163) * .61, (163 - y) * .61];
const marks: [V, number][] = [
  [[170, 105], 3], [[190, 132], 6], [[230, 151], 6], [[205, 178], 3], [[202, 211], 2],
  [[176, 203], 1], [[148, 213], 0], [[149, 180], -5], [[119, 225], 3], [[112, 212], 4],
  [[118, 193], 4], [[145, 169], 3], [[115, 145], 2], [[154, 132], 4],
];
const calyx = marks.map(([from, bow], i) => bowedArc(point(from), point(marks[(i + 1) % marks.length][0]), bow * .61));
const seams: Region[] = [];
for (const [from, to, bow] of [
  [[145, 169], [162, 136], -4],
  [[149, 180], [185, 183], 5],
] satisfies [V, V, number][]) {
  const arc = bowedArc(point(from), point(to), bow * .61);
  if (arc.t === "A") seams.push(thickArc(arc.c, arc.r, 2, arc.a0, arc.a1));
}
const head = carve([calyx], seams);

export function uraNejiUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  layerParts(c, () => {
    for (const turn of turns) fillPart(c, "plum", top, { k: 1, turn });
    fillPart(c, "plum", head, { k: 1 }, 2.4);
  }, true);
}
