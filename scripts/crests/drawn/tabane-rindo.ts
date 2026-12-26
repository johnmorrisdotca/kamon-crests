import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, thickSeg } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { gentianFlower } from "../library/gentian-flower.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { both, line } from "./heart-tachibana.ts";

export const tabaneRindoBuild = (c: Builder): void => {
  c.precision(3);
  const bundle = both([[0, -89, 1], [30, -89, 1], [31, -45], [40, 1], [0, 4, 1]]);
  const seams = Array.from({ length: 9 }, (_, i) => {
    const x = (i - 4) * 6;
    return thickSeg([x, -91], [x * 1.25, 7], 1.7);
  });
  const top = both([[0, 96, 1], [18, 75, 1], [40, 70, 1], [23, 54, 1], [25, 34, 1], [0, 43, 1]]);
  const veins = line([[-17, 48], [0, 53], [17, 48]], 1.7);
  const side = line([[0, 53, 1], [12, 68, 1]], 1.7);
  const flower = carve([top], [...veins, ...side, ...side.map((loop) => loop.map(mirrored)), ...line([[0, 53, 1], [0, 78, 1]], 1.5)]);
  const leaf = { motif: "bamboo-grass", keyline: 2, paper: 1.8 };
  c.guideCircle(C0, 96);
  layerParts(c, () => {
    fillPart(c, "bamboo-grass", carve([bundle], seams), { k: 1 });
    for (const sign of [1, -1]) leafLens.build(c, [sign * 68, 4], -sign * 28, 61, { ...leaf, width: 0.28 });
    for (const sign of [1, -1]) leafLens.build(c, [sign * 36, -3], -sign * 40, 107, { ...leaf, width: 0.3 });
    leafLens.build(c, [0, 8], 0, 100, { ...leaf, width: 0.42 });
    for (const sign of [1, -1]) gentianFlower.build(c, [sign * 53, 39], sign * 30, 27, { motif: "gentian", form: "even", mark: "veins", keyline: 2, paper: 1.7 });
    fillPart(c, "gentian", flower, { k: 1 }, 2);
  }, true);
};
