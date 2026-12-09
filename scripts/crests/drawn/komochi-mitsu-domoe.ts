// 子持三ッともゑ, frame 11 R r2c3. A small curled child sits in each parent's shoulder.
import type { Builder } from "../../construct/builder.ts";
import { toPath } from "../../construct/compass.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";
import { C0, R } from "../../construct/geo.ts";

const parent = measuredBoundary([-21, 88], [
  [[4, 84], [22, 74]], [[30, 51], [23, 25]], [[0, 9], [-28, 18]],
  [[-14, 21], [-6, 31.5]], [[-12, 46], [-26, 53]], [[-63, 39], [-79, 2]],
  [[-80, -24], [-77, -47]], [[-89, 14], [-66, 66]], [[-46, 80], [-21, 88]],
]);
const child = measuredBoundary([-32, 48], [
  [[-19, 45], [-10, 36]], [[-14, 27], [-23, 23]], [[-31, 26], [-36, 33]],
  [[-55, 30], [-69, 21]], [[-67, 26], [-62, 32]], [[-50, 43], [-32, 48]],
]);

export function komochiMitsuDomoeBuild(c: Builder): void {
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("tomoe", toPath([parent, child], { k: 1, turn }), "evenodd");
}
