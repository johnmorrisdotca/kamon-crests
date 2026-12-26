import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { CX, CY, R, poly } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";

export const maruNiItsutsuIshiBuild = (c: Builder): void => {
  const reach = c.ring("ring-medium") - RING_GAP;
  const h = reach / (3 * Math.SQRT2);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  c.guideLine([CX - R, CY], [CX + R, CY]);
  for (const [x, y] of [[-2, -2], [2, -2], [2, 2], [-2, 2], [0, 0]]) {
    const at: Pt = [CX + x * h, CY + y * h];
    c.guideCircle(at, h * Math.SQRT2);
    c.fill("diamond", poly([[at[0] - h, at[1] - h], [at[0] + h, at[1] - h], [at[0] + h, at[1] + h], [at[0] - h, at[1] + h]]));
  }
};
