import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, rotated, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "flower-lozenge";
const white = 2;
const heart = 10;
const below = (loop: Region): Region => loop.map((piece) => rotated(mirrored(piece), Math.PI));

const quarter: Mark[] = [
  [0, 75], [9.6, 72.4], [16.2, 66.2], [18, 60, 1], [28, 59.4], [35.8, 56], [40.4, 50], [41.6, 44], [40, 38.6, 1],
  [48, 38.7], [57.5, 37.2], [66, 32.8], [71.4, 26], [72, 17.2, 1], [83, 16.8], [92, 10.6], [95.4, 0],
];
const right: Mark[] = [...quarter, ...quarter.slice(0, -1).map(([x, y, corner]): Mark => [x, -y, corner]).reverse()];
const flower = smoothRun([...right, ...right.slice(1, -1).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()]);
const stamen = (x: number, y: number): Region[] => {
  const far = Math.hypot(x, y);
  const [ux, uy] = [x / far, y / far];
  const at = (along: number, side: number): Mark => [ux * along - uy * side, uy * along + ux * side, 1];
  return [disc([ux * (far - 3), uy * (far - 3)], 3), smoothRun([at(far - 3, 3), at(5, 1.9), at(5, -1.9), at(far - 3, -3)])];
};
const seam = thickSeg([5, 4.8], [44, 42.5], white);
const seams = [seam, seam.map(mirrored), below(seam), below(seam.map(mirrored))];
const petals = carve([flower], [disc([0, 0], heart + white), ...seams, ...stamen(0, 32), ...stamen(0, -32), ...stamen(38.6, 0), ...stamen(-38.6, 0)]);

const vine = smoothRun([
  [36, 40, 1], [37, 53, 1], [38.8, 58.6], [42, 62.7], [47, 64.2], [52.6, 61.8], [56.2, 57], [57.2, 52, 1],
  [64, 50.8], [69.4, 45.8], [69.2, 39.6], [64, 32, 1], [44, 34, 1],
]);
const pockets = [
  smoothRun([[36, 45.4, 1], [42.8, 45.8], [48.2, 50], [51, 55.4], [48.6, 59.2], [45.4, 56.8], [44.4, 52.4, 1], [36, 52, 1]]),
  smoothRun([[47.2, 34, 1], [47.8, 41], [52.6, 44.8], [58.4, 45.9], [62.6, 43.4], [60.4, 40.6, 1], [59.4, 34, 1]]),
];
const tendril = carve([vine], [flower, ...stripRun(quarter.slice(4, 13), 2 * white), ...pockets]);

export const tsuruHanabishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill(motif, toPath(petals, { k: 1 }), "evenodd");
    c.fill(motif, toPath([disc([0, 0], heart)], { k: 1 }));
    for (const loops of [tendril, tendril.map((loop) => loop.map(mirrored))]) {
      c.fill(motif, toPath(loops, { k: 1 }), "evenodd");
      c.fill(motif, toPath(loops.map(below), { k: 1 }), "evenodd");
    }
  });
};
