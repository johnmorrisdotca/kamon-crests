// The split four eyes in a thread ring, from frame 24 of the 1891 crest book.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, seg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";

/** A quarter's corner and the point of its half eye, on the upright line from the centre. */
const CORNER = 7;
const EYE = 66;

export const itowaNiWariYotsumeBuild = (c: Builder): void => {
  c.precision(3);
  const reach = c.ring("ring-thread") - RING_GAP;
  const rim = { c: [0, 0] as V, r: reach };
  /** Where the line at 45 degrees through a point of the upright line meets the rim. */
  const out = (from: number): V => {
    const x = (Math.sqrt(2 * reach * reach - from * from) - from) / 2;

    return [x, x + from];
  };
  const left = ([x, y]: V): V => [-x, y];
  const side = out(CORNER);
  const eye = out(EYE);
  const quarter = [arcTo(rim, side, left(side), true), seg(left(side), [0, CORNER]), seg([0, CORNER], side)];
  const half = [arcTo(rim, eye, left(eye), true), seg(left(eye), [0, EYE]), seg([0, EYE], eye)];
  const unit = carve([quarter], [half]);
  for (const turn of [0, 90, 180, 270]) c.fill("knot-eye", toPath(unit, { k: 1, turn }));
};
