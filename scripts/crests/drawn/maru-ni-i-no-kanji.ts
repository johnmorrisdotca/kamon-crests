// 丸に井の字 from frame 7 of the 1891 crest book: the outline of the brushed 井 read off the cell, corner by corner.
import type { Builder } from "../../construct/builder.ts";
import { toPath } from "../../construct/compass.ts";
import { brushOutline } from "./brush-outline.ts";
import type { BrushCorner } from "./brush-outline.ts";

/** One unit of the letter on the page: its feet and bar ends reach to the white inside the ring. */
const SIZE = 0.95;
/** Clockwise from the tip of the left stem's head, from the middle of the letter. */
const LETTER: BrushCorner[] = [
  [-48.5, 52, 1.5], [-21, 64, 6], [-5.5, 57, 3], [-9, 48.5, 8], [-7.5, 35, 1.5], [8, 36.5, 20],
  [18, 39.5, 1.5], [18, 56, 7], [7, 64.5, 1.5], [30, 72, 6], [46.5, 60.5, 3], [43, 51.5, 8],
  [43.5, 38.5, 1.5], [70.5, 40, 3], [77.5, 23.5, 14], [78, 14.5, 3.5], [71, 11.5, 5], [61, 16.5, 8],
  [45, 16, 1.5], [45, -9.5, 1.5], [66, -8, 9], [76, -23.5, 5], [70, -35.5, 2.5], [60, -32, 12],
  [45, -31.5, 1.5], [45, -55.5, 50], [37, -70.5, 1.5], [27.5, -75.5, 2], [20.5, -69, 4], [20, -34.5, 1.5],
  [-5, -36, 1.5], [-4.5, -59.5, 24], [-33, -71, 1.5], [-38.5, -69, 1.5], [-34.5, -52.5, 60], [-34, -38, 1.5],
  [-64, -39.5, 4], [-71, -32.5, 6], [-75.5, -14.5, 1.5], [-64, -17, 12], [-35, -14, 1.5], [-36, 7.5, 1.5],
  [-66.5, 4, 2.5], [-75, 28.5, 1.5], [-62, 26.5, 12], [-36, 30.5, 1.5], [-37.5, 47, 8],
];
const MIDDLE: BrushCorner[] = [
  [-6.5, 12.5, 1], [19.5, 16, 1], [19, -11, 1], [-5.5, -12.5, 1],
];

export const maruNiINoKanjiBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-medium");
  c.fill("i-no-kanji", toPath([LETTER, MIDDLE].map(brushOutline), { k: SIZE }), "evenodd");
};
