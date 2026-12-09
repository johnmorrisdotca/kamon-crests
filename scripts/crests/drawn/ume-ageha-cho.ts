// 梅上げ葉蝶 from frame 25 R r4c4. Three unequal hollow lobes rise over the butterfly's narrow foot.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, carveWhere, disc, inside, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const k = .617;
const point = ([x, y]: V): V => [(x - 156) * k, (151 - y) * k];

function curve(first: V, runs: [V, V][]): Region {
  return measuredBoundary(point(first), runs.map(([mid, end]) => [point(mid), point(end)]));
}

function twig(a: V, b: V, bow: number, width: number): Region {
  const arc = bowedArc(point(a), point(b), k * bow);
  return arc.t === "A"
    ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1)
    : thickSeg(arc.a, arc.b, width);
}

const left = curve([119, 225], [
  [[64, 211], [26, 173]], [[20, 146], [32, 118]], [[54, 104], [78, 105]],
  [[97, 117], [109, 133]], [[113, 149], [124, 165]], [[127, 204], [119, 225]],
]);
const leftOpening = curve([110, 215], [
  [[69, 194], [47, 162]], [[44, 141], [58, 126]], [[71, 123], [83, 132]],
  [[102, 147], [113, 164]], [[118, 194], [110, 215]],
]);
const top = curve([120, 225], [
  [[109, 160], [106, 102]], [[116, 69], [140, 45]], [[172, 34], [199, 45]],
  [[218, 68], [225, 99]], [[218, 128], [197, 155]], [[161, 203], [120, 225]],
]);
const topOpening = curve([121, 214], [
  [[118, 158], [121, 101]], [[130, 73], [148, 62]], [[168, 55], [187, 61]],
  [[205, 78], [211, 101]], [[199, 132], [183, 154]], [[148, 197], [121, 214]],
]);
const right = curve([119, 225], [
  [[150, 168], [205, 130]], [[239, 121], [271, 132]], [[288, 151], [294, 179]],
  [[287, 201], [267, 219]], [[229, 230], [186, 227]], [[141, 224], [119, 225]],
]);
const rightOpening = curve([143, 212], [
  [[177, 168], [212, 148]], [[236, 137], [260, 149]], [[274, 163], [278, 181]],
  [[269, 201], [249, 212]], [[221, 215], [189, 212]], [[158, 211], [143, 212]],
]);
const leftHook = curve([114, 216], [
  [[93, 197], [85, 175]], [[83, 159], [91, 157]], [[103, 163], [102, 178]],
  [[103, 194], [114, 216]],
]);
const topHook = curve([125, 215], [
  [[123, 184], [136, 151]], [[141, 140], [146, 138]], [[152, 139], [156, 145]], [[151, 154], [146, 171]],
  [[139, 192], [125, 215]],
]);
const rightHook = curve([141, 213], [
  [[163, 196], [189, 184]], [[205, 184], [209, 191]], [[201, 196], [188, 196]],
  [[161, 202], [141, 213]],
]);
const pair = curve([89, 63], [
  [[82, 74], [84, 87]], [[77, 92], [66, 83]], [[61, 92], [50, 83]],
  [[49, 73], [58, 65]], [[72, 59], [89, 63]],
]);
const stemLeft = twig([77, 62], [121, 56], 13, 3.3);
const stemRight = twig([210, 119], [254, 75], -3, 3.3);
const head: V = [252, 73];
const pea = (x: number, y: number, r: number) => disc(point([x, y]), r * k);
const sprig = carve([pea(240, 65, 9), pea(251, 60, 10), pea(267, 68, 9), pea(269, 82, 8), pea(...head, 8)], [pea(...head, 5)]);
const body = curve([125, 221], [
  [[120, 237], [134, 240]], [[136, 245], [142, 246]], [[131, 266], [118, 275]],
  [[109, 277], [100, 267]], [[96, 254], [106, 242]], [[111, 231], [125, 221]],
]);
const bodyInk = carve([body], [twig([104, 267], [118, 256], 2.2, 1.9)]);
const feet = [
  twig([45, 216], [106, 219], 1, 1.8), twig([53, 225], [108, 222], 2, 1.8),
  twig([58, 236], [111, 225], -3, 1.75), twig([159, 224], [192, 252], -4, 1.8),
  twig([178, 224], [216, 251], -4, 1.75), twig([197, 224], [239, 257], -3, 1.75),
];

function wingInk(outer: Region, opening: Region, hook: Region): Region[] {
  return carveWhere(
    [...outer, ...opening, ...hook],
    (p) => inside(outer, p) && (!inside(opening, p) || inside(hook, p)),
  );
}

export function umeAgehaChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  layerParts(c, () => {
    for (const foot of feet) fillPart(c, "butterfly", [foot], { k: 1 });
    fillPart(c, "plum", [stemLeft, pair, stemRight], { k: 1 });
    fillPart(c, "plum", sprig, { k: 1 }, 1.4);
    fillPart(c, "butterfly", bodyInk, { k: 1 });
    fillPart(c, "butterfly", wingInk(left, leftOpening, leftHook), { k: 1 }, 1.3);
    fillPart(c, "butterfly", wingInk(top, topOpening, topHook), { k: 1 }, 1.3);
    fillPart(c, "butterfly", wingInk(right, rightOpening, rightHook), { k: 1 }, 1.3);
  }, true);
}
