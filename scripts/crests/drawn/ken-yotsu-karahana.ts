import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, bowedArc, carve, disc, mirrored, reversedRun, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";

export const kenYotsuKarahanaBuild = (c: Builder): void => {
  const k = R / 100;
  const hub = 16;
  const heart = disc([0, 0], hub + 2.5);
  const side = [[18, 86, 1], [30, 85], [41, 77], [42, 70], [35, 54], [22, 33], [6, 9, 1]] as const;
  const half = smoothRun(side, false);
  const cap = bowedArc([-18, 86], [18, 86], 14);
  const petal = [cap, ...half, seg([6, 9], [-6, 9]), ...reversedRun(half.map(mirrored))];
  const flower = carve([petal], [heart, thickSeg([0, 0], [0, 40], 3)]);
  const sword = smoothRun([[-8, 10, 1], [-16, 47], [-23, 85, 1], [0, 100, 1], [23, 85, 1], [16, 47], [8, 10, 1]]);
  const border = [petal, ...stripRun(side, 5), ...stripRun(side, 5).map((loop) => loop.map(mirrored))];
  const turned = (angle: number): Region[] => border.map((loop) => loop.map((p) => rotated(p, angle * DEG)));
  const blade = carve([sword], [heart, ...turned(45), ...turned(-45)]);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 90, 180, 270]) c.fill("karahana", toPath(flower.map(clockwiseOutline), { k, turn }));
  c.fill("karahana", toPath([disc([0, 0], hub)].map(clockwiseOutline), { k }));
  for (const turn of [45, 135, 225, 315]) c.fill("sword", toPath(blade.map(clockwiseOutline), { k, turn }));
};
