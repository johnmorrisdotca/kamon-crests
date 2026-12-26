import type { Builder } from "../../construct/builder.ts";
import { carve, rotated, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const W = 2;

export const noshiBishiBuild = (c: Builder): void => {
  const diamond = smoothRun([[0, 78, 1], [96, 0, 1], [0, -78, 1], [-96, 0, 1]]);
  const opening = smoothRun([
    [4, 65, 1], [15, 48], [21, 26], [23, 0], [18, -30], [7, -49], [-4, -65, 1],
    [-15, -48], [-21, -26], [-23, 0], [-18, 30], [-7, 49],
  ]);
  const cuts = [
    ...line([[-4, 71, 1], [-26, 51], [-43, 24], [-48, 0], [-42, -26], [-26, -52], [-8, -64, 1]], W),
    ...line([[-98, 0, 1], [-49, 0, 1]], W),
    ...line([[-44, 16, 1], [-34, 12], [-22, 1, 1]], W),
    ...line([[-44, -16, 1], [-32, -10], [-22, -1, 1]], W),
  ];
  const body = { ink: carve([diamond], [opening, ...cuts, ...cuts.map((loop) => loop.map((p) => rotated(p, Math.PI)))]) };
  const cap = smoothRun([[-23, 0, 1], [-17, 14], [-7, 22], [0, 28, 1], [-18, 37, 1], [-23, 20], [-25, 0, 1]]);
  const tail = smoothRun([[-23, 0, 1], [-16, -10], [0, -18, 1], [-12, -28, 1], [-20, -16], [-25, 0, 1]]);
  const tie = smoothRun([[-6, 73.125, 1], [0, 78, 1], [18, 63.375, 1], [12, 57, 1]]);
  const bands = [
    ...line([[7, 74, 1], [-1, 67, 1]], W),
    ...line([[13, 69, 1], [5, 61, 1]], W),
  ];
  const parts = [solid(cap), solid(tail), solid(tie, bands)];
  const opposite = parts.map(({ ink, edge }) => ({ ink: ink.map((loop) => loop.map((p) => rotated(p, Math.PI))), edge: edge?.map((p) => rotated(p, Math.PI)) }));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("noshi", toPath(stacked([body, ...parts, ...opposite], W).flat().map(clockwiseOutline), { k: 1 }), "evenodd");
};
