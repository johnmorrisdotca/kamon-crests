// 三つ蔓蔦, frame 22, left page, first row, fourth column. The three Y-shaped stems share a round joint.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, mirrored, pieceEnd, pieceStart, rotated, thickArc, thickSeg, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { tsutaBuild } from "./tsuta.ts";

const SCALE = .62;
const HUB: V = [171, 163];
const WIDTH = 4.3;
const point = ([x, y]: V): V => [(x - HUB[0]) * SCALE, (HUB[1] - y) * SCALE];
const bend = (a: V, b: V, reach: number): Region => {
  const curve = bowedArc(point(a), point(b), reach * SCALE);
  return curve.t === "A" ? thickArc(curve.c, curve.r, WIDTH, curve.a0, curve.a1) : thickSeg(curve.a, curve.b, WIDTH);
};

export function mitsuTsuruTsutaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const fork: V = [56, HUB[1] - (HUB[0] - 56) / Math.sqrt(3)];
  const arcs: [V, V, number][] = [
    [fork, [151, 22], 24],
    [[151, 22], [165, 37], 6],
    [[165, 37], [155, 40], 5],
  ];
  const left = [
    ...arcs.map(([a, b, reach]) => bend(a, b, reach)),
    ...arcs.map(([, b]) => disc(point(b), WIDTH / 2)),
  ];
  const forkParts = carve([
    thickSeg([0, 0], point(fork), WIDTH),
    disc(point(fork), WIDTH / 2),
    ...left,
    ...left.map((loop) => loop.map((piece) => rotated(mirrored(piece), 120 * DEG))),
  ], [disc([0, 0], 10.6)]).map((loop) => loop.filter((piece) => vdist(pieceStart(piece), pieceEnd(piece)) > .0001));
  layerParts(c, () => {
    for (const turn of [0, 120, 240]) fillPart(c, "ivy", forkParts, { k: 1, turn });
    fillPart(c, "ivy", [disc([0, 0], 8.6)], { k: 1 });
  }, true);
  for (const turn of [0, 120, 240]) tsutaBuild(c, "ivy", 40, { at: [42 * Math.sin(turn * DEG), 42 * Math.cos(turn * DEG)], turn, broad: true });
}
