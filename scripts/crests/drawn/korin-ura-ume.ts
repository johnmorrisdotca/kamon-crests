// 光琳裏梅, frame 30 of the 1891 book. The five swells form one broad, low outline.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export function korinUraUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const flower = smoothRun([
    [0, 78], [23, 74], [41, 60], [53, 42], [77, 35], [91, 22], [95, 8],
    [89, -6], [74, -21], [70, -40], [67, -58], [54, -69], [35, -73],
    [5, -68], [-22, -72], [-48, -72], [-65, -62], [-71, -46], [-72, -23],
    [-83, -5], [-94, 11], [-92, 29], [-76, 45], [-53, 49], [-35, 55], [-18, 70],
  ]);
  const calyx = smoothRun([
    [2, 29, 1], [17, 16, 1], [42, 14, 1], [35, 2], [24, -6, 1], [29, -24, 1],
    [8, -25, 1], [14, -34], [25, -42, 1], [3, -43, 1], [1, -18, 1], [-25, -23, 1], [-20, -5, 1],
    [-29, 2], [-35, 14, 1], [-12, 16, 1],
  ]);
  const cuts = [
    ...line([[-14, 3, 1], [-5, -7], [0, -18, 1]], 2),
    ...line([[14, 2, 1], [7, -5], [6, -15], [9, -25, 1]], 2),
  ];
  const [face, centre] = stacked([solid(flower), solid(calyx, cuts)], 2);
  c.fill("plum", toPath(face.map(clockwiseOutline), { k: 1 }), "evenodd");
  c.fill("plum", toPath(centre, { k: 1 }), "evenodd");
}
