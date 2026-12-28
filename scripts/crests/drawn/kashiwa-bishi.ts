import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { rotated, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export function kashiwaBishiBuild(c: Builder): void {
  const w = 2;
  const back = smoothRun([
    [-19, 16, 1], [8, 16, 1], [20, 10], [38, 11, 1], [50, 7], [64, 9, 1],
    [71, 15], [73, 26, 1], [66, 40], [50, 48, 1], [39, 57], [21, 58, 1],
  ]);
  const veins = [
    ...line([[10, 43], [36, 31], [66, 18]], w),
    ...line([[36, 31], [26, 26], [9, 26]], w),
    ...line([[55, 23], [43, 18], [31, 16]], w),
    ...line([[56, 23], [51, 36], [41, 47]], w),
  ];
  const stalk = smoothRun([[62, 19, 1], [64, 8], [74, 6], [95, 9, 1], [81, 16], [72, 22], [66, 23]]);
  const fold = smoothRun([
    [-95, -9, 1], [-90, -2], [-76, 5, 1], [-68, 19], [-50, 27, 1],
    [-38, 41], [-23, 48, 1], [-12, 59], [1, 64], [14, 59, 1], [30, 60, 1],
    [21, 48], [10, 41, 1], [0, 29], [-11, 26, 1], [-23, 15], [-35, 11, 1],
    [-51, 1], [-63, -1, 1], [-78, -5],
  ]);
  const ribs = [
    ...line([[-89, -5], [-60, 9], [-29, 29], [2, 47], [12, 57]], w),
    ...line([[-48, 17], [-67, 17]], w),
    ...line([[-48, 17], [-53, 9], [-62, 3]], w),
    ...line([[-18, 35], [-32, 36], [-44, 33]], w),
    ...line([[-18, 35], [-24, 24], [-33, 17]], w),
    ...line([[12, 57], [-8, 54]], w),
    ...line([[12, 57], [9, 44], [1, 36]], w),
  ];
  const oppositeTip = fold.map((piece) => rotated(piece, Math.PI));
  const ink = stacked([solid(back, veins), solid(stalk), solid(fold, ribs), { ink: [], edge: oppositeTip }], w);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 180]) c.group(() => {
    for (const part of ink) c.fill("oak", toPath(part.map(clockwiseOutline), { k: 1, turn }), "evenodd");
  });
}
