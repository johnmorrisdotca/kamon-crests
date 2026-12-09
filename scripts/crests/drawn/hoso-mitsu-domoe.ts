// 細三ッともゑ, frame 11 R r1c3. The upper head leads into a long band that narrows at the outside tip.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { toPath } from "../../construct/compass.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";
import { R } from "../../construct/geo.ts";

const comma = measuredBoundary([52, 62], [
  [[71, 35], [79, -3]], [[67, -40], [40, -63]], [[4, -71], [-32, -63]],
  [[-52, -45], [-62, -17]], [[-53, 18], [-29, 39]], [[-9, 41], [7, 34]],
  [[12, 17], [-2, 7]], [[-15, 11], [-24, 19]], [[-40, 10], [-48, -7]],
  [[-44, -45], [-17, -66]], [[-8, -68], [1, -68]], [[43, -57], [69, -30]],
  [[71.5, 21], [51, 59.5]], [[51.5, 60.75], [52, 62]],
]);

export function hosoMitsuDomoeBuild(c: Builder): void {
  const inner = c.ring("ring-thin", R, 7.5);
  const scale = (inner - RING_GAP) / 81;
  for (const turn of [0, 120, 240]) c.fill("tomoe", toPath([comma], { k: scale, turn }));
}
