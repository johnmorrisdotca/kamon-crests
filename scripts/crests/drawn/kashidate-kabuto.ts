import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, mirrored, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { bar, lacing, vein } from "./kabuto-parts.ts";

const white = 2.4;
const rib = 2.1;
const lace = 1.9;
const placing = { k: 0.82, at: [0, 2] as V };
const flip = (loop: Region): Region => loop.map(mirrored);
const both = (half: readonly Mark[]): Mark[] => [...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()];
/** The white line between two rows: an arc of radius `r` from its lowest point, `out` units outwards and 20 units inwards. */
const seam = ([x, y]: V, r: number, out: number): Region => thickArc([x, y + r], r, white, -Math.PI / 2 - Math.asin(20 / r), -Math.PI / 2 + Math.asin(out / r));
const part = (marks: readonly Mark[], lines: Region[] = []): Part => ({ ink: carve([smoothRun(marks)], lines), edge: smoothRun(marks) });

// The middle: a knob in two tiers, a bowl with nine ribs, and the brow plate with half a sun and an eye-shaped plate.
const dome = part([[-7, 75.6, 1], [7, 75.6, 1], [5.4, 79.6], [0, 81.4], [-5.4, 79.6]]);
const tier = part([[-9.6, 73.2, 1], [9.6, 73.2, 1], [11, 71.2], [9.6, 69.2, 1], [-9.6, 69.2, 1], [-11, 71.2]]);
const ribs = [
  vein([[2.5, 63.4, 1], [4.8, 41], [4.4, 18, 1]], rib),
  vein([[6.6, 62.4, 1], [10.9, 43], [11.8, 16, 1]], rib),
  vein([[11.4, 59.6, 1], [16.6, 43.4], [17.6, 14, 1]], rib),
  vein([[16.6, 56.6, 1], [22.4, 43], [23.2, 12, 1]], rib),
  vein([[17.8, 61.8, 1], [25, 53.6], [30.8, 43.6, 1]], rib),
].flat();
const bowl = part(both([[0, 70.4], [9, 70.4], [17, 67.4], [26, 61.8], [37, 53, 1], [35.6, 48, 1], [28.8, 45.4, 1], [29.2, 36], [27, 14, 1]]), [...ribs, ...ribs.map(flip)]);
const brow = part(both([[0, 24.4], [17, 19.8], [31, 7.4], [35, 1, 1], [31, -8, 1], [17, -14.4], [0, -17.4]]), [
  thickArc([0, 26], 8.4, white, -170 * DEG, -10 * DEG),
  thickArc([0, 27.4], 15.8, white, -170 * DEG, -10 * DEG),
  thickArc([0, 11.6 - 54.2], 54.2, white, 50 * DEG, 130 * DEG),
  ...stripRun([[-27.4, 4.2, 1], [-14, 5], [-6.4, 3], [0, 0, 1], [6.4, 3], [14, 5], [27.4, 4.2, 1]], white),
  ...stripRun([[-31, -0.6, 1], [-21, 1], [-13, -0.2], [-6, -2.9], [0, -6.4, 1], [6, -2.9], [13, -0.2], [21, 1], [31, -0.6, 1]], white),
]);

