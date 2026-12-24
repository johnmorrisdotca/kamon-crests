// The gathered squares from frame 23 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

/** Half the width of a rectangle and half its length; the white lines run 1 either side of a printed line. */
const WIDE = 48;
const LONG = 83;
const GAP = 1;

const box = (left: number, bottom: number, right: number, top: number): Region => {
  const corners: V[] = [[left, top], [right, top], [right, bottom], [left, bottom]];

  return corners.map((corner, i) => seg(corner, corners[(i + 1) % 4]));
};

export const yoseKakuBuild = (c: Builder): void => {
  c.precision(3);
  const half = WIDE - GAP;
  c.fill("square-frame", toPath([box(-half, -half, half, half)], { k: 1, turn: 45 }));
  for (const turn of [45, 135, 225, 315]) c.fill("square-frame", toPath([box(-half, WIDE + GAP, half, LONG)], { k: 1, turn }));
};
