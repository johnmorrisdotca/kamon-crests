// だき竹の丸, frame 37, left page, second row, second cell from the right.
// Measurements are in the cell's pixels about the ring centre, x to the right and y up; the outer edge of the canes has a radius of 155.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, seg, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";

const OUTER = 155;
const INNER = 113;
const K = 80 / OUTER;
const LINE = PAPER / K;
const bamboo = "bamboo";

const about = (centre: V, radius: number, clock: number): V => [centre[0] + radius * Math.sin(clock * DEG), centre[1] + radius * Math.cos(clock * DEG)];

// The canes' notched tips meet at the top and leave a diamond of paper; a splice of two scored panels binds the feet.
// The diamond's corners stand where two circles about its middle meet the upright and level lines through it.
const NOTCH: V = [0, 133];
const NOTCH_TALL = 15;
const NOTCH_WIDE = 32;
const diamond: V[] = [[0, NOTCH[1] + NOTCH_TALL], [NOTCH_WIDE, NOTCH[1]], [0, NOTCH[1] - NOTCH_TALL], [-NOTCH_WIDE, NOTCH[1]]];
const tips: Region = diamond.map((corner, index) => seg(corner, diamond[(index + 1) % diamond.length]));
const onPage = ([x, y]: V): V => [C0[0] + x * K, C0[1] - y * K];

// The left cane: half the ring up to the join on the axis, with its half of the splice. The right cane is its mirror image.
const beyond: V[] = [[-LINE / 2, -200], [200, -200], [200, 200], [-LINE / 2, 200]];
const splice = [-38, -31].map((x) => thickSeg([x, -100], [x, -165], LINE));
const scores = [-122, -132, -142].map((y) => thickSeg([-9, y], [-24, y], LINE));
const cane: Region[] = carve(
  [disc([0, 0], OUTER)],
  [disc([0, 0], INNER), beyond.map((corner, index) => seg(corner, beyond[(index + 1) % beyond.length])), tips, ...splice, ...scores],
);

// Each fan: where its root stands on the left cane (clockwise from the top, and its radius), then each leaf's direction and length.
const fans: { clock: number; radius: number; leaves: [number, number][] }[] = [
  { clock: -29, radius: 130, leaves: [[284, 50], [232, 48], [180, 38]] },
  { clock: -66, radius: 114, leaves: [[284, 57], [130, 57], [245.5, 57], [168.5, 57], [207, 57]] },
  { clock: -113, radius: 116, leaves: [[196, 47], [123, 62], [227, 70], [160, 52], [101, 69]] },
];

/** Two bamboo canes bent into a ring, their tips meeting above and their feet spliced below, each with three fans of leaves. */
export function dakiTakeNoMaruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(onPage(NOTCH), NOTCH_WIDE * K);
  c.guideCircle(onPage(NOTCH), NOTCH_TALL * K);
  c.guideLine(onPage([0, OUTER]), onPage([0, -OUTER]));
  c.guideLine(onPage([-OUTER, NOTCH[1]]), onPage([OUTER, NOTCH[1]]));
  layerParts(c, () => {
    fillPart(c, bamboo, cane, { k: K });
    fillPart(c, bamboo, cane, { k: K, mirror: true });
    for (const side of [1, -1]) {
      for (const { clock, radius, leaves } of fans) {
        const root = about([0, 0], radius * K, side * clock);
        for (const [direction, length] of leaves) {
          leafLens.build(c, about(root, length * K / 2, side * direction), side * direction, length * K, { motif: bamboo, keyline: PAPER, width: .36 });
        }
      }
    }
  }, true);
}
