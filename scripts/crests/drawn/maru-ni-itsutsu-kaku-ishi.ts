import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { C0, polar, poly } from "../../construct/geo.ts";

export const maruNiItsutsuKakuIshiBuild = (c: Builder): void => {
  const outer = c.ring("ring-medium") - RING_GAP;
  const inner = outer * 0.28;
  const corner = (outer + inner) / (2 * Math.cos(Math.PI / 5));
  for (const r of [outer, corner, inner]) c.guideCircle(C0, r);
  for (const angle of [0, 72, 144, 216, 288]) {
    c.guideLine(polar(outer, angle), C0);
    c.fill("diamond", poly([
      polar(outer, angle), polar(corner, angle + 36), polar(inner, angle), polar(corner, angle - 36),
    ]));
  }
};
