// 三本傘: an open umbrella seen a little from below, standing over two closed ones that cross behind its handle. Measured from frame 18 of
// the 1891 crest book; each side is the mean of the two printed ones.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleCircle, mirrored, moved, rotated, thickSeg, toPath, touch } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";

const motif = "umbrella";
const k = 0.98;
const W = 2.2;
const TIP: V = [88.7, 24.5];

/** The circle through both tips of the open umbrella and the point `y` up its middle. */
const through = (y: number): Circle => {
  const rise = y - TIP[1];
  const r = (TIP[0] ** 2 + rise ** 2) / (2 * Math.abs(rise));

  return { c: [0, y - Math.sign(rise) * r], r };
};
const [TOP, FRONT, BACK] = [through(82.5), through(54), through(-1)];
const mirror = ([x, y]: V): V => [-x, y];
const on = ({ c, r }: Circle, x: number): V => [x, c[1] + Math.sqrt(r * r - (x - c[0]) ** 2)];
const between = (upper: Circle, lower: Circle, lowerUp: boolean): Region => [arcTo(upper, mirror(TIP), TIP, false), arcTo(lower, TIP, mirror(TIP), lowerUp)];
const pair = (loops: Region[]): Region[] => [...loops, ...loops.map((loop) => loop.map(mirrored))];
const flip = (parts: Part[]): Part[] => parts.map(({ ink, edge }) => ({ ink: ink.map((loop) => loop.map(mirrored)), edge: edge?.map(mirrored) }));
/** A white line from `a` through `via` to `b` and on past it, so that it runs clean into the rim there. */
const rib = (a: V, via: V, b: V): Region[] => {
  const far = 1.8 / Math.hypot(b[0] - via[0], b[1] - via[1]);

  return line([[...a, 1], via, [b[0] + (b[0] - via[0]) * far, b[1] + (b[1] - via[1]) * far, 1]], W);
};

const canopy: Part = {
  ink: carve([between(TOP, FRONT, true)], pair([
    ...rib([3, 76.5], [6.6, 67], on(FRONT, 7.8)), ...rib([9.4, 75.6], [17, 66.4], on(FRONT, 21.5)), ...rib([18.6, 73.6], [31.6, 63], on(FRONT, 40)),
    ...rib([31, 70], [46.4, 58], on(FRONT, 55.3)), ...rib([45.4, 64], [61.4, 50.6], on(FRONT, 72)),
  ])),
  edge: between(TOP, FRONT, true),
};
const inside = between(FRONT, BACK, false);
const HUB: Mark[] = [[0, 27.6], [6.4, 26.6], [12.8, 23.6, 1], [10.2, 15.6], [5.6, 10.2], [0, 8.4]];
const hub = both(HUB);
const under: Part = {
  ink: carve([inside], pair([
    ...[[2.1, 34, 3.4], [6.4, 34.4, 11.4], [11, 34.2, 19.5], [16, 33.4, 29], [21.6, 32.8, 40]].flatMap(([x, y, end]) => line([[x, y, 1], [...on(FRONT, end), 1]], W)),
    ...line([[8, 20, 1], [29.6, 32.2], [40, 40.6], [46, 48, 1]], W),
    ...rib([13, 23], [22.4, 14.6], [28.8, 2]), ...rib([28.6, 30.6], [38.2, 21.2], [48.4, 4.6]), ...rib([40, 39.8], [53.4, 26.4], [65, 10.6]), ...rib([60.6, 40.6], [71, 29.6], [79.4, 17.4]),
  ])),
  edge: inside,
};
const CAP: Circle = { c: [0, 80], r: 13.6 };
const BASE: Circle = { c: TOP.c, r: TOP.r + W };
const [capRight] = circleCircle(CAP.c, CAP.r, BASE.c, BASE.r).filter(([x]) => x > 0);
const cap: Region = [arcTo(CAP, mirror(capRight), capRight, false), arcTo(BASE, capRight, mirror(capRight), true)];
const handle = thickSeg([0, 14], [0, -102], 5.6);

/** The closed umbrella on the right: its round top, its folded cloth, its mouth and the stick that comes out at the lower left. */
const NEAR: Mark[] = [[2.4, -51.6, 1], [16, -53.4], [29, -58.6], [37.6, -67.4], [43, -80, 1]];
const mouth = smoothRun([...NEAR, [29, -78.6], [17.8, -73.6], [10.6, -67.4], [2.4, -58, 1]]);
const cloth = smoothRun([[63, 7.4, 1], ...NEAR, [84.6, 1, 1], [73, 6, 1]]);
/** An oval 23.4 long and 9.2 high, of two broad arcs and two round ends of 2.4 that touch them, leaning 18 degrees. */
const head = (() => {
  const [out, high, small] = [9.3, 4.6, 2.4];
  const broad = (out ** 2 + high ** 2 - small ** 2) / (2 * (high - small));
  const [end, side]: Circle[] = [{ c: [out, 0], r: small }, { c: [0, high - broad], r: broad }];
  const [right, left] = [touch(side, end), mirror(touch(side, end))];
  const half: Region = [arcTo(side, right, left, true), arcTo({ c: mirror(end.c), r: end.r }, left, [left[0], -left[1]], true)];

  return [...half, ...half.map((piece) => rotated(piece, Math.PI))].map((piece) => moved(rotated(piece, -18 * DEG), [73.9, 6.2]));
})();
const closed: Part[] = [
  { ink: carve([mouth], [...line([[12.4, -48, 1], [11.9, -73, 1]], W), ...line([[31, -56, 1], [14.6, -75.4, 1]], W), ...line([[40, -69, 1], [14, -75, 1]], W)]), edge: mouth },
  { ink: carve([cloth], [...line([[68, 8, 1], [16, -56, 1]], W), ...line([[73, 5, 1], [29, -60.5, 1]], W), ...line([[78, 2, 1], [36.4, -69.4, 1]], W)]), edge: cloth },
  { ink: [head], edge: head },
];
const stick: Part = { ink: [thickSeg([14, -71.3], [-15.3, -98.5], 5.8)] };

export const sanbonGasaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    const parts: Part[] = [stick, ...flip([stick]), ...closed, ...flip(closed), under, canopy, { ink: [cap] }, { ink: [handle], edge: handle }, { ink: [hub], edge: hub }];
    for (const loops of stacked(parts, W)) c.fill(motif, toPath(loops, { k, at: [0, 4.3 * k] }), "evenodd");
  });
};
