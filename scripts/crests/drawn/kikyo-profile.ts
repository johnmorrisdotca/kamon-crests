import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { angleOf, arcA, carve, lineLine, seg, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const placing = { k: 1 };
const TAU = 2 * Math.PI;

/** The circle through three points, and the sweep on it from the first, past the second, to the third. */
function sweep(a: V, m: V, b: V): { c: V; r: number; a0: number; a1: number } {
  const bisector = (p: V, q: V): [V, V] => {
    const mid: V = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

    return [mid, [mid[0] + q[1] - p[1], mid[1] + p[0] - q[0]]];
  };
  const c = lineLine(...bisector(a, m), ...bisector(m, b));
  const a0 = angleOf(c, a);
  const turn = (angle: number): number => (((angle - a0) % TAU) + TAU) % TAU;
  const to = turn(angleOf(c, b));

  return { c, r: vdist(c, a), a0, a1: turn(angleOf(c, m)) < to ? a0 + to : a0 + to - TAU };
}

/** A printed line's run through three points, as the edge of the ink. */
const edge = (a: V, m: V, b: V): Region[number] => {
  const s = sweep(a, m, b);

  return arcA(s.c, s.r, s.a0, s.a1);
};

/** The same run as a white line through the ink, run on by `from` and `to` units where it leaves the silhouette, to cut it clean. */
const white = (a: V, m: V, b: V, from = 0, to = 0): Region => {
  const s = sweep(a, m, b);
  const way = Math.sign(s.a1 - s.a0);

  return thickArc(s.c, s.r, WHITE, s.a0 - (way * from) / s.r, s.a1 + (way * to) / s.r);
};

const WHITE = WEIGHT.thread;

/**
 * 丸に一つ杏葉, the cell of 丸ニ一ツきやうよう: one upright harness leaf, its two front parts rising from a foot that turns to the left,
 * the flower's stamens between them, four pairs of parts behind, and a curl on a stalk at the top.
 */
export function maruNiHitotsuKikyoBuild(c: Builder): void {
  const outline: Region = [
    // The stalk and its curl.
    edge([-22, 43], [-19.5, 51], [-18, 59]),
    edge([-18, 59], [-23, 61.5], [-24.5, 66]),
    edge([-24.5, 66], [-16, 73], [-6, 70]),
    edge([-6, 70], [-1, 67], [3, 62.5]),
    // The parts on the right, from the top down.
    edge([3, 62.5], [7, 69.5], [16.5, 71]),
    edge([16.5, 71], [17.5, 63], [17, 54]),
    edge([17, 54], [25, 58], [31.5, 54]),
    edge([31.5, 54], [31.5, 45], [30, 37]),
    edge([30, 37], [37, 39], [45, 39]),
    edge([45, 39], [39.5, 29], [40.5, 8]),
    edge([40.5, 8], [49, 8], [55.5, 4.5]),
    // The right front part and the foot.
    edge([55.5, 4.5], [34, -12], [23, -30]),
    edge([23, -30], [18, -55], [9, -70.5]),
    edge([9, -70.5], [-4, -75.5], [-15, -71.5]),
    edge([-15, -71.5], [-20, -65], [-19.5, -57]),
    seg([-19.5, -57], [-13.5, -54.5]),
    // The left front part.
    edge([-13.5, -54.5], [-22, -31], [-35, -16]),
    edge([-35, -16], [-40, -12], [-45, -9.5]),
    edge([-45, -9.5], [-42.5, -5], [-35, -3.5]),
    // The parts on the left, from the bottom up.
    edge([-35, -3.5], [-45, 11], [-49, 26]),
    edge([-49, 26], [-45, 27], [-40, 26]),
    edge([-40, 26], [-46, 37], [-49.5, 50]),
    edge([-49.5, 50], [-34, 49.5], [-22, 43]),
  ];
  const lines = [
    // Between the two front parts.
    white([1, -10], [-7.5, -31], [-2, -47]),
    white([-2, -47], [-4.5, -53.5], [-13.5, -54.5], 0, 3),
    // The top of each front part.
    white([-35, -3.5], [-20, -5], [-1, -12], 3),
    white([-1, -12], [18, -4], [40.5, 8], 0, 3),
    // The flower's base.
    white([-13, -5], [1, 1], [16, -5]),
    // Between the parts behind.
    white([0, 0.5], [-1.5, 10], [-2, 21]),
    white([-40, 26], [-22, 22], [-2, 21], 3),
    white([-2, 21], [13, 29], [30, 37], 0, 3),
    white([-15.5, 22], [-7, 37], [4, 44]),
    white([4, 44], [12, 48], [17, 54], 0, 3),
    white([-22, 43], [-15, 40.5], [-10, 37.2], 3),
    white([-12.2, 38.2], [-9, 52], [3, 62.5], 0, 3),
  ];
  // The curl's inner line and the stamens.
  const curl = white([-18, 59], [-12.8, 60.5], [-11.5, 65], 3);
  const stamens = (
    [
      [[-9, -1.9], [-22, 8.5]],
      [[-6, -0.4], [-17, 14]],
      [[-3.5, 0.4], [-8.5, 17.5]],
      [[3.5, 0.9], [9.5, 19]],
      [[8.5, -0.2], [17.5, 16]],
      [[13, -2.5], [22, 9]],
    ] as [V, V][]
  ).map(([a, b]) => thickSeg(a, b, WHITE));

  c.ring("ring-medium");
  c.fill("harness-leaf", toPath(carve([outline], [...lines, curl, ...stamens]), placing), "evenodd");
}
