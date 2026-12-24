import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "ginkgo";
const white = 2;
const heart = 12.4;
const lower = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [x, -y, corner]);
const below = (loop: Region): Region => loop.map((piece) => rotated(mirrored(piece), Math.PI));

const stem: Mark[] = [[7, 10, 1], [13.6, 25], [16.8, 37], [17, 47], [14, 59, 1]];
const seam: Mark[] = [...stem.slice(0, -1), [14, 59], [11.7, 65, 1]];
const upperRun: Mark[] = [
  ...stem, [21, 58.2], [27.4, 55], [30.4, 50, 1], [36.6, 48.6], [41.4, 44.6], [43.8, 39, 1], [49.6, 36.6], [54, 32.4], [56.6, 27, 1],
  [63.4, 25.8], [69.8, 21.6], [74.4, 13, 1], [82, 11.6], [89.6, 7.2], [95.8, 0, 1],
];
const leafEdge = smoothRun([...upperRun, ...lower(upperRun.slice(0, -1)).reverse()]);
const vein: Mark[] = [[8, 2.4, 1], [30, 7.9], [45, 13], [51, 16.4, 1]];
const shortVein: Mark[] = [[8, 5, 1], [21.4, 20], [27.4, 30], [30.4, 38, 1]];
const middleVein: Mark[] = [[8, 0, 1], [74, 0, 1]];
const cleft = (up: number): Region[] => [disc([53, 24.2 * up], 3.5), ...stripRun([[53, 24.2 * up, 1], [60.2, 29.8 * up, 1]], white)];
const leaf = carve([leafEdge], [
  disc([0, 0], heart + white), ...stripRun(seam, white), ...stripRun(lower(seam), white), ...cleft(1), ...cleft(-1),
  ...[vein, lower(vein), shortVein, lower(shortVein), middleVein].flatMap((marks) => {
    const [x, y] = marks[marks.length - 1];
    return [...stripRun(marks, white), disc([x, y], white / 2)];
  }),
]);
const tendril = carve([smoothRun([
  ...stem, [10.8, 63], [6, 65], [1, 64, 1], [1, 56, 1], [5.6, 55.4], [10, 51.6], [12, 43], [10.8, 30.5], [3, 9, 1],
])], [disc([0, 0], heart + white), ...stripRun(seam, white)]);

export const tsuruIchoBishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill(motif, toPath(leaf, { k: 1 }), "evenodd");
    c.fill(motif, toPath(leaf.map((loop) => loop.map(mirrored)), { k: 1 }), "evenodd");
    for (const loops of [tendril, tendril.map((loop) => loop.map(mirrored))]) {
      c.fill(motif, toPath(loops, { k: 1 }));
      c.fill(motif, toPath(loops.map(below), { k: 1 }));
    }
    c.fill(motif, toPath([disc([0, 0], heart)], { k: 1 }));
  });
};
