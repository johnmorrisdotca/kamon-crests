import type { Builder } from "../../construct/builder.ts";
import { mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";

const motif = "paulownia";
const white = 2;
const placing = { k: 1, at: [0, 0] as V };

const both = (half: readonly Mark[]): Mark[] => [...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()];

// The three leaves in one outline.
const leaves = smoothRun(both([
  [0, 43.4], [33, 40], [62, 27.6], [82, 12.4], [93, -3], [96, -18], [92, -34.6], [78, -50], [50, -58, 1], [38.4, -73.6], [20.6, -84], [0, -86.6],
]));
const middleBud = smoothRun(both([[0, 87.4, 1], [9.4, 78.4], [20, 68.8], [29, 57], [33, 40, 1], [0, 20, 1]]));
const sideBud = smoothRun([
  [76, 57, 1], [58.4, 50.6], [42, 39.4, 1], [50, 10, 1], [83, 14, 1], [86.4, 29], [82, 45],
]);
// A drop from its tip down. The three drops are this one line.
const drop: Mark[] = both([[0, -2, 1], [4.7, -24.6], [5.5, -29.6], [3.9, -33.8], [0, -35.4]]);
const placed = (to: V, turn: number): Region => {
  const [s, c] = [Math.sin((turn * Math.PI) / 180), Math.cos((turn * Math.PI) / 180)];
  return smoothRun(drop.map(([x, y, corner]) => [to[0] + x * c - y * s, to[1] + x * s + y * c, corner]));
};

export const rikyuGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const front: Part = { ink: [leaves], edge: leaves };
  const [middle] = stacked([{ ink: [middleBud] }, front], white);
  const [side] = stacked([{ ink: [sideBud] }, front], white);
  const drops = [placed([0, 18], 0), placed([18.4, 17], 52), placed([-18.4, 17], -52)].map((loop): Part => ({ ink: [loop], edge: loop }));
  c.group(() => {
    c.fill(motif, toPath(stacked([{ ink: [leaves] }, ...drops], white).flat(), placing), "evenodd");
    c.fill(motif, toPath(middle, placing), "evenodd");
    c.fill(motif, toPath(side, placing), "evenodd");
    c.fill(motif, toPath(side.map((loop) => loop.map(mirrored)), placing), "evenodd");
  });
};
