// 矢車: seven shafts with a pair of striped vanes on each, frame 33 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, disc, mirrored, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

import { stacked } from "../../construct/smooth-run.ts";
import { solid } from "./solid-parts.ts";

export const yagurumaBuild = (c: Builder): void => {
  const corners: V[] = [[3.6, 81], [28, 90], [16.5, 26], [3.6, 22]];
  const vane: Region = corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));
  const stripes = [74, 70, 66, 47, 43, 39].map((y) => thickSeg([0, y], [30, y + 11], 1.8));
  const feather = carve([vane], stripes);
  const shaft = thickSeg([0, 13], [0, 95], 4.2);
  const left = vane.map(mirrored);
  const next = left.map((piece) => rotated(piece, -360 / 7 * DEG));
  const [right] = stacked([{ ink: feather }, solid(next)], 1.8);
  const arrow = [shaft, ...right, ...feather.map((loop) => loop.map(mirrored))];
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("arrow", toPath([clockwiseOutline(disc([0, 0], 11))], { k: 1 }));
  for (let i = 0; i < 7; i++) c.fill("arrow", toPath(arrow.map(clockwiseOutline), { k: 1, turn: (360 * i) / 7 }), "evenodd");
};
