import type { Builder } from "../../construct/builder.ts";
import { carve, disc, lineCircle, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";
import { arcThrough } from "./nanten-frame-leaf.ts";

const W = 1.8;

const marks = (from: V, to: V, count: number): Region[] => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const x = from[0] + dx * t;
    const y = from[1] + dy * t;
    const half = 0.9 + t * 4.2;
    return thickSeg([x - dy / length * half, y + dx / length * half], [x + dy / length * half, y - dx / length * half], W);
  });
};

export const hitotsuHamaguriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const shell = smoothRun([[-94, -16, 1], [-88, 11], [-65, 36], [-34, 57], [-6, 66], [30, 60], [58, 43], [83, 9], [92, -24], [80, -39], [65, -50], [29, -64], [-10, -66], [-50, -54]]);
  const edge = arcThrough([[-96, -17], [-40, 3], [-5, 69]]);
  const seam = line([[-96, -17, 1], [-40, 3], [-5, 69, 1]], W);
  const hatching = Array.from({ length: 10 }, (_, i) => {
    const x = -63 + i * 4.8;
    const y = Math.min(...lineCircle([x, 0], [x, 1], edge.c, edge.r).map((p) => p[1]));
    return thickSeg([x, y], [x + 1, y + 5.4], W);
  });
  const stipple = [0, 1].flatMap((row) => Array.from({ length: 12 }, (_, i) => disc([-69 + i * 4.4, 26 + i * 3.1 - row * 4.5], 1.1)));
  const dashes = [
    ...marks([-29, 6], [-41, -42], 13), ...marks([-8, 20], [-10, -49], 17), ...marks([10, 20], [25, -50], 17),
    ...marks([26, 21], [57, -42], 16), ...marks([53, 25], [78, -30], 14),
  ];
  const top = [
    ...line([[6, 55, 1], [13, 56], [20, 63, 1]], W),
    ...line([[17, 50, 1], [25, 51], [34, 61, 1]], W),
    ...line([[12, 45, 1], [27, 47], [41, 57, 1]], W),
    ...line([[36, 43, 1], [42, 45], [48, 53, 1]], W),
    ...line([[32, 39, 1], [44, 40], [54, 49, 1]], W),
    ...line([[26, 35, 1], [42, 35], [60, 45, 1]], W),
  ];
  const ink = carve([shell], [...seam, ...hatching, ...stipple, ...dashes, ...top]);
  c.fill("shell", toPath(ink.map(clockwiseOutline), { k: 1 }), "evenodd");
};
