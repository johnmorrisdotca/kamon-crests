import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, moved, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "feather-brush";
const k = 0.93;
const white = 1.8 / k;
const cord = 2.8;

const brush = smoothRun([
  [-61.3, -44, 1], [-57.6, -32.5], [-53, -20.2], [-48, -8.6], [-42, 2.8], [-31, 15.8], [-15, 29.8], [1, 41.4], [18, 52.2], [37, 60.8], [56, 67.2],
  [69, 70.2], [77.6, 70.6], [82.8, 68], [84.4, 63.8], [81.8, 59.4], [75, 56.5, 1], [77.1, 51.6], [75.8, 46.6], [71.6, 42.2, 1], [75.4, 37.6], [74.6, 31.8], [69, 27, 1],
  [72.2, 22.4], [70.4, 17], [64, 12.4, 1], [65.4, 7.8], [63.4, 3.6], [58.5, 0, 1], [58.4, -4.2], [55.4, -7.6], [50, -8.6], [38, -8.8], [26, -9.8],
  [13, -12.6], [0, -17.6], [-16, -26.2], [-32, -36.8], [-47, -48.2, 1], [-54, -54, 1],
]);
const inner = [
  [[-9.8, 18.4, 1], [10.4, 36.2], [45.7, 51], [80, 57, 1]],
  [[23.8, 30.4, 1], [52.8, 39.7], [76, 42.5, 1]],
  [[25.4, 19.6, 1], [46.7, 26.1], [71, 27, 1]],
  [[26.2, 10, 1], [46.2, 13.7], [66, 12.2, 1]],
  [[28.6, 2.4, 1], [43, 3.9], [60.4, -0.4, 1]],
  [[18.2, 40.4, 1], [22.4, 35.2], [23.8, 30.4, 1], [26, 24.8], [25.4, 19.6, 1], [27.2, 14.8], [26.2, 10, 1], [29, 6.4],
  [28.6, 2.4, 1], [33.4, -2.8], [34.8, -10.4, 1]],
  [[-5.5, 16.3, 1], [9.7, 25.3], [23.8, 30.4, 1]],
  [[-3, 6.8, 1], [13.1, 17.5], [25.4, 19.6, 1]],
  [[1.5, 1, 1], [9.6, 7], [17.8, 9.9], [26.2, 10, 1]],
  [[9, -5.6, 1], [14.4, -0.5], [21.1, 2.2], [28.6, 2.4, 1]],
  [[-14.6, 33.4, 1], [-10.4, 25.4], [-9.8, 18.4, 1], [-5.5, 16.3, 1], [-3, 12], [-3, 6.8, 1], [0.6, 4.8], [1.5, 1, 1], [6.4, -1.4],
  [9, -5.6, 1], [12, -8.4], [13, -13, 1]],
  [[-26, 11.6, 1], [-17.6, 16.2], [-9.8, 18.4, 1]],
  [[-24.2, 1.6, 1], [-14.6, 6], [-3, 6.8, 1]],
  [[-17.6, -8.2, 1], [-8.8, -1.8], [1.5, 1, 1]],
  [[-8.6, -10.9, 1], [-0.4, -6.8], [9, -5.6, 1]],
  [[-30, 18.4, 1], [-25.9, 12.1], [-24.4, 5.9], [-24.4, -8.4, 1], [-15.4, -8.7], [-6.2, -12.2], [2.6, -18.6, 1]],
  [[-24.4, -8.4, 1], [-31.4, -13], [-38, -20.8], [-44.4, -31], [-52, -47, 1]],
] satisfies Mark[][];
const hub: V = [-55.5, -51.5];
const knob = disc(hub, 8.2);
const cords: Mark[][] = [
  [[-49, -52.2, 1], [-40.1, -48.9], [-36.4, -49.4], [-30.8, -52.7], [-18.7, -55], [-3.2, -52.6, 1]],
  [[-49, -52.8, 1], [-40.3, -56.6], [-36.8, -56.4], [-29.8, -51.9], [-17.8, -46], [-3.2, -44.8, 1]],
];

const end = (marks: readonly Mark[]): V => {
  const [x, y] = marks[marks.length - 1];
  return [x, y];
};
const settle = (loops: readonly Region[]): Region[] => loops.map((run) => run.map((piece) => moved(piece, [0, -5])));
const flip = (loops: readonly Region[]): Region[] => loops.map((run) => run.map(mirrored));

export const chigaiHabokiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = carve([brush], inner.flatMap((marks) => stripRun(marks, white)));
  const string = carve(cords.flatMap((marks) => [...stripRun(marks, cord), disc(end(marks), cord / 2)]), []);
  const parts = [{ ink: flip(ink) }, { ink, edge: brush }, { ink: [...string, ...flip(string)] }, { ink: [knob], edge: knob }, { ink: flip([knob]), edge: knob.map(mirrored) }];
  c.group(() => {
    for (const loops of stacked(parts, white)) c.fill(motif, toPath(settle(loops), { k }), "evenodd");
  });
};
