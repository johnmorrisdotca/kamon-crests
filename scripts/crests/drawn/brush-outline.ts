// The outline of a brush letter, read from the book's own cell: ruled edges between measured corners, each corner turned by an arc.
import { seg, shortArc, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

/** A corner of the letter and the radius of the arc that turns it. */
export type BrushCorner = [x: number, y: number, r: number];

/** Where two arcs want more than the edge between them, each gets its share of it. */
export const brushOutline = (corners: BrushCorner[]): Region => {
  const n = corners.length;
  const bends = corners.map(([x, y, r], i) => {
    const at: V = [x, y];
    const [before, after] = [i + n - 1, i + 1].map((j): V => [corners[j % n][0], corners[j % n][1]]);
    const [back, on] = [vunit(vsub(before, at)), vunit(vsub(after, at))];
    const cos = back[0] * on[0] + back[1] * on[1];
    const spread = Math.sqrt((1 + cos) / (1 - cos));

    return { at, back, on, spread, reach: r * spread, next: vdist(at, after) };
  });
  const turns = bends.map(({ at, back, on, spread, reach, next }, i) => {
    const [last, follow] = [bends[(i + n - 1) % n], bends[(i + 1) % n]];
    const take = reach * Math.min(1, next / (reach + follow.reach), last.next / (reach + last.reach));
    const r = take / spread;

    return { from: vadd(at, vmul(back, take)), to: vadd(at, vmul(on, take)), circle: { c: vadd(at, vmul(vunit(vadd(back, on)), Math.hypot(take, r))), r } };
  });

  return turns.flatMap(({ from, to, circle }, i) => {
    const next = turns[(i + 1) % n].from;

    return [shortArc(circle, from, to), ...(vdist(to, next) > 1e-6 ? [seg(to, next)] : [])];
  });
};
