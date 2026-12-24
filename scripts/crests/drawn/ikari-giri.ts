import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "anchor";
const white = 2;
const k = R / 93.6;
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [x * k, y * k, corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const both = (half: readonly Mark[]): Region => shape([...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()]);

const bud: V = [0, 19.7 * k];
const budRadius = 12 * k;
const eye: V = [0, -58 * k];
const eyeRadius = 15.6 * k;

const middleStalk = carve([both([
  [0, 67.5, 1], [6, 73], [15, 76.4], [23.5, 76], [31, 71.8, 1],
  [20.5, 69.5], [13, 62.5], [7.6, 53.8, 1], [14, 56.3], [22.5, 55.6], [30, 50, 1],
  [20.5, 49], [11.8, 42], [6.8, 30, 1],
])], [disc(bud, budRadius + white)]);
const sideStalk = shape([
  [56, 22.9, 1], [59.4, 30], [66, 35.3], [74.5, 38], [84, 37.6, 1],
  [74, 42.6], [62.5, 42.2, 1], [64, 47.6], [71.2, 50.8], [82.8, 51.5, 1],
  [75, 55.3], [67, 55.2], [61, 51.2, 1], [58, 57], [51.5, 60.4], [41.5, 60.2, 1],
  [49.2, 57.6], [53.4, 52], [54.5, 45.2, 1], [48.5, 49.2], [41, 50.6], [33, 49.8, 1],
  [41.8, 47.2], [48, 40], [51, 30.5], [51, 22.9, 1],
]);
const flukes = both([
  [0, -3, 1], [8, 4.8], [16.5, 12], [27, 17.6], [40, 20.6], [53, 20.8], [66, 17.6], [77, 12], [86, 3.8], [91, -5], [93.4, -15.5, 1],
  [89.2, -7], [83.6, -1.7], [75, 3], [64, 6.6], [51, 8], [39, 6.6], [30, 3], [24, -2.6], [20, -9.6, 1],
  [29, -5], [40, -5.6], [51, -10.2], [60, -19.8], [65, -33], [65, -47], [60.6, -59.6], [52, -67.3], [40, -71], [28, -71.2], [12, -68, 1],
  [12, -65.4, 1], [30, -64], [41.5, -58.4], [48, -49.5], [49.7, -39], [46.3, -30.4], [38.2, -25.4], [28.5, -24.3], [19.6, -28], [13.4, -35], [9.4, -46, 1],
]);
const anchor = carve([flukes], [disc(eye, eyeRadius + white)]);

export const ikariGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill(motif, toPath(anchor, { k: 1 }), "evenodd");
    c.fill(motif, toPath(carve([disc(eye, eyeRadius)], [disc(eye, 8.9 * k)]), { k: 1 }), "evenodd");
    c.fill(motif, toPath(middleStalk, { k: 1 }));
    c.fill(motif, toPath([sideStalk], { k: 1 }));
    c.fill(motif, toPath([sideStalk.map(mirrored)], { k: 1 }));
    c.fill(motif, toPath([disc(bud, budRadius)], { k: 1 }));
  });
};
