import type { Builder } from "../../construct/builder.ts";
import { CX, CY, R, poly } from "../../construct/geo.ts";
import { layout } from "./meyui.ts";

export const yotsuIshiBuild = (c: Builder): void => {
  layout(c);
  const h = R / Math.sqrt(10);
  c.guideCircle([CX, CY], h * Math.SQRT2);
  for (const [x, y] of [[0, -2], [2, 0], [0, 2], [-2, 0]]) {
    const u = CX + x * h;
    const v = CY + y * h;
    c.guideCircle([u, v], h * Math.SQRT2);
    c.fill("diamond", poly([[u - h, v - h], [u + h, v - h], [u + h, v + h], [u - h, v + h]]));
  }
};
