// 結び瓢箪, as the 1892 crest book draws むすびひようたん (frame 44, right page, third row, third column from the right): two gourds
// back to back, their narrow tops joined in a band over the middle, each bulging out at its two rounds and hollowed on its inner
// side. Every curve is an arc struck through three of the cell's points; the numbers are its pixels from the middle of the pair,
// y up, for the left gourd.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { arcTo, lineLine, mirrored, reversedRun, seg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

/** The arc from `a` through `m` to `b`, its circle struck through the three. */
const arcVia = (a: V, m: V, b: V): Piece => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const turn = (p: V, q: V): V => [p[0] - (q[1] - p[1]), p[1] + (q[0] - p[0])];
  const centre = lineLine(mid(a, m), turn(mid(a, m), m), mid(m, b), turn(mid(m, b), b));
  const cross = (m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0]);
  return arcTo({ c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) }, a, b, cross > 0);
};

/** Half the white line between the two gourds' tops. */
const HALF_PARTING = 1.25;
/** The left gourd's outline, from the top of the band round the outside and up the hollow back to the band's underside. */
const OUTLINE: [V, V, V][] = [
  [[-HALF_PARTING, 146], [-30, 139], [-52, 125]],
  [[-52, 125], [-108, 98], [-133, 48]],
  [[-133, 48], [-131, 11], [-134, -20]],
  [[-134, -20], [-139, -80], [-121, -135]],
  [[-121, -135], [-70, -157], [-12.5, -147.5]],
  [[-12.5, -147.5], [-4, -118], [-8, -93]],
  [[-8, -93], [-25, -60], [-52, -31]],
  [[-52, -31], [-61, -5], [-52, 32]],
  [[-52, 32], [-40, 57], [-33, 90]],
  [[-33, 90], [-37.5, 115], [-29, 125]],
  [[-29, 125], [-14, 131], [-HALF_PARTING, 134]],
];
/** The pair's middle stands 6 below the cell's; its farthest point is about 178 from there. */
const MIDDLE = -6;
const REACH = 178;

export const musubiHyotanBuild = (c: Builder): void => {
  const k = R / REACH;
  c.guideCircle(C0, R);
  const run = OUTLINE.map(([a, m, b]) => arcVia(a, m, b));
  const left: Region = [...run, seg([-HALF_PARTING, 134], [-HALF_PARTING, 146])];
  const right: Region = reversedRun(left.map(mirrored));
  const placing = { k, at: [0, -MIDDLE * k] as V };
  c.fill("bottle-gourd", toPath([left], placing));
  c.fill("bottle-gourd", toPath([right], placing));
};
