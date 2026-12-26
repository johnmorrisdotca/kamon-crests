import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, rotated, toPath, type Region } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { both } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const kasaneKenKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const turns = [0, 120, 240];
  const repeat = (loop: Region, offset = 0): Region[] => turns.map((turn) => loop.map((edge) => rotated(edge, -(turn + offset) * DEG)));
  // Extend the two 30° slopes inside the lobes so the union ends them at the first crossing.
  const blade = both([[0, 96, 1], [48, 96 - 48 / Math.sqrt(3), 1], [0, 0, 1]]);
  const leaf = both([[0, 0, 1], [22, 16], [40, 41], [46, 61], [43, 77], [31, 88], [15, 92], [0, 86, 1]]);
  const outline = carve([...repeat(blade), ...repeat(leaf, 60)], []);
  const innerBlade = both([[0, 79, 1], [20, 67, 1], [9, 45], [3, 15], [0, 0, 1]]);
  const innerLeaf = both([[0, 0, 1], [12, 18], [27, 42], [32, 59], [30, 68], [22, 75], [11, 77], [0, 72, 1]]);
  const sepal = both([[0, 39, 1], [9, 31, 1], [4, 15, 1], [0, 12, 1]]);
  const centre = disc([0, 0], 16);
  const cuts = [...repeat(innerBlade), ...repeat(innerLeaf, 60)];
  const holes = carve(cuts, [centre, ...repeat(sepal, 60)]);
  c.guideCircle(C0, 96);
  c.fill("wood-sorrel", toPath([...outline, ...holes, disc([0, 0], 14)].map(clockwiseOutline), { k: 1 }), "evenodd");
};
