import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, moved, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both } from "./heart-tachibana.ts";

const leaf = both([
  [0, 70, 1], [11, 75], [24, 73, 1], [39, 78], [51, 75], [57, 61, 1],
  [68, 52], [73, 40], [72, 33, 1], [82, 30], [89, 21], [89, 5, 1],
  [95, -6], [95, -20], [90, -33], [81, -39], [73, -40, 1], [62, -51], [51, -55],
  [42, -56, 1], [38, -65], [30, -70], [20, -70, 1], [13, -80], [0, -84],
]);
const opening = both([[0, 2, 1], [6, -6], [8, -13], [5, -19], [0, -21]]);
const loop = (at: V, angle: number): Region => opening.map((piece) => moved(rotated(piece, angle), at));

export const yukiwaTsutaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const right = [loop([72, 33], -Math.PI * 0.35), loop([42, -56], -Math.PI * 0.79)];
  const holes = [loop([0, 70], 0), ...right, ...right.map((run) => run.map(mirrored))];
  const outline = carve([leaf], holes).map(clockwiseOutline);
  c.fill("ivy", toPath(outline, { k: 1 }), "evenodd");
};
