import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";

const bellflower = "bellflower";
const buds = "paulownia";
const white = 2;
const placing = { k: 1, at: [0, 0] as V };
const heart: V = [0, 18.8];

const both = (half: readonly Mark[]): Mark[] => [...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()];
const flip = (loops: readonly Region[]): Region[] => loops.map((loop) => loop.map(mirrored));
/** The point `out` from the flower's middle, `turn` degrees round from the right. */
const from = (turn: number, out: number): V => [heart[0] + Math.cos((turn * Math.PI) / 180) * out, heart[1] + Math.sin((turn * Math.PI) / 180) * out];

// The flower's outline: half of the lower petal and the petal on the right, to its top beside the middle.
const outline = smoothRun(both([
  [0, 18.8, 1], [9.4, 27, 1], [27.5, 36.4], [45, 40], [61, 39.4], [76, 34.6], [87, 24], [93, 9], [95, -8], [96, -27, 1], [79, -33.4], [61, -37], [46, -36.6, 1],
  [41, -52.4], [26.6, -66.8], [0, -88.4, 1],
]));
// The white line inside each petal, from the ring round the middle and back to it.
const lowerHalf: Mark[] = [[...from(-62, 11), 1], [15.4, -1], [23, -13.5], [26, -28], [21.6, -41]];
const lowerLine: Mark[] = [...lowerHalf, [0, -63, 1], ...lowerHalf.map(([x, y, corner]): Mark => [-x, y, corner]).reverse()];
const sideLine: Mark[] = [
  [...from(16, 11), 1], [30, 27], [45, 29.4], [58.6, 27], [69.4, 16.4], [74.6, 2], [77, -14.4, 1], [58, -18.6], [43, -16], [33.6, -7.6], [24, 2.4], [...from(-28, 11), 1],
];
const drop = (turn: number): Region => {
  const [a, b] = [(turn * Math.PI) / 180, heart];
  const at = (along: number, across: number, corner?: 1): Mark => [b[0] + Math.cos(a) * along - Math.sin(a) * across, b[1] + Math.sin(a) * along + Math.cos(a) * across, corner];
  return smoothRun([at(9, 1.4, 1), at(39.3, 3.6, 1), at(43.2, 0), at(39.3, -3.6, 1), at(9, -1.4, 1)]);
};

// The buds on their stalks, measured from the stalk each group stands on.
const stem = 1.6;
const inner = stem + white + 0.1;
const stalk = (x: number, foot: number, head: number): Region => smoothRun([[x - stem, foot, 1], [x - stem, head, 1], [x + stem, head, 1], [x + stem, foot, 1]]);
const tall: Mark[] = [[inner, 50, 1], [inner, 75, 1], [16.8, 86.6], [26.4, 82], [30, 73], [27, 62], [20, 50, 1]];
const low: Mark[] = [[inner, 20, 1], [inner, 53, 1], [10.6, 57.6], [19, 60], [27.6, 57], [31.4, 49], [30.6, 39], [27, 30, 1], [20, 20, 1]];
const round: Mark[] = [[inner, 20, 1], [inner, 57, 1], [9, 61], [15.6, 62], [23, 58], [25.6, 49.6], [21.6, 40], [12, 30, 1]];
const loop = (marks: readonly Mark[], x: number, side: number): Region => smoothRun(marks.map(([a, b, corner]): Mark => [x + side * a, b, corner]));
/** A pair of buds, one on each side of the stalk at `x`. */
const pair = (marks: readonly Mark[], x: number): Region[] => [loop(marks, x, 1), loop(marks, x, -1)];
/** Parts from back to front, the flower last, each shape in front leaving a white line round it. */
const behind = (flower: Region, ...layers: Region[][]): Region[] =>
  stacked([...layers.flatMap((loops): Part[] => loops.map((ink) => ({ ink: [ink], edge: ink }))), ...[flower, disc(heart, 10)].map((ink): Part => ({ ink: [ink], edge: ink }))], white).slice(0, -2).flat();

export const kikyoGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const right = [...stripRun(sideLine, white), drop(-14)];
  const petals = carve([outline], [disc(heart, 12), ...stripRun(lowerLine, white), drop(-90), ...right, ...flip(right)]);
  const group = behind(outline, carve([stalk(61, 20, 70), disc([61, 73.4], 13)], []), pair(round, 61));
  c.group(() => {
    c.fill(bellflower, toPath([...petals, disc(heart, 10)], placing), "evenodd");
    c.fill(buds, toPath(behind(outline, [stalk(0, 20, 76)], pair(tall, 0), pair(low, 0)), placing), "evenodd");
    c.fill(buds, toPath(group, placing), "evenodd");
    c.fill(buds, toPath(flip(group), placing), "evenodd");
  });
};
