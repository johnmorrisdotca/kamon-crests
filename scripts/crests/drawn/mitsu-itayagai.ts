import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, DEG, mirrored, reversedRun, rotated, seg, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const W = 1.8;
const arc = (from: V, to: V, bow: number): Region => {
  const p = bowedArc(from, to, bow);
  return p.t === "A" ? thickArc(p.c, p.r, W, Math.min(p.a0, p.a1), Math.max(p.a0, p.a1)) : [];
};

export const mitsuItayagaiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const tip: V = [Math.sqrt(3) * 46, 46];
  const side: Region = [
    bowedArc([24, 87], [52, 69], 6.4),
    bowedArc([52, 69], tip, 6),
    seg(tip, [Math.sqrt(3) * 18.5, 18.5]),
    seg([Math.sqrt(3) * 18.5, 18.5], [23, 19.5]),
    seg([23, 19.5], [0, 18.5]),
  ];
  const fan: Region = [bowedArc([-24, 87], [24, 87], 9), ...side, ...reversedRun(side.map(mirrored))];
  const ribs = pair([
    ...line([[25, 88, 1], [14, 66], [8, 46], [5, 24, 1]], W),
    ...line([[53, 70, 1], [35, 59], [22, 43], [13, 22, 1]], W),
    arc([11, 57], [27.6, 51], 2.6), arc([9.2, 51], [23.4, 45], 2.4),
    arc([32, 56], [62, 47], 4.5), arc([27.6, 51], [56, 42], 4.1),
    arc([20.4, 40], [45, 32], 3), arc([17.8, 35], [39, 28], 2.6),
  ]);
  const bands = [arc([-19, 76], [19, 76], 5), arc([-16, 70], [16, 70], 4.5)];
  const cup = both([[0, 28], [11, 26], [19, 18.5, 1], [11, 12], [0, 8, 1]]);
  const flap = both([[0, 93, 1], [10, 80], [13, 62], [11, 41], [8, 30, 1], [0, 30, 1]]);
  const folds = pair(line([[0, 29, 1], [3, 36], [8, 42, 1]], W));
  const seams = pair(line([[29, 16.74, 1], [87, 50.23, 1]], W));
  const back = { ink: carve([fan], [...seams, ...ribs, ...bands]) };
  const sides = [-60, 60].map((a) => solid(flap.map((p) => rotated(p, a * DEG))));
  const [body] = stacked([back, solid(cup), ...sides], W);
  const folded = carve([flap], folds);
  for (const turn of [0, 120, 240]) {
    c.fill("shell", toPath([...body, cup].map(clockwiseOutline), { k: 1, turn }), "evenodd");
    c.fill("shell", toPath(folded.map(clockwiseOutline), { k: 1, turn: turn + 60 }));
  }
};
