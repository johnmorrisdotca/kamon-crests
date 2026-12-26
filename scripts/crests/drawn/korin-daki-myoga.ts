import type { Builder } from "../../construct/builder.ts";
import { mirrored, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { solid } from "./solid-parts.ts";

const scale = (outline: Mark[], opening: Mark[]) => solid(smoothRun(outline), [smoothRun(opening)]);

export const korinDakiMyogaBuild = (c: Builder): void => {
  const crown = scale(
    [[2, 81], [2, 87], [4, 94], [12, 96], [17, 93, 1], [24, 92], [29, 85], [36, 61, 1]],
    [[13, 85], [18, 84], [32, 69, 1], [16, 78]],
  );
  const back = solid(smoothRun([
    [28, 91.5, 1], [55, 79], [78, 58], [92, 30], [96, 0], [92, -24, 1], [53, -34, 1], [34, 58, 1],
  ]), [
    smoothRun([[38, 84, 1], [60, 68], [72, 59, 1], [62, 32, 1], [43, 58, 1]]),
    smoothRun([[77, 52, 1], [86, 33], [89, 14], [89, -2, 1], [61, -12, 1], [67, 24]]),
  ]);
  const high = scale(
    [[2, 68, 1], [22, 65], [41, 52], [48, 30, 1], [24, 27, 1], [9, 47]],
    [[12, 60, 1], [25, 54], [35, 44], [38, 33, 1], [25, 34, 1]],
  );
  const shoulder = scale(
    [[25, 65, 1], [45, 60], [64, 47, 1], [56, 13, 1], [20, 26, 1]],
    [[33, 57, 1], [48, 51], [56, 45, 1], [50, 23, 1], [28, 30, 1]],
  );
  const middle = scale(
    [[2, 44, 1], [24, 40], [41, 29], [51, 12], [52, -16, 1], [26, -21, 1], [9, 17]],
    [[11, 36, 1], [26, 31], [38, 17], [42, -9, 1], [29, -9, 1], [17, 13]],
  );
  const lower = scale(
    [[43, 36, 1], [60, 25], [74, 5], [81, -17, 1], [38, -28, 1], [35, -2]],
    [[48, 26, 1], [60, 14], [70, -5], [70, -16, 1], [44, -17, 1], [43, 0]],
  );
  const inner = scale(
    [[2, -12, 1], [24, -7], [45, -12], [64, -24, 1], [53, -62, 1], [23, -76, 1],
      [20, -51], [20, -32], [13, -20]],
    [[15, -15, 1], [34, -16], [53, -25, 1], [43, -57, 1], [31, -68, 1], [28, -48], [28, -30]],
  );
  const foot = scale(
    [[96, 1, 1], [91, -27], [77, -52], [56, -74], [30, -88], [12, -92], [3, -88], [1, -79],
      [7, -70], [22, -69, 1], [35, -61], [45, -35], [57, -16], [76, -3]],
    [[88, -8, 1], [80, -34], [65, -55], [44, -71], [25, -81], [12, -84], [9, -79],
      [13, -75], [24, -76, 1], [39, -67], [51, -40], [62, -22], [74, -13]],
  );
  const bud = stacked([back, crown, high, shoulder, middle, lower, inner, foot], 2);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const pieces of bud) {
    c.fill("ginger", toPath(pieces.map(clockwiseOutline), { k: 1 }), "evenodd");
    c.fill("ginger", toPath(pieces.map((loop) => loop.map(mirrored)).map(clockwiseOutline), { k: 1 }), "evenodd");
  }
};
