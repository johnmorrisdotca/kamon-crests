import type { Builder } from "../../construct/builder.ts";
import { arcA, carve, disc, moved, rotated, thickSeg } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { leafLensOutline } from "../library/leaf-lens.ts";
import { berry } from "../library/berry.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

import { PAPER } from "../library/part.ts";

const W = PAPER;
const lens = (width: number, length: number, x: number, y: number, turn: number) => {
  const blade = leafLensOutline(width / length).map((p) => {
    if (p.t !== "A") throw new Error("Expected an arc");
    const arc = arcA([p.c[0] * length, 0], p.r * length, p.a0, p.a1);
    return moved(rotated(arc, -turn * Math.PI / 180), [x, y]);
  });
  const midrib = thickSeg([0, -length / 2 - 1], [0, length / 2 + 1], W);
  return solid(blade, [midrib.map((p) => moved(rotated(p, -turn * Math.PI / 180), [x, y]))]);
};

export const fusenNantenBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const opening = both([[0, 93], [9, 87], [20, 74], [31, 53], [38, 30], [39, 4], [31, -28], [14, -55], [0, -66, 1]]);
  const veins = pair([
    ...line([[18, 96, 1], [40, 78], [57, 52], [70, 20], [70, -18], [59, -46], [40, -67], [15, -81, 1]], W),
    ...line([[9, 96, 1], [29, 78], [44, 55], [49, 30], [50, 0], [44, -27], [25, -54, 1]], W),
    ...line([[24, -94, 1], [18, -86], [11, -82, 1]], W),
  ]);
  const ground = { ink: carve([disc([0, 0], R)], [opening, ...veins]) };
  const stalk = smoothRun([[1, 1, 1], [14, -8], [21, -19, 1], [12, -25, 1], [6, -16], [1, -9, 1]]);
  const side = [solid(stalk), lens(36, 81, 37, -41, -37)];
  const parts = [
    ground, ...side, ...mirroredParts(side),
    solid(both([[0, 2, 1], [5, -4, 1], [5, -25, 1], [0, -25, 1]]), line([[0, -9, 1], [0, -20, 1]], W)),
    lens(42, 78, 0, -56, 0),

  ];
  c.group(() => layerParts(c, () => {
    const motif = "nanten";
    for (const loops of stacked(parts, W)) fillPart(c, motif, loops, { k: 1 });
    const options = { motif, paper: W, keyline: W };
    for (const x of [-1, 1]) berry.build(c, [x * 12, 69], 0, 8.6, options);
    berry.build(c, [0, 28], 0, 12, options);
    for (const x of [-1, 1]) berry.build(c, [x * 22, 14], 0, 12, options);
    berry.build(c, [0, 6], 0, 14, { ...options, highlight: false });
  }, true));
};
