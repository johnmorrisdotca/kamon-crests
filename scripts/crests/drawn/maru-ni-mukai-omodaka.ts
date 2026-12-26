// 丸に向かい沢瀉: the two leaves alone from frame 15 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";

export const maruNiMukaiOmodakaBuild = (c: Builder): void => {
  const leaf = smoothRun([
    [1, 75, 1], [25, 71], [49, 56], [65, 33], [69, 14], [64, -2, 1], [67, -17], [61, -36], [46, -56], [29, -65, 1],
    [34, -39, 1], [20, -44], [3, -46, 1], [10, -21], [22, -3], [36, 6, 1], [24, 28], [17, 52],
  ]);
  const stalk = smoothRun([[33, -37, 1], [24, -50], [16, -72, 1], [9, -72, 1], [16, -51], [27, -37, 1]]);
  const ribs = [
    ...line([[10, 70, 1], [30, 54], [45, 27], [49, -6], [44, -34], [33, -57, 1]], 2),
    ...line([[49, -6, 1], [25, -22], [8, -40, 1]], 2),
    disc([49, -6], 5.2),
  ];
  const half = [...carve([leaf], ribs), ...carve([stalk], [leaf, ...line([[3, -46, 1], [20, -44], [34, -39, 1]], 4)])];
  c.precision(3);
  const k = (c.ring("ring-medium") - RING_GAP) / 75;
  c.fill("sword-leaf", toPath(half.map(clockwiseOutline), { k }), "evenodd");
  c.fill("sword-leaf", toPath(half.map((loop) => loop.map(mirrored)).map(clockwiseOutline), { k }), "evenodd");
};
