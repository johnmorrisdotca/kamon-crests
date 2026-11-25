// 大一大万大吉, in its own frame: the centre at (0, 0), x to the right, y up, and the layout circle at 96, which the farthest ink
// touches. Its pieces were read off the Wikimedia Commons picture of the crest as positions only (see the crest's `measured`).
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { seg, shortArc, toPath, vadd, vdist, vmul, vunit } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";

/**
 * Each shape is a run of loops (the outline, and a hole where it has one). A loop is its start point, then its pieces in order,
 * each ending at the point given: [x, y] is a ruled line to it, and [x, y, r] an arc to it of the circle of radius r (a whole
 * number) that bulges to the left of the way it runs when r is positive, to the right when it is negative. The last piece ends at the start.
 */
const SHAPES: readonly (readonly (readonly (readonly number[])[])[])[] = [
  // top dai
  [
    [[4.03, 71.52], [41.72, 76.42, -446], [58.61, 68.33, 26], [45.58, 65.99, 17], [4.39, 65.33, -209], [33.78, 45.58, -34], [65.44, 41.68], [47.37, 34.63, 47], [13.98, 44.15, 106], [-0.44, 56.8, 92], [-54.26, 39.03, 44], [-40.11, 41.41, 30], [-5.7, 64.3, -43], [-26.17, 62.59, -60], [-39.99, 61.18, 37], [-48.44, 69.11, 13], [-28.95, 69.01, 73], [-4.67, 71.04, -97], [-3.99, 95.74, 168], [7.12, 87.84, 12], [4.03, 71.52]],
  ],
  // ichi
  [
    [[29.3, 28.81], [13.22, 28.5, 33], [-24.53, 26.34], [-32.16, 32.53, 10], [-22.53, 32.98, 15], [21.22, 36.07], [29.3, 28.81, 9]],
  ],
  // right dai
  [
    [[43.49, 26.39], [41.52, 13.01, -76], [60.76, 15.81], [70.24, 8.9, 12], [48.36, 7.74], [41.8, 6.98], [49.46, -5.36, -14], [74.68, -14.71, -60], [76.95, -15.79], [58.55, -18.54, 15], [36.91, -3.32, 71], [8.73, -21.34, 36], [20.33, -12.85], [31.88, 5.94, -43], [11.54, 5.23, 42], [6.08, 10.54, 8], [18.1, 10.83, 20], [32.67, 12.53, -47], [33.03, 30.35], [43.49, 26.39, 12]],
  ],
  // shi
  [
    [[45.44, -20.13], [44.13, -26.8], [60.64, -26.83], [64.11, -30.21, 4], [51.89, -32.14, 20], [44.32, -33.02], [44.67, -38.42, -6], [63.92, -37.51, -86], [72.05, -42.21, 7], [48.58, -44.27, 74], [11.15, -46.23], [7.87, -41.78, 5], [22.89, -39.55, 43], [35.96, -37.99, -26], [36.21, -33.55, -5], [17.31, -32.93], [13.71, -29.52, 4], [26.51, -27.55, 17], [36.03, -27.19], [35.5, -17.1, 21], [45.44, -20.13, 9]],
  ],
  // kuchi
  [
    [[61.53, -73.6], [44.8, -75.33, 33], [20.11, -74.42, 154], [14.86, -51.43, -120], [65.1, -50.83, 221], [66.83, -60.35, 6], [61.53, -73.6, -38]],
    [[26.24, -57.96], [27.46, -68.72], [52.95, -68.53, -83], [55.23, -57.75, -16], [37.08, -56.75, -42], [26.24, -57.96, -28]],
  ],
  // man
  [
    [[-0.81, -29.16], [-38.21, -32.18, -357], [-38.68, -40.94], [-6.84, -37.67], [-4.54, -49.95, 11], [-13.83, -72.1, 38], [-25.97, -73.53, 13], [-38.01, -59.54, -55], [-20.71, -65.65], [-14.87, -46.59, -20], [-40.32, -49.75, -140], [-55.37, -71.96, 68], [-61.52, -73.69], [-47.07, -33.85, -66], [-61.15, -32.51], [-63.81, -28.35, 4], [-40.75, -25.46, 80], [-14.15, -22.57, 192], [-0.81, -29.16, 53]],
  ],
  // left dai
  [
    [[-29.66, 27.08], [-31.15, 13.68], [-9.38, 16.48], [-0.79, 9.91, 11], [-12.89, 8.03, 16], [-30.44, 7.18, -51], [-21.56, -4.73, -18], [7.79, -16.26, -97], [-17.39, -16.64, 22], [-35.44, -3.61, 124], [-61.98, -21.25, 37], [-49.52, -10.51, 100], [-41.2, 5.52, -24], [-54.99, 4.22], [-64.16, 9.37, 22], [-39.44, 12.85], [-39.69, 32.24], [-29.66, 27.08, 14]],
  ],];

const loopOf = (loop: readonly (readonly number[])[]): Region => {
  const pieces: Piece[] = [];
  let from = loop[0] as V;
  for (const [x, y, r] of loop.slice(1)) {
    const to: V = [x, y];
    if (r === undefined) pieces.push(seg(from, to));
    else {
      // The centre stands on the other side of the chord from the bulge, a radius from both ends.
      const along = vunit([to[0] - from[0], to[1] - from[1]]);
      const away: V = r > 0 ? [along[1], -along[0]] : [-along[1], along[0]];
      const centre = vadd(vmul(vadd(from, to), 0.5), vmul(away, Math.sqrt(r * r - (vdist(from, to) / 2) ** 2)));
      pieces.push(shortArc({ c: centre, r: Math.abs(r) }, from, to));
    }
    from = to;
  }

  return pieces;
};

/**
 * The six characters 大一大万大吉 as the brush writes them, set in a block like 品: 大一 above, 大万 below on the left and 大吉 below
 * on the right, with no ring. Seven shapes are inked, each a stroke or a few strokes that run into one another; every edge is a
 * ruled line or an arc of a circle struck with a whole-number width.
 */
export const daiichiBuild = (c: Builder, part: string, reach: number): void => {
  const placing: Placing = { k: reach / 96 };
  c.guideCircle(C0, reach);
  for (const loops of SHAPES) c.fill(part, toPath(loops.map(loopOf), placing), loops.length > 1 ? "evenodd" : undefined);
};