// The right side: the back of the neck guard, an oak leaf, three rows with a solid foot, and the turned-back flap.
const behind = part([[25, 34, 1], [50, 36, 1], [52.6, 30, 1], [52.6, 4, 1], [25, 4, 1]], [...stripRun([[37.4, 38, 1], [37.4, 2, 1]], white), ...stripRun([[45.4, 38, 1], [45.4, 2, 1]], white)]);
const leaf = part([
  [26.8, 26.6, 1], [31.6, 34], [35, 45], [38.4, 54.6], [43.6, 61.6], [49.6, 64.8], [55.4, 64.8, 1], [61, 68.2], [68, 70], [76, 68.4], [82.6, 63.6], [82.4, 58.4], [78, 54], [73.4, 50.6, 1],
  [71.6, 44.8], [67.4, 40.4], [61.4, 38.2, 1], [57.6, 32.8], [51, 28.6], [43, 26.4], [34, 25.6],
], [
  ...vein([[33, 30.6, 1], [40, 38.4], [49, 46.6], [59, 53], [70, 58.4], [76.6, 61.4, 1]], rib),
  ...([[[38.6, 37], [41.8, 49]], [[46.6, 44.6], [52, 57.6]], [[55.6, 51], [61.4, 62.2]], [[65, 56], [70.4, 64.6]], [[41.6, 40], [53.6, 35.6]], [[51, 48], [65, 43.8]], [[60.6, 53.6], [70.4, 51.2]], [[68.6, 57.8], [77.4, 57]]] as [V, V][]).map(([a, b]) => bar(a, b, rib)),
]);
const guard = part([
  [30, -4, 1], [28.4, -12], [28.2, -22.6, 1], [26.6, -32], [28.2, -42.4, 1], [29, -53], [28.6, -65, 1], [29.4, -75], [34.6, -84], [48, -87.4], [70, -85], [90, -76.6], [97, -64], [92.6, -51, 1],
  [89.4, -42], [84.8, -34.2, 1], [82.4, -23], [77.6, -11.4, 1], [71.4, -1.4], [65, 6.4, 1], [40, 6, 1],
], [
  seam([36, -23], 85, 48), seam([40, -43], 114, 54), seam([42, -65.8], 97, 58),
  ...([[[31.8, -12.6], [32.4, -18.8]], [[35.4, -9], [36.4, -19]], [[39, -5.6], [40.6, -18.8]], [[42.8, -11.4], [44.6, -18.6]], [[46.6, -14], [48.6, -18.2]], [[50.6, -13], [52.6, -17.6]], [[54.4, -10], [56.6, -16.8]], [[57.4, -1], [60.6, -15.8]], [[61, -0.6], [64.8, -14.2]], [[64.8, -0.8], [69, -12.4]], [[69.2, -4], [73.2, -10]]] as [V, V][]).map(([a, b]) => thickSeg(a, b, lace)),
  ...lacing([[31.4, -27, 1], [46, -26.8], [60, -24.4], [70, -20.4], [76.4, -16.4, 1]], [[31.4, -38.6, 1], [46, -38.8], [62, -37], [74, -34], [80.6, -31.2, 1]], 14, lace),
  ...lacing([[32.4, -47, 1], [46, -47], [62, -45.2], [74, -42.2], [83.6, -38.2, 1]], [[32.2, -61, 1], [46.2, -61.6], [60, -60], [74, -56.2], [87.4, -49.8, 1]], 15, lace),
]);
const flap = part([[27.4, -10.4, 1], [29.6, -2.6], [35.6, 7], [43, 12.2], [51, 13], [59, 10.4], [67.4, 4.6, 1], [53, 4.6, 1], [52.6, -4.6], [48.6, -8.8], [44, -5.6], [41.4, 0.6, 1], [34.4, -4.4]]);

export const kashidateKabutoBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const left = (p: Part): Part => ({ ink: p.ink.map(flip), edge: flip(p.edge as Region) });
  const [back, , middle, plate, lower, upper, acorn, , laced, , turned] = stacked([behind, left(behind), bowl, brow, tier, dome, leaf, left(leaf), guard, left(guard), flap, left(flap)], white);
  c.group(() => {
    for (const ink of [upper, lower, middle, plate]) c.fill("kabuto-helmet", toPath(ink, placing), "evenodd");
    for (const ink of [back, laced, turned]) c.fill("kabuto-helmet", toPath([...ink, ...ink.map(flip)], placing), "evenodd");
    c.fill("oak", toPath([...acorn, ...acorn.map(flip)], placing), "evenodd");
  });
};
