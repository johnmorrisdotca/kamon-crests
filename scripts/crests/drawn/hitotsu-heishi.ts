// 一つ瓶子: a sake bottle under a cap of folded cloth, tied with a cord that hangs to a tassel on each side. Measured from frame 11 of the 1891
// crest book, 2 print pixels to the unit; each side is the mean of the two printed ones.
import type { Builder } from "../../construct/builder.ts";
import { toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

export const hitotsuHeishiBuild = (c: Builder): void => {
  const W = 2.1;
  const upright = (from: number, to: number): Region[] => line([[0, from, 1], [0, to, 1]], W);
  const cap = both([
    [0, 87.5], [6.5, 86], [11.7, 81.3, 1], [17.5, 81], [22.6, 78], [22.6, 73], [18, 67], [14, 61.5], [15, 57.8], [19.4, 56.4], [23.6, 58.6], [25.6, 64.6], [29.4, 69.8], [35.4, 71.6], [41, 69.6, 1],
    [47.6, 71.6], [54, 69], [57.6, 63.6], [57.8, 58.8, 1], [61.4, 54.6], [61, 48.4], [56.6, 44], [48, 41.6, 1], [0, 41, 1],
  ]);
  const ribs = [...upright(70, 45), ...pair(line([[45, 61, 1], [37.5, 55.4], [22.5, 50.4], [13, 46.4], [9.4, 43.6, 1]], W))];
  const tie = both([[0, 40, 1], [18, 40, 1], [18, 30, 1], [0, 30, 1]]);
  const body = both([[0, 30, 1], [18, 30, 1], [27.6, 22.6], [33.6, 14.6], [37.4, 3], [37.7, -9], [35, -25], [30.6, -43], [26.4, -59], [25.2, -72.4, 1], [13, -76.6], [0, -77.8]]);
  const folds = [...upright(26, -38.5), ...pair(line([[8.8, 26, 1], [14, 17], [18.4, 4], [19.8, -11], [17, -32.5], [12.4, -48.4, 1]], W))];
  const strands = smoothRun([[14, 40.6, 1], [20, 40.4, 1], [27, 37.6], [36, 31.4, 1], [30, 18, 1], [14, 28, 1]]);
  const loop = smoothRun([[36, 44, 1], [34.6, 31], [26.6, 19.6, 1], [31.6, 14.4, 1], [40, 29], [42.4, 44, 1]]);
  const cord = smoothRun([[36, 30.4, 1], [44.6, 23], [54.4, 9], [59.4, -6], [59, -30, 1], [52.4, -30, 1], [53.4, -9.4], [48.6, 6], [40, 18.6], [33, 24.4, 1]]);
  const tassel = smoothRun([[46, -36, 1], [39.8, -41], [39.4, -46.6], [42.8, -50.2, 1], [42.6, -56], [47.4, -60.6], [54.6, -61.4], [59.8, -58, 1], [66.6, -54.8], [69.6, -48.8], [67.6, -42], [63, -36, 1]]);
  const knot = smoothRun([[50, -28.6, 1], [61, -28.6, 1], [64.4, -38.6, 1], [55.4, -41.4], [46.6, -38.6, 1]]);
  const right = [solid(cord), solid(tassel), solid(knot), solid(strands, line([[16, 36.6, 1], [25, 33.4], [36, 26, 1]], W)), solid(loop)];
  const k = 1.09;

  c.precision(4);
  c.guideCircle(C0, R);
  c.group(() => {
    const parts = [...right, ...mirroredParts(right), solid(body, folds), solid(cap, ribs), solid(tie, line([[-20, 35.6, 1], [20, 35.6, 1]], W))];
    for (const loops of stacked(parts, W)) c.fill("sake-flask", toPath(loops, { k, at: [0, -4.4 * k] }), "evenodd");
  });
};
