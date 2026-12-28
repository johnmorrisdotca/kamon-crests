import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, bowedArc, carve, disc, mirrored, onCircle, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import { FIVE_LOBES, petalRegion } from "./karahana.ts";

export const yaeKarahanaBuild = (c: Builder): void => {
  const k = R / 100;
  const hub = 16;
  const side = [[20, 80, 1], [31, 79], [39, 72], [42, 64], [39, 54], [23, 32], [6, 8, 1]] as const;
  const half = smoothRun(side, false);
  const cap = bowedArc([-20, 80], [20, 80], 14);
  const petal = [cap, ...half, seg([6, 8], [-6, 8]), ...reversedRun(half.map(mirrored))];
  const heart = disc([0, 0], hub + 2.5);
  const front = carve([petal], [
    heart, thickSeg([0, 0], [0, 43], 3),
    ...[54, 126].map((angle) => thickSeg([0, 0], onCircle([0, 0], 90, angle * DEG), 2.5)),
  ]);
  const border = [petal, ...stripRun(side, 5), ...stripRun(side, 5).map((loop) => loop.map(mirrored)), disc([20, 80], 2.5), disc([-20, 80], 2.5)];
  if (cap.t === "A") border.push(thickArc(cap.c, cap.r, 5, cap.a1, cap.a0));
  const turned = (angle: number): Region[] => border.map((loop) => loop.map((p) => rotated(p, angle * DEG)));
  const rear = carve(petalRegion(FIVE_LOBES, 5), [disc([0, 0], 68), ...turned(36), ...turned(-36)]);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [36, 108, 180, 252, 324]) c.fill("karahana", toPath(rear.map(clockwiseOutline), { k, turn }));
  for (const turn of [0, 72, 144, 216, 288]) c.fill("karahana", toPath(front.map(clockwiseOutline), { k, turn }));
  c.fill("karahana", toPath([disc([0, 0], hub)].map(clockwiseOutline), { k }));
};
