import type { Builder } from "../../construct/builder.ts";
import { C0, CX, CY, R, poly } from "../../construct/geo.ts";

export const kakudateKakuBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  c.guideSpokes(4);
  c.fill("square-frame", poly([[CX, CY - R], [CX + R, CY], [CX, CY + R], [CX - R, CY]]));
};
