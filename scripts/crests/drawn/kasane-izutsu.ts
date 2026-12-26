import type { Builder } from "../../construct/builder.ts";
import { seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

const rail = (start: number, end: number, inner: number, outer: number, turn: number): Region => {
  const corners: V[] = [[start, inner], [end, inner], [end, outer], [start, outer]];
  const points = corners.map(([u, v]): V => {
    const x = u - v;
    const y = u + v;
    const [across, up] = [[x, y], [y, -x], [-x, -y], [-y, x]][turn];
    return [across * 0.74, up * 0.67];
  });
  return points.map((point, i) => seg(point, points[(i + 1) % points.length]));
};

export const kasaneIzutsuBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  // The outer corner of a return strip sets the scale.
  const k = R / Math.hypot(0.74 * (63 + 69), 0.67 * (69 - 63));
  for (const turn of [0, 1, 2, 3]) {
    const plank = rail(-19, 73, 21, 57, turn);
    const returnStrip = rail(20, 63, 59, 69, turn);
    c.fill("well-frame", toPath([plank, returnStrip].map(clockwiseOutline), { k }));
  }
};
