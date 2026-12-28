import type { Builder } from "../../construct/builder.ts";
import { DEG, onCircle, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const rokkakuKutsuwaBuild = (c: Builder): void => {
  const corners = Array.from({ length: 8 }, (_, i) => onCircle([0, 0], R, (67.5 - i * 45) * DEG));
  const plate = corners.map((a, i) => seg(a, corners[(i + 1) % 8]));
  const eyes: Region[] = [];
  for (const x of [-1, 1]) {
    for (const y of [-1, 1]) {
      const corner: V = [x * 23, y * 23];
      eyes.push(smoothRun([[...corner, 1], [x * 47, corner[1], 1], [corner[0], y * 47, 1]]));
    }
  }
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("horse-bit", toPath([plate, ...eyes].map(clockwiseOutline), { k: 1 }), "evenodd");
};
