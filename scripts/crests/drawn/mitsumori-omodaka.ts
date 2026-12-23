// 三つ盛り沢瀉, frame 14 R r3c4. One standing water plantain, built at three places: one above two.
import type { Builder } from "../../construct/builder.ts";
import { standingOmodakaBuild } from "./standing-omodaka.ts";
import type { OmodakaPlate } from "./standing-omodaka.ts";
import type { V } from "../../construct/compass.ts";

const PLANT: Omit<OmodakaPlate, "hub"> = {
  top: 46,
  shoulder: [15, 5],
  sideTip: [34.4, -30.2],
  cleft: -13,
  outlineRadii: [54, 42, 65],
  sideVein: [[29, -25], 92],
  veinWidth: 1.8,
  sprigRoot: [25, -5],
  sprigScale: 0.8,
  flowers: [
    { centre: [23, 8.5], direction: 112 },
    { centre: [29, 18], direction: 102 },
    { centre: [40, 17], direction: 40 },
    { centre: [40.5, 6], direction: 22 },
    { centre: [34, -4], direction: -20 },
  ],
  stemTop: [14, -21],
  stemFoot: [10.5, -46],
  stemRadius: 150,
  stemWidths: [5, 4.4],
};
/** The small round of each plant's leaf: the upper one, then the lower two clockwise. */
const HUBS: V[] = [[0, 50], [47, -20.5], [-47, -20.5]];

export function mitsumoriOmodakaBuild(c: Builder): void {
  for (const hub of HUBS) standingOmodakaBuild(c, "sword-leaf", { ...PLANT, hub });
}
