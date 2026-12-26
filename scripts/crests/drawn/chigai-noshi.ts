import type { Builder } from "../../construct/builder.ts";
import { carve, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

const W = 2;
const bundle = (front: boolean) => {
  const blade = smoothRun([
    [-75, 41, 1], [-64, 10], [-45, -13], [-17, -33], [17, -55], [50, -75, 1],
    [77, -52, 1], [38, -40], [8, -26], [-11, -10], [-22, 9], [-24, 29], [-20, 51], [-12, 70, 1],
    [-36, 78, 1], [-43, 47], [-44, 35, 1],
  ]);
  const fold = smoothRun([[-75, 41, 1], [-61, 61, 1], [-1, 46, 1], [-11, 26, 1], [-32, 33], [-53, 38]]);
  const side = smoothRun([[-76, 2, 1], [-49, -9], [-26, -23], [12, -41, 1], [0, -42, 1], [-16, -36], [-34, -31], [-55, -21], [-75, -15, 1]]);
  const end = smoothRun([[-94, -4, 1], [-75, 3, 1], [-70, -24, 1], [-88, -31, 1]]);
  const lines = [
    ...line([[-61, 43, 1], [-51, 14], [-31, -11], [-9, -29], [19, -48], [62, -70, 1]], W),
    ...line([[-44, 37, 1], [-43, 15], [-33.5, -7], [-13, -21], [15, -38], [39, -50], [70, -61, 1]], W),
  ];
  if (front) lines.push(...line([[2, -59, 1], [25, -29, 1]], W));
  const ink = carve([blade], lines);
  return [solid(side), solid(end), solid(fold), { ink, edge: blade }];
};

export const chigaiNoshiBuild = (c: Builder): void => {
  c.precision(4);
  c.guideCircle(C0, R);
  const parts = [...mirroredParts(bundle(false)), ...bundle(true)];
  c.group(() => {
    for (const loops of stacked(parts, W)) c.fill("noshi", toPath(loops.map(clockwiseOutline), { k: 1 }), "evenodd");
  });
};
