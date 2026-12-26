import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import { stripRun } from "../../construct/smooth-run.ts";
import { C0, R } from "../../construct/geo.ts";

export const kasaneMitsuDomoeBuild = (c: Builder): void => {
  const seam = stripRun([
    [0, 0], [10, 18], [26, 25], [39, 23, 1], [40, 47], [28, 70], [7, 83], [-33, 93],
  ], 2);
  const turns = [0, 120, 240];
  const cuts = turns.flatMap((turn) => seam.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))));
  const parts = carve([disc([0, 0], R)], cuts);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of turns) c.fill("tomoe", toPath([parts[0]], { k: 1, turn }));
};
