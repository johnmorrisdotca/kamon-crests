import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, moved, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "fire-bell";
const k = 0.87;
const white = 1.7 / k;
const other = ([x, y, corner]: Mark): Mark => [-x, y, corner];
const both = (half: readonly Mark[]): Region => smoothRun([...half, ...half.filter(([x]) => x !== 0).map(other).reverse()]);
const across = (half: readonly Mark[]): Region[] => stripRun([...half.slice(1).map(other).reverse(), ...half], white);
const pair = (loops: readonly Region[]): Region[] => [...loops, ...loops.map((loop) => loop.map(mirrored))];
const pairs = (at: readonly V[], r: number): Region[] => at.flatMap(([x, y]) => (x === 0 ? [disc([x, y], r)] : [disc([x, y], r), disc([-x, y], r)]));

const loop = both([[0, 89.5], [9.5, 86.4], [16, 78], [18.6, 66, 1], [11.6, 66, 1], [10, 74], [6, 79.4], [0, 81.2]]);
const knob = both([[0, 77.4], [2.4, 76], [7.4, 69.6], [7.6, 66, 1]]);
const bell = both([
  [0, 69.4, 1], [18.4, 69.2, 1], [28, 62.4], [34.6, 52], [39, 38], [42.4, 18], [45.4, 0], [50, -16], [54.2, -30], [60, -41],
  [68, -50], [79, -59], [91, -64.6, 1], [88.4, -70], [80, -75.4], [69.6, -78, 1], [66, -82.6], [58, -86.4], [49, -87.4], [43, -85.6, 1],
  [45.4, -81], [41.4, -77.8], [36.4, -78.6], [34.6, -82.6], [36.4, -86.4], [39.4, -89, 1], [35, -92], [26, -94], [16, -91, 1], [9, -94.4], [0, -95.6],
]);
const lines = [
  across([[0, 63], [8, 64], [17, 67.6], [22, 71, 1]]),
  across([[0, 49], [5.4, 49.8, 1], [10, 48.8], [15.4, 50.4, 1], [20.4, 50.4], [25.6, 53.4, 1], [30.6, 55.6], [37, 61, 1]]),
  pair([...stripRun([[4.2, 63.4, 1], [4.6, 57], [5.4, 49.8, 1]], white), ...stripRun([[10.6, 64.6, 1], [12.4, 58], [15.4, 50.4, 1]], white), ...stripRun([[16.2, 67, 1], [20, 60], [25.6, 53.4, 1]], white)]),
  across([[0, 42.6], [10, 43], [22, 45.8], [32, 50], [40, 54.6, 1]]),
  across([[0, 26.6], [18, 28.2], [31, 31.8], [46, 38, 1]]),
  across([[0, 13.6], [18, 15], [32, 18.4], [48, 23.6, 1]]),
  across([[0, 9], [18, 10.4], [32, 13.8], [48, 19, 1]]),
  across([[0, -28.2], [18, -26.8], [34, -22.8], [54, -15.4, 1]]),
  across([[0, -33], [18, -31.4], [34, -27.4], [58, -18.6, 1]]),
  across([[0, -53.6], [22, -51.4], [42, -46], [66, -37, 1]]),
  across([[0, -61], [22, -58.6], [40, -54], [57, -48], [70, -42, 1]]),
  across([[0, -85.4], [8.6, -84], [16, -81.4, 1], [24.2, -82.6, 1], [25.6, -76.4], [30.2, -71.3], [38.6, -69.2], [47.4, -71], [54, -75.4, 1],
    [64.6, -69.6], [76.4, -65.6, 1], [67, -60.4], [58.4, -54], [53.2, -49.1, 1]]),
  pair(stripRun([[57, -28, 1], [47, -30.2], [41, -33.4], [34, -36.4], [28, -41], [23, -45.6], [20.4, -51.6, 1]], white)),
  pair(stripRun([[60, -32.6, 1], [49, -35.6], [40, -39.4], [33, -44.4], [27.6, -50.3, 1]], white)),
  across([[0, -42.8], [10, -41.8], [19, -37], [23.2, -30.4, 1]]),
  across([[0, -38.6], [8, -37.8], [16, -31.9, 1]]),
  pair(stripRun([[5.4, -32.6, 1], [5, -38.4, 1]], white)),
].flat();
const beads = pairs([[6.6, 42.8], [20, 45.2]], 2.3);
const dots = pairs([[0, 34.6], [7.5, 34.9], [14.9, 35.8], [22.2, 37.4], [29.2, 39.7]], 1.9);
const studs = pairs([[0, 2], [0, -8.6], [0, -19.2], [16.6, 3.2], [17.2, -7.4], [18, -18], [31.8, 6.4], [33, -4.2], [35, -14.4]], 3.4);

const lift = (loops: readonly Region[]): Region[] => loops.map((run) => run.map((piece) => moved(piece, [0, 3])));

export const yukiwaGataHanshoBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill(motif, toPath(lift(carve([bell, loop, knob], [...lines, ...beads, ...dots, ...studs])), { k }), "evenodd");
  });
};
