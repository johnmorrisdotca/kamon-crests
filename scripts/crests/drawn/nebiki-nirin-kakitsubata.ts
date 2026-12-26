// 根引き杜若（扇なし）, frame 20 of the 1891 crest book. The narrow blades and the stem come together at one broad root.
import type { Builder } from "../../construct/builder.ts";
import { toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const base = smoothRun([
  [-95, -27, 1], [-80, -16], [-49, -9], [-24, -12], [-1, -25], [11, -36], [27, -45, 1],
  [29, -22], [38, -3], [48, 22], [61, 46], [76, 60, 1], [63, 42], [52, 16], [46, -14],
  [44, -43], [48, -53], [59, -60], [68, -66], [66, -71], [54, -72], [34, -66], [19, -55],
  [5, -41], [-20, -22], [-47, -14], [-75, -18],
]);
const leaves = [
  smoothRun([[-94, 10, 1], [-73, 19], [-44, 15], [-22, 4], [8, -23], [18, -39, 1], [-10, -19], [-36, 4], [-61, 14], [-78, 14]]),
  smoothRun([[-80, 68, 1], [-57, 56], [-44, 45], [-20, 18], [0, -10], [26, -41, 1], [3, -24], [-19, 6], [-43, 37], [-56, 51]]),
  smoothRun([[-5, -10], [-5, 5], [0, 22], [3, 40, 1], [8, 22], [10, 7], [8, -20], [3, -26, 1]]),
  smoothRun([[31, -48, 1], [25, -28], [26, -12], [30, -4], [43, -1], [58, -9], [77, -26], [93, -47, 1], [68, -24], [51, -11], [39, -8], [33, -10], [31, -22]]),
];
const stalks = [
  smoothRun([[-18, 47, 1], [-18, 25], [-14, 6], [-9, -7, 1], [-15, 18], [-14, 47, 1]]),
  smoothRun([[25, 15, 1], [19, -5], [15, -21], [16, -36, 1], [21, -25], [23, -6], [29, 14, 1]]),
];
const open = [
  solid(smoothRun([[-51, 53], [-48, 61], [-38, 65], [-30, 61], [-32, 54], [-42, 51]]), [smoothRun([[-43, 59], [-39, 61], [-34, 59], [-38, 57]])]),
  solid(smoothRun([[-17, 53], [-9, 62], [1, 61], [6, 53], [3, 46], [-7, 46]]), [smoothRun([[-10, 58], [-5, 59], [-2, 55], [-7, 55]])]),
  solid(smoothRun([[0, 47, 1], [9, 51], [13, 49], [11, 45], [5, 44]])),
  solid(smoothRun([[-32, 40, 1], [-29, 47], [-22, 50, 1], [-25, 43]])),
  solid(smoothRun([[-27, 46, 1], [-36, 54], [-37, 62], [-30, 66], [-24, 64], [-22, 59, 1], [-16, 63], [-8, 63], [-7, 56], [-14, 51]]), line([[-22, 59, 1], [-26, 55], [-25, 52]], 1.7)),
];
const bud = [
  solid(smoothRun([[9, 32, 1], [18, 37], [30, 37], [31, 28], [19, 27]]), line([[9, 32, 1], [29, 32, 1]], 1.6)),
  solid(smoothRun([[38, 31], [47, 31], [48, 21], [45, 13, 1], [40, 18]]), line([[40, 27, 1], [45, 18, 1]], 1.6)),
  solid(smoothRun([[23, 13], [22, 19], [27, 27], [30, 41], [34, 44], [39, 41, 1], [43, 45], [46, 40, 1], [51, 39], [53, 33], [43, 27], [34, 15], [29, 11]])),
];

export function nebikiNirinKakitsubataBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const parts = stacked([
    solid(base, line([[37, -48, 1], [40, -22], [46, -4]], 1.8)), ...stalks.map((stalk) => solid(stalk)),
    solid(leaves[2], line([[3, 26], [2, 9], [-1, -9]], 1.7)), solid(leaves[0]), solid(leaves[1]), solid(leaves[3]), ...open, ...bud,
  ], 1.6);
  for (const loops of parts) c.fill("rock-iris", toPath(loops.map(clockwiseOutline), { k: 0.98 }), "evenodd");
}
