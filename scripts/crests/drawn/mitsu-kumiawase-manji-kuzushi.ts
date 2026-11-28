// 三つ組合せ卍崩し, as the 1892 crest book draws 三ッ組合まんじくづし (frame 30, right page, fourth row, second column from the right):
// three loose-manji squares joined on a slant, two side by side under the third's corner. Each square has a slit entering every
// side, set off from the side's middle the same way round, as in 卍崩し; where two squares share a side their two slits are joined
// along it, so they make a zigzag. Drawn on squares of side 1 with the shared corner at the origin, then set on the slant.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { carve, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));

/** A slit is set off 0.15 of a side from the side's middle, runs 0.27 in, and is 0.05 wide. */
const OFFSET = 0.15;
const DEPTH = 0.27;
const WIDTH = 0.05;
/** The squares' lower left corners: the one above, the one to the left below it, the one to the right. */
const SQUARES: V[] = [[-1, 0], [-1, -1], [0, 0]];
/** The two sides shared between squares, as [midpoint, normal out of the first square]. */
const SHARED: [V, V][] = [[[-0.5, 0], [0, -1]], [[0, 0.5], [1, 0]]];

const add = (a: V, b: V, k = 1): V => [a[0] + k * b[0], a[1] + k * b[1]];
/** The slit's foot on a side, set off clockwise of the outward normal. */
const foot = (mid: V, out: V): V => add(mid, [out[1], -out[0]], OFFSET);

export const mitsuKumiawaseManjiKuzushiBuild = (c: Builder): void => {
  const sides: [V, V][] = SQUARES.flatMap(([x, y]) => [
    [[x + 0.5, y + 1], [0, 1]], [[x + 1, y + 0.5], [1, 0]], [[x + 0.5, y], [0, -1]], [[x, y + 0.5], [-1, 0]],
  ] as [V, V][]);
  const isShared = ([m]: [V, V]): boolean => SHARED.some(([s]) => Math.hypot(s[0] - m[0], s[1] - m[1]) < 1e-9);
  const outer = sides.filter((side) => !isShared(side)).map(([mid, out]) => thickSeg(add(foot(mid, out), out, WIDTH), add(foot(mid, out), out, -DEPTH), WIDTH));
  const zigzags = SHARED.flatMap(([mid, out]) => {
    const back: V = [-out[0], -out[1]];
    const [a, b] = [foot(mid, out), foot(mid, back)];
    return [thickSeg(add(a, out, -DEPTH), a, WIDTH), thickSeg(a, b, WIDTH), thickSeg(b, add(b, back, -DEPTH), WIDTH)];
  });
  const body = polygon([[-1, -1], [0, -1], [0, 0], [1, 0], [1, 1], [-1, 1]]);
  // On the slant the corners stand at 1.414 from the shared corner; the figure is centred halfway up its height.
  const side = R / Math.hypot(Math.SQRT2, Math.SQRT2 / 4);
  c.guideCircle(C0, R);
  c.fill("manji", toPath(carve([body], [...outer, ...zigzags]), { k: side, turn: 45, at: [0, (-Math.SQRT2 / 4) * side] }));
};
