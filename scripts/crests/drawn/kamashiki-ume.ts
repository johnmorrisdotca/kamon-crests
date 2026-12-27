// 釜敷梅, frame 30 of the 1891 book. Each ring disappears behind the next.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, DEG, disc, onCircle, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export function kamashikiUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 54);
  const next = onCircle([0, 0], 54, 18 * DEG);
  const ring = carve([disc([0, 54], 42)], [disc([0, 54], 36), disc(next, 43.5)]);
  for (const turn of [-3, 69, 141, 213, 285]) c.fill("plum", toPath(ring.map(clockwiseOutline), { k: 1, turn }), "evenodd");
}
