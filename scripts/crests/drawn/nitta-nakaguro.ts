import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { C0, CX, CY, Path } from "../../construct/geo.ts";

export const nittaNakaguroBuild = (c: Builder): void => {
  const radius = c.ring("ring-thin") - RING_GAP;
  const rise = 40;
  const half = Math.sqrt(radius ** 2 - rise ** 2);
  c.guideCircle(C0, radius);
  c.fill("line", new Path()
    .M([CX - half, CY - rise])
    .L([CX + half, CY - rise])
    .A(radius, 0, 1, [CX + half, CY + rise])
    .L([CX - half, CY + rise])
    .A(radius, 0, 1, [CX - half, CY - rise])
    .Z());
};
