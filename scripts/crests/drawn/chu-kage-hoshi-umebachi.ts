// 中陰星梅鉢, frame 29 of the 1891 book. Each disc is a band with an open centre.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { disc, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export function chuKageHoshiUmebachiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 63);
  c.guideSpokes(5);
  const petal = [disc([0, 63], 33), disc([0, 63], 19)];
  for (const turn of [0, 72, 144, 216, 288]) c.fill("plum", toPath(petal.map(clockwiseOutline), { k: 1, turn }), "evenodd");
  c.fill("plum", toPath([disc([0, 0], 20), disc([0, 0], 10)].map(clockwiseOutline), { k: 1 }), "evenodd");
}
