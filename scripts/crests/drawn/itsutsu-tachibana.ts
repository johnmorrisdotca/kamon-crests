// 五つ橘: five fruits, each backed by three leaves, with a long leaf between neighbours. Frame 24 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, bowedArc, disc, mirrored, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stacked } from "../../construct/smooth-run.ts";
import { both, heartFruit } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export const itsutsuTachibanaBuild = (c: Builder): void => {
  const outline = heartFruit(22, 79, 45, 2.2).edge;
  if (!outline) throw new Error("The fruit needs an outline");
  const centre = thickArc([0, 64], 6.8, 2.2, -34 * DEG, 214 * DEG);
  const outer = thickArc([10.5, 64], 5.7, 2.2, -44 * DEG, 136 * DEG);
  const seeds = [disc([0, 50], 1.9), disc([5, 51], 1.65), disc([-5, 51], 1.65)];
  const fruit = solid(outline, [centre, outer, outer.map(mirrored), ...seeds]);
  const stem = both([[0, 48, 1], [4, 48, 1], [4, 14, 1], [0, 14, 1]]);
  const leaf = (base: number, tip: number, width: number): Region => [
    bowedArc([0, base], [0, tip], width), bowedArc([0, tip], [0, base], width),
  ];
  const tip = solid(leaf(50, 96, 14), [thickSeg([0, 92], [0, 70], 2)]);
  const wing = leaf(50, 94, 9).map((p) => rotated(p, -23 * DEG));
  const long = leaf(12, 96, 14);
  const blade = solid(long, [thickSeg([0, 91], [0, 12], 2.2)]);
  const side = solid(wing, [thickSeg([35, 82], [29, 68], 2)]);
  const beside = (loop: Region): Region => loop.map((p) => rotated(p, -36 * DEG));
  const between = { edge: beside(long), ink: blade.ink.map(beside) };
  const hub = disc([0, 0], 14);
  const other = { ink: between.ink.map((loop) => loop.map(mirrored)), edge: between.edge.map(mirrored) };
  const parts = stacked([tip, side, { ink: side.ink.map((loop) => loop.map(mirrored)), edge: wing.map(mirrored) }, solid(stem), fruit, between, other, solid(hub)], 1.8);
  const unit = parts.slice(0, -2).flat();
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("tachibana", toPath([hub].map(clockwiseOutline), { k: 1 }));
  for (const turn of [0, 72, 144, 216, 288]) c.fill("tachibana", toPath(unit.map(clockwiseOutline), { k: 1, turn: turn + 3 }), "evenodd");
};
