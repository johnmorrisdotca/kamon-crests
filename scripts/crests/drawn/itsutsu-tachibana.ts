// 五つ橘: five fruits, each backed by three leaves, with a long leaf between neighbours. Frame 24 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, disc, mirrored, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stacked } from "../../construct/smooth-run.ts";
import { both, heartFruit, line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export const itsutsuTachibanaBuild = (c: Builder): void => {
  const fruit = heartFruit(22, 79, 45, 2.2);
  const stem = both([[0, 48, 1], [4, 48, 1], [4, 14, 1], [0, 14, 1]]);
  const top = both([[0, 96, 1], [11, 84], [14, 70], [0, 61, 1]]);
  const tip = solid(top, line([[0, 92, 1], [0, 70, 1]], 2));
  const wing = both([[0, 94, 1], [7, 85], [8, 69], [0, 57, 1]]).map((p) => rotated(p, -23 * DEG));

  const long = both([[0, 96, 1], [10, 76], [14, 53], [11, 29], [0, 12, 1]]);
  const blade = solid(long, line([[0, 91, 1], [0, 12, 1]], 2.2));
  const side = solid(wing, line([[35, 82, 1], [27, 63, 1]], 2));
  const beside = (loop: Region): Region => loop.map((p) => rotated(p, -36 * DEG));
  const between = { edge: beside(long), ink: blade.ink.map(beside) };
  const hub = disc([0, 0], 14);
  const other = { ink: between.ink.map((loop) => loop.map(mirrored)), edge: between.edge.map(mirrored) };
  const parts = stacked([tip, side, { ink: side.ink.map((loop) => loop.map(mirrored)), edge: wing.map(mirrored) }, solid(stem), fruit, between, other, solid(hub)], 1.8);
  const unit = parts.slice(0, -2).flat();
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("tachibana", toPath([hub], { k: 1 }));
  for (const turn of [0, 72, 144, 216, 288]) c.fill("tachibana", toPath(unit, { k: 1, turn: turn + 3 }), "evenodd");
};
