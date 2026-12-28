// 丸に三つ輪鼓: the six tips and the central hexagon of frame 14 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP, WEIGHT } from "../../construct/builder.ts";
import { onCircle, seg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";

export const maruNiMitsuRyugoBuild = (c: Builder): void => {
  const reach = c.ring("ring-medium") - RING_GAP;
  const notch = reach / Math.sqrt(3);
  const corner = (radius: number, i: number): V => onCircle([0, 0], radius, Math.PI / 2 - i * Math.PI / 3);
  const polygon = (points: V[]) => points.map((point, i) => seg(point, points[(i + 1) % points.length]));
  const inset = WEIGHT.hair / Math.sqrt(3);
  const corners = Array.from({ length: 6 }, (_, i) => corner(notch - inset, i));
  c.precision(3);
  c.guideCircle(C0, reach);
  c.stepRound(notch - inset);
  c.fill("spool-toy", toPath([polygon(corners)], { k: 1 }));
  for (let i = 0; i < 6; i += 1) {
    const tip = corner(reach, i + 0.5);
    const base = (j: number): V => vadd(corner(notch, j), vmul(vsub(tip, corner(notch, j)), 2 * inset / notch));
    const triangle = [base(i), tip, base(i + 1)];
    c.fill("spool-toy", toPath([polygon(triangle)], { k: 1 }));
  }
};
