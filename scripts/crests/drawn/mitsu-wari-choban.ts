import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "gong-plate";
const white = 2;
const start: Mark = [2.2, 4.6, 1];
const before: Mark = [-5.1, -0.4, 1];

const seams: Mark[][] = [
  [start, [8.4, 19], [19.7, 28.1], [33.6, 32.4], [49.5, 31.5, 1], [55.5, 42.1], [67.2, 49.7], [84, 53.8, 1]],
  [before, [-16, 12], [-27.5, 37], [-28.8, 60], [-23.3, 73.9], [-18.2, 79.3], [-12.5, 80.4], [-7.6, 79.3], [-4.6, 76.3], [-3.6, 72.4],
  [-4.4, 68.8], [-7, 66.2], [-10.5, 65.3], [-14.1, 66.4], [-17, 69.8, 1], [-20.9, 53], [-18.4, 34.7], [-9.6, 17.2], start],
  [[4.6, 100, 1], [5.5, 82.9], [11.8, 70.7], [24.4, 60.8], [39.6, 56.9], [55.5, 59.6], [72, 70.4, 1]],
  [[16.4, 100, 1], [17.4, 86.5], [22, 77.5], [30.4, 71.5], [42.9, 68.8], [54.6, 71.3], [65, 79, 1]],
  [[24.6, 100, 1], [24.9, 90.2], [29, 81.8], [34.5, 77.3], [42.6, 75.6], [50.9, 77.5], [58, 83, 1]],
  [[5.8, 81.9, 1], [17.6, 85.5, 1]], [[11.9, 70.8, 1], [21.5, 77.9, 1]], [[21.5, 62.4, 1], [28.2, 72.6, 1]],
  [[33.3, 57.6, 1], [36.3, 69.7, 1]], [[46, 57.2, 1], [44.8, 68.9, 1]], [[58.3, 60.6, 1], [53.1, 70.9, 1]],
  [[-43.8, 92, 1], [-41.7, 82.5], [-43.6, 73.6], [-49, 66.1], [-57.5, 61.1], [-67.2, 59.8], [-77, 62.8, 1]],
];
const third: Region[] = [disc([start[0], start[1]], white / 2), ...seams.flatMap((marks) => stripRun(marks, white))];

export const mitsuWariChobanBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = carve([disc([0, 0], R)], [0, 1, 2].flatMap((i) => third.map((loop) => loop.map((piece) => rotated(piece, -120 * i * DEG)))));
  c.group(() => {
    for (const loop of ink) c.fill(motif, toPath([loop], { k: 1 }));
  });
};
