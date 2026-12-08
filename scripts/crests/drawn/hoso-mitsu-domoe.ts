// 細三ッともゑ, frame 11, right page, first row, third column from the right.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { bowedArc, reversedRun, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

// The centre of the two framing circles in the cell, and the outline of the upper comma.
const at = ([x, y]: V): V => [x - 166, 175 - y];
type Station = [x: number, y: number, bow?: number];

const edge: Station[] = [
  [129, 148, -7], [163, 165, -11], [190, 141, -10], [168, 110, -7],
  [110, 111, -6], [76, 145, -4], [67, 182, -2], [72, 222, -5],
  [102, 263, -6], [159, 289, -5], [216, 286, -4], [261, 255, 3],
  [214, 280, 4], [157, 281, 4], [112, 258, 4], [91, 218, 4],
  [93, 180, 5], [108, 156, 4],
];

const comma: Region = edge.map(([x, y, bow], i) => {
  const [nx, ny] = edge[(i + 1) % edge.length];
  return bowedArc(at([x, y]), at([nx, ny]), bow ?? 0);
});

// The farthest point of the adopted outline lies on the outer curve of the tail.
const REACH = 124.3062;

export const hosoMitsuDomoeBuild = (c: Builder): void => {
  c.precision(3);
  const inner = c.ring("ring-medium");
  const k = (inner - RING_GAP) / REACH;
  for (const turn of [0, 120, 240]) {
    c.fill("tomoe", toPath([reversedRun(comma)], { k, turn }));
  }
};
