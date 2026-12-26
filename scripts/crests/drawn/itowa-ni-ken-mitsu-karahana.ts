import { clockwiseOutline } from "../library/layers.ts";
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, disc, mirrored, reversedRun, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";

export const itowaNiKenMitsuKarahanaBuild = (c: Builder): void => {
  const reach = c.ring("ring-thread") - RING_GAP;
  const k = reach / 100;
  const hub = 15;
  const heart = disc([0, 0], hub + 2.5);
  const side = [[24, 82, 1], [40, 78], [50, 68], [49, 55], [35, 36], [17, 18], [4, 8, 1]] as const;
  const half = smoothRun(side, false);
  const cap = arcA([0, 75], 25, Math.atan2(7, -24), Math.atan2(7, 24));
  const petal = [cap, ...half, seg([4, 8], [-4, 8]), ...reversedRun(half.map(mirrored))];
  const flower = carve([petal], [heart, thickSeg([0, 0], [0, 43], 3)]);
  const sword = smoothRun([[-8, 12, 1], [-21, 51], [-32, 79, 1], [-16, 86], [0, 96, 1], [16, 86], [32, 79, 1], [21, 51], [8, 12, 1]]);
  const border = [petal, ...stripRun(side, 5), ...stripRun(side, 5).map((loop) => loop.map(mirrored))];
  const turned = (angle: number): Region[] => border.map((loop) => loop.map((p) => rotated(p, angle * DEG)));
  const blade = carve([sword], [heart, ...turned(60), ...turned(-60)]);
  c.precision(3);
  for (const turn of [0, 120, 240]) c.fill("karahana", toPath(flower.map(clockwiseOutline), { k, turn }));
  c.fill("karahana", toPath([disc([0, 0], hub)].map(clockwiseOutline), { k }));
  for (const turn of [60, 180, 300]) c.fill("sword", toPath(blade.map(clockwiseOutline), { k, turn }));
};
