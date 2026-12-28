import { arcTo, carve, mirrored, onCircle, seg, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import type { Part } from "../../construct/smooth-run.ts";

/** A piece of solid ink with white cut out of it, its outline leaving paper on whatever lies behind it. */
export const solid = (loop: Region, cuts: Region[] = []): Part => ({ ink: cuts.length === 0 ? [loop] : carve([loop], cuts), edge: loop });
/** Parts seen in a mirror standing on the upright line through the middle. */
export const mirroredParts = (parts: readonly Part[]): Part[] => parts.map(({ ink, edge }) => ({ ink: ink.map((loop) => loop.map(mirrored)), edge: edge?.map(mirrored) }));

/** A circle an outline runs round: counter-clockwise, or clockwise for a radius below zero. A radius of zero is a corner. */
export type Turn = readonly [x: number, y: number, r: number];

/** The outline that runs from turn to turn, round each circle and along the ruled line that touches it and the next. */
export function belt(turns: readonly Turn[], closed = true): Region {
  const n = turns.length;
  const lines = turns.slice(0, closed ? n : n - 1).map((from, i): [V, V] => {
    const to = turns[(i + 1) % n];
    const across = Math.max(-1, Math.min(1, (from[2] - to[2]) / Math.hypot(to[0] - from[0], to[1] - from[1])));
    const normal = Math.atan2(to[1] - from[1], to[0] - from[0]) + Math.asin(across) - Math.PI / 2;
    return [onCircle([from[0], from[1]], from[2], normal), onCircle([to[0], to[1]], to[2], normal)];
  });
  return lines.flatMap(([a, b], i): Region => {
    const [x, y, r] = turns[(i + 1) % n];
    const next = lines[(i + 1) % lines.length];
    const run: Region = vdist(a, b) > 1e-6 ? [seg(a, b)] : [];
    if (r !== 0 && (closed || i + 1 < lines.length) && vdist(b, next[0]) > 1e-6) run.push(arcTo({ c: [x, y], r: Math.abs(r) }, b, next[0], r > 0));
    return run;
  });
}
