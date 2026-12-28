import type { Builder } from "../../construct/builder.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";

const hub: V = [-10, 95];
const edge = smoothRun([
  [-91, 44, 1], [-77, 40], [-72, 37, 1], [-62, 32], [-59, 29, 1], [-51, 25],
  [-45, 20, 1], [-36, 18], [-31, 16, 1], [-23, 14], [-16, 14, 1], [-7, 12],
  [3, 12, 1], [11, 15], [17, 19, 1], [23, 21], [28, 27, 1], [36, 31], [41, 36, 1],
  [50, 40], [55, 46, 1], [65, 48], [82, 59, 1], [82, 110, 1], [-91, 110, 1],
]);
const w = 1.8;
const cuts = [
  ...stripRun([[-12, 86], [-23, 65], [-30, 42], [-31, 17], [-27, 10]], w),
  ...stripRun([[-5, 86], [5, 69], [17, 56], [31, 51], [42, 51], [52, 48], [64, 45]], w),
  ...stripRun([[-11, 86], [-12, 67], [-9, 48], [-3, 35], [1, 9]], w),
  ...line([[-19, 87], [-42, 73], [-62, 59]], w),
  ...line([[-18, 76], [-41, 63], [-62, 43]], w),
  ...line([[-23, 65], [-41, 53], [-54, 38]], w),
  ...line([[-27, 54], [-46, 40]], w),
  ...line([[-13, 83], [-21, 52], [-22, 36], [-19, 22]], w),
  ...line([[-12, 69], [-15, 49], [-11, 23]], w),
  ...stripRun([[-12, 77], [0, 77]], w),
  ...stripRun([[-12, 69], [6, 68]], w),
  ...stripRun([[-11, 56], [6, 54], [30, 42]], w),
  ...stripRun([[-8, 45], [6, 43], [21, 35]], w),
  ...stripRun([[-3.5, 36], [11, 26]], w),
  ...line([[8, 96], [9, 81], [15, 70]], w),
  ...line([[19, 96], [25, 77], [37, 62]], w),
  ...line([[31, 93], [39, 76], [51, 62]], w),
  ...line([[45, 86], [52, 74], [65, 64]], w),
];

export const mitsuwariTsutaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const outside = carve([disc([0, 0], 190)], [disc([0, 0], R)]).flat();
  const leaf = carve([edge], [outside, disc(hub, 12), ...cuts]);
  const joint = carve([disc(hub, 10)], [outside]);
  const unit: Region[] = [...leaf, ...joint].map(clockwiseOutline);
  for (const turn of [0, 120, 240]) c.fill("ivy", toPath(unit, { k: 1, turn }), "evenodd");
};
