// 六つ瓢箪, as the 1892 crest book draws 六ッ瓢箪 (frame 44, right page, first row, fourth column from the right): six gourds
// turning about the centre like a pinwheel, each a round bulb narrowing to the middle, every two side by side sharing the line
// between them. The numbers are the cell's pixels from the centre, y up.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, carve, lineLine, reversed, thickArc, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

/** The arc from `a` through `m` to `b`, its circle struck through the three. */
const arcVia = (a: V, m: V, b: V): Piece => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const turn = (p: V, q: V): V => [p[0] - (q[1] - p[1]), p[1] + (q[0] - p[0])];
  const centre = lineLine(mid(a, m), turn(mid(a, m), m), mid(m, b), turn(mid(m, b), b));
  const cross = (m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0]);
  return arcTo({ c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) }, a, b, cross > 0);
};
/** A point turned clockwise by `deg` about the centre. */
const cw = ([x, y]: V, deg: number): V => [x * Math.cos(deg * DEG) + y * Math.sin(deg * DEG), -x * Math.sin(deg * DEG) + y * Math.cos(deg * DEG)];

/** The line between two gourds, from the centre through 61.7 left at 48.3 up to 92.9 left at 67.1 up. */
const SIDE: [V, V, V] = [[0, 0], [-61.7, 48.3], [-92.9, 67.1]];
/** The bulb, from the end of the next side round through 45 left at 149.2 up and 97 left at 123.3 up, and 99.2 left at 90 up. */
const BULB: V[] = [[-45, 149.2], [-97, 123.3], [-99.2, 90]];
const REACH = 158;
const PARTING = 2.5;

export const mutsuHyotanBuild = (c: Builder): void => {
  const k = R / REACH;
  c.guideCircle(C0, R);
  const side = arcVia(...SIDE);
  const next = arcVia(SIDE[0], cw(SIDE[1], 60), cw(SIDE[2], 60));
  const gourd: Region = [next, arcVia(cw(SIDE[2], 60), BULB[0], BULB[1]), arcVia(BULB[1], BULB[2], SIDE[2]), reversed(side)];
  const parting = (arc: Piece): Region => (arc.t === "A" ? thickArc(arc.c, arc.r, PARTING, arc.a0, arc.a1) : []);
  const shape = carve([gourd], [parting(side), parting(next)]);
  for (const turn of [0, 60, 120, 180, 240, 300]) c.fill("bottle-gourd", toPath(shape, { k, turn }));
};
