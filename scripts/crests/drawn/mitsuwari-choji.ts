import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carveWhere, disc, inside, mirrored, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stacked } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

export function mitsuwariChojiBuild(c: Builder): void {
  const w = 2;
  const rim = disc([0, 0], R);
  const gap = thickSeg([0, 0], [100 * Math.sin(60 * DEG), 50], w);
  const opposite = gap.map(mirrored);
  const bud = both([[0, 6], [19, 13], [30, 26], [31, 49], [23, 62], [0, 72]]);
  const cap = disc([0, 92], 35);
  const side = solid(disc([52, 65], 34), line([[27, 79], [42, 72], [52, 65]], w));
  const petals = stacked([side, ...mirroredParts([side]), solid(bud), solid(cap)], w);
  const ink = petals.map((part) => carveWhere([...part.flat(), ...rim, ...gap, ...opposite], (p) =>
    inside(rim, p) && !inside(gap, p) && !inside(opposite, p) && p[1] > Math.abs(p[0]) * Math.tan(30 * DEG) && part.some((loop) => inside(loop, p))));
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.group(() => {
    for (const part of ink) c.fill("clove", toPath(part.map(clockwiseOutline), { k: 1, turn }), "evenodd");
  });
}
