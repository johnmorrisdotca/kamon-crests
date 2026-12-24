// The outline of a brush letter, read from the book's own cell: ruled edges between measured corners, each corner turned by an arc.
import { seg, shortArc, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

/** A corner of the letter and the radius of the arc that turns it. */
export type BrushCorner = [x: number, y: number, r: number];

export const brushOutline = (corners: BrushCorner[]): Region => {
  const turns = corners.map(([x, y, r], i) => {
    const at: V = [x, y];
    const [before, after] = [-1, 1].map((step) => {
      const [nx, ny] = corners[(i + step + corners.length) % corners.length];
      const next: V = [nx, ny];

      return { way: vunit(vsub(next, at)), room: vdist(at, next) / 2 };
    });
    const cos = before.way[0] * after.way[0] + before.way[1] * after.way[1];
    const spread = Math.sqrt((1 + cos) / (1 - cos));
    const reach = Math.min(r * spread, before.room, after.room);
    const radius = reach / spread;
    const middle = vadd(at, vmul(vunit(vadd(before.way, after.way)), Math.hypot(reach, radius)));

    return { from: vadd(at, vmul(before.way, reach)), to: vadd(at, vmul(after.way, reach)), circle: { c: middle, r: radius } };
  });

  return turns.flatMap(({ from, to, circle }, i) => {
    const next = turns[(i + 1) % turns.length].from;
    const edge = vdist(to, next) > 1e-6 ? [seg(to, next)] : [];

    return [shortArc(circle, from, to), ...edge];
  });
};
