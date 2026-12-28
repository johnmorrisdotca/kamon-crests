import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, mirrored, reversedRun, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { roundOak } from "./round-oak.ts";

export function maruNiKenMitsuGashiwaBuild(c: Builder): void {
  c.precision(3);
  const k = (c.ring("ring-medium") - RING_GAP) / 88;
  const half: Region = [
    bowedArc([0, 88], [23, 71], -1.5),
    bowedArc([23, 71], [7, 45], 1.5),
    bowedArc([7, 45], [1.5, 11.5], 1.2),
    bowedArc([1.5, 11.5], [0, 11.5], 0),
  ];
  const sword = [...half, ...reversedRun(half.map(mirrored))];
  const clear = sword.map((p) => p.t === "A"
    ? thickArc(p.c, p.r, 4.4, p.a0, p.a1) : thickSeg(p.a, p.b, 4.4));
  const beside = [-60, 60].flatMap((turn) =>
    [sword, ...clear].map((loop) => loop.map((p) => rotated(p, turn * DEG))));
  const leaf = carve(roundOak(9, 2.2), beside);
  for (const turn of [0, 120, 240]) c.fill("oak", toPath(leaf.map(clockwiseOutline), { k, turn }), "evenodd");
  c.fill("oak", toPath([disc([0, 0], 9)].map(clockwiseOutline), { k }));
  for (const turn of [60, 180, 300]) c.fill("sword", toPath([sword].map(clockwiseOutline), { k, turn }));
}
