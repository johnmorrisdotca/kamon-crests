// 重ね梅, frame 30 of the 1891 book. Each disc cuts into the one before it.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, DEG, disc, onCircle, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export function kasaneUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 48);
  const next = onCircle([0, 0], 48, 18 * DEG);
  const petal = carve([disc([0, 48], 48)], [disc(next, 50)]);
  for (const turn of [8, 80, 152, 224, 296]) c.fill("plum", toPath(petal.map(clockwiseOutline), { k: 1, turn }));
}
