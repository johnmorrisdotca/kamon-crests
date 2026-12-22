import type { Mark } from "../../construct/smooth-run.ts";

const marks: readonly Mark[] = [
  [-4, 0], [26, 44], [6, 138, 1], [27, 184], [52, 228, 1], [3, 207], [-44, 190, 1], [-4, 86, 1], [-74, 121, 1], [-48, 38],
];

/** The bent leg of the side-view butterflies in frames 33 and 34: a thigh, a knee, a thin shin and a pointed foot, from the knee's top at (x, y). */
export const choLeg = (x: number, y: number, scale: number): Mark[] => marks.map(([dx, dy, corner]) => [x + dx * scale, y + dy * scale, corner]);
