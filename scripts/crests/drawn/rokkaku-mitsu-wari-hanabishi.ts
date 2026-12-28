// 六角三つ割り花菱, frame 9 of the 1891 book. A flower fills every other corner of the hexagon.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, carveWhere, DEG, disc, inside, onCircle, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { both, pair } from "./heart-tachibana.ts";

export function rokkakuMitsuWariHanabishiBuild(c: Builder): void {
  c.precision(3);
  c.stepRound(R);
  const corners = [0, 60, 120, 180, 240, 300].map((angle) => onCircle([0, 0], R, (90 - angle) * DEG));
  const hexagon = corners.map((p, i) => seg(p, corners[(i + 1) % 6]));
  const petal = both([
    [0, 111, 1], [90, 57, 1], [R * Math.sqrt(3) / 2, R / 2, 1], [70, 41], [54, 41, 1],
    [43, 36], [32, 36, 1], [27, 28], [16, 25, 1], [10, 18], [0, 15],
  ]);
  const cap = disc([0, R], 19);
  const trim = (shape: Region): Region[] => carveWhere([...shape, ...hexagon], (p) => inside(shape, p) && inside(hexagon, p));
  const vein = (x: number, y: number): Region[] => [thickSeg([0, R], [x, y], 2), disc([x, y], 1)];
  const cuts = [
    disc([0, R], 21), ...pair([thickSeg([0, R], [40, 21], 2)]),
    ...vein(0, 56), ...pair(vein(30, 62)),
  ];
  const flower = [...carve(trim(petal), cuts), ...trim(cap)];
  for (const turn of [0, 120, 240]) c.fill("flower-lozenge", toPath(flower.map(clockwiseOutline), { k: 1, turn }), "evenodd");
}
