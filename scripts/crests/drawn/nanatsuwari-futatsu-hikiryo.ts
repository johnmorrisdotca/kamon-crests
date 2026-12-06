// Two bars in a ring, divided in seven, 七つ割り二つ引両, struck from its cell in the 1892 crest book (frame 43, left page, row 4,
// third column from the right): a broad ring a seventh of the whole across, and two level bars across the round inside it.
//
// The frame: the ring's centre at (0, 0), x to the right, y up, in the page's own units. Every compass width is a whole number.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { arcTo, carve, disc, seg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };

/** The ring's outer and inner edges. */
const OUTER: Circle = { c: [0, 0], r: 96 };
const INNER: Circle = { c: [0, 0], r: 69 };
/** Each bar lies between these two heights, above and below the level line through the centre. */
const NEAR = 14;
const FAR = 46;

/** The two ends of the level line at a given height, on the ring's outer edge. */
const across = (height: number): [V, V] => {
  const half = Math.sqrt(OUTER.r * OUTER.r - height * height);

  return [[-half, height], [half, height]];
};
/** A bar: the band between two level lines, run out under the ring to its outer edge so that no seam shows where bar and ring meet. */
const bar = (low: number, high: number): Region => {
  const [lowLeft, lowRight] = across(low);
  const [highLeft, highRight] = across(high);

  return [seg(lowLeft, lowRight), arcTo(OUTER, lowRight, highRight, true), seg(highRight, highLeft), arcTo(OUTER, highLeft, lowLeft, true)];
};

/** Strikes the ring's two edges and inks the ring, then inks the two bars, each between two level lines. */
export const nanatsuwariFutatsuHikiryoBuild = (c: Builder): void => {
  c.guideCircle(C0, OUTER.r);
  c.guideCircle(C0, INNER.r);
  c.fill("frame", toPath(carve([disc(OUTER.c, OUTER.r)], [disc(INNER.c, INNER.r)]), PLACING));
  c.fill("line", toPath([bar(NEAR, FAR)], PLACING));
  c.fill("line", toPath([bar(-FAR, -NEAR)], PLACING));
};
