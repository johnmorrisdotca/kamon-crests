import type { Builder } from "../../construct/builder.ts";
import { DEG, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const mitsuBishiKutsuwaBuild = (c: Builder): void => {
  const height = 46;
  const width = height * Math.sqrt(3);
  const inset = 2 / Math.sqrt(3);
  const face = smoothRun([[0, 2 * height, 1], [width - inset, height + 1, 1], [0, 2, 1], [inset - width, height + 1, 1]]);
  const eyes: Region[] = [];
  for (const x of [-1, 1]) {
    for (const y of [-1, 1]) {
      const corner: V = [x * 9.5, height + y * 7];
      eyes.push(smoothRun([[...corner, 1], [x * 39.5, corner[1], 1], [corner[0], corner[1] + y * 10 * Math.sqrt(3), 1]]));
    }
  }
  c.precision(3);
  c.guideCircle(C0, R);
  for (const degrees of [0, 120, 240]) {
    const loops = [face, ...eyes].map((loop) => loop.map((piece) => rotated(piece, -degrees * DEG)));
    c.fill("horse-bit", toPath(loops.map(clockwiseOutline), { k: 1 }), "evenodd");
  }
};
