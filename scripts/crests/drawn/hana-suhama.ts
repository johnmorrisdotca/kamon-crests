import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, mirrored, onCircle, reversedRun, rotated, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const bend = (a: V, mid: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  return bowedArc(a, b, (dx * (mid[1] - a[1]) - dy * (mid[0] - a[0])) / Math.hypot(dx, dy));
};

export function hanaSuhamaBuild(c: Builder): void {
  c.precision(3);
  const inner = c.ring("ring-medium");
  // Half of the upper lobe in frame 45, with the five notches set on their bisectors.
  const reach = 130;
  const notch = onCircle([0, 0], 57, 54 * DEG);
  const notchStart = onCircle(notch, 8, 144 * DEG);
  const right: Region = [
    bend([0, reach], [7, 120], [22, 112]),
    bend([22, 112], [40, 101], [50, 89]),
    bend([50, 89], [51, 82], [44, 73]),
    bend([44, 73], [39, 66], [33, 60]),
    bend([33, 60], [28, 55], notchStart),
    arcA(notch, 8, 144 * DEG, 234 * DEG),
  ];
  const left = reversedRun(right.map(mirrored));
  const outline = [0, 72, 144, 216, 288].flatMap((clock) =>
    [...left, ...right].map((edge) => rotated(edge, -clock * DEG)));

  c.fill("sandbar", toPath([outline], { k: (inner - RING_GAP) / reach }));
}
