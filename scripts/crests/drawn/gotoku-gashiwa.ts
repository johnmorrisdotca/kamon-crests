import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, disc, rotated, toPath, thickArc, thickSeg } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both } from "./heart-tachibana.ts";
import { roundOak } from "./round-oak.ts";

export function gotokuGashiwaBuild(c: Builder): void {
  const w = 2;
  const hub = 15;
  const gap = both([[0, 13, 1], [5, 30], [11, 45], [15, 58, 1], [0, 68, 1]]);
  const leaf = carve(roundOak(hub, w), [-60, 60].map((angle) => gap.map((piece) => rotated(piece, angle * DEG))));
  const curl = smoothRun([
    [-6, -48, 1], [-13, -56], [-17, -67], [-14, -77], [-5, -82], [6, -82], [14, -76],
    [16, -68], [12, -61], [5, -59], [0, -62], [-1, -68], [4, -71, 1],
    [-2, -73], [-7, -68], [-6, -60], [1, -54], [8, -50, 1]
  ]).map((p) => rotated(p, 120 * DEG));
  const leaves = [0, 120].flatMap((turn) => leaf.map((loop) => loop.map((p) => rotated(p, -turn * DEG))));
  const clearance = leaves.flatMap((loop) => loop.map((p) => p.t === "A"
    ? thickArc(p.c, p.r, 2 * w, p.a0, p.a1) : thickSeg(p.a, p.b, 2 * w)));
  const belt = thickArc([0, 0], 47, 10, 0, 60 * DEG);
  const foot = carve([curl], [thickArc([0, 0], 46, 16, 0, 60 * DEG)]);
  const band = carve([belt, ...foot], [...leaves, ...clearance]);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) {
    c.fill("oak", toPath(leaf.map(clockwiseOutline), { k: 1.09, turn }), "evenodd");
    c.fill("oak", toPath(band.map(clockwiseOutline), { k: 1.09, turn }), "evenodd");
  }
  c.fill("oak", toPath([clockwiseOutline(disc([0, 0], hub))], { k: 1.09 }));
}
