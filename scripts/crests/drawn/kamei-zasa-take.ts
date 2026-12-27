// 亀井笹（竹の幹）: the bamboo between the two sparrows is a single cane. Frame 39 of the 1891 crest book.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, disc, inside } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { sparrowPerched } from "../library/sparrow-perched.ts";
import { both, line, pair } from "./heart-tachibana.ts";

const sasa = "bamboo-grass";
const paper = 1.3;

// The right wing's bars and long cuts, rounded at the ends as on the left.
const wing = smoothRun([
  [47, -3], [49, 3.5], [54, 4.5], [62, 1], [68, -6], [70, -13], [69, -19, 1],
  [62, -18], [56, -15.5], [49, -11],
]);
const bars = [
  ...line([[50, -1, 1], [55, -1], [60, -3, 1]], paper),
  ...line([[50, -4, 1], [55, -4], [61, -6, 1]], paper),
  ...line([[51, -7, 1], [55, -7], [59, -8, 1]], paper),
];
const quills = [
  ...line([[54, -10, 1], [56, -13, 1]], paper),
  ...line([[58, -10, 1], [60, -14, 1]], paper),
  ...line([[63, -9, 1], [65, -15, 1]], paper),
];
const tail = smoothRun([
  [54, -13, 1], [67, -12, 1], [69, -18], [69, -25], [66, -34],
  [61, -42], [57, -41], [52, -31], [54, -24], [55, -18],
]);
const stripes = [
  ...line([[55, -27, 1], [58, -37, 1]], paper),
  ...line([[57, -20, 1], [61, -38, 1]], paper),
  ...line([[60, -21, 1], [63, -34, 1]], paper),
  ...line([[63, -21.5, 1], [65, -29, 1]], paper),
];

// Keep the head, breast and claws of the perched sparrow. The folded wing and
// striped tail of frame 39 cover the feather cuts of the earlier bird.
function bird(c: Builder, side: number): void {
  const mirror = side < 0;
  const motif = "sparrow";
  sparrowPerched.build(c, [side * 50, -19], -side * 16, 46, { motif, mirror: !mirror, paper, keyline: paper });
  fillPart(c, motif, carve([tail], stripes), { k: 1, mirror }, paper);
  fillPart(c, motif, carve([wing], [...bars, ...quills]), { k: 1, mirror }, paper);
}

export const kameiZasaTakeBuild = (c: Builder): void => {
  c.precision(3);
  const radius = c.ring("ring-medium") - RING_GAP;
  const field = disc([0, 0], radius);
  const pole = both([[0, 46, 1], [23, 46, 1], [23, 20], [26, 2], [29, -5, 1], [24, -19], [23, -35], [26, -59], [30, -78, 1], [0, -78, 1]]);
  const cane = carveWhere([...pole, ...field], (p) => inside(pole, p) && inside(field, p));
  const joint = line([[-26, -35, 1], [-12, -36], [0, -39, 1], [12, -36], [26, -35, 1]], paper);
  const grain = pair([
    ...line([[13, 36, 1], [14, 17], [18, 3, 1]], paper),
    ...line([[19, 39, 1], [19, 18], [24, -4, 1]], paper),
    ...line([[19, -8, 1], [17, -28, 1]], paper),
    ...line([[12, -45, 1], [15, -66, 1]], paper),
    ...line([[18, -41, 1], [22, -70, 1]], paper),
    ...line([[6, -58, 1], [7, -71, 1]], paper),
  ]);
  const shoot = line([[0, -30, 1], [0, 29, 1]], paper);
  const blades = pair([23, 11, -1, -13, -25].map((y) => smoothRun([[-1, y, 1], [5, y + 6], [11, y + 7, 1], [7, y + 2]])));
  const trunk = carve(cane, [...joint, ...grain, ...shoot, ...blades]);
  // The three lines of the right branch run up to the claws. The cane covers both roots.
  const bough = smoothRun([[19, -28.5, 1], [52, -17.5, 1], [52, -24.5, 1], [19, -35.5, 1]]);
  const perch = carve([bough], line([[19, -32, 1], [49, -22, 1]], paper));
  const blade = (at: V, turn: number, length: number): void =>
    leafLens.build(c, at, turn, length, { motif: sasa, paper, width: .27, keyline: paper });
  layerParts(c, () => {
    for (const side of pair(perch)) fillPart(c, sasa, [side], { k: 1 });
    fillPart(c, sasa, trunk, { k: 1 }, paper);
  }, true);
  layerParts(c, () => {
    for (const side of [1, -1]) {
      blade([side * 18, 62], 180 - side * 51, 28);
      blade([side * 11, 59], 180 - side * 36, 24);
      for (const [x, y, turn, length] of [
        [56, 40, 43, 23], [58, 28, 80, 23], [60, 20, 93, 25], [61, 12, 106, 26], [60, 5.2, 81, 27],
      ]) blade([side * x, y], -side * turn, length);
    }
    blade([0, radius - 13], 180, 26);
    for (const side of [1, -1]) bird(c, side);
  }, true);
};
