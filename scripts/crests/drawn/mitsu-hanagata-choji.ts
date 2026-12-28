import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

export function mitsuHanagataChojiBuild(c: Builder): void {
  const w = 2;
  const bud = both([[0, 61], [16, 56], [24, 41], [21, 23], [10, 10], [0, 5, 1]]);
  const crown = both([[0, 90], [9, 87], [12, 82, 1], [21, 80], [23, 73], [17, 64], [0, 54, 1]]);
  const side = smoothRun([
    [16, 35, 1], [31, 33], [46, 35], [54, 42], [52, 50, 1], [58, 58], [54, 65],
    [43, 66], [39, 64, 1], [30, 67], [22, 62], [17, 53, 1],
  ]);
  const petal = solid(side, line([[18, 42], [38, 51]], 2.6));
  const ink = stacked([petal, ...mirroredParts([petal]), solid(crown, line([[0, 51], [0, 79]], 2.6)), solid(bud)], w);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.group(() => {
    for (const part of ink) c.fill("clove", toPath(carve(part, [disc([0, 0], 14)]).map(clockwiseOutline), { k: 1.06, turn }), "evenodd");
  });
  c.fill("clove", toPath([disc([0, 0], 12)].map(clockwiseOutline), { k: 1.06 }));
}
