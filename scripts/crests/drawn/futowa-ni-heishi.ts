// 太輪に瓶子: a gourd-shaped sake bottle, its mouth covered with folded paper, in a very broad ring. Measured from frame 11 of the 1891 crest book;
// each side is the mean of the two printed ones.
import type { Builder } from "../../construct/builder.ts";
import { carveWhere, disc, inside, mirrored, reversedRun, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";
import { belt, mirroredParts, solid } from "./solid-parts.ts";

export const futowaNiHeishiBuild = (c: Builder): void => {
  const k = 0.627;
  const W = 2 / k;
  c.precision(3);
  c.ring("ring-thick", R, 36);
  const rim = disc([0, 0], 60 / k - W);
  const end = smoothRun([[36, 60, 1], [40.4, 51, 1], [84, 73, 1], [79.6, 82, 1]]);
  const cord = carveWhere([...rim, ...end], (p) => inside(rim, p) && inside(end, p))[0];
  const loop = smoothRun([[22, 79.6, 1], [37, 76], [45.4, 66.8], [47.4, 55], [43, 40, 1], [35, 44, 1], [38.4, 56], [35, 65.4], [22, 72, 1]]);
  const side = belt([[0, 40, 0], [46, 40, 0], [46.4, 11, 0], [45.8, -27, 22], [25.6, -66.6, -15], [0, 49, -133.4], [0, -84.4, 0]], false);
  const body: Region = [...side, ...reversedRun(side.map(mirrored))];
  const flap = smoothRun([[4, 50, 1], [14, 46], [27, 40], [41, 32.6], [56, 23.6], [72, 18, 1], [60, 12.2], [46, 10], [31, 13.6], [18.4, 19, 1], [9, 35, 1]]);
  const tongue = both([[0, 50, 1], [8, 50, 1], [9, 35], [14.6, 25], [18.4, 16.4], [13.4, 9.4], [0, 6.4]]);
  const band = both([[0, 56, 1], [12, 55.8], [30, 51], [44, 42.6, 1], [48.4, 31.6, 1], [40, 34.4], [26.6, 40.6], [13, 46.6], [0, 47.8]]);
  const dome = both([[0, 84], [15, 82], [28.4, 75.4, 1], [25, 67], [18, 56, 1], [0, 56, 1]]);
  const [behind, front] = [[solid(cord), solid(loop)], [solid(flap)]];
  c.group(() => {
    const parts = [
      ...behind, ...mirroredParts(behind), solid(body, line([[0, 4, 1], [0, -5, 1]], 8.4)), ...front, ...mirroredParts(front),
      solid(tongue, [disc([0, 18.6], 5)]), solid(band), solid(dome),
    ];
    for (const loops of stacked(parts, W)) c.fill("sake-flask", toPath(loops, { k }), "evenodd");
  });
};
