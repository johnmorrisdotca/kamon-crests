// ちがひもみぢ, 1892 crest book, frame 45, right page, first row, first column.
import type { Builder } from "../../construct/builder.ts";
import { DEG, vdist } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { branchTaper } from "../library/branch-taper.ts";
import { layerParts } from "../library/layers.ts";
import { leafMaple } from "../library/leaf-maple.ts";
import { PAPER } from "../library/part.ts";

const motif = "maple";
const leafSeat = 47;

function stem(c: Builder, side: -1 | 1, keyline?: number): void {
  const base: V = [-side * 51, -74.5];
  // The stem meets the solid leaf foot below the white vein junction.
  const tip: V = [side * leafSeat, 9.5];
  const midpoint: V = [(base[0] + tip[0]) / 2, (base[1] + tip[1]) / 2];
  const turn = Math.atan2(tip[0] - base[0], tip[1] - base[1]) / DEG;

  const length = vdist(base, tip);
  branchTaper.build(c, midpoint, turn, length, { motif, width: .083, tipWidth: 6.2 / length, bend: side * .183, keyline });
}

/** Two upright leaves, with the stem from the lower left passing in front. */
export function chigaiMomijiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    layerParts(c, () => {
      stem(c, -1);
      stem(c, 1, PAPER);
    });
    for (const side of [-1, 1]) {
      leafMaple.build(c, [side * leafSeat, 16], 0, 61.8, { motif, profile: "crescent", paper: PAPER, stalk: false });
    }
  });
}
