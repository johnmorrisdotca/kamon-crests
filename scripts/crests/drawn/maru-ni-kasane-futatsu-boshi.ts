import { clockwiseOutline } from "../library/layers.ts";
import { RING_GAP, WEIGHT, type Builder } from "../../construct/builder.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";

export const maruNiKasaneFutatsuBoshiBuild = (c: Builder): void => {
  const reach = c.ring("ring-medium") - RING_GAP;
  const radius = reach * 0.545;
  const offset = reach - radius;
  c.precision(3);
  const left = carve([disc([-offset, 0], radius)], [disc([offset, 0], radius + WEIGHT.thread)]);
  c.fill("star", toPath(left.map(clockwiseOutline), { k: 1 }));
  c.fill("star", toPath([disc([offset, 0], radius)].map(clockwiseOutline), { k: 1 }));
};
