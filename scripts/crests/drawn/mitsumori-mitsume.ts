import type { Builder } from "../../construct/builder.ts";
import { CX, CY, R, poly } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";
import { layout } from "./meyui.ts";

export const mitsumoriMitsumeBuild = (c: Builder): void => {
  layout(c);
  const k = R / Math.hypot(141.5, 141.5);
  const offset = 74.5 * k;
  for (const [x, y] of [[0, -offset], [offset, offset], [-offset, offset]]) {
    const at: Pt = [CX + x, CY + y];
    const square = (half: number) => {
      const h = half * k;
      c.guideCircle(at, h * Math.SQRT2);
      return poly([[at[0] - h, at[1] - h], [at[0] + h, at[1] - h], [at[0] + h, at[1] + h], [at[0] - h, at[1] + h]]);
    };
    c.fill("knot-eye", square(67).join(square(17)), "evenodd");
  }
};
