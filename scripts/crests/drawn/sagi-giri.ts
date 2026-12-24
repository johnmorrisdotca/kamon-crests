import type { Builder } from "../../construct/builder.ts";
import { mirrored, toPath, vsub, vunit } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "heron";
const white = 2;
const placing = { k: 0.95, at: [0, 0] as V };

/** The marks of a feather's round end: an arc of radius `r` between the edge from `a` to `q` and the edge from `q` to `b`. */
const tip = (a: V, q: V, b: V, r: number): Mark[] => {
  const [u, w] = [vunit(vsub(a, q)), vunit(vsub(b, q))];
  const half = Math.acos(u[0] * w[0] + u[1] * w[1]) / 2;
  const middle = vunit([u[0] + w[0], u[1] + w[1]]);
  const [along, deep] = [r / Math.tan(half), r / Math.sin(half) - r];
  return [[q[0] + u[0] * along, q[1] + u[1] * along, 1], [q[0] + middle[0] * deep, q[1] + middle[1] * deep], [q[0] + w[0] * along, q[1] + w[1] * along, 1]];
};

// Half of the middle heron from the neck down: a wing, two tail feathers beside the middle one, and the middle one's half.
const half: Mark[] = [
  [8, 48], [9.4, 31], [16.4, 11.6], [31.3, -8], [41.6, -26], [45.8, -45], ...tip([45.8, -46], [45.4, -62], [30.4, -47], 4), [30.4, -47, 1],
  [31.4, -62], ...tip([31.4, -62], [27.6, -85.4], [18, -69.5], 4.6), [18, -69.5], [11.6, -59.6, 1], [9.6, -72], ...tip([9.6, -72], [0, -92], [-9.6, -72], 5).slice(0, 1),
];
const left = half.map(([x, y, corner]): Mark => [-x, y, corner]).reverse();
// Its head, seen from the side: the crest to the right, the beak to the left.
const middle = smoothRun([[23.6, 84.6, 1], [13, 70.6], ...half, [0, -85.4], ...left, [-9, 60, 1], [-17, 61.6], [-25, 65.4, 1], [-10, 71.8], [8, 78.4]]);
// The heron behind it on the right, with its beak to the right.
const side = smoothRun([
  [39.6, 62, 1], [50, 50], [62, 45], [78, 43.4, 1], [73.4, 38], [66, 35], [56, 34.6, 1], [53.6, 22], [50, 11.4], [53, 5.2], [62, 4.4], [79, 3.6], [90.6, -4],
  ...tip([91.6, -5], [96, -18], [84.6, -14.4], 2.8), [84.6, -14.4, 1],
  [91, -25], ...tip([91, -25], [94.6, -44], [80.6, -36], 3.2), [80.6, -36, 1],
  [85, -48], ...tip([85, -48], [85.4, -69], [66, -51.6], 4), [66, -51.6, 1],
  [67, -57.6], ...tip([67, -57.6], [64.4, -72], [51, -53], 4), [51, -53, 1],
  [50.6, -57], ...tip([50.6, -57], [48, -67], [39, -56], 3), [39, -56, 1], [30, -40, 1], [8, 4, 1], [25, 12], [38, 20], [43.2, 30], [40.6, 42], [37.8, 52],
]);

export const sagiGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const [behind, front] = stacked([{ ink: [side] }, { ink: [middle], edge: middle }], white);
  const [mirror] = stacked([{ ink: [side.map(mirrored)] }, { ink: [middle], edge: middle }], white);
  c.group(() => {
    for (const heron of [front, behind, mirror]) c.fill(motif, toPath(heron, placing), "evenodd");
  });
};
