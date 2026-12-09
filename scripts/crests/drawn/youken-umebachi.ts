// 幼剣梅鉢 from frame 24 L r3c1. Five short sword points stop near the hub.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, seg, thickSeg } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const PETAL_CENTRE: V = [0, 64];
const PETAL_RADIUS = 31.5;
const HEART_RADIUS = 14.6;
const GAP = 2;
const heart = disc([0, 0], HEART_RADIUS);
const innerPaper = disc([0, 0], HEART_RADIUS + GAP);
const petal = disc(PETAL_CENTRE, PETAL_RADIUS);
const upperPaper = disc(PETAL_CENTRE, PETAL_RADIUS + GAP);
const stalk = carve([thickSeg([0, 12], [0, 37], 8)], [innerPaper, upperPaper]);

const blade: V[] = [[-2.35, 14], [-3.8, 21], [-6.1, 25], [0, 30.8], [6.1, 25], [3.8, 21], [2.35, 14]];
const sword = carve([blade.map((point, i) => seg(point, blade[(i + 1) % blade.length]))], [innerPaper]);

export function youkenUmebachiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 64);
  c.guideSpokes(10, 0, R);
  layerParts(c, () => {
    fillPart(c, "plum", [heart], { k: 1 });
    for (const turn of [0, 72, 144, 216, 288]) {
      fillPart(c, "plum", [petal], { k: 1, turn });
      fillPart(c, "plum", stalk, { k: 1, turn });
      fillPart(c, "sword", sword, { k: 1, turn: turn + 36 });
    }
  }, true);
}
