import type { Builder } from "../../construct/builder.ts";
import { toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export function oreGashiwaBuild(c: Builder): void {
  const w = 2;
  const stem = smoothRun([[43, -51, 1], [58, -44, 1], [75, -66, 1], [62, -75, 1]]);
  const back = smoothRun([
    [-16, -5, 1], [-6, -19], [0, -20, 1], [2, -32], [18, -41], [35, -43],
    [46, -54, 1], [60, -46, 1], [56, -30], [60, -9], [59, 17], [53, 31, 1],
    [52, 48], [41, 61], [23, 56, 1], [5, 27, 1],
  ]);
  const ribs = [
    ...line([[5, 22], [27, -5], [49, -32], [54, -46]], w),
    ...line([[49, -32], [28, -31], [12, -25]], w),
    ...line([[27, -5], [16, -7], [8, -5]], w),
    ...line([[48, -32], [51, 2], [38, 40]], w),
    ...line([[27, -5], [28, 15], [24, 34]], w),
  ];
  const fold = smoothRun([
    [-82, -37, 1], [-85, -18], [-79, -5], [-73, -2, 1], [-79, 16], [-72, 29],
    [-65, 33, 1], [-62, 50], [-42, 58], [-26, 55], [-20, 51, 1], [6, 52],
    [23, 59], [42, 61, 1], [36, 44], [20, 32, 1], [14, 11], [-10, -2, 1],
    [-21, -16], [-42, -21, 1], [-62, -34],
  ]);
  const veins = [
    ...line([[-78, -35], [-59, -3], [-33, 28], [-5, 52]], w),
    ...line([[-25, 35], [-47, 29], [-67, 17]], w),
    ...line([[-49, 8], [-59, 3], [-70, -5]], w),
    ...line([[-17, 50], [-42, 47], [-60, 41]], w),
    ...line([[-36, 24], [-33, 6], [-38, -13]], w),
    ...line([[-15, 43], [-12, 20], [-16, 0]], w),
    ...line([[3, 54], [7, 32], [2, 11]], w),
    ...line([[23, 59], [25, 44], [21, 33]], w),
  ];
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = stacked([solid(stem), solid(back, ribs), solid(fold, veins)], w);
  for (const part of ink) c.fill("oak", toPath(part, { k: 0.96 }), "evenodd");
}
