// 三つ寄せ沢瀉: the three leaves meet at their inner tips. Frame 15 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";

export const mitsuYoseOmodakaBuild = (c: Builder): void => {
  const leaf = both([[0, 71, 1], [25, 78], [47, 76], [68, 66], [80, 46, 1], [55, 43], [32, 47], [23, 48, 1], [18, 23], [0, 1.4, 1]]);
  const ribs = [
    disc([0, 55], 5.4),
    ...line([[0, 55, 1], [0, 7, 1]], 2.2),
    ...pair(line([[0, 55, 1], [30, 61], [56, 56], [74, 51, 1]], 2.2)),
  ];
  const face = carve([leaf], ribs);
  const back = smoothRun([[-43, 72, 1], [-32, 85], [-14, 89], [7, 82, 1], [1, 77, 1], [-14, 83], [-30, 80], [-37, 71, 1]]);
  const front = smoothRun([[-13, 71, 1], [3, 86], [19, 89], [34, 78, 1], [28, 76, 1], [18, 83], [5, 80], [-6, 69, 1]]);
  const margin = pair(line([[0, 71, 1], [25, 78], [47, 76], [68, 66], [80, 46, 1]], 4));
  const stalks = carve([back, front], [leaf, ...margin, ...line([[-13, 71, 1], [3, 86], [19, 89], [34, 78, 1]], 4)]);
  const flower = both([[0, -40], [5, -44], [11, -46], [12, -53], [9, -57, 1], [10, -63], [6, -67], [0, -65, 1]]);
  const stem = smoothRun([[-16, -52, 1], [8, -52, 1], [14, -51], [17, -49], [17, -46], [16, -44], [19, -41],
    [22, -44], [20, -47], [19, -52], [14, -55], [8, -55, 1], [-16, -55, 1]]);
  const bud = carve([flower, stem], line([[0, -47, 1], [1, -54], [0, -60, 1]], 2.5));
  const unit: Region[] = [...stalks, ...face, ...bud];
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("sword-leaf", toPath(unit.map(clockwiseOutline).map((loop) => loop.map((p) => rotated(p, -turn * DEG))), { k: 1, turn: -3 }), "evenodd");
};
