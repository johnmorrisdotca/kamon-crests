// The heart-topped tachibana fruit of the 1891 crest book, one drawing for every crest that shows it: three white arches on its face and,
// at its foot, three white calyx marks or a three-lobed calyx laid over it. Its marks are the mean of the fruits of frames 24 and 25.
import { carve, disc, mirrored } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";

/** An outline from its right half, read from the top of the centre line to its foot. */
export const both = (half: readonly Mark[]): Region => smoothRun([...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()]);
/** A white line `w` wide with round ends. */
export const line = (marks: readonly Mark[], w: number): Region[] => [...stripRun(marks, w), ...[marks[0], marks[marks.length - 1]].map(([x, y]) => disc([x, y], w / 2))];
/** Shapes with their mirror images. */
export const pair = (loops: readonly Region[]): Region[] => [...loops, ...loops.map((loop) => loop.map(mirrored))];

const FACE: Mark[] = [[0, 0.89, 1], [0.24, 0.965], [0.52, 1], [0.8, 0.94], [0.96, 0.8], [1, 0.62], [0.9, 0.36], [0.66, 0.15], [0.32, 0.03], [0, 0]];
const MIDDLE: Mark[] = [[-0.21, 0.36, 1], [-0.245, 0.55], [-0.2, 0.73], [0, 0.815], [0.2, 0.73], [0.245, 0.55], [0.21, 0.36, 1]];
const SIDE: Mark[] = [[0.2, 0.73, 1], [0.42, 0.815], [0.62, 0.72], [0.645, 0.53], [0.5, 0.31, 1]];
const SEED: Mark[] = [[0, 0.045, 1], [0.065, 0.13], [0, 0.215], [-0.065, 0.13]];
const SEEDS: Mark[] = [[0.1, 0.05, 1], [0.24, 0.085], [0.3, 0.19], [0.15, 0.165]];

/** The fruit `half` wide each way from the centre line, from `top` to `foot`, its white lines `w` wide; `calyx` is cut out of its foot in place of the three marks. */
export const heartFruit = (half: number, top: number, foot: number, w: number, calyx?: readonly Region[]): Part => {
  const at = (m: readonly Mark[]): Mark[] => m.map(([x, y, corner]): Mark => [x * half, foot + y * (top - foot), corner]);
  const face = both(at(FACE));
  const seeds = calyx ?? [smoothRun(at(SEED)), ...pair([smoothRun(at(SEEDS))])];
  return { ink: carve([face], [...line(at(MIDDLE), w), ...pair(line(at(SIDE), w)), ...seeds]), edge: face };
};
