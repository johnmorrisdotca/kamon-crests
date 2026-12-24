// The two zigzag mountain paths laid across a thin ring in frame 29 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { arcTo, lineCircle, nearest, seg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";

const RING: Circle = { c: [0, 0], r: R - WEIGHT.thread / 2 };
const FOLDS: V[] = [[-56, -2], [-30, -15], [0, 0], [30, -15], [56, -2]];
const FALL = 0.5;

/** The corners of the zigzag at one height, from the ring on the left to the ring on the right. */
const zigzag = (height: number): V[] => {
  const folds = FOLDS.map(([x, y]): V => [x, y + height]);
  const end = (from: V, side: number): V => nearest(lineCircle(from, [from[0] + side, from[1] - FALL], RING.c, RING.r), [side * R, from[1]]);

  return [end(folds[0], -1), ...folds, end(folds[folds.length - 1], 1)];
};
const run = (points: V[]): Region => points.slice(1).map((to, i) => seg(points[i], to));

const band = (high: number, low: number): Region => {
  const top = zigzag(high);
  const foot = zigzag(low).reverse();

  return [...run(top), arcTo(RING, top[top.length - 1], foot[0], false), ...run(foot), arcTo(RING, foot[foot.length - 1], top[0], false)];
};

export const itowaNiKasaneYamamichiBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thread");
  c.fill("mountain-path", toPath([band(25.5, -4.2)], { k: 1 }));
  c.fill("mountain-path", toPath([band(-6.9, -13)], { k: 1 }));
};
