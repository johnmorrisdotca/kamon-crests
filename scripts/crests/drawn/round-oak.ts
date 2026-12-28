import { carve, disc, seg, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { line, pair } from "./heart-tachibana.ts";

/** A broad oak leaf with a round tip, four pairs of veins and a foot cut round the hub. */
export function roundOak(hub: number, w: number): Region[] {
  const side: V[] = [[0, 0], [19, 12], [35, 37], [27, 65], [0, 82]];
  const foot = side.map((p, i) => seg(p, side[(i + 1) % side.length]));
  const lobes = pair([foot, disc([18, 37], 22), disc([17, 53], 21), disc([14, 65], 18)]);
  const veins = pair([
    ...line([[0, 13], [18, 31], [30, 49]], w),
    ...line([[0, 31], [16, 45], [25, 61]], w),
    ...line([[0, 46], [12, 59], [18, 71]], w),
    ...line([[0, 59], [7, 68], [10, 76]], w),
  ]);
  return carve([...lobes, disc([0, 71], 17)], [
    disc([0, 0], hub + w), thickSeg([0, 0], [0, 81], w), ...veins,
    ...pair([thickSeg([0, 0], [60, 60 / Math.sqrt(3)], w)]),
  ]);
}
