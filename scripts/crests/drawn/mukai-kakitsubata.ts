// 向かい杜若, frame 20 of the 1891 book. A pair of inward-facing flowers.
import type { Builder } from "../../construct/builder.ts";
import { toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

const heart = both([[0, 7, 1], [16, 13], [27, 26], [30, 40], [24, 51], [13, 55], [5, 53], [0, 49, 1]]);
const fold = smoothRun([[0, 51, 1], [0, 46], [-4, 34], [-3, 28], [0, 27], [4, 33], [4, 43]]);
const side = smoothRun([[23, 49], [34, 54], [52, 57], [67, 51], [77, 39], [81, 22], [84, 10, 1], [64, 10], [45, 10], [32, 15], [19, 25]]);
const slit = smoothRun([[25, 51, 1], [36, 48], [48, 42], [56, 36], [55, 32], [49, 32], [40, 39], [32, 45]]);
const wing = smoothRun([[76, 11, 1], [86, 10], [92, 7], [93, 2, 1], [86, 4]]);
const tip = smoothRun([[0, 8, 1], [-11, 5], [-18, -1], [-21, -7, 1], [-12, -5], [-5, 1]]);
const fingers = [
  smoothRun([[5, 52], [8, 65], [9, 79], [6, 90, 1], [14, 88], [16, 79], [15, 64], [12, 52]]),
  smoothRun([[14, 52], [19, 63], [22, 76], [22, 84, 1], [28, 82], [29, 72], [25, 62], [20, 52]]),
  smoothRun([[22, 51], [31, 62], [35, 71], [36, 77, 1], [42, 74], [41, 66], [32, 56], [27, 51]]),
];

export function mukaiKakitsubataBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const row = fingers.map((finger) => solid(finger));
  const sides = [solid(side, [slit]), solid(wing)];
  const parts = stacked([
    ...row, ...mirroredParts(row), solid(smoothRun([[0, 49], [-5, 65], [-4, 76], [1, 83, 1], [1, 66], [5, 53]])),
    ...sides, ...mirroredParts(sides), solid(heart, [fold]), solid(tip),
  ], 1.8);
  for (const turn of [0, 180]) {
    c.group(() => {
      for (const loops of parts) c.fill("rock-iris", toPath(loops.map(clockwiseOutline), { k: 1.03, turn }), "evenodd");
    });
  }
}
