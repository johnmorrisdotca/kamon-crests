import { clockwiseOutline } from "../library/layers.ts";
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";

export const chuwaNiTsukuriZuruBuild = (c: Builder): void => {
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  const arch = both([[0, 79], [18, 76], [33, 67], [44, 49], [49, 20], [52, -15], [52, -63, 1], [0, -63, 1]]);
  const opening = smoothRun([
    [-32, 31], [-28, 49], [-14, 61], [5, 64], [21, 59], [30, 46], [31, 31], [26, 19], [14, 10], [5, 6], [-13, 10], [-27, 18],
  ]);
  const crane = smoothRun([
    [-32, 31, 1], [-15, 45, 1], [-10, 54], [0, 59], [10, 56], [16, 46], [16, 34], [10, 19], [9, 9],
    [13, -3], [22, -19], [25, -31], [23, -46], [17, -55], [8, -66, 1], [-23, -66, 1], [-25, 13, 1],
    [-18, 18], [-8, 29], [-10, 36], [-17, 37], [-26, 33],
  ]);
  const eye = disc([0, 45], 2.2);
  const body = carve([arch], [
    ...carve([opening], [crane]), disc([0, 45], 4.4),
    ...line([[11, 12, 1], [10, 6], [15, -5], [22, -19], [25, -31], [23, -46], [17, -55], [8, -66, 1]], 2),
    ...line([[-24, 17, 1], [-13, 10], [-5, 7.5], [3, 6, 1]], 2), ...line([[-17, 6, 1], [-6, 1.4], [2, 0.5, 1]], 2),
    ...line([[-17, -45, 1], [-8, -50], [0, -61], [6, -65, 1]], 2),
  ]);
  c.fill("crane", toPath([...body, eye].map(clockwiseOutline), { k: reach / Math.hypot(52, 63) }), "evenodd");
};
