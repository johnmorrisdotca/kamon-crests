// 矢車: seven shafts with a pair of striped vanes on each, frame 33 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export const yagurumaBuild = (c: Builder): void => {
  const corners: V[] = [[3.6, 81], [28, 90], [13, 29], [3.6, 26]];
  const vane: Region = corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));
  const stripes = [74, 70, 66, 47, 43, 39].map((y) => thickSeg([0, y], [30, y + 11], 1.8));
  const feather = carve([vane], stripes);
  const shaft = thickSeg([0, 13], [0, 95], 4.2);
  const arrow = [shaft, ...feather, ...feather.map((loop) => loop.map(mirrored))];
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("arrow", toPath([disc([0, 0], 11)], { k: 1 }));
  for (let i = 0; i < 7; i++) c.fill("arrow", toPath(arrow, { k: 1, turn: (360 * i) / 7 }), "evenodd");
};
