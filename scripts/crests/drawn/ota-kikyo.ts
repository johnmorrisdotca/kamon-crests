import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { carve, circleThrough, disc, mirrored, reversed, shortArc, toPath, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";

const lens = (from: number, to: number, radius: number): Region => {
  const foot: V = [0, from];
  const tip: V = [0, to];
  const side = shortArc(circleThrough(foot, tip, radius, [radius, (from + to) / 2]), foot, tip);
  return [side, mirrored(reversed(side))];
};

export const otaKikyoBuild = (c: Builder): void => {
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  const petal = carve([lens(7, reach, 45)], [
    disc([0, 0], 11.5), thickSeg([0, 9], [0, 32], 4), disc([0, 32], 2),
  ]);
  c.guideCircle(C0, reach);
  c.guideCircle(C0, 11.5);
  c.guideSpokes(5);
  for (let i = 0; i < 5; i += 1) c.fill("bellflower", toPath(petal.map(clockwiseOutline), { k: 1, turn: 72 * i }));
  c.fill("bellflower", toPath([disc([0, 0], 10)].map(clockwiseOutline), { k: 1 }));
};
