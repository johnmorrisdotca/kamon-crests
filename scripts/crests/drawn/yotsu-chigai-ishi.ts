// Four interlocked paving stones from frame 8 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { seg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";

/** A stone is 84 square, its edges 1 from the middle of the white lines. */
const GAP = 1;
const NEAR = 42;
const FAR = 85;

/** One stone as it shows, a square less the quarter its neighbour covers, with the sides level; a turn of 45 degrees stands it on its corner. */
const stone: V[] = [[-FAR, -NEAR], [-FAR, NEAR], [-GAP, NEAR], [-GAP, GAP], [-NEAR - 2 * GAP, GAP], [-NEAR - 2 * GAP, -NEAR]];

export const yotsuChigaiIshiBuild = (c: Builder): void => {
  c.precision(3);
  const edges = stone.map((point, i) => seg(point, stone[(i + 1) % stone.length]));
  for (const turn of [45, 135, 225, 315]) c.fill("paving-square", toPath([edges], { k: 1, turn }));
};
