import { RING_GAP, RING_WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";

const motif = "peony";
const foot = 85.4;
const k = (R - RING_WEIGHT["ring-medium"] - RING_GAP) / foot;
const white = 1.8 / k;
const both = (half: readonly Mark[]): Region => smoothRun([...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()]);
const line = (marks: readonly Mark[]): Region[] => [...stripRun(marks, white), ...[marks[0], marks[marks.length - 1]].map(([x, y]) => disc([x, y], white / 2))];
const pair = (ink: Region[], edge: Region): Part[] => [{ ink, edge }, { ink: ink.map((loop) => loop.map(mirrored)), edge: edge.map(mirrored) }];
const petal = (marks: readonly Mark[]): Part[] => pair([smoothRun(marks)], smoothRun(marks));

const leaf = smoothRun([
  [13.6, -43, 1], [15.6, -29], [20.4, -13], [27.2, -1], [37.2, 9.2, 1], [42.2, 5.6], [46.4, 1, 1], [53, 9.4], [61, 16.6], [69, 22.6], [77.4, 28, 1],
  [77.6, 14], [73.8, 0.6], [68.4, -11.4], [62, -20.4, 1], [71, -20.2], [81.8, -20.6, 1], [75.4, -28.4], [65.4, -37.6], [53, -45.2], [38, -50.2], [15.2, -53.2, 1],
]);
const veins = [
  line([[14, -46.4, 1], [30, -32.8], [47.6, -14.6], [60, 0.8], [71.4, 19, 1]]),
  line([[29, -33.6, 1], [30.8, -20.4], [34, -9.6], [37.6, -0.6, 1]]),
  line([[29, -33.6, 1], [40, -35.6], [52, -34.4], [66, -28.6, 1]]),
  line([[47.6, -14.6, 1], [50, -5], [53, 3.6, 1]]),
  line([[47.6, -14.6, 1], [54, -13.6], [60.6, -11.6, 1]]),
].flat();
const stem = both([[0, 12, 1], [5.8, 12, 1], [5.8, -46.4, 1], [10.6, -45], [17, -41.4, 1], [18.8, -51.8, 1], [11, -55.4], [6.6, -60.4, 1], [6.8, -74], [7.6, -84.6, 1], [0, -foot]]);
const front = both([[0, 40.2], [5.8, 38.8], [10, 34.2], [12.6, 29.4, 1], [17.4, 27.8], [21.6, 23.6], [23.6, 17.6], [22, 10.8], [17.6, 6.2], [10.4, 3.2], [0, 2.2]]);

const parts: Part[] = [
  { ink: [stem] },
  ...pair(carve([leaf], veins), leaf),
  ...petal([[0.9, 38, 1], [0.9, 50, 1], [5, 58.8], [11.4, 66.6, 1], [15.4, 74.6], [21.6, 78.6], [28.6, 77.4], [33.6, 72.4], [35.8, 69.2, 1], [43, 67.6], [48.8, 62], [51.6, 52, 1], [30, 36, 1]]),
  ...petal([[24, 40, 1], [27, 47.6], [32, 53.4], [39, 55.8], [46, 54.4], [51.6, 52, 1], [58.4, 53.8], [64.8, 50.8], [67.6, 44.2], [67.2, 38.4], [68, 32], [66, 25.4], [60.6, 20.4], [52, 17.8], [36, 17.8, 1]]),
  ...petal([[3, 38, 1], [7, 42.6], [12.4, 45.6], [19, 47], [25.6, 45.4, 1], [33, 46], [39.6, 44], [42.4, 38.4], [41.2, 30.6, 1], [42.2, 23.4], [40.6, 16.4], [35.6, 11.6], [28, 9.8], [18, 9, 1]]),
  { ink: [front], edge: front },
];

export const maruNiHashikiEdaBotanBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-medium");
  c.group(() => {
    for (const loops of stacked(parts, white)) c.fill(motif, toPath(loops, { k }), "evenodd");
  });
};
