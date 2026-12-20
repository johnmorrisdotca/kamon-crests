// 組ともゑ, frame 11 R r4c3. The narrow rings weave outside the three curled heads.
import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, inside, pieceEnd, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";
import { C0, R } from "../../construct/geo.ts";

const hook = measuredBoundary([-35, 38], [
  [[-10, 32], [8, 16]], [[13, 9], [16, -1]], [[19, -5], [16, -7]],
  [[11, -10], [7, -8]], [[0, 4], [-10.5, 12]], [[-14, 16], [-19, 13]],
  [[-35, 9], [-45, 22]], [[-42, 32], [-35, 38]],
]);
const ring = thickArc([0, 32], 55, 8, -10 * DEG, 247 * DEG);
const turnRegion = (loop: Region, angle: number): Region => loop.map((piece) => rotated(piece, angle * DEG));

export function kumiTomoeBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const over = [turnRegion(ring, -120), turnRegion(hook, -120)];
  const clearance = over.flatMap((region) => region.flatMap((edge) => [
    edge.t === "A"
      ? thickArc(edge.c, edge.r, 3, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1))
      : thickSeg(edge.a, edge.b, 3),
    disc(pieceEnd(edge), 1.5),
  ]));
  const ink = carve([ring, hook], [...over, ...clearance])
    .filter((loop) => inside(loop, [0, 85]) || inside(loop, [-29, 26]));
  for (const turn of [0, 120, 240]) c.fill("tomoe", toPath(ink, { k: 1, turn }), "evenodd");
}
