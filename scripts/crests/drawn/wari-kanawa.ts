// 丸に割り金輪: the halves of two rings, crossing back to back inside a ring. Measured from frame 18 of the 1891 crest book.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, inside, thickArc, toPath } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";

const BAND = 15;
const WHITE = 2.6;
const RADIUS = 92;

export const maruNiWariKanawaBuild = (c: Builder): void => {
  c.precision(3);
  const field = disc([0, 0], c.ring("ring-medium", R, BAND) - RING_GAP);
  const away = RADIUS - (BAND + WHITE) / 2;
  const half = thickArc([away, 0], RADIUS, BAND, 118 * DEG, 242 * DEG);
  // The other half, a white line wider, where it lies on top: below the middle.
  const over = thickArc([-away, 0], RADIUS, BAND + 2 * WHITE, -62 * DEG, -0.2 * DEG);
  const seen = carveWhere([...half, ...field, ...over], (point) => inside(half, point) && inside(field, point) && !inside(over, point));
  for (const turn of [0, 180]) c.fill("linked-rings", toPath(seen, { k: 1, turn }));
};
