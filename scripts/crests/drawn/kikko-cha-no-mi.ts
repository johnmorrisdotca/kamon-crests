// 亀甲茶の実, frame 14 of the 1891 book. Each pair of leaves lies along two sides of the hexagon.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, seg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";

const fruit = both([[0, 69], [17, 63], [29, 51], [33, 36], [30, 23], [19, 15], [8, 14], [0, 19, 1]]);
const cuts = [
  ...line([[0, 19, 1], [4, 30], [5, 39], [5, 47]], 1.8),
  ...line([[0, 19, 1], [-4, 30], [-5, 39], [-5, 47]], 1.8),
  ...pair(line([[3, 28, 1], [13, 25], [19, 29], [22, 38], [22, 45]], 1.8)),
  ...pair(line([[5, 67, 1], [10, 60, 1]], 1.8)),
  ...line([[0, 67, 1], [0, 58, 1]], 1.8),
];
const cap = disc([0, 16], 12);
const stalk = both([[0, 96, 1], [12, 89, 1], [11, 80], [4, 77, 1], [4, 71, 1], [0, 68]]);

const corner: V = [R * Math.sqrt(3) / 2, R / 2];
const leaf = [seg([12, 89], corner), bowedArc(corner, [10, 79], 6.6), seg([10, 79], [12, 89])];
const vein = line([[14, 83, 1], [40, 66], [70, 52]], 1.8);

export function kikkoChaNoMiBuild(c: Builder): void {
  c.precision(3);
  c.stepRound(R);
  const parts = stacked([
    { ink: [cap], edge: cap }, { ink: carve([fruit], cuts), edge: fruit }, { ink: [stalk], edge: stalk },
  ], 1.8);
  const blade = carve([leaf], [...vein, stalk, fruit]);
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      c.fill("tea-fruit", toPath(blade.map(clockwiseOutline), { k: 1, turn }), "evenodd");
      c.fill("tea-fruit", toPath(blade.map((loop) => loop.map(mirrored)).map(clockwiseOutline), { k: 1, turn }), "evenodd");
      for (const loops of parts) c.fill("tea-fruit", toPath(loops.map(clockwiseOutline), { k: 1, turn }), "evenodd");
    });
  }
}
