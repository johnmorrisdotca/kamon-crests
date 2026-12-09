// 蔦菱, frame 22, left page, third row, second column. Its pointed side lobes define the broad lozenge.
import type { Builder } from "../../construct/builder.ts";
import { angleOf, bowedArc, carve, disc, mirrored, onCircle, reversedRun, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const SCALE = .63;
const point = ([x, y]: V): V => [(x - 165) * SCALE, (164 - y) * SCALE];
const edge = (a: V, b: V, rise: number) => bowedArc(point(a), point(b), rise * SCALE);
const outline = (marks: [V, number][], close = true): Region => marks.slice(0, close ? marks.length : -1)
  .map(([from, rise], i) => edge(from, marks[(i + 1) % marks.length][0], rise));

const band = (curve: Piece, width: number): Region => curve.t === "A"
  ? thickArc(curve.c, curve.r, width, curve.a0, curve.a1)
  : thickSeg(curve.a, curve.b, width);
const vein = (from: V, to: V, rise: number, width = 2): Region => band(edge(from, to, rise), width);

const crown = outline([
  [[165, 62], 4], [[210, 52], 0], [[198, 66], 6], [[238, 77], 0],
  [[226, 88], 5], [[268, 107], 1], [[239, 115], 5], [[165, 136], 0],
]);
const crownCuts = [
  vein([169, 128], [191, 80], 7), vein([178, 130], [210, 86], 6),
  vein([190, 131], [227, 92], 5), vein([206, 130], [241, 103], 4),
];
const wing = outline([
  [[165, 126], 7], [[234, 115], 12], [[315, 154], 0], [[293, 160], 2],
  [[303, 181], 0], [[272, 175], 5], [[280, 199], 0], [[251, 194], 3],
  [[258, 216], 0], [[226, 210], 8], [[199, 153], 2],
]);
const wingRib = edge([171, 132], [280, 181], 15);
const wingBranch = (near: V, tip: V, rise: number): Region => {
  if (wingRib.t !== "A") throw new Error("The ivy wing rib must be an arc.");
  const root = onCircle(wingRib.c, wingRib.r, angleOf(wingRib.c, point(near)));
  return band(bowedArc(root, point(tip), rise * SCALE), 2);
};
const wingCuts = [
  band(wingRib, 2.2),
  vein([186, 126], [287, 145], 10),
  wingBranch([196, 134], [269, 146], 7),
  wingBranch([218, 143], [286, 161], 6),
  wingBranch([238, 151], [274, 170], 4),
  wingBranch([187, 135], [198, 157], 2),
  wingBranch([203, 138], [220, 181], 5),
  wingBranch([221, 146], [234, 190], 4),
  wingBranch([240, 153], [250, 195], 4),
  wingBranch([259, 163], [265, 192], 3),
];
const footSide = outline([
  [[165, 140], 11], [[201, 170], 12], [[227, 234], 0], [[213, 224], 4],
  [[197, 256], 0], [[185, 246], 0], [[165, 280], 0],
], false);
const foot = [...footSide, ...reversedRun(footSide.map(mirrored))];
const footCuts = [
  vein([165, 147], [209, 209], 12), vein([165, 162], [203, 213], 8),
  vein([165, 177], [196, 222], 7), vein([165, 192], [188, 229], 6),
  vein([165, 211], [181, 238], 4), vein([165, 225], [174, 244], 3),
];

export function tsutaBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const joint = point([165, 131]);
  const gap = disc(joint, 7.3);
  const top = carve([crown], [gap, vein([165, 60], [165, 124], 0), ...crownCuts]);
  const side = carve([wing], [gap, ...wingCuts]);
  const lower = carve([foot], [gap, vein([165, 144], [165, 246], 0), ...footCuts, ...footCuts.map((cut) => cut.map(mirrored))]);
  layerParts(c, () => {
    for (const mirror of [false, true]) fillPart(c, "ivy", top, { k: 1, mirror });
    for (const mirror of [false, true]) fillPart(c, "ivy", side, { k: 1, mirror }, 2);
    fillPart(c, "ivy", lower, { k: 1 }, 2);
    fillPart(c, "ivy", [disc(joint, 5.3)], { k: 1 });
  }, true);
}
