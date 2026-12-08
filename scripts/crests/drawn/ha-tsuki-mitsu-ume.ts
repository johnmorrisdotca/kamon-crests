// 葉付き三つ梅 from frame 25 R r4c1. Measurements use the upper blossom and its left spray.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const readPoint = ([x, y]: V): V => [(x - 174) * .59, (166 - y) * .59];
type Mark = [number, number, number?];
function contour(marks: Mark[]): Region {
  return marks.map(([x, y, bow = 0], i) => {
    const [nx, ny] = marks[(i + 1) % marks.length];
    return bowedArc(readPoint([x, y]), readPoint([nx, ny]), bow * .59);
  });
}

function seam(from: V, to: V, bow: number, width: number): Region {
  const line = bowedArc(readPoint(from), readPoint(to), bow * .59);
  return line.t === "A" ? thickArc(line.c, line.r, width, line.a0, line.a1) : thickSeg(line.a, line.b, width);
}

const leftLeaf = contour([
  [148, 19, 1], [114, 20, -2], [91, 30], [103, 32, 2], [71, 43, 1],
  [69, 47], [90, 46, -2], [50, 63], [64, 64, -3], [45, 87, 2],
  [66, 81], [66, 86, 2], [94, 76], [95, 81, 2], [121, 70, 2], [143, 50, 1],
  [151, 35], [145, 33, 2],
]);
const leaf = carve([leftLeaf], [
  seam([74, 35], [148, 30], -3, 2.0),
  seam([49, 64], [130, 37], -1, 2.1),
  seam([59, 82], [120, 44], -4, 2.0),
  seam([89, 74], [135, 44], -3, 2.0),
  seam([116, 74], [144, 45], -3, 1.9),
]);

const sidePetal = contour([[138, 75, -5], [101, 89, -7], [105, 113, -7], [132, 114, -4], [146, 99, -3]]);
const fan = contour([
  [174, 92, 1], [153, 96, 2], [135, 119, -5], [147, 133, -4],
  [168, 135, -1], [174, 131, -1], [180, 135, -4], [201, 133, -5], [213, 119, 2], [195, 96, 1],
]);
const ribs = [[159, 95, 142, 124, 2], [166, 95, 153, 128, 1], [171, 96, 163, 128, .6]];
const dividedFan = carve([fan], [
  seam([174, 93], [174, 125], 0, 1.9),
  ...ribs.flatMap(([x, y, u, v, bow]) => [
    seam([x, y], [u, v], bow, 1.7), seam([348 - x, y], [348 - u, v], -bow, 1.7),
  ]),
]);
const calyx = contour([
  [174, 15, 4], [197, 23, 2], [199, 35, 0], [182, 37, -3], [183, 52, 6], [204, 67, 7],
  [199, 91, 4], [174, 98, 4], [149, 91, 7], [144, 67, 6], [165, 52, -3], [166, 37], [149, 35, 2], [151, 23, 4],
]);

export function haTsukiMitsuUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  layerParts(c, () => {
    for (const turn of [0, 120, 240]) {
      const pose = { k: 1, turn };
      fillPart(c, "plum", leaf, pose);
      fillPart(c, "plum", leaf, { ...pose, mirror: true });
      fillPart(c, "plum", dividedFan, pose);
      fillPart(c, "plum", [sidePetal], pose, 1.55);
      fillPart(c, "plum", [sidePetal], { ...pose, mirror: true }, 1.55);
      fillPart(c, "plum", [calyx], pose, 1.8);
    }
  }, true);
}
