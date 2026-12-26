import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, reversedRun, seg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line, pair } from "./heart-tachibana.ts";

export const kikkoMitsuIchoBuild = (c: Builder): void => {
  const white = 2;
  const x = R * Math.sqrt(3) / 2;
  const side = smoothRun([
    [0, 7, 1], [9, 8.5], [16, 13, 1], [24, 16.5], [30, 20, 1], [39, 24.6], [45, 29.5, 1],
    [53, 31.6], [58, 36.8, 1], [66, 39.3], [71, 44, 1], [78, 46], [x - 1.3, 48.5, 1],
    [64, 49], [44, 55], [27, 65], [15, 78, 1],
  ], false);
  const fan: Region = [...side, seg([15, 78], [-15, 78]), ...reversedRun(side.map(mirrored))];
  const leaf = carve([fan], [
    ...line([[0, 81, 1], [0, 23, 1]], white),
    ...pair(line([[8, 81, 1], [12, 64], [22, 50], [39, 38, 1]], white)),
    ...pair([disc([29, 24], 3.7), ...line([[29, 24, 1], [29, 15, 1]], white)]),
  ]);
  const collar: Region = [
    seg([-13, 95], [13, 95]), seg([13, 95], [14.8, 80]), seg([14.8, 80], [-14.8, 80]), seg([-14.8, 80], [-13, 95]),
  ];
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(6);
  for (const turn of [0, 120, 240]) c.group(() => {
    c.fill("ginkgo", toPath(leaf, { k: 1, turn }), "evenodd");
    c.fill("ginkgo", toPath([collar], { k: 1, turn }));
  });
};
