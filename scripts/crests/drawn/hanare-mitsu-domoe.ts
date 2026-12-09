// Frame 11 R r1c4. The book gives three round lobes, each with an open curled cut.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";
import { C0, R } from "../../construct/geo.ts";

const curl = measuredBoundary([-2, 50], [
  [[8, 57], [17, 51]], [[24, 36], [17, 24]], [[8, 14], [-9, 9]],
  [[-12, 9], [-14, 10.5]], [[3, 17], [13, 28]], [[19, 41], [9, 49]],
  [[4, 52], [-2, 50]],
]);

export function hanareMitsuDomoeBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const ink = carve([disc([0, 51.5], 44)], [curl]);
  for (const turn of [0, 120, 240]) c.fill("tomoe", toPath(ink, { k: 1, turn }), "evenodd");
}
