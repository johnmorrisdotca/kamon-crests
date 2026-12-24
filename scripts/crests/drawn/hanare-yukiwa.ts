// The snow ring with its round opening left open, from frame 15 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleCircle, disc, nearest, onCircle, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const BUMPS = 18;
const BUMP = 20;
const STEP = (360 / BUMPS) * DEG;
const OPENING = 61;
const DROP = 6.5;
const DROP_REACH = 84.6;

const bump = (i: number): Circle => ({ c: onCircle([0, 0], R - BUMP, Math.PI / 2 + i * STEP), r: BUMP });
/** Where one bump meets the next: the crossing of the two circles further from the middle. */
const notch = (i: number): V => {
  const [a, b] = [bump(i), bump(i + 1)];

  return nearest(circleCircle(a.c, a.r, b.c, b.r), onCircle([0, 0], R, Math.PI / 2 + (i + 0.5) * STEP));
};

export const hanareYukiwaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const rim: Region = Array.from({ length: BUMPS }, (_, i) => arcTo(bump(i), notch(i - 1), notch(i), true));
  const drops = Array.from({ length: BUMPS / 3 }, (_, i) => disc(onCircle([0, 0], DROP_REACH, i * 60 * DEG), DROP));
  c.fill("snow-ring", toPath(carve([rim], [disc([0, 0], OPENING), ...drops]), { k: 1 }), "evenodd");
};
