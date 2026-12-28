// 糸輪に三つ割り花菱, frame 9 of the 1891 book. The three flowers almost fill the thread ring.
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, carveWhere, disc, inside, thickSeg, toPath } from "../../construct/compass.ts";
import { both, pair } from "./heart-tachibana.ts";

export function itowaNiMitsuWariHanabishiBuild(c: Builder): void {
  c.precision(3);
  const reach = c.ring("ring-thread") - RING_GAP;
  const field = disc([0, 0], 90);
  const panel = both([
    [0, 112, 1], [98, 58, 1], [90 * Math.sqrt(3) / 2, 45, 1], [65, 40, 1], [55, 41, 1],
    [44, 34], [32, 34, 1], [27, 25], [15, 21, 1], [9, 14], [0, 12],
  ]);
  const cap = disc([0, 94], 15);
  const heart = carveWhere([...cap, ...field], (p) => inside(cap, p) && inside(field, p));
  const petals = carveWhere([...panel, ...field], (p) => inside(panel, p) && inside(field, p));
  const vein = (x: number, y: number) => [thickSeg([0, 94], [x, y], 2), disc([x, y], 1)];
  const cuts = [
    disc([0, 94], 17), ...pair([thickSeg([0, 94], [38, 21], 2)]),
    ...vein(0, 52), ...pair(vein(36, 63)),
  ];
  const flower = [...carve(petals, cuts), ...heart];
  for (const turn of [0, 120, 240]) c.fill("flower-lozenge", toPath(flower.map(clockwiseOutline), { k: reach / 90, turn }), "evenodd");
}
