// 剣蛇の目: the upper eye and the downward blade of frame 41 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { arcA, disc, lineCircle, mirrored, nearest, reversedRun, seg, shortArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const kenJanomeKenSagariBuild = (c: Builder): void => {
  const eye = [disc([0, 58], 38), disc([0, 58], 17.5)].map(clockwiseOutline);
  const shaft = 5.5;
  const foot = nearest(lineCircle([shaft, 0], [shaft, 30], [0, 0], 20), [shaft, 20]);
  const bend: V = [shaft, 32];
  const flare = { c: [shaft + 60, 32] as V, r: 60 };
  const shoulder: V = [25, 32 + Math.sqrt(flare.r ** 2 - (flare.c[0] - 25) ** 2)];
  const side: Region = [seg(foot, bend), shortArc(flare, bend, shoulder), seg(shoulder, [0, 89])];
  const angle = Math.atan2(foot[1], foot[0]);
  const sword = clockwiseOutline([...side, ...reversedRun(side.map(mirrored)), arcA([0, 0], 20, Math.PI - angle, angle)]);

  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("snake-eye", toPath(eye, { k: 1, turn }), "evenodd");
  for (const turn of [60, 180, 300]) c.fill("sword", toPath([sword], { k: 1, turn }));
  c.fill("snake-eye", toPath([clockwiseOutline(disc([0, 0], 18))], { k: 1 }));
};
