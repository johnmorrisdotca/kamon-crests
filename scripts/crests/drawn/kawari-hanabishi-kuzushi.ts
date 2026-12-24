import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, mirrored, rotated, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "flower-lozenge";
const white = 2;
const heart = 11;
const upright = (half: readonly Mark[]): Region => smoothRun([...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()]);

const upperPetal = upright([
  [0, 71.8, 1], [8.8, 66.8], [14.5, 59.7], [16.7, 54.2, 1], [29.9, 52.5], [41.4, 49.4], [50.2, 43.2, 1],
  [36.1, 39.2], [22, 29], [11.2, 14.8, 1], [6.6, 7.6, 1],
]);
const sidePetal = upright([
  [0, 95.7, 1], [6.8, 87.9], [12, 77.9], [14, 65.4, 1], [22.7, 66.1], [34.2, 61.5], [43.2, 50.2, 1],
  [27.7, 40.4], [15.9, 28.1], [9.4, 13.4, 1], [5.2, 7.6, 1],
]);
const stamen = (top: number, wide: number, foot: number): Region[] => [
  disc([0, top - wide], wide),
  smoothRun([[wide, top - wide, 1], [foot, 6, 1], [-foot, 6, 1], [-wide, top - wide, 1]]),
];
const seam = thickSeg([38, 33.2], [62, 52.8], white);
const seams = [seam, seam.map(mirrored)];
const allSeams = [...seams, ...seams.map((loop) => loop.map((piece) => rotated(piece, 180 * DEG)))];

const upper = carve([upperPetal], [disc([0, 0], heart + white), ...stamen(36.5, 4.6, 3.6), ...seams]);
const side = carve([sidePetal], [disc([0, 0], heart + white), ...stamen(39.2, 4.6, 3.6), ...allSeams.map((loop) => loop.map((piece) => rotated(piece, 90 * DEG)))]);

export const kawariHanabishiKuzushiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    for (const turn of [0, 180]) {
      c.fill(motif, toPath(upper.map((loop) => loop.map((piece) => rotated(piece, turn * DEG))), { k: 1 }), "evenodd");
      c.fill(motif, toPath(side.map((loop) => loop.map((piece) => rotated(piece, (turn - 90) * DEG))), { k: 1 }), "evenodd");
    }
    c.fill(motif, toPath([disc([0, 0], heart)], { k: 1 }));
  });
};
