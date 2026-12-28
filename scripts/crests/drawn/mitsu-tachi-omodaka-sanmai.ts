// 三つ立ち沢瀉（三枚葉）: the upper leaf stands before a lower pair. Frame 15 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";

export const mitsuTachiOmodakaSanmaiBuild = (c: Builder): void => {
  const leaf = both([[0, 96, 1], [10, 84], [16, 66], [17, 40, 1], [32, 25], [40, 8], [42, -11, 1], [19, -3], [0, 13, 1]]);
  const veins = [disc([0, 34], 5), ...line([[0, 91, 1], [0, 34, 1]], 2), ...pair(line([[0, 34, 1], [37, -6, 1]], 2))];
  const stem = both([[0, 13, 1], [7, 13, 1], [8, -95, 1], [0, -95, 1]]);
  const gap = [
    leaf, stem, ...pair(line([[0, 96, 1], [10, 84], [16, 66], [17, 40, 1], [32, 25], [40, 8], [42, -11, 1], [19, -3], [0, 13, 1]], 4)),
    ...line([[0, 11, 1], [0, -95, 1]], 20),
  ];
  const side = smoothRun([[51, 47, 1], [62, 23], [63, -5, 1], [77, -24], [81, -58, 1], [60, -51], [47, -36, 1], [28, -44], [10, -44, 1], [20, -18], [35, -3, 1], [38, 23]]);
  const ribs = [disc([49, -9], 4.4), ...line([[51, 42, 1], [49, -9, 1]], 2), ...line([[49, -9, 1], [16, -39, 1]], 2), ...line([[49, -9, 1], [77, -51, 1]], 2)];
  const branch = smoothRun([[44, -35, 1], [38, -49], [24, -67, 1], [30, -71, 1], [43, -52], [50, -36, 1]]);
  const lower = carve([side, branch], [...ribs, ...gap, ...line([[10, -44, 1], [28, -44], [47, -36, 1], [60, -51], [81, -58, 1]], 4)]);
  const front = carve([leaf], veins);
  const trunk = carve([stem], [leaf, ...pair(line([[42, -11, 1], [19, -3], [0, 13, 1]], 4))]);
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = (parts: Region[]): void => c.fill("sword-leaf", toPath(parts.map(clockwiseOutline), { k: 1 }), "evenodd");
  ink(front);
  ink(lower);
  ink(lower.map((loop) => loop.map(mirrored)));
  ink(trunk);
};
