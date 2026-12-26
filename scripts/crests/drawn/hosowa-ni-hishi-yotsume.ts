import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { CX, CY, R, poly } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";

export const hosowaNiHishiYotsumeBuild = (c: Builder): void => {
  const k = (c.ring("ring-thin") - RING_GAP) / R;
  c.guideLine([CX, CY - R], [CX, CY + R]);
  c.guideLine([CX - R, CY], [CX + R, CY]);
  // The four lozenges and their eyes have the proportions of 菱四つ目.
  for (const [x, y] of [[0, -39], [51, 0], [0, 39], [-51, 0]]) {
    const at = (u: number, v: number): Pt => [CX + k * (x + u), CY + k * (y + v)];
    const lozenge = (a: number, b: number) => poly([at(0, -b), at(a, 0), at(0, b), at(-a, 0)]);
    c.guideCircle(at(0, 0), 45 * k);
    c.guideCircle(at(0, 0), 34 * k);
    c.guideCircle(at(0, 0), 12 * k);
    c.guideCircle(at(0, 0), 8 * k);
    c.fill("knot-eye", lozenge(45, 34).join(lozenge(12, 8)), "evenodd");
  }
};
