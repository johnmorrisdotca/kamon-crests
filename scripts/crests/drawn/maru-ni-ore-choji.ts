import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { disc, toPath } from "../../construct/compass.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export function maruNiOreChojiBuild(c: Builder): void {
  const w = 2;
  const bud = smoothRun([
    [-59, 3], [-55, 13], [-34, 22], [-10, 26], [10, 26, 1], [24, 4, 1],
    [6, -5], [-21, -13], [-42, -15], [-55, -10],
  ]);
  const stalk = smoothRun([
    [5, 25, 1], [24, 28], [44, 35, 1], [48, 7], [44, -27], [32, -61, 1],
    [34, -37], [30, -15], [21, 7],
  ]);
  const petals = [
    solid(disc([-61, 1], 15), line([[-48, 1], [-70, 1]], 2.8)),
    solid(disc([-52, -24], 18), line([[-45, -11], [-55, -30]], 2.8)),
    solid(disc([-24, -26], 16), line([[-26, -11], [-23, -32]], 2.8)),
  ];
  c.precision(3);
  const k = (c.ring("ring-medium") - RING_GAP) / 76;
  const ink = stacked([solid(stalk, line([[12, 19], [28, 24], [40, 31]], w)), ...petals, solid(bud)], w);
  for (const part of ink) c.fill("clove", toPath(part, { k }), "evenodd");
}
