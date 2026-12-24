import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, toPath, vsub, vunit } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";

const noshi = "noshi";
const buds = "paulownia";
const white = 2;
const placing = { k: 0.99, at: [0, 0] as V };

const both = (half: readonly Mark[]): Mark[] => [...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()];
const flip = (loops: readonly Region[]): Region[] => loops.map((loop) => loop.map(mirrored));
const part = (marks: readonly Mark[]): Part => {
  const loop = smoothRun(marks);
  return { ink: [loop], edge: loop };
};

/** The marks of a tip rounded to `r` where the edges from `a` and to `b` would meet at `q`. */
const tip = (a: V, q: V, b: V, r: number): Mark[] => {
  const [u, w] = [vunit(vsub(a, q)), vunit(vsub(b, q))];
  const half = Math.acos(u[0] * w[0] + u[1] * w[1]) / 2;
  const middle = vunit([u[0] + w[0], u[1] + w[1]]);
  const [along, deep] = [r / Math.tan(half), r / Math.sin(half) - r];
  return [[q[0] + u[0] * along, q[1] + u[1] * along, 1], [q[0] + middle[0] * deep, q[1] + middle[1] * deep], [q[0] + w[0] * along, q[1] + w[1] * along, 1]];
};

// The bundle: the middle strip, the three beside it and the two that lie level, each from the tie outward, and the tie.
const middle = part(both([[0, 10, 1], [6, 8, 1], [14.5, -6.5], [20.4, -22], [22, -38], [19.6, -59], [12, -76.4], [0, -90, 1]]));
const first = part([[4, 8, 1], [14, 8, 1], [26, -6.6], [36, -23], [42.4, -40], [43.6, -56], ...tip([42.6, -65], [37.8, -83.4], [18, -60], 3.4), [18, -60, 1], [10, -50, 1]]);
const second = part([[12, 12, 1], [32, 8, 1], [45, -4.6], [55.4, -18], [63, -36], [66.4, -54], ...tip([66.4, -60], [64.4, -74], [42, -56.4], 3.4), [42, -56.4, 1], [30, -48, 1]]);
const third = part([[30, 10, 1], [50, 5, 1], [65, -6.6], [76.4, -20], [82.6, -33], ...tip([84, -40], [85, -52], [62, -40.6], 3.4), [62, -40.6, 1], [54, -36, 1]]);
const lower = part([[12, 14.8, 1], [36, 15.6], [60, 13.6], [86, 8.4, 1], [87.6, -9, 1], [72, -3.4], [54, 2.4], [12, 7.4, 1]]);
const upper = part([[8, 17, 1], [30, 25.6], [52, 29.6], [84, 28.8, 1], [86, 17, 1], [66, 20.4], [40, 19.4], [8, 13, 1]]);
const tie = part([[-16, 4.6, 1], [-16, 20, 1], [16, 20, 1], [16, 4.6, 1]]);
const fold: Mark[] = [[0, 4, 1], [6.6, -10], [8.6, -25], [7, -42], [0, -59, 1]];

// The buds: one shape, standing on the end of its stem.
const bud = both([[0, 0], [6.6, 5.4], [8.4, 12.6], [6, 19.4], [0, 22]]);
const placed = (marks: readonly Mark[], to: V, turn: number, k = 1): Mark[] => {
  const [s, c] = [Math.sin((turn * Math.PI) / 180) * k, Math.cos((turn * Math.PI) / 180) * k];
  return marks.map(([x, y, corner]) => [to[0] + x * c + y * s, to[1] - x * s + y * c, corner]);
};
const line = 2.4;
/** A stalk standing at `x` from `foot`, with a pair of buds at each height of `pairs` and one at the top, `head`. */
const stalk = (x: number, foot: number, pairs: readonly number[], head: number): Region[] => carve([
  ...stripRun([[x, foot, 1], [x, head + 2, 1]], line),
  smoothRun(placed(bud, [x, head], 0, 1.06)),
  ...pairs.flatMap((y) => [1, -1].flatMap((side) => [
    ...stripRun([[x, y, 1], [x + side * 13, y + 7.4, 1]], line),
    smoothRun(placed(bud, [x + side * 11.4, y + 6.4], side * 50)),
  ])),
], []);

export const noshiGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const side = stacked([third, second, upper, lower, first, middle, tie], white);
  const front = carve(side[5], [...stripRun(fold, white), ...flip(stripRun(fold, white)), ...stripRun([[0, -58, 1], [0, -92, 1]], white)]);
  const block = carve(tie.ink, [-8, 0, 8].flatMap((x) => stripRun([[x, 0, 1], [x, 24, 1]], white)));
  const [spray] = stacked([{ ink: stalk(64.6, 22, [38], 54) }, upper], white);
  const [spike] = stacked([{ ink: stalk(0, 14, [31.6, 52], 67) }, tie], white);
  c.group(() => {
    c.fill(noshi, toPath([...front, ...block], placing), "evenodd");
    for (const strip of side.slice(0, 5)) c.fill(noshi, toPath([...strip, ...flip(strip)], placing), "evenodd");
    c.fill(buds, toPath(spike, placing), "evenodd");
    c.fill(buds, toPath([...spray, ...flip(spray)], placing), "evenodd");
  });
};
