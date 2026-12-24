import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";

const motif = "gong-plate";
const white = 1.7;
const both = (half: readonly Mark[]): Region => smoothRun([...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()]);
const pair = (loops: readonly Region[]): Region[] => [...loops, ...loops.map((loop) => loop.map(mirrored))];

const plate = both([
  [0, 70.5, 1], [8.3, 65.8], [14.7, 62.9], [20.8, 57, 1], [41.2, 52.3], [49.8, 40.6], [49, 34.5, 1], [58.2, 32.6], [64.5, 25.6], [67.3, 16.6, 1],
  [58, 16.8], [49.7, 15.6, 1], [29.1, 21.3], [16.6, 16.2], [12.5, 5.1], [20, 0.3], [24.7, 3], [24.3, 6], [19.7, 8.7], [21.8, 14.7], [25.8, 16.1],
  [41.5, 14.5], [48, 6.5, 1], [55, 9.5], [75.3, 3.6], [83.5, -5, 1], [76.5, -16.8], [65, -24.3, 1], [62.8, -35.3], [52.5, -40, 1], [49.8, -46.5],
  [38.5, -54.6], [28.7, -60.5], [18, -62.3, 1], [11, -69.3], [0, -74, 1],
]);
const drop = both([[0, 47.5, 1], [6.8, 33.4], [6.2, 24.6], [0, 21.2]]);
const scroll = (marks: readonly Mark[]): Region[] => {
  const [x, y] = marks[marks.length - 1];
  return [...stripRun(marks, white), disc([x, y], white / 2)];
};
const curls = [
  scroll([[22.2, 59, 1], [19.6, 51.7], [21.4, 48.1], [26, 51.4]]),
  scroll([[51.4, 35.6, 1], [48.5, 33.7], [38.9, 35.7], [39.4, 39.4], [43, 38.8]]),
  scroll([[46.2, 32.8, 1], [44.5, 28.9], [49.3, 25.8], [51, 28.4]]),
  scroll([[48.6, 9.8, 1], [49.7, 0.3], [51.8, -1.4], [55.2, 4]]),
  scroll([[47.7, 5.8, 1], [44.6, 2.5], [41.8, 5.8]]),
  scroll([[67, -25.4, 1], [64.3, -24], [61.4, -18.8], [65.5, -15], [67.4, -17]]),
  scroll([[62.7, -22.3, 1], [57.9, -21], [55.3, -25.6], [59.8, -26.4]]),
].flat();

const leaf = (marks: readonly Mark[], rib: readonly Mark[]): Part[] => {
  const edge = smoothRun(marks);
  const part = { ink: carve([edge], scroll(rib)), edge };
  return [part, { ink: part.ink.map((loop) => loop.map(mirrored)), edge: edge.map(mirrored) }];
};
const petal = (marks: readonly Mark[]): Part[] => {
  const edge = smoothRun(marks);
  return [{ ink: [edge], edge }, { ink: [edge.map(mirrored)], edge: edge.map(mirrored) }];
};
const middle = (half: readonly Mark[]): Part => ({ ink: [both(half)], edge: both(half) });
const flower: Part[] = [
  ...leaf([[34, -25, 1], [42.4, -28.2], [47.4, -34, 1], [41, -36.4], [26, -36, 1], [24, -28, 1]], [[24, -31, 1], [41.6, -32.8, 1]]),
  ...leaf([[25, -24, 1], [31, -17.6], [40.6, -17.4, 1], [39.7, -22.8], [30.3, -28.8], [22, -31, 1]], [[24, -29, 1], [36.2, -20.6, 1]]),
  ...leaf([[18, -20, 1], [19.6, -11.4], [29, -6.4, 1], [30.6, -14.1], [28.6, -21.5], [22, -31, 1], [16, -28, 1]], [[21, -27, 1], [26.6, -11.4, 1]]),
  ...leaf([[4.6, -18, 1], [4.9, -11], [10, -5.6, 1], [15, -11], [15, -20, 1]], [[10, -20, 1], [10, -10.4, 1]]),
  ...petal([[0.8, -24, 1], [1.8, -18.7], [6.7, -17.5], [19.8, -21], [22, -26, 1], [12, -30, 1]]),
  ...petal([[20, -28, 1], [32.4, -31.6], [32.8, -39.3], [27.7, -48], [21, -49.6, 1], [14, -40, 1]]),
  ...petal([[8, -27, 1], [15.8, -24.8], [21.1, -32.4], [17.2, -37.8], [9, -39.4, 1]]),
  middle([[0, -23.4], [7.6, -27.1], [8.7, -35.7], [6, -44, 1]]),
  ...petal([[4, -44, 1], [11.9, -40.6], [18.8, -41.5], [21.7, -49.1], [14.9, -54.5], [8, -55, 1]]),
  middle([[0, -40.6], [9.2, -49], [0, -57.4]]),
];

export const itowaNiChobanBishiBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin", R, 5.6);
  const loops = stacked([{ ink: carve([plate], [drop, ...pair(curls)]) }, ...flower], white);
  c.group(() => {
    for (const ink of loops) c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
  });
};
