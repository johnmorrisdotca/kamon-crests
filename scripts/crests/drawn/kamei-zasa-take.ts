// 亀井笹（竹の幹）: the bamboo between the two sparrows is a single cane. Frame 39 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, disc, inside, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { sparrowPerched } from "../library/sparrow-perched.ts";
import { both, line, pair } from "./heart-tachibana.ts";

const sasa = "bamboo-grass";
export const kameiZasaTakeBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-medium");
  const field = disc([0, 0], 75.7);
  const pole = both([[0, 46, 1], [23, 46, 1], [23, 20], [26, 2], [29, -5, 1], [24, -19], [23, -35], [26, -59], [30, -78, 1], [0, -78, 1]]);
  const cane = carveWhere([...pole, ...field], (p) => inside(pole, p) && inside(field, p));
  const joint = line([[-26, -35, 1], [-12, -36], [0, -39, 1], [12, -36], [26, -35, 1]], 3);
  const grain = pair([
    ...line([[13, 36, 1], [14, 17], [18, 3, 1]], 1.6),
    ...line([[19, 39, 1], [19, 18], [24, -4, 1]], 1.6),
    ...line([[19, -8, 1], [17, -28, 1]], 1.6),
    ...line([[12, -45, 1], [15, -66, 1]], 1.6),
    ...line([[18, -41, 1], [22, -70, 1]], 1.6),
    ...line([[6, -58, 1], [7, -71, 1]], 1.6),
  ]);
  const shoot = line([[0, -30, 1], [0, 29, 1]], 2);
  const blades = pair([23, 11, -1, -13, -25].map((y) => smoothRun([[-1, y, 1], [5, y + 6], [11, y + 7, 1], [7, y + 2]])));
  const trunk = carve(cane, [...joint, ...grain, ...shoot, ...blades]);
  const bough = smoothRun([[20, -23, 1], [48, -14, 1], [49, -20, 1], [20, -30, 1]]);
  const perch = carve([bough], [pole, ...line([[24, -21, 1], [24, -35, 1]], 4)]);
  c.fill(sasa, toPath(trunk, { k: 1 }), "evenodd");
  for (const branches of [perch, perch.map((loop) => loop.map(mirrored))]) c.fill(sasa, toPath(branches, { k: 1 }), "evenodd");
  const blade = (at: V, turn: number, length: number): void => leafLens.build(c, at, turn, length, { motif: sasa, paper: 1.2, width: .27 });
  blade([0, 62], 180, 26);
  for (const side of [-1, 1]) {
    blade([12 * side, 58], 180 - side * 34, 23);
    blade([23 * side, 61], 180 - side * 57, 26);
    for (const [x, y, turn] of [[53, 42, 44], [58, 30, 77], [61, 22, 89], [64, 14, 98]]) {
      blade([side * x, y], -side * turn, 21);
    }
    sparrowPerched.build(c, [side * 48, -15.5], 0, 42, { motif: "sparrow", mirror: side > 0, paper: 1.5 });
  }
};
