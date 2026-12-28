import type { Builder } from "../../construct/builder.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { both } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const kenKawariKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const leaf = both([[0, 0, 1], [19, 24], [35, 50], [40, 66], [35, 76], [22, 82], [10, 82], [0, 77, 1]]);
  const sepal = both([[0, 41, 1], [10, 34, 1], [3, 16, 1], [0, 12, 1]]);
  const blade = both([[0, 0, 1], [9, 31], [18, 55], [36, 72, 1], [26, 77], [14, 77, 1], [9, 82], [0, 84]]);
  const root = disc([0, 0], 16);
  const leaves = carve([leaf], [root, sepal]);
  const swords = carve([blade], [root]);
  c.guideCircle(C0, 96);
  c.fill("wood-sorrel", toPath([disc([0, 0], 96), disc([0, 0], 93.5)].map(clockwiseOutline), { k: 1 }), "evenodd");
  for (const turn of [60, 180, 300]) c.fill("wood-sorrel", toPath(leaves.map(clockwiseOutline), { k: 1, turn }));
  for (const turn of [0, 120, 240]) c.fill("sword", toPath(swords.map(clockwiseOutline), { k: 1, turn }));
  c.fill("wood-sorrel", toPath([clockwiseOutline(disc([0, 0], 14))], { k: 1 }));
};
