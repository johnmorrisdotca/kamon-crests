// 真向き杜若, from frame 20 of the 1891 crest book. Each of the three falls has a folded edge and a fan of veins.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line, pair } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const iris = "rock-iris";
const fall = smoothRun([
  [0, 88], [12, 85], [18, 76, 1], [34, 70], [40, 57], [37, 46], [30, 37, 1], [23, 43, 1],
  [25, 29], [22, 13, 1], [16, 10], [10, 6, 1], [4, 17], [0, 29, 1], [-4, 17], [-10, 6, 1],
  [-16, 10], [-22, 13, 1], [-25, 29], [-23, 43, 1], [-30, 37, 1], [-37, 46], [-40, 57], [-34, 70], [-18, 76, 1], [-12, 85],
]);
const fold = smoothRun([[25, 41, 1], [31, 34], [33, 21, 1], [44, 15], [48, 4, 1], [35, 10], [23, 13, 1], [26, 26]]);
const tip = smoothRun([[32, 35, 1], [44, 38], [61, 36, 1], [53, 21], [45, 12, 1], [37, 22]]);

export function mamukiKakitsubataBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-thin", R, 8.4);
  const veins = [69, 61.5, 54, 46.5, 39, 31.5, 24, 16.5, 9].flatMap((y, i) => {
    const x = [10, 13, 15, 17, 18, 18, 18, 18, 17][i];
    return line([[i < 6 ? 0 : 2 * (i - 6), y, 1], [x, y + 6, 1]], 1.8);
  });
  const cuts = [...pair(veins), ...line([[0, 77, 1], [0, 29, 1]], 1.8)];
  const around = (part: Region): Region[] => [120, -120].map((a) => part.map((piece) => rotated(piece, a * DEG)));
  const paper = [fall, fold].flatMap((part) => [part, ...around(part)]);
  const rear = stacked([solid(tip), ...paper.map((part) => solid(part))], 1.8)[0];
  const side = stacked([solid(fold), ...[fall, ...around(fall)].map((part) => solid(part))], 1.8)[0];
  const front = carve([fall], cuts);
  const layers = [rear, side, front];
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      for (const loops of layers) c.fill(iris, toPath(loops.map(clockwiseOutline), { k: 0.956, turn }), "evenodd");
    });
  }
  c.fill(iris, toPath([clockwiseOutline(disc([0, 0], 1.8))], { k: 1 }), "evenodd");
}
