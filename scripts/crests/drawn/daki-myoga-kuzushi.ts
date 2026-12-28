import type { Builder } from "../../construct/builder.ts";
import { mirrored, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export const dakiMyogaKuzushiBuild = (c: Builder): void => {
  const arch = smoothRun([
    [6, -9, 1], [8, 9], [12, 17, 1], [12, 29], [16, 42, 1], [16, 56], [20, 70, 1],
    [12, 68], [3, 73], [3, 84], [15, 92], [30, 89], [40, 80, 1], [56, 78],
    [68, 65, 1], [81, 56], [89, 38], [89, 25, 1], [95, 7], [95, -14, 1],
    [77, -20, 1], [78, 3], [73, 17, 1], [72, 31], [63, 44], [55, 48, 1],
    [50, 60], [39, 64], [31, 60], [28, 47], [29, 40, 1], [25, 31], [25, 17, 1],
    [21, 6], [21, -10, 1],
  ]);
  const inner = smoothRun([
    [4, -5, 1], [22, -4], [41, -9], [57, -23], [65, -38, 1], [39, -68, 1],
    [15, -81, 1], [19, -53], [17, -29], [12, -14],
  ]);
  const outer = smoothRun([
    [95, -12, 1], [89, -34], [77, -55], [58, -72], [35, -85], [17, -90],
    [6, -87], [2, -80], [5, -72], [13, -69], [23, -76, 1], [33, -67],
    [47, -44], [63, -25], [82, -15],
  ]);
  const folds = [
    ...line([[22, -66], [24, -40], [31, -16]], 2.2),
    ...line([[31, -16], [46, -21], [56, -34]], 2.2),
    ...line([[31, -16], [43, -29], [49, -41]], 2.2),
  ];
  const veins = [
    ...line([[82, -24], [62, -35], [41, -59]], 2.2),
    ...line([[82, -24], [67, -42], [51, -56]], 2.2),
    ...line([[82, -24], [73, -47], [55, -64]], 2.2),
  ];
  const bud = stacked([solid(arch), solid(inner, folds), solid(outer, veins)], 2.2);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const pieces of bud) {
    c.fill("ginger", toPath(pieces.map(clockwiseOutline), { k: 1 }), "evenodd");
    c.fill("ginger", toPath(pieces.map((loop) => loop.map(mirrored)).map(clockwiseOutline), { k: 1 }), "evenodd");
  }
};
