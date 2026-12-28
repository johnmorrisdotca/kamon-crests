// 三つ杜若, from frame 20 of the 1891 crest book. A flower with its point outwards, repeated at thirds.
import type { Builder } from "../../construct/builder.ts";
import { toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

const heart = both([[0, 79, 1], [8, 74], [18, 67], [23, 58], [21, 49], [13, 44], [6, 44], [0, 47, 1]]);
const crease = smoothRun([[0, 46, 1], [0, 51], [-4, 60], [-3, 64], [0, 65], [2, 60], [2, 53]]);
const side = smoothRun([[15, 66], [29, 73], [44, 72], [54, 65], [61, 58, 1], [52, 51], [43, 45], [29, 43], [17, 46]]);
const slit = smoothRun([[19, 54, 1], [27, 54], [35, 57], [40, 57], [41, 54], [36, 50], [27, 50]]);
const wing = smoothRun([[58, 55, 1], [62, 59], [67, 60], [71, 59, 1], [65, 55]]);
const tip = smoothRun([[-13, 71, 1], [-2, 82], [13, 89, 1], [4, 80]]);
const fingers = [
  smoothRun([[4, 48], [6, 40], [6, 32], [5, 25, 1], [11, 31], [12, 39], [11, 48]]),
  smoothRun([[10, 48], [13, 39], [13, 31], [12, 26, 1], [19, 31], [20, 39], [18, 48]]),
  smoothRun([[18, 48], [22, 40], [23, 33], [22, 28, 1], [28, 31], [30, 38], [29, 47]]),
];

export function mitsuKakitsubataBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const row = fingers.map((finger) => solid(finger));
  const sides = [solid(side, [slit]), solid(wing)];
  const scale = 1.04;
  const parts = stacked([
    ...row, ...mirroredParts(row), solid(both([[0, 49], [3, 41], [3, 32], [0, 24, 1]])),
    ...sides, ...mirroredParts(sides), solid(heart, [crease]), solid(tip),
  ], 1.8 / scale);
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      for (const loops of parts) c.fill("rock-iris", toPath(loops.map(clockwiseOutline), { k: scale, turn: turn - 3 }), "evenodd");
    });
  }
}
