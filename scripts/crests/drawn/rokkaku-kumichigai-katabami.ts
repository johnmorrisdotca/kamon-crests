import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, DEG, disc, inside, seg, toPath, type Region, type V } from "../../construct/compass.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";

const hexagon = (radius: number): Region => {
  const points: V[] = [0, 60, 120, 180, 240, 300].map((a) => [radius * Math.sin(a * DEG), radius * Math.cos(a * DEG)]);
  return points.map((p, i) => seg(p, points[(i + 1) % 6]));
};

export const rokkakuKumichigaiKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const outer = hexagon(96);
  const inner = hexagon(93.5);
  const limit = hexagon(91);
  const leaf = smoothRun([
    [-12, 78, 1], [-23, 55], [-28, 35], [-23, 17], [-10, 7], [7, 6], [24, 16], [31, 31, 1],
    [42, 27], [59, 32], [85, 48], [45, 78, 1], [0, 94, 1],
  ]);
  const side = smoothRun([[-84, 49, 1], [-57, 37], [-40, 35], [-25, 46], [-12, 72], [-8, 88, 1], [-55, 84, 1]]);
  const cap = disc([0, 96], 23);
  const sepal = smoothRun([[5, 78, 1], [6, 58, 1], [17, 54, 1], [22, 64, 1], [10, 78, 1]]);
  const opening = smoothRun([[-9, 79, 1], [-19, 63], [-24, 50, 1], [-13, 64]]);
  const fill = carve([leaf, side], [disc([0, 96], 25), sepal, opening]);
  const trim = (loops: Region[]): Region[] => carveWhere([...loops.flat(), ...limit], (p) => inside(limit, p) && loops.some((loop) => inside(loop, p)));
  const head = [...trim(fill), ...trim([cap])];
  c.stepRound(96);
  c.fill("wood-sorrel", toPath([outer, inner], { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) c.fill("wood-sorrel", toPath(head.map(clockwiseOutline), { k: 1, turn }), "evenodd");
};
