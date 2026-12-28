// 三つ葉橘: an upright leaf between the two lobes, and two lower leaves on the short stem. Frame 25 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { bowedArc, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

export const mitsubaTachibanaBuild = (c: Builder): void => {
  const lobe = smoothRun([[0, 56, 1], [26, 76], [47, 77], [65, 68], [78, 46], [82, 17], [77, -4], [61, -9], [40, -14], [0, -12, 1]]);
  const arch = line([[23, 48, 1], [40, 56], [55, 51], [61, 35], [59, 12], [53, -5, 1]], 2.6);
  const leaf = smoothRun([[16, -47, 1], [31, -27], [56, -10], [78, -2], [95, 0, 1], [88, -18], [83, -34], [67, -54], [44, -61], [19, -58, 1]]);
  const vein = line([[24, -50, 1], [46, -30], [72, -13], [89, -4, 1]], 2.3);
  const tall: Region = [bowedArc([0, -40], [0, 87], 31), bowedArc([0, 87], [0, -40], 31)];
  const foot = smoothRun([[6, -43, 1], [7, -55, 1], [14, -54, 1], [22, -61, 1], [12, -70], [13, -83, 1], [0, -84], [-13, -83, 1], [-12, -70], [-22, -61, 1], [-14, -54, 1], [-7, -55, 1], [-6, -43, 1]]);
  const sides = [solid(lobe, arch), solid(leaf, vein)];
  const parts = [sides[0], ...mirroredParts([sides[0]]), solid(tall, line([[0, -36, 1], [0, 83, 1]], 2.4)), sides[1], ...mirroredParts([sides[1]]), solid(foot)];
  c.precision(3);
  c.guideCircle(C0, R);
  for (const part of stacked(parts, 2.2)) c.fill("tachibana", toPath(part.map(clockwiseOutline), { k: 1 }), "evenodd");
};
