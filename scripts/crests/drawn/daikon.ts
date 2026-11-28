// Radishes from the 1892 book. Coordinates are in hundredths of the reach, from the middle, for the radish whose leaves stand on the left.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { layerParts } from "../library/layers.ts";
import { leafRadish } from "../library/leaf-radish.ts";
import { radishRoot } from "../library/radish-root.ts";

const radish = "radish";
const LINE = 2;

interface Leaf {
  foot: V;
  tip: V;
  lobes: number;
  teeth: number;
  width: number;
}

const CROWN: V = [-54, 3];
const ROOT_SPAN = Math.hypot(103, 84);
// From back to front: the tall leaf, the two side leaves, then (after the root) the two small leaves that hang over the shoulder.
const STANDING: readonly Leaf[] = [
  { foot: [-53, 0], tip: [-30, 93], lobes: 3, teeth: 4, width: .72 },
  { foot: [-56, 6], tip: [-87, 39], lobes: 2, teeth: 3, width: .7 },
  { foot: [-52, 8], tip: [-14, 24], lobes: 2, teeth: 3, width: .62 },
];
const HANGING: readonly Leaf[] = [
  { foot: [-60, 5], tip: [-88, -23], lobes: 2, teeth: 3, width: .45 },
  { foot: [-47, 5], tip: [-15, -18], lobes: 2, teeth: 3, width: .45 },
];

/** Two radishes cross near the tips of their roots, the one whose leaves stand on the left over the other. */
export function chigaiDaikonBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 100;
  const paper = LINE * k;
  const leaf = ({ foot, tip, lobes, teeth, width }: Leaf, side: 1 | -1): void => {
    const turn = Math.atan2(tip[0] - foot[0], tip[1] - foot[1]) / DEG;
    const size = Math.hypot(tip[0] - foot[0], tip[1] - foot[1]) * k;
    leafRadish.build(c, [(side * (foot[0] + tip[0]) * k) / 2, ((foot[1] + tip[1]) * k) / 2], side * turn, size, { motif: radish, lobes, teeth, width, paper, keyline: paper });
  };

  layerParts(c, () => {
    for (const side of [-1, 1] as const) {
      for (const each of STANDING) leaf(each, side);
      radishRoot.build(c, [side * CROWN[0] * k, CROWN[1] * k], 0, ROOT_SPAN * k, { motif: radish, paper, keyline: paper, mirror: side === -1 });
      for (const each of HANGING) leaf(each, side);
    }
  });
}
