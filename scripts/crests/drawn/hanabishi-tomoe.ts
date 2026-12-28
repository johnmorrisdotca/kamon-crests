// 花菱巴, frame 9 of the 1891 book. The three petals turn round the open middle.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, carveWhere, disc, inside, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";

export function hanabishiTomoeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const rim = disc([0, 0], R);
  const field = disc([0, 0], R - 2);
  const reach = disc([0, 0], R - 1.8);
  const petal = smoothRun([
    [-60, 82, 1], [0, 110, 1], [105, 105, 1], [98, 9, 1],
    [83, 26], [63, 37], [45, 38], [30, 30], [15, 20], [-3, 17],
    [-15, 21, 1], [-31, 19], [-44, 26], [-47, 45, 1], [-58, 57], [-61, 70],
  ]);
  const cap = disc([69, 68], 18);
  const stem = smoothRun([[66, 57, 1], [43, 64], [31, 63], [21, 57], [18, 54], [20, 51], [31, 55], [41, 57], [63, 51, 1]]);
  const seam = line([[-52, 45, 1], [-23, 47], [2, 52], [22, 54, 1]], 2);
  const body = carveWhere([...petal, ...reach], (p) => inside(petal, p) && inside(reach, p));
  const flower = carve(body, [disc([69, 68], 20), stem, ...seam]);
  const heart = carveWhere([...cap, ...reach], (p) => inside(cap, p) && inside(reach, p));
  for (const turn of [0, 120, 240]) {
    c.fill("flower-lozenge", toPath([...flower, ...heart].map(clockwiseOutline), { k: 1, turn }), "evenodd");
  }
  c.fill("flower-lozenge", toPath([rim, field].map(clockwiseOutline), { k: 1 }), "evenodd");
}
