import type { Builder } from "../../construct/builder.ts";
import { arcA, carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "gong-plate";
const white = 2.4;
const k = R / 86;
const p = (x: number, y: number): V => [x * k, (y + 3) * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const flip = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [-x, y, corner]);
const both = (half: readonly Mark[]): Region => smoothRun(place([...half, ...flip(half.filter(([x]) => x !== 0)).reverse()]));

const plate = both([
  [0, 82.8, 1], [13, 77.6], [22.3, 70.7], [28.3, 61.5, 1], [44.2, 62], [57.9, 55.8], [66.6, 45.5], [69.2, 32.2, 1], [81.2, 18.5],
  [85.8, -2.4], [79, -36.5], [62.8, -61.9], [33.9, -82], [0, -88.7],
]);
const upper: Mark[] = [
  [74, 30, 1], [47.4, 38.7], [27.2, 36.9], [16.9, 29.5], [11.7, 18.8], [12.2, 7.4], [17.8, -1.8], [26.2, -6.6], [35.7, -6.4],
  [42.7, -3.2], [46.3, 0.9], [46.3, 5.6], [44.1, 9.3], [40.4, 11.4], [36.2, 11.4], [32.5, 9], [30.9, 4.4, 1],
];
const lower: Mark[] = [
  [30.9, 4.4, 1], [25, 6.1], [22.1, 11.1], [22.5, 17.4], [27, 23.6], [36.5, 28.5], [51.3, 28.2], [66.2, 20.1], [75, 6.3],
  [75.1, -15.9], [59.4, -51.7], [34.6, -73.2], [0, -81],
];
const seam = [...upper, ...lower.slice(1), ...flip([...upper, ...lower.slice(1, -1)]).reverse()];
const middle = p(0, -42);
const hole: Region = [arcA(middle, 23.4 * k, 0, Math.PI), arcA(middle, 23.4 * k, Math.PI, 2 * Math.PI)];
const heart = both([[0, 66, 1], [9.7, 53.9], [11.9, 49.7], [12.1, 44.7], [10.7, 41.8], [8.2, 40], [5.3, 39.5], [2.6, 40.2], [0, 41.6, 1]]);
const curl = [...stripRun(place([[0.4, 38, 1], [0.9, 43], [3, 46.2], [5.6, 45.9], [6.3, 43.6, 1]]), white), disc(p(6.3, 43.6), white / 2)];
const opening = carve([heart], [...curl, ...curl.map((loop) => loop.map(mirrored))]);

export const dansenChobanBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = carve([plate], [...stripRun(place(seam), white), ...opening, hole]);
  c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
};
