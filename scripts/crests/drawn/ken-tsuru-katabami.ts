import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, rotated, toPath, type Region } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const kenTsuruKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const turns = [0, 120, 240];
  const centre = disc([0, 0], 17);
  const leaf = both([[0, 0, 1], [12, 13], [35, 29], [49, 44], [52, 62], [45, 77], [29, 85], [12, 83], [3, 77], [0, 70, 1]]);
  const curl = smoothRun([
    [3, 12, 1], [12, 19], [33, 34], [45, 49], [44, 66], [35, 75], [22, 77], [14, 73, 1],
    [18, 70], [18, 65], [13, 62], [8, 65], [7, 72], [14, 80], [26, 82], [41, 77], [49, 64],
    [48, 48], [37, 33], [15, 17], [7, 10, 1],
  ]);
  const sepal = both([[0, 38, 1], [9, 32, 1], [3, 21, 1], [3, 14, 1], [0, 14, 1]]);
  const leaves = carve([leaf], [centre, curl, curl.map(mirrored), sepal]);
  const blade = both([[0, 86, 1], [27, 65, 1], [20, 54], [15, 37], [9, 21], [0, 10, 1]]);
  const clearance = both([[0, 0, 1], [14, 12], [36, 27], [51, 43], [54, 62], [47, 78], [29, 87], [12, 85], [3, 79], [0, 72, 1]]);
  const flanks: Region[] = [-60, 60].map((angle) => clearance.map((edge) => rotated(edge, angle * Math.PI / 180)));
  const sword = carve([blade], [centre, ...flanks]);
  c.guideCircle(C0, 96);
  for (const turn of turns) c.fill("wood-sorrel", toPath(leaves.map(clockwiseOutline), { k: 0.99, turn: turn - 60 }), "evenodd");
  for (const turn of turns) c.fill("sword", toPath(sword.map(clockwiseOutline), { k: 0.99, turn }));
  c.fill("wood-sorrel", toPath([clockwiseOutline(disc([0, 0], 15))], { k: 0.99 }));
};
