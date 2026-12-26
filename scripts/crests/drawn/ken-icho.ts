import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, disc, mirrored, reversedRun, seg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line, pair } from "./heart-tachibana.ts";

export const kenIchoBuild = (c: Builder): void => {
  const white = 2;
  const hub = 17;
  const heart = disc([0, 0], hub + white);
  const side = smoothRun([
    [0, 96], [11, 94.5], [18, 91, 1], [28, 91], [36, 86, 1], [45, 85], [50, 79, 1],
    [57, 78], [62, 73], [63, 68, 1], [49, 59], [34, 46], [19, 31], [10, 18], [3, 6, 1],
  ], false);
  const leaf = carve([[...side, seg([3, 6], [-3, 6]), ...reversedRun(side.map(mirrored))]], [
    heart, ...line([[0, 16, 1], [0, 81, 1]], white),
    ...pair(line([[5, 16, 1], [18, 40], [25, 69, 1]], white)),
    ...pair([disc([30, 83], 3.6), ...line([[30, 83, 1], [34, 94, 1]], white)]),
  ]);
  const flank = smoothRun([[2, 16, 1], [5, 43], [13, 65], [25, 83, 1]], false);
  const blade: Region = [
    ...flank, seg([25, 83], [0, R]), seg([0, R], [-25, 83]), ...reversedRun(flank.map(mirrored)),
    seg([-2, 16], [2, 16]),
  ];
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("ginkgo", toPath([disc([0, 0], hub)].map(clockwiseOutline), { k: 1 }));
  for (const turn of [60, 180, 300]) c.fill("ginkgo", toPath(leaf.map(clockwiseOutline), { k: 1, turn }), "evenodd");
  for (const turn of [0, 120, 240]) c.fill("sword", toPath(carve([blade], [heart]).map(clockwiseOutline), { k: 1, turn }));
};
