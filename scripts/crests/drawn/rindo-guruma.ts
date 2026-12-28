import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, mirrored, seg, thickArc, thickSeg, toPath, type V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const rindoGurumaBuild = (c: Builder): void => {
  c.precision(3);
  const tips: V[] = [[0, 96], [17, 79], [34, 76], [19, 63], [15, 46], [0, 55]];
  const corners = [...tips, ...tips.slice(1, -1).reverse().map(([x, y]): V => [-x, y])];
  const outline = corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));
  const side = thickSeg([4, 60.5], [14, 70], 1.8);
  const vein = thickArc([0, 43], 18, 1.8, 47 * DEG, 133 * DEG);
  const flower = carve([outline], [vein, thickSeg([0, 61], [0, 77], 1.8), side, side.map(mirrored)]);
  const stem = thickSeg([0, 11], [0, 55], 5);
  c.guideCircle(C0, 96);
  c.fill("gentian", toPath([clockwiseOutline(disc([0, 0], 13))], { k: 1 }));
  for (const turn of [0, 72, 144, 216, 288]) {
    c.fill("gentian", toPath([stem], { k: 1, turn }));
    c.fill("gentian", toPath(flower.map(clockwiseOutline), { k: 1, turn }), "evenodd");
    const angle = (turn + 36) * DEG;
    leafLens.build(c, [53 * Math.sin(angle), 53 * Math.cos(angle)], turn + 36, 76, {
      motif: "gentian", width: 0.34, paper: 2, clockwise: true,
    });
  }
};
