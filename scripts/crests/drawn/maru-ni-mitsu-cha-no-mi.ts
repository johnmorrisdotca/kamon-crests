// りんとうくるま, frame 14 of the 1891 crest book. The three fruits sit with their caps towards the middle.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { disc, toPath } from "../../construct/compass.ts";
import { stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const fruit = both([[0, 73], [18, 70], [30, 60], [39, 43], [39, 30], [32, 20], [20, 15], [9, 16], [0, 22, 1]]);
const cap = disc([0, 20], 13);
const reach = 82.9;
const stalk = both([[0, reach, 1], [7, 82.5, 1], [7, 68, 1], [0, 66]]);
const folds = pair([
  ...line([[0, 22, 1], [6, 32], [9, 44], [10, 58]], 1.9),
  ...line([[6, 32, 1], [13, 27], [22, 26], [27, 33], [27, 46], [21, 58]], 1.9),
]);

export function maruNiMitsuChaNoMiBuild(c: Builder): void {
  c.precision(3);
  const inner = c.ring("ring-medium");
  const scale = (inner - RING_GAP) / reach;
  const parts = stacked([solid(cap), solid(fruit, folds), solid(stalk)], 1.9);
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      for (const loops of parts) c.fill("tea-fruit", toPath(loops.map(clockwiseOutline), { k: scale, turn }), "evenodd");
    });
  }
}
