import type { Builder } from "../../construct/builder.ts";
import { bowedArc, DEG, disc, mirrored, reversedRun, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { arcThrough } from "./nanten-frame-leaf.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

export const hanareMitsuItayagaiBuild = (c: Builder): void => {
  const W = 2;
  c.precision(3);
  c.guideCircle(C0, R);
  const side: Region = [
    bowedArc([17, 88], [41, 80], 5.2),
    bowedArc([41, 80], [69, 62], 6.2),
    arcThrough([[69, 62], [26, 46], [15, 20]]),
    bowedArc([15, 20], [0, 19], 1),
  ];
  const fan = [bowedArc([-17, 88], [17, 88], 6), ...side, ...reversedRun(side.map(mirrored))];
  const ribs = pair([
    ...line([[17.2, 89, 1], [10, 72], [5, 50], [4, 23, 1]], W),
    ...line([[41.6, 81, 1], [28, 70], [17, 51], [10, 22, 1]], W),
  ]);
  const cup = both([[0, 29], [8, 27], [16, 22, 1], [9, 13], [0, 9]]);
  const ear = smoothRun([[14, 16, 1], [25, 22], [33, 33], [31, 41], [27, 45], [23, 45], [19, 42], [11, 23, 1]]);
  const parts = [solid(ear), ...mirroredParts([solid(ear)]), solid(fan, ribs), solid(cup)];
  const groundParts = [cup, ear, ear.map(mirrored)];
  const [ground] = stacked([{ ink: [disc([0, 0], 23)] }, ...[0, 120, 240].flatMap((a) => groundParts.map((edge) => solid(edge.map((p) => rotated(p, -a * DEG)))))], W);
  c.fill("shell", toPath(ground.map(clockwiseOutline), { k: 1 }), "evenodd");
  const shell = stacked(parts, W).flat();
  for (const turn of [0, 120, 240]) c.fill("shell", toPath(shell.map(clockwiseOutline), { k: 1, turn }), "evenodd");
};
