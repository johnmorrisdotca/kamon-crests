import type { Builder } from "../../construct/builder.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";

const hub: V = [-86, -30];
const outline = smoothRun([
  [-1, 102, 1], [-1, 92, 1], [-4, 84], [-7, 80], [-13, 77, 1], [-15, 66], [-23, 56], [-28, 53, 1],
  [-32, 34, 1], [-25, 27, 1], [-14, 27], [-5, 18], [-5, 10], [-8, 5, 1],
  [-2, 0], [-3, -8], [-9, -17, 1], [-8, -27], [-15, -38, 1], [-10, -50],
  [-12, -58, 1], [-7, -67], [-9, -76], [-15, -81, 1], [-7, -86], [-1, -94, 1],
  [-1, -105, 1], [-115, -105, 1], [-115, 102, 1],
]);
const w = 1.8;
const divisions = [
  ...stripRun([[-76, -27], [-58, -19], [-40, -7], [-17, 20]], w),
  ...stripRun([[-75, -27], [-52, -27], [-31, -23], [-13, -14]], w),
  ...stripRun([[-75, -34], [-54, -36], [-35, -34], [-17, -27]], w),
  ...stripRun([[-79, -43], [-55, -46], [-32, -44], [-11, -37]], w),
  ...stripRun([[-79, -24], [-59, -9], [-47, 4], [-29, 41]], w),
  ...stripRun([[-69, -24.2], [-64, -14.6]], w),
  ...stripRun([[-52.2, -15.5], [-48.2, 2.9]], w),
  ...line([[-40, -7], [-39, 9], [-32, 20]], w),
  ...line([[-40, -7], [-27, -5], [-15, 2]], w),
  ...line([[-54, -16.8], [-32, -15], [-15, -7]], w),
  ...line([[-44, -45.9], [-30, -53], [-19, -54]], w),
  ...line([[-64, -46], [-45, -61], [-21, -71]], w),
  ...line([[-80, -45], [-54, -69], [-33, -81], [-20, -84]], w),
  ...line([[-99, -5], [-76, -2], [-55, 8]], w),
  ...line([[-99, 13], [-67, 16], [-46, 25]], w),
  ...line([[-97, 28], [-66, 30], [-48, 40]], w),
  ...line([[-91, 43], [-66, 45], [-47, 53]], w),
  ...line([[-79, 58], [-51, 62], [-37, 71]], w),
  ...line([[-58, 71], [-37, 77], [-21, 91]], w),
];

export const irichigaiWariTsutaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const rim = disc([0, 0], R);
  const outside = carve([disc([0, 0], 190)], [rim]).flat();
  const clipped = carve([outline], [outside, disc(hub, 16), ...divisions]);
  const joint = carve([disc(hub, 14)], [outside]);
  const unit: Region[] = [...clipped, ...joint].map(clockwiseOutline);
  for (const turn of [180, 0]) c.fill("ivy", toPath(unit, { k: 1, turn }), "evenodd");
};
