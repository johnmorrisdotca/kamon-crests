import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

type Mark = [number, number, number];
const run = (marks: Mark[], closed = true): Region => marks.slice(0, closed ? marks.length : -1).map(([x, y, bow], i) => {
  const [u, v] = marks[(i + 1) % marks.length];
  return bowedArc([x, y], [u, v], bow);
});
const across = (half: Region): Region => [...half, ...reversedRun(half.map(mirrored))];

const rim = across(run([
  [0, 66, 4], [41, 81, 0], [31, 69, 2], [60, 70, 0], [53, 59, 2],
  [78, 50, 0], [63, 38, 5], [92, 11, 0], [79, 11, 1], [92, -14, 0],
  [77, -11, 2], [83, -45, 0], [62, -35, 2], [59, -51, 0], [45, -43, 2],
  [42, -59, 0], [31, -52, 2], [28, -70, 0], [16, -64, 2], [12, -75, 0], [7, -69, 1], [0, -82, 0],
], false));
const upper = run([
  [3, 26, 3], [21, 63, 0], [21, 51, 1], [36, 56, 0], [32, 46, 2],
  [47, 42, 2], [12, 26, 0],
]);
const side = run([
  [12, 18, 6], [65, 13, 0], [56, 12, 2], [66, -7, 0], [54, -4, 1],
  [58, -26, 0], [46, -21, 2], [43, -33, 2], [9, 5, 0],
]);
const foot = across(run([
  [0, 9, 0], [7, 4, 3], [27, -39, 0], [17, -35, 2], [14, -52, 0],
  [6, -45, 2], [0, -58, 0],
], false));

export const chukageOniTsutaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const hub: V = [0, 17];
  const panels = [upper, upper.map(mirrored), side, side.map(mirrored), foot];
  const ivy = carve([rim], [...panels, disc(hub, 16)]).map(clockwiseOutline);
  c.fill("ivy", toPath(ivy, { k: 1 }), "evenodd");
  c.fill("ivy", toPath([clockwiseOutline(disc(hub, 13.8))], { k: 1 }));
};
