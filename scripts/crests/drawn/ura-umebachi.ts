// 裏梅鉢, frame 29 of the 1891 book. Five circles surround an open middle.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { disc, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export function uraUmebachiBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.guideCircle(C0, 62);
  c.guideSpokes(5);
  const petal = disc([0, 62], 34);
  for (const turn of [0, 72, 144, 216, 288]) c.fill("plum", toPath([clockwiseOutline(petal)], { k: 1, turn }));
}
