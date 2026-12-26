import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { C0, CX, CY, poly } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";

export const chuwaNiYaseManjiBuild = (c: Builder): void => {
  const reach = c.ring("ring-medium") - RING_GAP;
  let arm: Pt[] = [[0, -12], [20, -32], [-5, -57], [7, -69], [44, -32]];
  const scale = reach / Math.hypot(69, 7 * 0.85);
  const points: Pt[] = [];
  for (let turn = 0; turn < 4; turn++) {
    for (const [x, y] of arm) points.push([CX + x * scale, CY + y * scale * 0.85]);
    arm = arm.map(([x, y]) => [-y, x]);
  }
  c.precision(3);
  c.guideCircle(C0, reach);
  c.fill("manji", poly(points));
};
