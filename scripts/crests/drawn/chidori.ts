// The plover, 千鳥, measured in the 1892 crest book, NDL 780550, frame 23: the lower right of the three birds in 浪に千鳥.
// The book draws it in outline, so the edge is the middle of the printed line. Eleven arcs go round the bird, each tangent to the
// next, with corners only at the beak, the tip of the wing and the tail. They stay within 0.4 of a crop pixel of the print.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, thickArc, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

/** Crop pixels, y down, to the crest's own frame: the centre of the circle round the whole bird at (0, 0), y up. */
const at = ([x, y]: V): V => [x - 235.1, 262 - y];

/** From one point to the next, and how far the arc between them bows: positive to the left of the way it is drawn. */
const OUTLINE: [V, number][] = [
  // The beak, over the head, the hollow of the neck, and the back to the tip of the wing.
  [[198.5, 212], 2.94], [[228.6, 222.3], -1.79], [[248.2, 229.6], 9.21],
  // The bite under the wing: its upper edge, a round corner, the upright edge and the corner that turns into the belly.
  [[297, 264], -2], [[269.5, 258.3], -1.97], [[261.3, 266], -0.41], [[260.7, 281.1], 2.6],
  // The belly and the hollow before the tail, then the breast and the throat back to the beak.
  [[252.5, 291.4], 2.89], [[222.9, 284.4], -5.12], [[174.5, 274.8], 2.06], [[192.8, 246.2], -5.76],
];
const body: Region = OUTLINE.map(([from, bow], i) => bowedArc(at(from), at(OUTLINE[(i + 1) % OUTLINE.length][0]), bow));

/** The legs and toes keep the width of the printed line. Each is an arc with a round end. */
const LINE = 4.4;
const limb = (from: V, to: V, bow: number): Region[] => {
  const arc = bowedArc(at(from), at(to), bow);
  if (arc.t === "L") throw new Error("A leg is an arc");

  return [thickArc(arc.c, arc.r, LINE, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1)), disc(at(from), LINE / 2 + 0.02), disc(at(to), LINE / 2 + 0.02)];
};
const feet: Region[] = [
  ...limb([222.5, 281], [242.5, 313], -3.4), ...limb([231.1, 300.8], [240.8, 304.8], 0.6),
  ...limb([247, 288.5], [262.5, 310], -3.4), ...limb([252.3, 301.5], [260.6, 303.6], 0.4),
];

/** The eye, left white. */
const EYE = disc(at([218, 225.5]), 3.2);

/** How far the bird reaches from the centre. */
const REACH = 62;

/** Draws the plover to fill the layout circle of radius `reach`. */
export const chidoriBuild = (c: Builder, reach: number, placing: Omit<Placing, "k"> = {}): void => {
  c.fill("plover", toPath(carve([body, ...feet], [EYE]), { ...placing, k: reach / REACH }));
};
