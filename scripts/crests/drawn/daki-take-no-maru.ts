// だき竹の丸, frame 37, left page, second row, second cell from the right.
// Measurements are in the cell's pixels about the ring centre, x to the right and y up; the outer edge of the canes has a radius of 155.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, seg, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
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
const diamond: V[] = [[0, 148], [32, 133], [0, 118], [-32, 133]];
const tips: Region = diamond.map((corner, index) => seg(corner, diamond[(index + 1) % diamond.length]));
const join = thickSeg([0, 100], [0, 165], LINE);
const splice = [-38, -31, 0, 31, 38].map((x) => thickSeg([x, -100], [x, -165], LINE));
const scores = [-122, -132, -142].flatMap((y) => [-1, 1].map((side) => thickSeg([side * 9, y], [side * 24, y], LINE)));

// Each fan: where its root stands on the left cane (clockwise from the top, and its radius), then each leaf's direction and length.
const fans: { clock: number; radius: number; leaves: [number, number][] }[] = [
  { clock: -29, radius: 130, leaves: [[284, 50], [232, 48], [180, 38]] },
  { clock: -66, radius: 114, leaves: [[284, 57], [130, 57], [245.5, 57], [168.5, 57], [207, 57]] },
  { clock: -113, radius: 116, leaves: [[196, 47], [123, 62], [227, 70], [160, 52], [101, 69]] },
];

/** Two bamboo canes bent into a ring, their tips meeting above and their feet spliced below, each with three fans of leaves. */
export function dakiTakeNoMaruBuild(c: Builder): void {
  c.precision(3);
  layerParts(c, () => {
    fillPart(c, bamboo, carve([disc([0, 0], OUTER)], [disc([0, 0], INNER), tips, join, ...splice, ...scores]), { k: K });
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
